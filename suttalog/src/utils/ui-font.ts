// 화면 전체 글씨 크기(작게·보통·크게·매우 크게) — 빠알리 프라이머와 같은 단계표(shared/font-scale.ts)
// 저장 키 'suttalog-uisize' (suttalog- 로 시작해서 동기화에 자동으로 실림)
import { applyFontKey, readFontKey, paliSizeCss, type FontSizeKey } from '../shared/font-scale'

const KEY = 'suttalog-uisize'

export function getUiFont(): FontSizeKey {
  return readFontKey(KEY)
}

export function setUiFont(key: FontSizeKey): void {
  try { localStorage.setItem(KEY, key) } catch { /* 저장 못 해도 화면엔 적용 */ }
  applyFontKey(KEY)
}

/** 앱 시작·동기화 뒤: 화면 글씨 크기 + 빠알리 글자 크기 적용 */
export function applySavedFonts(): void {
  try {
    applyFontKey(KEY)
    const pali = Number(localStorage.getItem('suttalog-fontsize'))
    if (pali > 0) document.documentElement.style.setProperty('--pali-fontsize', paliSizeCss(pali))
  } catch { /* 기본 크기 그대로 */ }
}
