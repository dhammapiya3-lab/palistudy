// 글씨 크기 조절 — html font-size로 앱 전체 스케일
// Tailwind rem 기반이므로 html font-size 변경 시 전체 반영
// 단계표는 두 앱 공용(shared/font-scale.ts)

import { FONT_SIZES, readFontKey, applyFontKey, paliSizeCss, type FontSizeKey } from '../shared/font-scale'
import { readNoteSize, saveNoteSize, applyNoteSize } from '../shared/note-size'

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

// ── 한글 글자 크기 · 빠알리 글자 크기 (경전으로 배우기 설정과 똑같이) ──
// 2026-12-08 운영자 결정: '큰 글씨' 켜기/끄기 대신 '한글 글자 크기'를 px로 조절(기본 16 = 예전 큰 글씨 켜짐).
// 빠알리 글자 16px(보통 화면 16px 기준)이 기본(2026-12-08 운영자 결정, 예전 13px·15px).
const NOTE_KEY = 'primer-note-size'      // 숫자(px)
const LEGACY_LARGE_KEY = 'primer-large-text' // 예전 '큰 글씨' 기록 — 새 기록이 없을 때만 이어받음
const PALI_KEY = 'primer-pali-size'     // 숫자(px)
export const DEFAULT_PALI_SIZE = 16
export const PALI_MIN = 12
export const PALI_MAX = 24

/** 저장된 한글 글자 크기 */
export function getNoteSize(): number {
  return readNoteSize(NOTE_KEY, LEGACY_LARGE_KEY)
}

/** 한글 글자 크기 저장 + 적용 */
export function setNoteSize(px: number): number {
  return saveNoteSize(NOTE_KEY, px)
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

/** 앱 시작·동기화 뒤: 한글 글자 크기·빠알리 글자 크기 적용 */
export function applyTextPrefs() {
  applyNoteSize(getNoteSize())
  document.documentElement.style.setProperty('--pali-fontsize', paliSizeCss(getPaliSize()))
}
