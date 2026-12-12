// 빠알리 낱말을 글자·음절로 나누기 — 단순 화면의 '음절 나눠 듣기'·'철자 듣기'·'글자 소리 듣기'
// 녹음 목록 만들기(scripts/tts-texts.mts)도 같은 음절 나누기를 씀 — 둘이 늘 같아야 녹음을 찾음

/** 두 글자로 한 소리인 자음(숨소리)을 먼저 찾음 */
const CONS = ['kh', 'gh', 'ch', 'jh', 'ṭh', 'ḍh', 'th', 'dh', 'ph', 'bh',
  'k', 'g', 'ṅ', 'c', 'j', 'ñ', 'ṭ', 'ḍ', 'ṇ', 't', 'd', 'n', 'p', 'b', 'm',
  'y', 'r', 'l', 'ḷ', 'v', 's', 'h']
const VOWELS = ['ā', 'ī', 'ū', 'a', 'i', 'u', 'e', 'o']

export type Tok = { t: 'C' | 'V' | 'M'; s: string }

/** 글자(소리 단위)로 나눔: Pāṇātipātā → p ā ṇ ā t i p ā t ā */
export function letters(word: string): Tok[] {
  const w = word.normalize('NFC').toLowerCase().replace(/ṁ/g, 'ṃ')
  const out: Tok[] = []
  let i = 0
  while (i < w.length) {
    if (w[i] === 'ṃ') { out.push({ t: 'M', s: 'ṃ' }); i++; continue }
    const v = VOWELS.find(x => w.startsWith(x, i))
    if (v) { out.push({ t: 'V', s: v }); i += v.length; continue }
    const c = CONS.find(x => w.startsWith(x, i))
    if (c) { out.push({ t: 'C', s: c }); i += c.length } else i++
  }
  return out
}

/** 음절로 나눔: 모음 뒤에 자음이 둘 이상 오면 앞 자음이 앞 음절 끝(받침)이 됨
 *  sikkhāpadaṃ → sik · khā · pa · daṃ */
export function syllables(word: string): string[] {
  const t = letters(word)
  const out: string[] = []
  let cur = ''
  for (let i = 0; i < t.length; i++) {
    cur += t[i].s
    if (t[i].t === 'C') continue
    if (t[i].t === 'V' && t[i + 1]?.t === 'M') continue
    // 모음(또는 ṃ) 다음: 뒤 자음 묶음 길이를 셈
    let j = i + 1
    while (j < t.length && t[j].t === 'C') j++
    const run = j - (i + 1)
    if (j >= t.length) { // 낱말 끝 — 남은 자음은 이 음절에
      for (let k = i + 1; k < t.length; k++) cur += t[k].s
      i = t.length
    } else if (run >= 2) { cur += t[i + 1].s; i++ }
    out.push(cur)
    cur = ''
  }
  if (cur) out.push(cur)
  return out
}

/** '음절 나눠 듣기' 녹음의 글 — 음절 사이를 쉼표로(텔루구 목소리가 끊어 읽음) */
export function syllableText(word: string): string {
  return syllables(word).join(', ')
}

/** 한글 발음(빠-나-띠빠-따-)을 음절마다 나눔 — 개수가 빠알리 음절과 같을 때만 */
export function hangulSyllables(word: string, ko: string | undefined): string[] | null {
  if (!ko) return null
  const parts = ko.replace(/[.,·\s]/g, '').match(/[가-힣]-?/g) ?? []
  return parts.length === syllables(word).length ? parts : null
}

// 철자 이름 — 로마자 이름 + 부호(위 줄 = 긴소리, 아래 점, 위 점, 물결)
const BASE_NAME: Record<string, string> = {
  a: '에이', i: '아이', u: '유', e: '이', o: '오', k: '케이', g: '지', c: '씨', j: '제이',
  t: '티', d: '디', n: '엔', p: '피', b: '비', m: '엠', y: '와이', r: '알', l: '엘',
  v: '브이', s: '에스', h: '에이치',
}
const MARK: Record<string, [string, string]> = {
  'ā': ['a', '위 줄'], 'ī': ['i', '위 줄'], 'ū': ['u', '위 줄'], 'ṭ': ['t', '아래 점'], 'ḍ': ['d', '아래 점'],
  'ṇ': ['n', '아래 점'], 'ḷ': ['l', '아래 점'], 'ṃ': ['m', '아래 점'], 'ṅ': ['n', '위 점'], 'ñ': ['n', '물결'],
}

