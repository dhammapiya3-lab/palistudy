// 빠알리어 점자 배우기 — 과정 첫 화면 · 과 · 글자 화면. 진도는 본 공부와 따로(기록 'palistudy-braille', 이 기기에만)
import type { Line, View } from '../listbox'
import { esc, open, refresh, toast } from '../listbox'
import { letterUrl, playText, playUrls } from '../audio'
import { HOW } from '../sounds'
import { srText } from '../say'
import { B_LESSONS, type BLesson, type BWord } from './lessons'
import { DOTS, MARKS, bits, cellHtml, cellsHtml, cellsSay, dotsOf, dotsSay, toCells } from './table'
import { compareSay, enOn, koOn, setEn, setKo } from './notes'
import { bquizView } from './bquiz'
import { isMark, keyBits, keyName, keyShow, wordSay } from './names'
import { inputMode, keyTestView, setInputMode, writeView } from './write'
import { allBrf, download, lessonBrf, lessonFile } from './sheet'

// ── 진도 ──
type Rec = { done: string[]; last?: string; intro?: boolean }
const KEY = 'palistudy-braille'
function rec(): Rec {
  try { const r = JSON.parse(localStorage.getItem(KEY) ?? '') as Rec; return { done: Array.isArray(r.done) ? r.done : [], last: r.last, intro: r.intro } } catch { return { done: [] } }
}
function save(r: Rec): void { try { localStorage.setItem(KEY, JSON.stringify(r)) } catch { /* 무시 */ } }
export function seen(id: string): void { const r = rec(); r.last = id; r.intro = true; save(r) }
/** 과정 안내를 들었거나 과를 연 적이 있으면 다음부터 첫 화면 커서는 '이어서 배우기'에 */
function introSeen(): void { const r = rec(); if (!r.intro) { r.intro = true; save(r) } }
export function done(id: string): void { const r = rec(); if (!r.done.includes(id)) r.done.push(id); r.last = id; save(r) }
const isDone = (id: string) => rec().done.includes(id)
const state = (l: BLesson) => isDone(l.id) ? ', 다 배움' : ''

/** 이어서 할 과 — 마지막으로 연 과가 다 배운 과면 그다음 과 */
function nextLesson(): BLesson {
  const r = rec()
  const i = B_LESSONS.findIndex(l => l.id === r.last)
  if (i < 0) return B_LESSONS.find(l => !isDone(l.id)) ?? B_LESSONS[0]
  return isDone(B_LESSONS[i].id) && i + 1 < B_LESSONS.length ? B_LESSONS[i + 1] : B_LESSONS[i]
}

export const lessonTitle = (l: BLesson): string => `${l.no}과 ${l.title}`


/** 글자 소리(녹음) 듣기 */
function hearKey(k: string): void {
  const u = isMark(k) ? null : letterUrl(k)
  if (u) void playUrls([u])
}

function letterLine(k: string): Line {
  const d = isMark(k) ? MARKS[k].dots : DOTS[k]
  return {
    label: `${keyName(k)}, 점: ${dotsSay(d)}`,
    html: `${cellHtml(bits(d))} <span class="pali big">${esc(keyShow(k))}</span> <span class="ko">${esc(d.join('·'))}점</span>`,
    item: isMark(k) ? undefined : { pali: k },
    act: () => open(letterView(k)),
  }
}

function letterView(k: string): () => View {
  return () => {
    const d = isMark(k) ? MARKS[k].dots : DOTS[k]
    const lines: Line[] = []
    if (!isMark(k)) lines.push({ label: `소리: ${srText(HOW[k] ?? '')} Enter로 녹음 듣기`, act: () => hearKey(k), item: { pali: k } })
    lines.push({ label: `점: ${dotsSay(d)}, 한 칸`, html: `${cellHtml(bits(d))} ${esc(d.join('·'))}점, 한 칸` })
    for (const s of compareSay(k)) lines.push({ label: s })
    lines.push({ label: '이 글자 써 보기', act: () => open(writeView([k], `${keyName(k)} 써 보기`)) })
    return { title: keyShow(k), titleSr: keyName(k), lines }
  }
}

