// 과 안에서의 학습 상태 (연꽃잎·정답·푼 문제) — 과를 나갔다 와도 이어짐
// 학습 화면과 복습 화면('처음부터 다시')이 함께 씀. 이 기기에만 저장(동기화하지 않음)

export const SESSION_KEY = 'pali-lesson-session'

// sel: 고른 보기 번호(섞인 순서, -1이면 모름) / selText: 고른 보기 글 (쉬운 화면 등으로 보기가 바뀌어도 찾을 수 있게)
export interface Answer { sel: number; ok: boolean; selText?: string }
export interface LessonSession { hearts: number; correct: number; answers: Record<number, Answer>; start: number }

export function loadSession(lid: string): LessonSession | null {
  try {
    const all = JSON.parse(localStorage.getItem(SESSION_KEY) || '{}')
    const s = all[lid]
    if (s && typeof s.hearts === 'number') return { hearts: s.hearts, correct: s.correct || 0, answers: s.answers || {}, start: s.start || Date.now() }
  } catch { /* 무시 */ }
  return null
}

/** 저장 — s가 null이면 그 과의 기록(고른 답 등)을 지움 */
export function saveSession(lid: string, s: LessonSession | null) {
  try {
    const all = JSON.parse(localStorage.getItem(SESSION_KEY) || '{}')
    if (s) all[lid] = s
    else delete all[lid]
    localStorage.setItem(SESSION_KEY, JSON.stringify(all))
  } catch { /* 무시 */ }
}
