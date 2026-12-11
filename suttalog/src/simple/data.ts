// 단순 화면용으로 과 자료를 묶음 — 일반 화면과 같은 레슨 자료(lesson-data-*.ts)를 그대로 씀
import type { StepType } from '../features/lessons/lesson-data-sn56-11'
import { loadLesson } from '../features/lessons/lesson-registry'

export type Teach = Extract<StepType, { type: 'teach' }>
export type Verse = Extract<StepType, { type: 'verse' }>
export type Quiz = Extract<StepType, { type: 'quiz' }>
export type Grammar = Extract<StepType, { type: 'teach-grammar' }>

/** 한 구절(계 하나)과 그 구절에서 배우는 낱말들 */
export type Part = { no: number; verse: Verse; words: Teach[] }

export type LessonPack = {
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

const NAMES: Record<string, { no: number; title: string }> = {
  pancasila: { no: 3, title: '오계' },
}

export async function loadPack(id: string): Promise<LessonPack> {
  const steps = await loadLesson(id)
  const parts: Part[] = []
  const whole: Verse[] = []
  let pending: Teach[] = []
  const words: Teach[] = []
  const grammar: Grammar[] = []
  const quizzes: Quiz[] = []
  let intro = ''
  let subtitle = ''
  for (const s of steps) {
    if (s.type === 'intro') { intro = s.description; subtitle = s.subtitle }
    else if (s.type === 'teach') { pending.push(s); words.push(s) }
    else if (s.type === 'verse' && !pending.length && parts.length) whole.push(s)
    else if (s.type === 'verse') { parts.push({ no: parts.length + 1, verse: s, words: pending }); pending = [] }
    else if (s.type === 'teach-grammar') grammar.push(s)
    else if (s.type === 'quiz') quizzes.push(s)
  }
  const n = NAMES[id] ?? { no: 0, title: id }
  return { id, ...n, subtitle, intro, parts, whole, words, grammar, quizzes }
}

/** 이루는 낱말 카드인지 (label이 '이루는 낱말 · …') */
export function isPart(w: Teach): boolean {
  return !!w.label?.startsWith('이루는 낱말')
}

/** 계 번호 이름: 1 → '첫째 계' */
export function silaName(no: number): string {
  return `${['첫째', '둘째', '셋째', '넷째', '다섯째', '여섯째', '일곱째', '여덟째'][no - 1] ?? `${no}번째`} 계`
}
