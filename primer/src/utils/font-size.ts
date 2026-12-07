// 글씨 크기 조절 — html font-size로 앱 전체 스케일
// Tailwind rem 기반이므로 html font-size 변경 시 전체 반영
// 단계표는 두 앱 공용(shared/font-scale.ts)

import { FONT_SIZES, readFontKey, applyFontKey, type FontSizeKey } from '../shared/font-scale'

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
}
