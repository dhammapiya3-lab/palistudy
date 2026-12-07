// 긴 빠알리 낱말이 카드 폭을 넘으면 글씨를 줄여 한 줄에 다 보이게 함(낱말 중간에서 끊기지 않게).
// 짧은 낱말은 원래 크기(base) 그대로. 폭은 앱 화면 폭(--app-max, 휴대폰은 화면 폭)에서 여백을 뺀 값으로 어림.
// 쓰는 법: style={{ fontSize: fitWordSize(낱말, 'var(--text-3xl)') }}

/** 굵은 Noto Serif 글자 한 자의 평균 폭(글자 크기의 비율) — 넉넉히 잡음 */
const CHAR_EM = 0.62

export function fitWordSize(text: string, base: string): string {
  // 띄어쓰기로 나뉜 구절은 가장 긴 낱말만 한 줄에 들어가면 됨
  const longest = Math.max(1, ...String(text || '').split(/\s+/).map(w => [...w].length))
  const k = (longest * CHAR_EM).toFixed(2)
  return `min(${base}, calc((min(100vw, var(--app-max, 100vw)) - 5.5rem) / ${k}))`
}
