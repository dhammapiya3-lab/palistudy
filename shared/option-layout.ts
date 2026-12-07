// 문제 보기 배치 — 두 앱(빠알리 프라이머·경전으로 배우기)이 같이 씀
// 보기가 모두 짧으면(예: '진리', '만족') 두 개씩 나란히 놓아 스크롤 없이 한눈에 보이게 한다.
// 긴 보기가 하나라도 섞이면 지금처럼 한 줄에 하나씩.

/** 나란히 놓아도 되는 보기 한 개의 최대 글자 수 */
export const SHORT_OPTION_MAX = 10

/** 보기가 모두 짧고 개수가 짝수(2·4개)면 true → 2칸 배치 */
export function twoColumnOptions(opts: string[]): boolean {
  if (opts.length < 2 || opts.length % 2 !== 0) return false
  return opts.every(o => [...o.trim()].length <= SHORT_OPTION_MAX)
}

// ── 아래 안내 문구('보기를 하나 고른 뒤 확인을 눌러 주세요')는 처음 몇 번만 ──
const HINT_KEY = 'palistudy-quiz-hint-seen'
/** 몇 번 보여 준 뒤 숨길지 */
export const HINT_TIMES = 3

/** 아직 안내 문구를 보여 줄 때인가 */
export function shouldShowQuizHint(): boolean {
  try { return Number(localStorage.getItem(HINT_KEY) || 0) < HINT_TIMES } catch { return true }
}

/** 문제를 한 번 확인했을 때 부름 — 횟수를 하나 올림 */
export function countQuizHint(): void {
  try { localStorage.setItem(HINT_KEY, String(Number(localStorage.getItem(HINT_KEY) || 0) + 1)) } catch { /* 무시 */ }
}