const noDot = (t: string) => t.replace(/[.。]$/, '')

/** 낱말 줄 — 칸을 모두 읽어 줌. 문장(게송 한 줄)은 길어서 칸 수만 말하고 Enter로 낱말마다 */
function wordLine(w: BWord): Line {
  const cells = toCells(w.pali)
  const item = { pali: w.pali.replace(/’/g, '') }
  const words = w.pali.split(' ')
  if (words.length > 1) return {
    label: `${wordSay(w.pali)}, 뜻: ${srText(noDot(w.meaning))}. 낱말 ${words.length}개, ${cells.length}칸. Enter로 낱말마다 점 듣기, 스페이스로 녹음 듣기`,
    html: `<span class="pali" lang="pi">${esc(w.pali)}</span> <span class="ko">${esc(w.meaning)}</span><br>${cellsHtml(cells)}`,
    item, act: () => open(() => ({ title: w.pali, titleSr: wordSay(w.pali), sub: w.meaning, item, lines: words.map(x => wordLine({ pali: x, meaning: '' })) })),
  }
  return {
    label: `${wordSay(w.pali)}${w.meaning ? `, 뜻: ${srText(noDot(w.meaning))}` : ''}${w.note ? `, ${srText(w.note)}` : ''}. ${cells.length}칸: ${cellsSay(cells)}`,
    html: `<span class="pali" lang="pi">${esc(w.pali)}</span> <span class="ko">${esc(w.meaning)}</span><br>${cellsHtml(cells)}`,
    item, act: () => void playText(item.pali.replace(/[.,;]$/, '')).then(ok => { if (!ok) toast('이 낱말은 아직 앱 녹음이 없습니다.') }),
  }
}

function lessonView(l: BLesson): () => View {
  return () => {
    seen(l.id)
    const lines: Line[] = [{ label: srText(l.intro), html: esc(l.intro) }]
    if (l.letters.length) lines.push(...l.letters.map(letterLine))
    for (const [a, b, tip] of l.pairs) {
      const da = dotsOf(keyBits(a)), db = dotsOf(keyBits(b))
      lines.push({
        label: `짝 비교: ${keyName(a)}, 점 ${dotsSay(da)}. ${keyName(b)}, 점 ${dotsSay(db)}. ${tip}${isMark(a) ? '' : ' Enter로 두 소리 듣기'}`,
        html: `짝 비교: ${cellHtml(keyBits(a))} <b>${esc(keyShow(a))}</b> · ${cellHtml(keyBits(b))} <b>${esc(keyShow(b))}</b> — ${esc(tip)}`,
        act: () => { const us = [a, b].map(x => isMark(x) ? null : letterUrl(x)).filter((u): u is string => !!u); if (us.length) void playUrls(us, 1, 600) },
      })
    }
    for (const n of l.notes ?? []) lines.push({ label: `주의: ${srText(n).replace(/’/g, ', 생략 부호, ')}`, html: `주의: ${esc(n)}` })
    for (const s of l.shows ?? []) {
      const cells = s.cells?.map(bits) ?? (s.text ? toCells(s.text) : [])
      lines.push({ label: srText(s.say) + (cells.length && !s.cells ? `. ${cellsSay(cells)}` : ''), html: `${esc(s.say)}${cells.length ? `<br>${cellsHtml(cells)}` : ''}` })
    }
    if (l.words.length && l.no <= 7) lines.push({ label: '아래 예시 낱말은 경전에 자주 나오는 낱말입니다. 아직 배우지 않은 글자가 섞여 있어도 칸마다 점 번호를 읽어 주니 들으며 익히세요.' })
    if (l.words.length) lines.push(...l.words.map(wordLine))
    lines.push({ label: '확인 문제 풀기', act: () => open(bquizView(l, () => done(l.id))) })
    if (l.write.length) lines.push({ label: `점자 써 보기, ${l.write.length}문제. 컴퓨터는 F D S J K L 키, 휴대폰은 화면의 점 줄로 씁니다`, act: () => open(writeView(l.write, `${lessonTitle(l)} 써 보기`)) })
    lines.push({ label: '이 과 점자 연습지 내려받기, BRF 파일. 점자정보단말기나 점자 프린터로 읽습니다. 빠알리어만 들어 있습니다', act: () => { download(lessonFile(l), lessonBrf(l)); toast('연습지를 내려받았습니다.') } })
    const nx = B_LESSONS[l.no]
    if (nx) lines.push({ label: `다음 과: ${lessonTitle(nx)}`, act: () => open(lessonView(nx)) })
    if (l.id === 'b11') lines.push({ label: '경전으로 배우기 단순 화면에서 삼귀의와 오계의 뜻과 소리 배우기', act: () => { location.href = '/suttalog/simple/' } })
    return { title: lessonTitle(l), lines }
  }
}

