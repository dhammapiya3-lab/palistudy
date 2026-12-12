// 단순 화면 알림 글 — 화면 아래 띠에 보이고 낭독기가 읽음(role=status)
// 새 화면을 열 때는 아직 띄우지 않은 알림을 취소해 늦게 읽히지 않게 함(cancelToast)

let toastTimer = 0

/** 알림 글(낭독기가 읽음) — 화면 아래 띠에도 보임 */
export function toast(msg: string): void {
  const t = document.getElementById('s-toast')
  if (!t) return
  t.textContent = ''
  window.clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => { t.textContent = msg }, 30)
}

/** 아직 띄우지 않은 알림 취소 + 지난 알림 지움 */
export function clearToast(cancelPending: boolean): void {
  if (cancelPending) window.clearTimeout(toastTimer)
  const t = document.getElementById('s-toast')
  if (t) t.textContent = ''
}
