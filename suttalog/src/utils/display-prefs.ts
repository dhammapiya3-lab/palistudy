// 화면 표시 설정 — 한글 글자 크기(suttalog-note-size, 2026-12-08 '큰 글씨' 켜기/끄기 대신).
// <html>의 --note-n 을 바꾸면 index.css가 한국어 뜻·설명·해설 글자(text-xs/sm/base, --fs-body·--fs-note)를 함께 바꿈.
import { readNoteSize, saveNoteSize, applyNoteSize } from '../shared/note-size'
import { paliSizeCss } from '../shared/font-scale'

const NOTE_KEY = 'suttalog-note-size'          // 숫자(px) — suttalog- 로 시작해서 동기화에 자동으로 실림
const LEGACY_LARGE_KEY = 'suttalog-large-text' // 예전 '큰 글씨' 기록 — 새 기록이 없을 때만 이어받음

/** 저장된 한글 글자 크기 */
export function getNoteSize(): number {
  return readNoteSize(NOTE_KEY, LEGACY_LARGE_KEY)
}

/** 한글 글자 크기 저장 + 적용 */
export function setNoteSize(px: number): number {
  return saveNoteSize(NOTE_KEY, px)
}

/** 빠알리 글자 크기 기본값(px, 보통 화면 16px 기준) — 운영자 결정(2026-12-08) 16 (예전 13·15) */
export const DEFAULT_PALI_SIZE = 16

export const PALI_MIN = 12
export const PALI_MAX = 24
const PALI_KEY = 'suttalog-fontsize' // 숫자(px) — 설정 화면과 같은 기록

/** 저장된 빠알리 글자 크기 */
export function getPaliSize(): number {
  try {
    const n = Number(localStorage.getItem(PALI_KEY)) || DEFAULT_PALI_SIZE
    return Math.max(PALI_MIN, Math.min(PALI_MAX, n))
  } catch { return DEFAULT_PALI_SIZE }
}

/** 빠알리 글자 크기 저장 + 적용 */
export function setPaliSize(px: number): number {
  const n = Math.max(PALI_MIN, Math.min(PALI_MAX, Math.round(px)))
  try { localStorage.setItem(PALI_KEY, String(n)) } catch { /* 저장 못 해도 화면엔 적용 */ }
  document.documentElement.style.setProperty('--pali-fontsize', paliSizeCss(n))
  return n
}

export function applySavedDisplayPrefs(): void {
  applyNoteSize(getNoteSize())
}
