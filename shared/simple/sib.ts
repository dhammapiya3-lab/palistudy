// 앞·다음 구절이나 낱말로(Alt+Shift+← →) — 같은 목록에서 연 화면을 이웃 화면으로 바꿈(2026-12-14 이용자 의견: 대념처경처럼 구절이 많을 때)
import type { View } from './types'
import { current, swapTo, toast } from './listbox'

/** n개 가운데 j번째 화면의 앞·다음 — mk(j): j번째 화면, first: 부모 목록에서 첫 항목의 줄 번호(▲ 위로 줄 포함) */
export function sibOf(n: number, j: number, mk: (j: number) => () => View, first: number): View['sib'] {
  const go = (k: number) => () => {
    swapTo(mk(k), first + k)
    const v = current()
    toast(`${v?.titleSr ?? v?.title ?? ''}, ${n}개 가운데 ${k + 1}번째`)
  }
  return { prev: j > 0 ? go(j - 1) : undefined, next: j < n - 1 ? go(j + 1) : undefined }
}

/** Alt+Shift+← → 처리 — 이웃이 없으면 알림 */
export function stepSib(d: 1 | -1): void {
  const s = current()?.sib
  if (!s) { toast('앞뒤로 옮길 구절이나 낱말이 없는 화면입니다. 구절이나 낱말 화면에서 쓰세요.'); return }
  const f = d > 0 ? s.next : s.prev
  if (f) f(); else toast(d > 0 ? '마지막입니다.' : '처음입니다.')
}
