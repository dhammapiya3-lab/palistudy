// 낭독기에 읽힐 글 만들기 + 단순 화면 설정
// - 빠알리 낱말·문장 이름: 설정 '한글 음역 읽기'(기본 켬)를 켜면 한글 발음, 끄면 '빠알리 낱말'(바른 소리는 늘 앱 녹음)
// - 설명 글(문법·주석서·소리 내는 법) 속 로마자는 늘 한글 발음으로 — '빠알리 낱말'만 이어지면 뜻을 알 수 없어서
import { toHangul } from '../pali-hangul'
import { letterName, letters } from './pron'
import { esc } from './listbox'

const K_PH = 'palistudy-simple-ph'
const K_SLOW = 'palistudy-simple-slow'
const K_SIZE = 'palistudy-simple-size'
// 녹음 목소리(남/여) — 두 앱과 같은 기록(shared/voice-setting.ts의 'palistudy-voice')을 그대로 씀
// (그 파일을 직접 가져오면 빌드 도구(rolldown)가 공용 조각을 나누다 멈춰서 같은 규칙으로 따로 읽음)
const K_VOICE = 'palistudy-voice'

function get(k: string): string | null { try { return localStorage.getItem(k) } catch { return null } }
function put(k: string, v: string | null): void {
  try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v) } catch { /* 저장 못 해도 이번에는 씀 */ }
}

export function readVoiceGender(): 'm' | 'f' { return get(K_VOICE) === 'f' ? 'f' : 'm' }
export function saveVoiceGender(g: 'm' | 'f'): void { put(K_VOICE, g === 'f' ? 'f' : null) }

/** 한글 음역 읽기 — 기본은 켬(운영자 결정 2026-12-12: 낱말을 구별하고 뜻과 함께 듣게). 바른 소리는 앱 녹음.
 *  기록: '0'이면 끔, 그 밖(없음·예전 '1')은 켬 */
export function phOn(): boolean { return get(K_PH) !== '0' }
export function setPh(on: boolean): void { put(K_PH, on ? null : '0') }

/** 천천히 듣기 빠르기 */
export const SLOW_STEPS = [0.7, 0.6, 0.5]
export function slowRate(): number {
  const v = Number(get(K_SLOW))
  return SLOW_STEPS.includes(v) ? v : 0.7
}
export function setSlow(v: number): void { put(K_SLOW, v === 0.7 ? null : String(v)) }

/** 글자 크기 — 단순 화면 본문만 */
export const SIZES = [{ px: 28, name: '크게' }, { px: 34, name: '더 크게' }, { px: 40, name: '아주 크게' }]
export function sizeIdx(): number { const n = Number(get(K_SIZE)); return n > 0 && n < SIZES.length ? n : 0 }
export function setSize(i: number): void {
  put(K_SIZE, i ? String(i) : null)
  document.documentElement.style.setProperty('--sz', `${SIZES[i].px}px`)
}

// 한글 모음 자리(중성) → 길게 끌 때 덧붙일 홑모음 (ㅑ→ㅏ, ㅞ→ㅔ, ㅘ→ㅏ …)
const TAIL_VOWEL: Record<number, number> = { 2: 0, 3: 1, 6: 4, 7: 5, 9: 0, 10: 1, 11: 5, 12: 8, 14: 4, 15: 5, 16: 20, 17: 13, 19: 20 }

/** 장음 표시 '-'를 낭독기가 길게 읽도록 모음을 한 번 더: 빠-나- → 빠아나아, 웨- → 웨에, 고- → 고오
 *  단순 화면에서 낭독기에 넘기는 글에만 씀(화면에 보이는 글과 일반 화면의 '-' 표기는 그대로).
 *  받침 있는 음절 뒤 '-'는 모음을 덧붙이면 어색해서 그냥 뺌. */
export function srLong(ko: string): string {
  return ko.replace(/([가-힣])-/g, (_m, ch: string) => {
    const code = ch.charCodeAt(0) - 0xac00
    if (code % 28) return ch // 받침 있음
    const jung = Math.floor((code % 588) / 28)
    const v = TAIL_VOWEL[jung] ?? jung
    return ch + String.fromCharCode(0xac00 + 11 * 588 + v * 28) // ㅇ + 홑모음
  }).replace(/-/g, '')
}

/** 빠알리 낱말·문장을 낭독기에 부를 이름 */
export function paliName(pali: string, ko?: string): string {
  if (!phOn()) return '빠알리 낱말'
  return srLong((ko || toHangul(pali)).replace(/\./g, '')).replace(/\s*—\s*/g, ', ')
}

const LATIN = /[A-Za-zĀāĪīŪūṄṅÑñṬṭḌḍṆṇḶḷṂṃṀṁ]+/g

/** 섞인 글(한국어 + 로마자) → 낭독기용 글
 *  explain: 설명 글이면 로마자를 늘 한글 발음으로, 아니면 설정을 따름 */
// 설명 글 속 모음 하나(어미 -a → -ā 등)는 글자 이름('에이 위 줄')이 아니라 소리로 — 짧고 긴 것이 들리게
const VOWEL_SOUND: Record<string, string> = {
  a: '짧은 아', ā: '긴 아아', i: '짧은 이', ī: '긴 이이', u: '짧은 우', ū: '긴 우우', e: '에', o: '오',
}

// 빠알리 글자표에 없는 로마자(영어 설명 속 w·f 등)의 이름
const EN_NAME: Record<string, string> = { w: '더블유', f: '에프', q: '큐', x: '엑스', z: '제트' }
const VOWEL_RE = /[aāiīuūeo]/i

