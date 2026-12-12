// 화면 방식(단순·일반) 기억 — 일반 화면 '단순' 링크와 단순 화면 '일반' 링크가 함께 씀
// 고른 모드는 이 기기에만 기억. 주소를 열기만 해서는 바꾸지 않음(법보시 도서관과 같은 방식)
const K_UI = 'palistudy-ui'

export const simpleBase = (): string => import.meta.env.BASE_URL || '/'

const K_ASKED = 'palistudy-ui-asked'

/** 처음 온 기기에 단순 화면을 한 번 알릴지 — 화면 방식을 고른 적도, 알린 적도 없을 때만. 부르면 '알림'으로 적음 */
export function shouldAskSimple(): boolean {
  try {
    if (localStorage.getItem(K_UI) || localStorage.getItem(K_ASKED)) return false
    localStorage.setItem(K_ASKED, '1')
    return true
  } catch { return false }
}

/** '단순'을 누름 → 다음에도 단순 화면 */
export function goSimple(): void {
  try { localStorage.setItem(K_UI, 'simple') } catch { /* 기억 못 해도 이동은 함 */ }
}

/** 앱 시작 때 부름 — 단순 화면을 고른 기기가 앱 첫 화면을 새로 열면 단순 화면으로.
 *  단순 화면에서 '일반'을 눌러 온 경우와 앱 안 주소(과 화면 등)는 그대로 둠(두 모드가 섞이지 않게) */
export function simpleRedirect(): boolean {
  try {
    if (localStorage.getItem(K_UI) !== 'simple') return false
    if (document.referrer.includes('/simple/')) return false
    if (location.hash && location.hash !== '#/') return false
    // 경전으로 배우기는 주소 경로로 화면을 나눔 — 앱 첫 주소(/suttalog/)일 때만, 새로고침 복원(?p=)은 그대로
    const base = simpleBase()
    if (location.pathname !== base && location.pathname !== `${base}index.html`) return false
    if (new URLSearchParams(location.search).has('p')) return false
    location.replace(`${simpleBase()}simple/`)
    return true
  } catch { return false }
}
