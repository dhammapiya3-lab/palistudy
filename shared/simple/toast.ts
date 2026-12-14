// 단순 화면 알림 글 — 화면 아래 띠에 보이고 낭독기가 읽음(role=status)
// 새 화면을 열 때는 아직 띄우지 않은 알림을 취소해 늦게 읽히지 않게 함(cancelToast)
// Alt+Shift 단축키로 낸 알림은 기기 목소리로도 읽어 줌(sayKey) — 법보시 도서관 단순 화면과 같은 방식(2026-12-14 이용자 시험 뒤)

let toastTimer = 0
/** 단축키를 처리하는 동안(withKey) 낸 알림은 기기 목소리로도 */
let keyMode = false

/** 알림 글(낭독기가 읽음) — 화면 아래 띠에도 보임 */
export function toast(msg: string): void {
  if (keyMode && keySayOn()) speakKo(msg)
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

// ── 단축키 소리 알림 — 설정 '단축키를 누르면 소리로도 알려 주기'(처음엔 켬, 두 앱·대문 같은 기록)
const K_KEYSAY = 'palistudy-simple-keysay'
export function keySayOn(): boolean {
  try { return localStorage.getItem(K_KEYSAY) !== '0' } catch { return true }
}
export function setKeySay(on: boolean): void {
  try { if (on) localStorage.removeItem(K_KEYSAY); else localStorage.setItem(K_KEYSAY, '0') } catch { /* 이번에만 */ }
}

/** 기기 목소리(한국어)로 읽기 — 앞 말은 끊음 */
export function speakKo(msg: string): void {
  const ss = window.speechSynthesis
  if (!ss || !msg) return
  try {
    ss.cancel()
    const u = new SpeechSynthesisUtterance(msg)
    u.lang = 'ko-KR'
    const v = ss.getVoices().find(x => /^ko/i.test(x.lang))
    if (v) u.voice = v
    ss.speak(u)
  } catch { /* 목소리가 없는 기기 */ }
}

/** 단축키 하나를 처리 — 그 사이 낸 알림은 기기 목소리로도 읽음(듣기 단축키 P·T·Y·R은 녹음과 겹치므로 쓰지 않음) */
export function withKey(fn: () => void): void {
  keyMode = true
  try { fn() } finally { keyMode = false }
}
