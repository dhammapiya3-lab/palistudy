// 단순 화면용으로 과 자료를 묶음 — 두 앱이 일반 화면과 같은 레슨 자료(단계 목록)를 그대로 넘김
// 두 앱의 단계 모양이 조금 달라서(경전으로 배우기는 label·cmt 등이 더 있음) 여기서는 쓰는 칸만 정함
import { misspell } from './pron'
import { srText } from './say'
import { setMarkId } from './all-lessons'
import type { LibraryStore } from '../library-store'
import type { Account } from './types'

export type Teach = {
  type: 'teach'; at?: number; word: string; pronKo: string; meaning: string
  grammar?: string; baseForm?: string; formNote?: string; buddhism?: string
  verseLine?: string; verseLineKo?: string; label?: string; formInVerse?: string
  cmt?: { src: string; text: string; orig?: string; para?: string }[]
}
/** deep: 뜻 깊이 이해하기(주석서 해설) — 기초 다지기 독해 구절 */
export type Verse = { type: 'verse'; at?: number; pali: string; pronKo: string; translation: string; note?: string; deep?: string; deepCmt?: { src: string; orig?: string; para?: string }[] }
export type Quiz = {
  type: 'quiz'; question: string; options: string[]; answer: number; hint?: string
  /** 듣고 고르는 문제의 소리(듣고 고르기 단계에서 옴) */
  sound?: { pali: string; ko?: string }; listen?: boolean
  /** 보기를 철자(글자 이름)로 읽힘 — 쓰기 문제 */
  spell?: boolean
}
export type Grammar = { type: 'teach-grammar'; at?: number; more?: string; title: string; example: string; exampleKo: string; explanation: string; detail?: string }
type Intro = { type: 'intro'; subtitle: string; description: string }
/** 소리 내어 따라 읽기 */
export type Speak = { type: 'speak'; at?: number; pali: string; pronKo: string; translation?: string }
type MatchListen = { type: 'match-listen'; instruction: string; word: string; pronKo: string; options: string[]; answer: number }
type MatchReverse = { type: 'match-reverse'; instruction: string; meaning: string; options: string[]; answer: number }
type Writing = { type: 'writing'; instruction: string; meaning: string; pronKo: string; answer: string; hint?: string }

/** 앱이 넘기는 과 하나 */
export type LessonDef = {
  id: string
  /** 과 번호 — 있으면 '1과 오계'처럼, 없으면 title만(제목에 번호가 든 프라이머) */
  no?: number
  title: string
  /** 과 목록 묶음 이름(기초 · 남성 -a 8격 …) */
  group?: string
  /** 과 단계(일반 화면과 같은 자료) */
  load: () => Promise<{ type: string }[]>
  /** 구절 이름: 오계는 '첫째 계', 프라이머는 '문장 1' */
  partName?: (no: number) => string
  /** '구절 차례로 배우기' 줄 이름 */
  partsTitle?: string
  /** 책갈피 과 이름표 — 일반 화면과 같게(기초 다지기 'basic:종류/과'), 없으면 id */
  markId?: string
}

/** 앱 설정 — 단순 화면 첫 화면·기록 이름 */
export type SimpleApp = {
  appName: string
  lessons: LessonDef[]
  /** 진도 기록 — 일반 화면과 같은 기록(없으면 진도 없이) */
  progress?: Progress
  /** 내 서재 책갈피 — 일반 화면과 같은 기록(없으면 내 서재 없이) */
  library?: LibraryStore
  /** 로그인 — 일반 화면과 같은 로그인(없으면 로그인 줄 없이) */
  account?: Account
  /** 빠알리어 점자 배우기를 이 앱 안에서 엶(프라이머). 없으면 프라이머 단순 화면으로 넘어감 — 글자 녹음이 프라이머에 있음 */
  brailleHere?: boolean
  /** 첫 화면에 '교재 PDF 받기' 줄(두 앱 — 배포 때 만든 /<앱>/textbook/) */
  textbook?: boolean
  /** 찾기에서 이 앱의 찾기 자료 이름 — 다른 앱 결과는 그 앱 단순 화면으로 넘어감 */
  searchApp: 'primer' | 'sutta'
  /** 첫 화면 '과 목록' 아래 따로 여는 과 묶음(경전 앱 '기초 다지기' — 운영자 결정 2026-12-13) */
  basics?: { title: string; lessons: LessonDef[] }
}

/** 진도 기록 연결 — 앱마다 일반 화면의 기록 저장소에 맞춰 넘김 */
export type Progress = {
  /** '이어서 학습하기'로 열 과 */
  next(): string | null
  /** 다 배운 과인지와 진도(0~100) */
  state(id: string): { done: boolean; pct: number }
  /** 단계 at까지 봄(앞으로만) */
  reach(id: string, at: number): void
  /** 확인 문제를 끝까지 풂 → 다 배움 */
  complete(id: string): void
}

/** 한 구절과 그 구절에서 배우는 낱말들 */
export type Part = { no: number; verse: Verse; words: Teach[] }

export type LessonPack = {
  def: LessonDef
  id: string
  no?: number
  title: string
  subtitle: string
  intro: string
  parts: Part[]
  /** 새 낱말 없이 앞 구절을 모두 모은 구절(오계 전체 등) */
  whole: Verse[]
  words: Teach[]
  grammar: Grammar[]
  quizzes: Quiz[]
  speaks: Speak[]
}

const norm = (s: string) => s.normalize('NFC').toLowerCase()
const tokens = (s: string) => new Set(norm(s).split(/[^\p{L}\p{M}]+/u).filter(Boolean))
const cache = new Map<string, Promise<LessonPack>>()

