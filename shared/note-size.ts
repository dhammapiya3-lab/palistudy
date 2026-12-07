// 한글 글자 크기 — 두 앱 공용 (2026-12-08 운영자 결정: '큰 글씨' 켜기/끄기 대신 px로 조절)
// 한국어 뜻·설명·해설 글자(Tailwind text-xs·text-sm·text-base, 경전 앱 --fs-body·--fs-note)의 크기를
// <html>의 --note-n(숫자, 보통 화면 16px 기준의 text-sm 크기) 하나로 정함. 계산은 두 앱 index.css.
// 화면 글씨 크기(font-scale.ts)를 바꾸면 이 글자들도 함께 커짐(rem).

/** 기본 16 = 예전 '큰 글씨' 켜짐과 같은 크기, 15 = 예전 꺼짐 */
export const NOTE_DEFAULT = 16
export const NOTE_MIN = 13
export const NOTE_MAX = 24

/** 저장된 한글 글자 크기 — 새 기록이 없으면 예전 '큰 글씨' 기록('false'면 15)을 이어받음 */
export function readNoteSize(key: string, legacyLargeKey: string): number {
  try {
    const n = Number(localStorage.getItem(key))
    if (n > 0) return Math.max(NOTE_MIN, Math.min(NOTE_MAX, n))
    if (localStorage.getItem(legacyLargeKey) === 'false') return 15
  } catch { /* 저장소를 못 읽으면 기본 */ }
  return NOTE_DEFAULT
}

/** 화면에 적용 */
export function applyNoteSize(n: number): void {
  document.documentElement.style.setProperty('--note-n', String(n))
}

/** 저장 + 적용, 범위 안으로 맞춘 값을 돌려줌 */
export function saveNoteSize(key: string, n: number): number {
  const v = Math.max(NOTE_MIN, Math.min(NOTE_MAX, Math.round(n)))
  try { localStorage.setItem(key, String(v)) } catch { /* 저장 못 해도 화면엔 적용 */ }
  applyNoteSize(v)
  return v
}
