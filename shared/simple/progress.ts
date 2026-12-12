// 단순 화면 진도 — 앱이 넘긴 기록 연결(일반 화면과 같은 기록)을 한곳에서 부름
// 과 단계를 열면 그 단계까지 본 것으로, 확인 문제를 끝까지 풀면 다 배운 것으로 적음
import type { Progress } from './data'

let prog: Progress | undefined

export function setProgressLink(p: Progress | undefined): void { prog = p }
export function hasProgress(): boolean { return !!prog }

/** 단계(at, 0부터)를 열었음 → 그다음 단계부터 이어서 */
export function reach(lessonId: string, at: number | undefined): void {
  if (prog && at !== undefined) prog.reach(lessonId, at + 1)
}

export function complete(lessonId: string): void { prog?.complete(lessonId) }

/** 과 목록에 붙일 진도 글: ', 다 배움' · ', 진도 40퍼센트' · '' */
export function stateText(lessonId: string): string {
  if (!prog) return ''
  const s = prog.state(lessonId)
  return s.done ? ', 다 배움' : s.pct > 0 ? `, 진도 ${s.pct}퍼센트` : ''
}

export function nextLesson(): string | null { return prog?.next() ?? null }
