// 화면 전체 글씨 크기 — 두 앱(빠알리 프라이머·경전으로 배우기) 공용 단계표
// <html>의 font-size를 바꾸면 rem으로 된 글자·간격이 앱 전체에서 함께 커짐.
// 2026-12: 운영자 결정으로 전체를 키움. 2026-12-08: 처음 쓰는 사람의 기본을 '매우 크게'(23px)로.

/** 크기 단계 (px). key는 저장된 기록 이름이라 바꾸지 않음 */
export const FONT_SIZES = [
  { key: 'small', label: '작게', px: 17 },
  { key: 'medium', label: '보통', px: 19 },
  { key: 'large', label: '크게', px: 21 },
  { key: 'xlarge', label: '매우 크게', px: 23 },
  // 2026-12-08 더 큰 단계 추가
  { key: 'xxlarge', label: '아주 크게', px: 26 },
  { key: 'xxxlarge', label: '가장 크게', px: 29 },
] as const

export type FontSizeKey = typeof FONT_SIZES[number]['key']

/** 처음 쓰는 사람의 크기 */
export const DEFAULT_FONT_KEY: FontSizeKey = 'xlarge'

/** 단계 이름 → px (모르는 이름이면 기본 크기) */
export function fontPx(key: string | null | undefined): number {
  const found = FONT_SIZES.find(s => s.key === key) ?? FONT_SIZES.find(s => s.key === DEFAULT_FONT_KEY)
  return found ? found.px : 23
}

/** 저장된 단계 읽기 */
export function readFontKey(storageKey: string): FontSizeKey {
  try {
    const saved = localStorage.getItem(storageKey)
    if (saved && FONT_SIZES.some(s => s.key === saved)) return saved as FontSizeKey
  } catch { /* 저장소를 못 읽으면 기본 */ }
  return DEFAULT_FONT_KEY
}

/** 머리줄(단추 줄)이 커질 수 있는 최대 화면 글씨 크기 */
const HEADER_MAX_PX = 23

/** 저장된 단계를 화면에 적용 */
export function applyFontKey(storageKey: string): void {
  const px = fontPx(readFontKey(storageKey))
  const el = document.documentElement
  el.style.fontSize = `${px}px`
  // 학습 화면 머리줄은 '매우 크게'(23px)보다 커지지 않게 줄임 — 단추가 화면 밖으로 밀려나지 않도록
  el.style.setProperty('--hdr-zoom', String(Math.min(1, HEADER_MAX_PX / px)))
}

/** 머리줄에 붙이는 style — 큰 글씨 단계에서 단추 줄만 '매우 크게' 크기로 유지 */
export const HEADER_ZOOM_STYLE = { zoom: 'var(--hdr-zoom, 1)' } as const

/** 빠알리 글자 크기(설정 숫자 = 보통 화면 16px 기준)를 화면 크기에 맞춰 함께 커지게 rem으로 바꿈 */
export function paliSizeCss(px: number): string {
  return `${px / 16}rem`
}
