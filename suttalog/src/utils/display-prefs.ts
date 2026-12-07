// 화면 표시 설정 — 큰 글씨 모드(suttalog-large-text).
// <html class="large-text"> 를 붙이면 index.css가 글자 크기 변수를 키움:
//   Tailwind text-xs/text-sm/text-base 와 --fs-body(본문)·--fs-note(해설) 가 함께 커짐.
export function applyLargeText(on: boolean): void {
  document.documentElement.classList.toggle('large-text', on)
}

/** 큰 글씨가 켜져 있는지 — 운영자 결정(2026-12-07): 처음 쓰는 사람은 켜진 상태가 기본('false'로 끈 사람만 꺼짐) */
export function isLargeTextOn(): boolean {
  try { return localStorage.getItem('suttalog-large-text') !== 'false' } catch { return true }
}

/** 빠알리 글자 크기 기본값(px, 보통 화면 16px 기준) — 운영자 결정(2026-12-08) 13 (예전 15) */
export const DEFAULT_PALI_SIZE = 13

export function applySavedDisplayPrefs(): void {
  applyLargeText(isLargeTextOn())
}
