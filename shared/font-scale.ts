// 화면 전체 글씨 크기 — 두 앱(빠알리 프라이머·경전으로 배우기) 공용 단계표
// <html>의 font-size를 바꾸면 rem으로 된 글자·간격이 앱 전체에서 함께 커짐.
// 2026-12: 운영자 결정으로 전체를 키움 — 기본('크게')이 예전 프라이머 '매우 크게'(21px).

/** 크기 단계 (px). key는 저장된 기록 이름이라 바꾸지 않음 */
export const FONT_SIZES = [
  { key: 'small', label: '작게', px: 17 },
  { key: 'medium', label: '보통', px: 19 },
  { key: 'large', label: '크게', px: 21 },
  { key: 'xlarge', label: '매우 크게', px: 23 },
] as const

export type FontSizeKey = typeof FONT_SIZES[number]['key']

/** 처음 쓰는 사람의 크기 */
export const DEFAULT_FONT_KEY: FontSizeKey = 'large'

/** 단계 이름 → px (모르는 이름이면 기본 크기) */
export function fontPx(key: string | null | undefined): number {
  const found = FONT_SIZES.find(s => s.key === key) ?? FONT_SIZES.find(s => s.key === DEFAULT_FONT_KEY)
  return found ? found.px : 21
}

/** 저장된 단계 읽기 */
export function readFontKey(storageKey: string): FontSizeKey {
  try {
    const saved = localStorage.getItem(storageKey)
    if (saved && FONT_SIZES.some(s => s.key === saved)) return saved as FontSizeKey
  } catch { /* 저장소를 못 읽으면 기본 */ }
  return DEFAULT_FONT_KEY
}

/** 저장된 단계를 화면에 적용 */
export function applyFontKey(storageKey: string): void {
  document.documentElement.style.fontSize = `${fontPx(readFontKey(storageKey))}px`
}

/** 빠알리 글자 크기(설정 숫자 = 보통 화면 16px 기준)를 화면 크기에 맞춰 함께 커지게 rem으로 바꿈 */
export function paliSizeCss(px: number): string {
  return `${px / 16}rem`
}