/** 과 열기(다른 화면에서) */
export function openBrailleLesson(id: string): void {
  const l = B_LESSONS.find(x => x.id === id)
  if (l) open(lessonView(l))
}

function settingsLines(): Line[] {
  return [
    { label: `한글 점자 비교: ${koOn() ? '켬' : '끔'}. 같은 칸을 한글 점자로 읽으면 무엇인지 알려 줍니다. 꺼 두어도 한글 점자의 수표·로마자표·종료표·된소리표와 같은 칸인 네 글자는 늘 알려 줍니다. Enter로 바꾸기`, act: () => { setKo(!koOn()); refresh() } },
    { label: `영어 점자 비교: ${enOn() ? '켬' : '끔'}. 영어 점자를 아시는 분은 켜 보세요. Enter로 바꾸기`, act: () => { setEn(!enOn()); refresh() } },
    { label: `쓰기 입력 방식: ${inputMode() === 'brf' ? '점자정보단말기, 컴퓨터 점자' : '키보드 여섯 키, F D S J K L'}. Enter로 바꾸기`, act: () => { setInputMode(inputMode() === 'brf' ? 'six' : 'brf'); refresh() } },
  ]
}

/** 과정 안내 — 첫 화면에서는 한 줄로 접어 두고 Enter로 엶 */
function guideView(): View {
  return {
    title: '과정 안내',
    lines: [
      { label: '점자를 쓰고 싶은 분을 위한 선택 과정입니다. 빠알리 프라이머의 자모와 발음 과를 먼저 들으면 글자 소리를 알아 배우기 쉽습니다. 순서는 자유입니다. 진도는 본 공부와 따로, 이 기기에 적습니다.' },
      { label: '빠알리어 점자는 영어 점자 알파벳을 바탕으로 합니다. 영어에도 있는 21자는 영어 점자와 같은 칸이고, 긴 모음·점이 붙은 글자·숨소리 글자 20자만 빠알리어에만 있는 칸입니다. 영어 점자를 아시면 이 20자만 새로 익히면 됩니다.' },
    ],
  }
}

/** 과정 첫 화면 */
export function brailleHome(): View {
  const nx = nextLesson()
  const r = rec()
  const n = r.done.length
  return {
    title: '빠알리어 점자 배우기',
    sub: `선택 과정, 11개 과${n ? `, ${n}개 다 배움` : ''}`,
    // 처음 온 분은 안내 줄에, 다시 온 분은 '이어서 배우기'에서 시작
    start: r.intro || r.last || n ? 1 : 0,
    lines: [
      { label: '과정 안내 듣기: 순서와 진도, 영어 점자와의 관계. Enter로 열기', act: () => { introSeen(); open(guideView) } },
      { label: `이어서 배우기: ${lessonTitle(nx)}${state(nx)}`, act: () => open(lessonView(nx)) },
      ...B_LESSONS.map(l => ({ label: `${lessonTitle(l)}${state(l)}`, act: () => open(lessonView(l)) })),
      { label: '11개 과 점자 연습지를 한 파일로 내려받기, BRF', act: () => { download('palistudy-braille-all.brf', allBrf()); toast('연습지를 내려받았습니다.') } },
      { label: '키보드 검사: 여섯 키를 한꺼번에 누를 수 있는지 알아보기', act: () => open(keyTestView) },
      ...settingsLines(),
    ],
  }
}
