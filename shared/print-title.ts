// PDF로 저장할 때 기본 파일 이름 = 문서 제목(document.title). 인쇄하는 동안만 제목을 바꿨다가 되돌림.
// 두 앱 공용(2026-12-08 운영자 요청: 파일 이름을 경전 이름으로)

/** 파일 이름에 쓸 수 없는 글자를 뺌 */
const safe = (s: string) => s.replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim()

/** 제목을 바꾸고 인쇄 창을 엶. 인쇄 창이 닫히면 원래 제목으로 */
export function printWithTitle(title: string) {
  const old = document.title
  const restore = () => { document.title = old; window.removeEventListener('afterprint', restore) }
  window.addEventListener('afterprint', restore)
  document.title = safe(title) || old
  window.print()
  // afterprint를 안 보내는 브라우저 대비: 잠시 뒤에도 되돌림(인쇄 창이 떠 있는 동안은 멈춰 있음)
  window.setTimeout(restore, 1000)
}
