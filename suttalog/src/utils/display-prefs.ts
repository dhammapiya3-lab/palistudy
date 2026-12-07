// 화면 표시 설정 — 해설 글자 크기(suttalog-note-size, 2026-12-08 '큰 글씨' 켜기/끄기 대신).
// <html>의 --note-n 을 바꾸면 index.css가 한국어 뜻·설명·해설 글자(text-xs/sm/base, --fs-body·--fs-note)를 함께 바꿈.
import { readNoteSize, saveNoteSize, applyNoteSize } from '../shared/note-size'

const NOTE_KEY = 'suttalog-note-size'          // 숫자(px) — suttalog- 로 시작해서 동기화에 자동으로 실림
const LEGACY_LARGE_KEY = 'suttalog-large-text' // 예전 '큰 글씨' 기록 — 새 기록이 없을 때만 이어받음

/** 저장된 해설 글자 크기 */
export function getNoteSize(): number {
  return readNoteSize(NOTE_KEY, LEGACY_LARGE_KEY)
}

/** 해설 글자 크기 저장 + 적용 */
export function setNoteSize(px: number): number {
  return saveNoteSize(NOTE_KEY, px)
}

/** 빠알리 글자 크기 기본값(px, 보통 화면 16px 기준) — 운영자 결정(2026-12-08) 13 (예전 15) */
export const DEFAULT_PALI_SIZE = 13

export function applySavedDisplayPrefs(): void {
  applyNoteSize(getNoteSize())
}
