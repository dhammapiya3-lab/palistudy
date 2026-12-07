// 글씨 크기 조절 — html font-size로 앱 전체 스케일
// Tailwind rem 기반이므로 html font-size 변경 시 전체 반영
// 단계표는 두 앱 공용(shared/font-scale.ts)

import { FONT_SIZES, readFontKey, applyFontKey, paliSizeCss, type FontSizeKey } from '../shared/font-scale'

export { FONT_SIZES, type FontSizeKey }

const STORAGE_KEY = 'pali-primer-fontsize'

/** 저장된 크기 키 읽기 */
export function getSavedFontSize(): FontSizeKey {
  return readFontKey(STORAGE_KEY)
}

/** 크기 저장 + 적용 */
export function setFontSize(key: FontSizeKey) {
  localStorage.setItem(STORAGE_KEY, key)
  applyFontSize()
}

/** html font-size에 적용 */
export function applyFontSize() {
  applyFontKey(STORAGE_KEY)
  applyTextPrefs()
}

// ── 큰 글씨 · 빠알리 글자 크기 (경전으로 배우기 설정과 똑같이, 2026-12-07) ──
// 운영자 결정: 처음 쓰는 사람은 '큰 글씨' 켜짐, 빠알리 글자 13px(보통 화면 16px 기준)이 기본(2026-12-08, 예전 15px).
const LARGE_KEY = 'primer-large-text'   // 'true' | 'false' (없으면 켜짐)
const PALI_KEY = 'primer-pali-size'     // 숫자(px)
export const DEFAULT_PALI_SIZE = 13
export const PALI_MIN = 12
export const PALI_MAX = 24

/** 큰 글씨가 켜져 있는지 */
export function isLargeText(): boolean {
  try { return localStorage.getItem(LARGE_KEY) !== 'false' } catch { return true }
}

/** 큰 글씨 켜기/끄기 */
export function setLargeText(on: boolean) {
  try { localStorage.setItem(LARGE_KEY, on ? 'true' : 'false') } catch { /* 저장 못 해도 화면엔 적용 */ }
  document.documentElement.classList.toggle('large-text', on)
}

/** 저장된 빠알리 글자 크기 */
export function getPaliSize(): number {
  try {
    const n = parseFloat(localStorage.getItem(PALI_KEY) || '') || DEFAULT_PALI_SIZE
    return Math.max(PALI_MIN, Math.min(PALI_MAX, n))
  } catch { return DEFAULT_PALI_SIZE }
}

/** 빠알리 글자 크기 저장 + 적용 */
export function setPaliSize(px: number): number {
  const n = Math.max(PALI_MIN, Math.min(PALI_MAX, px))
  try { localStorage.setItem(PALI_KEY, String(n)) } catch { /* 저장 못 해도 화면엔 적용 */ }
  document.documentElement.style.setProperty('--pali-fontsize', paliSizeCss(n))
  return n
}

/** 앱 시작·동기화 뒤: 큰 글씨·빠알리 글자 크기 적용 */
export function applyTextPrefs() {
  document.documentElement.classList.toggle('large-text', isLargeText())
  document.documentElement.style.setProperty('--pali-fontsize', paliSizeCss(getPaliSize()))
}
