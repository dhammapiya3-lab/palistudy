// 단순 화면용으로 과 자료를 묶음 — 두 앱이 일반 화면과 같은 레슨 자료(단계 목록)를 그대로 넘김
// 두 앱의 단계 모양이 조금 달라서(경전으로 배우기는 label·cmt 등이 더 있음) 여기서는 쓰는 칸만 정함

export type Teach = {
  type: 'teach'; word: string; pronKo: string; meaning: string
  grammar?: string; baseForm?: string; formNote?: string; buddhism?: string
  verseLine?: string; verseLineKo?: string; label?: string; formInVerse?: string
  cmt?: { src: string; text: string }[]
}
export type Verse = { type: 'verse'; pali: string; pronKo: string; translation: string; note?: string }
export type Quiz = { type: 'quiz'; question: string; options: string[]; answer: number; hint?: string }
export type Grammar = { type: 'teach-grammar'; title: string; example: string; exampleKo: string; explanation: string }
type Intro = { type: 'intro'; subtitle: string; description: string }

/** 앱이 넘기는 과 하나 */
export type LessonDef = {
  id: string
  no: number
  title: string
  /** 과 단계(일반 화면과 같은 자료) */
  load: () => Promise<{ type: string }[]>
  /** 구절 이름: 오계는 '첫째 계', 프라이머는 '문장 1' */
  partName?: (no: number) => string
  /** '구절 차례로 배우기' 줄 이름 */
  partsTitle?: string
}

/** 앱 설정 — 단순 화면 첫 화면·기록 이름 */
export type SimpleApp = {
  appName: string
  lessons: LessonDef[]
}

/** 한 구절과 그 구절에서 배우는 낱말들 */
export type Part = { no: number; verse: Verse; words: Teach[] }

export type LessonPack = {
  def: LessonDef
  id: string
  no: number
  title: string
  subtitle: string
  intro: string
  parts: Part[]
  /** 새 낱말 없이 앞 구절을 모두 모은 구절(오계 전체 등) */
  whole: Verse[]
  words: Teach[]
  grammar: Grammar[]
  quizzes: Quiz[]
}

const norm = (s: string) => s.normalize('NFC').toLowerCase()
const tokens = (s: string) => new Set(norm(s).split(/[^\p{L}\p{M}]+/u).filter(Boolean))

export async function loadPack(def: LessonDef): Promise<LessonPack> {
  const steps = await def.load()
  const parts: Part[] = []
  const whole: Verse[] = []
  const words: Teach[] = []
  const grammar: Grammar[] = []
  const quizzes: Quiz[] = []
  let pending: Teach[] = []
  let intro = '', subtitle = ''
  for (const raw of steps) {
    const s = raw as Teach | Verse | Quiz | Grammar | Intro
    if (s.type === 'intro') { intro = s.description; subtitle = s.subtitle }
    else if (s.type === 'teach') { pending.push(s); words.push(s) }
    else if (s.type === 'teach-grammar') grammar.push(s)
    else if (s.type === 'quiz') quizzes.push(s)
    else if (s.type === 'verse') {
      // 바로 앞에서 배운 낱말이 있으면 그 낱말들, 없으면 이 구절에 나오는 배운 낱말들
      // 그중 이 구절에 실제로 나오는 낱말만(이루는 낱말 카드는 앞 낱말에 딸려 있으니 함께)
      const t = tokens(s.pali)
      const ws = (pending.length ? pending : words).filter(w => isPart(w) || t.has(norm(w.word)))
      if (!pending.length && parts.length && parts.every(p => norm(s.pali).includes(norm(p.verse.pali).replace(/[.]$/, '')))) whole.push(s)
      else parts.push({ no: parts.length + 1, verse: s, words: ws })
      pending = []
    }
  }
  return { def, id: def.id, no: def.no, title: def.title, subtitle, intro, parts, whole, words, grammar, quizzes }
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
