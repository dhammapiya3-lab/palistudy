/**
 * 새로 펼친 상자(문법 더 보기·뜻 깊이 이해하기 등)가 아래 '이전/다음' 막대에
 * 가려 안 보이면, 상자가 막대 위로 올라오도록 화면을 살짝 내려 준다.
 * 상자 윗부분(누른 단추 포함)이 위쪽 머리말 밑으로 사라지지는 않게 한다.
 */
export function revealAboveBar(el: HTMLElement | null, barH: number) {
  if (!el) return
  const rect = el.getBoundingClientRect()
  const limit = window.innerHeight - barH - 12 // 막대 바로 위 선
  if (rect.bottom <= limit) return // 이미 다 보임
  const headerBottom = document.querySelector('header')?.getBoundingClientRect().bottom ?? 0
  // 펼친 상자 위의 단추(약 48px)까지는 보이도록 남겨 둠
  const maxUp = Math.max(0, rect.top - (headerBottom + 8 + 48))
  const delta = Math.min(rect.bottom - limit, maxUp)
  if (delta <= 0) return
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  window.scrollBy({ top: delta, behavior: reduce ? 'auto' : 'smooth' })
}