/** 과 자료 받기 — 한 번 받은 과는 다시 받지 않음 */
export function loadPack(def: LessonDef): Promise<LessonPack> {
  let p = cache.get(def.id)
  if (!p) { p = build(def); cache.set(def.id, p); p.catch(() => cache.delete(def.id)) }
  return p
}

async function build(def: LessonDef): Promise<LessonPack> {
  if (def.markId) setMarkId(def.id, def.markId)
  const steps = await def.load()
  const parts: Part[] = []
  const whole: Verse[] = []
  const words: Teach[] = []
  const grammar: Grammar[] = []
  const quizzes: Quiz[] = []
  const speaks: Speak[] = []
  const writings: Writing[] = []
  let pending: Teach[] = []
  let intro = '', subtitle = ''
  steps.forEach((raw, at) => {
    // 단계 번호는 차례, 자료가 번호(at)를 정해 넘기면 그것(기초 다지기 — 일반 화면 ?step·책갈피와 같은 번호)
    const s = { ...raw, at: (raw as { at?: number }).at ?? at } as Teach | Verse | Quiz | Grammar | Intro | Speak | MatchListen | MatchReverse | Writing
    if (s.type === 'intro') { intro = s.description; subtitle = s.subtitle }
    else if (s.type === 'teach') { pending.push(s); words.push(s) }
    else if (s.type === 'teach-grammar') grammar.push(s)
    else if (s.type === 'quiz') quizzes.push(s)
    else if (s.type === 'speak') speaks.push(s)
    // 듣고 고르기 → 녹음을 듣고 보기 4개에서 고르는 문제로
    else if (s.type === 'match-listen') quizzes.push({ type: 'quiz', question: `${s.instruction}.`, options: s.options, answer: s.answer, sound: { pali: s.word, ko: s.pronKo }, listen: true })
    else if (s.type === 'match-reverse') quizzes.push({ type: 'quiz', question: `${s.instruction}: ${s.meaning}`, options: s.options, answer: s.answer })
    else if (s.type === 'writing') writings.push(s)
    else if (s.type === 'verse') {
      // 바로 앞에서 배운 낱말이 있으면 그 낱말들, 없으면 이 구절에 나오는 배운 낱말들
      // 그중 이 구절에 실제로 나오는 낱말만(이루는 낱말 카드는 앞 낱말에 딸려 있으니 함께)
      const t = tokens(s.pali)
      const ws = (pending.length ? pending : words).filter(w => isPart(w) || w.at === s.at || t.has(norm(w.word))) // 같은 번호 = 그 구절 낱말(기초 다지기 독해)
      if (!pending.length && parts.length && parts.every(p => norm(s.pali).includes(norm(p.verse.pali).replace(/[.]$/, '')))) whole.push(s)
      else parts.push({ no: parts.length + 1, verse: s, words: ws })
      pending = []
    }
  })
  // 낱말 카드가 구절 뒤에 나오는 과(프라이머 첫 문장 등): 과 전체 낱말 가운데 이 구절에 나오는 것
  for (const x of parts) if (!x.words.some(w => !isPart(w))) x.words = withParts(wordsIn(x.verse.pali, words), words)
  // 쓰기 문제 → 철자 보기 4개에서 고르기(단순 화면은 글자를 써 넣지 않음). 보기는 철자로 읽힘
  writings.forEach((w, k) => {
    const wrong = misspell(w.answer)
    if (wrong.length < 3) return
    const options = [...wrong]
    options.splice(k % 4, 0, w.answer)
    quizzes.push({ type: 'quiz', question: `${w.instruction}. 뜻은 ${w.meaning}, 발음은 ${w.pronKo}입니다. 바른 철자를 고르세요.`, options, answer: k % 4, hint: w.hint, spell: true })
  })
  return { def, id: def.id, no: def.no, title: def.title, subtitle, intro, parts, whole, words, grammar, quizzes, speaks }
}

/** 과 이름 — 번호가 있으면 '1과 오계' */
export function lessonName(d: { no?: number; title: string }): string {
  return d.no ? `${d.no}과 ${d.title}` : d.title
}

/** 이 글에 나오는 낱말 카드(이루는 낱말 빼고) */
export function wordsIn(pali: string, ws: Teach[]): Teach[] {
  const t = tokens(pali)
  return ws.filter(w => !isPart(w) && t.has(norm(w.word)))
}

export { quizPali } from './pron' // 문제 글 속 들을 빠알리 — 녹음 목록 스크립트도 써서 pron.ts에 둠

// 고른 낱말 뒤에 딸린 이루는 낱말 카드까지 함께(원래 차례대로)
function withParts(picked: Teach[], all: Teach[]): Teach[] {
  const out: Teach[] = []
  let on = false
  for (const w of all) {
    if (!isPart(w)) on = picked.includes(w)
    if (on) out.push(w)
  }
  return out
}

/** 이루는 낱말 카드인지 (label이 '이루는 낱말 · …') */
export function isPart(w: Teach): boolean {
  return !!w.label?.startsWith('이루는 낱말')
}

/** 구절 이름 — 앱이 정한 것이 없으면 '문장 1' */
export function partName(p: LessonPack, no: number): string {
  return p.def.partName?.(no) ?? `문장 ${no}`
}

/** 계 번호 이름: 1 → '첫째 계' (경전으로 배우기 오계·팔계) */
export function silaName(no: number): string {
  return `${['첫째', '둘째', '셋째', '넷째', '다섯째', '여섯째', '일곱째', '여덟째'][no - 1] ?? `${no}번째`} 계`
}

/** 과 이름을 낭독기에 — '1-2과'는 '1과에서 2과' */
export function lessonSr(p: { no?: number; title: string }): string {
  const t = lessonName(p).replace(/(\d+)-(\d+)과/, '$1과에서 $2과').replace(/\s*[:+]\s*/g, ', ')
  return srText(t)
}
