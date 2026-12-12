// 단순 화면 보기 — 글자 크기(가− 가+, 80~200%)와 화면 색(Alt+Shift+V)
// 법보시 도서관 단순 화면과 같은 방식: 글자는 본문(.s-main)만 키우고 위쪽 줄·알림 띠는 그대로.
// 기록은 두 앱·대문 단순 화면이 함께 씀('palistudy-simple-zoom'·'palistudy-simple-theme' — portal/simple/look.js도 같은 규칙)
import { toast } from './toast'

const K_ZOOM = 'palistudy-simple-zoom'
const K_THEME = 'palistudy-simple-theme'
const K_OLD_SIZE = 'palistudy-simple-size' // 예전 3단계(크게·더 크게·아주 크게) — 처음 한 번 옮겨 적음
const BASE_PX = 28
export const ZOOMS = [80, 90, 100, 115, 130, 150, 175, 200]
export const THEMES = [
  { id: 'dark', name: '기본, 검은 바탕' },
  { id: 'light', name: '밝은 화면, 흰 바탕' },
  { id: 'mono', name: '흑백' },
  { id: 'hc', name: '고대비, 검은 바탕 노란 글씨' },
] as const

function get(k: string): string | null { try { return localStorage.getItem(k) } catch { return null } }
function put(k: string, v: string | null): void {
  try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v) } catch { /* 저장 못 해도 이번에는 씀 */ }
}

export function zoomNow(): number {
  const v = Number(get(K_ZOOM))
  if (ZOOMS.includes(v)) return v
  const old = Number(get(K_OLD_SIZE))
  return old === 1 ? 130 : old === 2 ? 150 : 100
}

export function themeIdx(): number {
  const i = THEMES.findIndex(t => t.id === get(K_THEME))
  return i >= 0 ? i : 0
}

/** 지금 기록대로 글자 크기·화면 색을 그림 + 위쪽 줄 단추 이름 맞춤 */
export function applyLook(): void {
  const z = zoomNow()
  const root = document.documentElement
  root.style.setProperty('--sz', `${Math.round(BASE_PX * z) / 100}px`)
  root.dataset.stheme = THEMES[themeIdx()].id
  const zi = ZOOMS.indexOf(z)
  for (const [id, end] of [['s-zout', 0], ['s-zin', ZOOMS.length - 1]] as const) {
    const b = document.getElementById(id)
    if (!b) continue
    b.setAttribute('aria-disabled', String(zi === end))
    const now = b.querySelector('.s-now')
    if (now) now.textContent = `, 지금 ${z}퍼센트`
  }
}

/** 글자 크게(+1)·작게(-1) */
export function zoomStep(d: 1 | -1): void {
  const i = ZOOMS.indexOf(zoomNow())
  const j = i + d
  if (j < 0) { toast('가장 작은 글자입니다.'); return }
  if (j >= ZOOMS.length) { toast('가장 큰 글자입니다.'); return }
  put(K_ZOOM, ZOOMS[j] === 100 ? null : String(ZOOMS[j]))
  put(K_OLD_SIZE, null)
  applyLook()
  toast(`글자 ${ZOOMS[j]}퍼센트`)
}

/** 화면 색 다음으로(기본 → 밝은 화면 → 흑백 → 고대비) */
export function nextTheme(): void {
  const i = (themeIdx() + 1) % THEMES.length
  put(K_THEME, i ? THEMES[i].id : null)
  applyLook()
  toast(`화면: ${THEMES[i].name}`)
}

/** 위쪽 줄 단추(가− 가+) 연결 */
export function initLook(): void {
  applyLook()
  document.getElementById('s-zout')?.addEventListener('click', () => zoomStep(-1))
  document.getElementById('s-zin')?.addEventListener('click', () => zoomStep(1))
}