/** 글자 하나의 이름: ṇ → '엔 아래 점', kh → '케이 에이치' */
export function letterName(s: string): string {
  return [...s].map(ch => {
    const m = MARK[ch]
    return m ? `${BASE_NAME[m[0]]} ${m[1]}` : BASE_NAME[ch] ?? ch
  }).join(' ')
}

/** 철자 듣기 글: 'Pāṇātipātā' → '대문자 피, 에이 위 줄, 엔 아래 점, …' */
export function spelling(word: string): string {
  const w = word.normalize('NFC').replace(/[^\p{L}\p{M}]/gu, '')
  return [...w].map((ch, i) => {
    const low = ch.toLowerCase()
    const name = letterName(low)
    return i === 0 && ch !== low ? `대문자 ${name}` : name
  }).join(', ')
}

/** 낱말에 든 글자 종류(처음 나온 차례) — '이 낱말 소리 내는 법' */
export function uniqueLetters(word: string): string[] {
  const seen: string[] = []
  for (const t of letters(word)) if (!seen.includes(t.s)) seen.push(t.s)
  return seen
}

/** 겹자음이 있는지(kk, kkh, ṭṭh …) */
export function doubles(word: string): string[] {
  const t = letters(word)
  const out: string[] = []
  for (let i = 0; i + 1 < t.length; i++) {
    const a = t[i], b = t[i + 1]
    if (a.t === 'C' && b.t === 'C' && (a.s === b.s || b.s === a.s + 'h')) {
      const d = a.s + b.s
      if (!out.includes(d)) out.push(d)
    }
  }
  return out
}

// 헷갈리기 쉬운 철자 짝: 짧고 긴 모음 · 잇소리와 혀말음 · 숨소리 유무
const SWAP: [string, string][] = [['a', 'ā'], ['i', 'ī'], ['u', 'ū'], ['t', 'ṭ'], ['n', 'ṇ'], ['d', 'ḍ'], ['m', 'ṃ'], ['k', 'kh'], ['g', 'gh'], ['b', 'bh']]

/** 틀린 철자 3개 — 한 글자씩 바꾸거나(짧은·긴 모음 등) 자음을 겹침 */
export function misspell(word: string): string[] {
  const out = new Set<string>()
  for (const [x, y] of SWAP) {
    const i = word.indexOf(x), j = word.indexOf(y)
    if (j >= 0) out.add(word.slice(0, j) + x + word.slice(j + y.length))
    else if (i >= 0 && !(x === 'k' || x === 'g' || x === 'b')) out.add(word.slice(0, i) + y + word.slice(i + x.length))
    else if (i >= 0 && word[i + 1] !== 'h') out.add(word.slice(0, i) + y + word.slice(i + 1))
  }
  const c = word.slice(1).search(/[kgcjtdnpbmlsṭḍṇ](?=[aāiīuūeo])/i) + 1
  if (c > 0) out.add(word.slice(0, c) + word[c] + word.slice(c))
  out.delete(word)
  return [...out].slice(0, 3)
}

/** 문제 글 속 들을 빠알리: 따옴표 안 빠알리, 또는 문제 전체가 빠알리 문장(교재 연습문제)
 *  녹음 목록 만들기(primer/scripts/tts/simple-texts.mts, suttalog/scripts/tts-texts.mts)도 이것을 씀 */
export function quizPali(question: string): string | null {
  const m = question.match(/"([^"]*[A-Za-zāīūṃṇṭḍñṅḷ][^"]*)"/)
  // 연성 문제 'na + atthi'는 두 낱말을 쉬며 읽게, 'ni(r)'의 괄호 글자는 빼고
  if (m) return m[1].replace(/\([^)]*\)/g, '').replace(/\s*\+\s*/g, ', ')
  const whole = question.replace(/^\s*\d+\.\s*/, '')
  return /^[\p{Script=Latin}\p{M}\s.,;:!?'’-]+$/u.test(whole) ? whole : null
}