/** 글자 이름으로 읽기(철자): gha → '지 에이치 에이', ddh → '디, 디 에이치' */
export function spellSr(tok: string): string {
  const low = tok.toLowerCase()
  const ls = letters(low)
  if (!ls.length) return [...low].map(ch => EN_NAME[ch] ?? letterName(ch)).join(' ')
  return ls.map(t => letterName(t.s)).join(' ')
}

/** 로마자 낱말 하나 → 낭독기용: 모음이 없는 글자 묶음(ṃ, w, ddh)은 글자 이름, 나머지는 한글 발음 */
function latinSr(tok: string): string {
  if (!VOWEL_RE.test(tok)) return spellSr(tok)
  return srLong(toHangul(tok))
}

// 낭독기가 기호 이름으로 읽는 것들을 말로 바꿈(화면 글은 그대로)
function cleanSymbols(t: string): string {
  return t
    .replace(/^.*\|.*$/, row => { // 표의 한 줄('| a | b |'·'a | b'): 칸을 쉼표로, 구분 줄(---)은 비움
      const cells = row.split('|').map(c => c.trim())
      return cells.every(c => /^:?-*:?$/.test(c)) ? '' : cells.filter(Boolean).join(', ')
    })
    .replace(/\s*[\u3400-\u9fff]+/g, '').replace(/\(\s*\)/g, '') // 한자(喉音)와 빈 괄호
    .replace(/[\u2460-\u2473]/g, c => String(c.charCodeAt(0) - 0x245f)) // ① → 1
    .replace(/\bpp?\.\s*(\d+)(?:\s*[~–-]\s*(\d+))?/g, (_m, a: string, b?: string) => b ? `${a}쪽에서 ${b}쪽` : `${a}쪽`)
    .replace(/ʰ/g, '').replace(/^\s*[•·]\s*/, '')
}

function cleanAfter(t: string): string {
  return t
    .replace(/\s*(?:→|⇒|->|=>)\s*/g, ' 에서 ').replace(/\s*(?:←|<-)\s*/g, ' 바탕은 ').replace(/\s*↔\s*/g, ' 대 ')
    .replace(/([가-힣A-Za-z0-9])~(?=[가-힣A-Za-z0-9])/g, '$1부터 ').replace(/~/g, '') // 도구격~처소격 → 도구격부터 처소격, ~은 → 은
    .replace(/\s*—\s*/g, ', ').replace(/\s*·\s*/g, ', ').replace(/•/g, '')
    .replace(/\s{2,}/g, ' ').trim()
}

export function srText(text: string, explain = true): string {
  let t = cleanSymbols(text)
  // 'ka(까)'처럼 뒤에 한글 괄호가 붙은 짧은 로마자는 철자로 — 괄호의 한글과 같게 들리지 않게(ga·gha 구별)
  t = t.replace(/(^|[^A-Za-zĀāĪīŪūṄṅÑñṬṭḌḍṆṇḶḷṂṃ])([A-Za-zĀāĪīŪūṅñṭḍṇḷṃ]{1,3})(?=\s?\([^)]*[가-힣ㄱ-ㅎ])/g, (_m, pre: string, tok: string) => pre + spellSr(tok))
  // 'a-'·'y-'처럼 로마자 뒤의 '-'는 장음 표시가 아니라 앞붙이·어간 표시 — 낭독기에 넘기지 않음
  t = t.replace(/([A-Za-zĀāĪīŪūṃṅñṭḍṇḷ])-(?=[\s,)/→]|$)/g, '$1')
  // 'na-y-idaṃ'처럼 로마자 사이의 '-'는 끊어 읽기 — 앞 음절이 길게('나아') 읽히지 않게
  t = t.replace(/([A-Za-zĀāĪīŪūṃṅñṭḍṇḷ])-(?=[A-Za-zĀāĪīŪūṃṅñṭḍṇḷ])/g, '$1 ')
  // 어미 표시(-ar, -an, -as …)는 글자 이름이 아니라 소리로 — 앞 '-'는 낭독기에 넘기지 않음
  t = t.replace(/\bvs\.?(?=\s)/g, '대').replace(/(^|[\s(/·,])-([A-Za-zĀāĪīŪūṃṅñṭḍṇḷ]+)/g, (_m, pre: string, tok: string) =>
    pre + (VOWEL_SOUND[tok.toLowerCase()] ?? (tok.length <= 3 ? latinSr(tok) : tok))).replace(LATIN, tok => {
    const v = VOWEL_SOUND[tok.toLowerCase()]
    if (v) return v
    if (/^[A-Z]{2,}$/.test(tok.replace(/[0-9]/g, ''))) return tok // VRI·DPD·KhpA 같은 약자
    if (/^(Khp|KhpA|MA|DA|SA|PsA|VibhA|Snp|AN|SN|MN|DN|Dhp)$/.test(tok)) return tok
    if (!VOWEL_RE.test(tok)) return spellSr(tok) // 모음 없는 글자(ṃ, w, f, kh)는 글자 이름
    if (!explain && !phOn()) return '빠알리 낱말'
    return srLong(toHangul(tok))
  }).replace(/빠알리 낱말(?:[\s.,!?]+빠알리 낱말)+/g, '빠알리 문장').replace(/[가-힣]-(?!\d)/g, m => srLong(m)).replace(/[√]/g, '어근 ').replace(/\s*\/\s*/g, ', ')
  return cleanAfter(t)
}

/** 화면에 보일 빠알리(낭독기에는 숨김) + 한국어 */
export function paliHtml(pali: string, rest = ''): string {
  return `<span class="pali" lang="pi" aria-hidden="true">${esc(pali)}</span>${rest ? ` <span class="ko">${esc(rest)}</span>` : ''}`
}
