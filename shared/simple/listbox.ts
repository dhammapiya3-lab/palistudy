// 단순 화면(시각장애인용) — 목록 하나(listbox)로 모든 화면을 그림
// 법보시 도서관 단순 화면과 같은 방식: ↑↓ 고르기 · Enter 열기 · Backspace 위로 · Home/End · PageUp/Down · 글자 키
// 모든 목록 맨 위에 '▲ 위로, 한 단계 위: …'(첫 화면 빼고). 보이는 글은 그대로, 낭독기에는 aria-label로 읽을 글을 줌.
// 화면 경로(몇 번째 줄을 열어 왔는지)를 브라우저 기록(history.state)에 적어, 새로 고침해도 그 화면으로 되돌아감(replay).
import { clearToast, toast } from './toast'
import { drawForm } from './form'
import type { Mark, Sound, View } from './types'

export { toast }

export type { Line, Mark, Sound, View } from './types'

/** 화면 하나 — path: 첫 화면부터 몇 번째 줄을 열어 왔는지 */
type Frame = { make: () => View; sel: number; title: string; vtitle: string; path: number[] }

const stack: Frame[] = []
let cur: View | null = null
let sel = 0
/** 새로 고침 뒤 화면을 되살리는 중 — 브라우저 기록을 새로 쌓지 않음(예전 기록이 그대로 있으므로) */
let replaying = false
/** 마지막으로 실행한 줄(어느 화면의 몇 번째) — open이 경로에 적음 */
let pendingSel = -1
let pendingDepth = 0

export function esc(s: string): string {
  return s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!))
}

/** 새 화면 열기 — 첫 화면이 아니면 맨 위에 '▲ 위로' 줄을 붙임 */
export function open(make: () => View): void {
  const parent = stack[stack.length - 1]
  if (parent) parent.sel = sel
  const via = pendingDepth === stack.length ? pendingSel : -1
  pendingDepth = 0
  const path = parent ? [...parent.path, via] : []
  stack.push({ make, sel: -1, title: '', vtitle: '', path })
  if (stack.length > 1 && !replaying) history.pushState({ sdepth: stack.length, spath: path }, '')
  draw(true, true)
}

/** 지금 화면을 다시 그림(설정을 바꾼 뒤 등) — 고른 줄은 그대로 */
export function refresh(keepSel = true): void {
  if (stack.length) stack[stack.length - 1].sel = keepSel ? sel : -1
  draw(true)
}

/** 위로(Backspace·▲ 위로·브라우저 뒤로) */
export function up(): void {
  if (stack.length > 1) history.back()
}

let afterPop: (() => void) | null = null
/** n단계 위로 — then: 그 화면을 그린 뒤 할 일(알림은 여기서 — 새 화면이 지난 알림을 지우므로) */
export function back(n: number, then?: () => void): void {
  const k = Math.min(n, stack.length - 1)
  if (k <= 0) { then?.(); return }
  afterPop = then ?? null
  history.go(-k)
}

/** 첫 화면으로(Alt+Shift+M) — 브라우저 기록도 첫 화면 자리로 되돌림 */
export function home(then?: () => void): void { back(stack.length - 1, then) }

/** 지금 화면의 i번째 줄을 골라 실행(단축키로 첫 화면의 줄을 열 때 — 경로에도 그 줄로 적힘) */
export function openLine(i: number): void {
  pick(i, false)
  activate()
}

window.addEventListener('popstate', e => {
  const d = Math.max(1, Number((e.state as { sdepth?: number } | null)?.sdepth) || 1)
  if (d >= stack.length) return // 앞으로 가기 등 — 되살릴 수 없는 화면은 그대로
  while (stack.length > d) stack.pop()
  draw(true, true)
  const f = afterPop
  afterPop = null
  f?.()
})

/** 새로 고침 전에 보던 화면 경로(브라우저 기록에 적어 둔 것) */
export function savedPath(): number[] {
  const p = (history.state as { spath?: unknown } | null)?.spath
  return Array.isArray(p) ? p.filter((n): n is number => Number.isInteger(n)) : []
}

/** 경로대로 줄을 다시 열어 그 화면으로 — 과 자료를 받는 동안은 기다림(한 단계 5초까지) */
export async function replay(path: number[]): Promise<void> {
  replaying = true
  try {
    for (const i of path) {
      const n = stack.length
      if (!cur || i < 0 || i >= cur.lines.length) break
      pick(i, false)
      activate()
      for (let t = 0; t < 100 && stack.length === n; t++) await new Promise(r => setTimeout(r, 50))
      if (stack.length === n) break
    }
  } finally { replaying = false }
  // 끝까지 못 갔으면 남은 브라우저 기록을 지금 화면 자리로 되돌림(뒤로 가기가 헛돌지 않게)
  const want = path.length + 1
  if (stack.length < want) history.go(stack.length - want)
  pick(sel, true)
}

export function current(): View | null { return cur }

/** 지금 고른 줄의 소리, 없으면 화면의 소리 */
export function currentSound(): Sound | undefined {
  return cur?.lines[sel]?.item ?? cur?.item
}

/** 지금 고른 줄의 책갈피 자리, 없으면 화면의 것 */
export function currentMark(): Mark | undefined {
  return cur?.lines[sel]?.mark ?? cur?.mark
}

/** 지금 위치(Alt+Shift+K) — 지나온 화면 제목과 고른 줄 */
export function whereText(): string {
  const n = cur?.lines.length ?? 0
  const l = cur?.lines[sel]
  return `지금 위치: ${stack.map(f => f.title).join(', ')}. ${n}줄 가운데 ${sel + 1}번째 줄${l ? `, ${l.label}` : ''}`
}

function draw(focus: boolean, newScreen = false): void {
  const f = stack[stack.length - 1]
  const v = f.make()
  f.title = v.titleSr ?? v.title
  f.vtitle = v.title
  const parent = stack[stack.length - 2]
  if (parent) {
    v.lines = [{
      label: `▲ 위로, 한 단계 위: ${parent.title}`, act: up, cls: 'up',
      html: `▲ 위로 <span class="s-upto">· 한 단계 위: ${esc(parent.vtitle)}</span>`,
    }, ...v.lines]
  }
  cur = v
  // 새 화면을 열 때는 아직 띄우지 않은 알림(과를 불러오는 중…)도 취소 — 같은 화면을 다시 그릴 때는 그대로('녹음했습니다' 뒤)
  clearToast(newScreen)
  const first = parent ? 1 : 0
  sel = f.sel >= 0 && f.sel < v.lines.length ? f.sel : Math.min((v.start ?? 0) + first, v.lines.length - 1)
  const h1 = document.getElementById('s-title')!
  h1.textContent = v.title
  if (v.titleSr) h1.setAttribute('aria-label', v.titleSr); else h1.removeAttribute('aria-label')
  const sub = document.getElementById('s-sub')!
  sub.textContent = v.sub ?? ''
  sub.hidden = !v.sub
  const ul = document.getElementById('s-list')!
  ul.innerHTML = v.lines.map((l, i) =>
    `<li role="option" id="s-o${i}" tabindex="-1" aria-label="${esc(l.label)}${l.folder ? ', 하위 목록' : ''}"` +
    `${l.cls ? ` class="${l.cls}"` : ''}>${l.html ?? esc(l.label)}</li>`).join('')
  ul.querySelectorAll('li').forEach((li, i) => {
    li.addEventListener('click', () => { pick(i, true); activate() })
  })
  drawForm(v.form, focus)
  // 커서가 입력 칸에 있으면(로그인 칸·쓰는 중인 찾기 칸) 그대로, 아니면 고른 줄로
  pick(sel, focus && !document.activeElement?.closest('#s-form'))
}

export function pick(i: number, focus: boolean): void {
  const items = document.getElementById('s-list')!.querySelectorAll<HTMLLIElement>('li')
  if (!items.length) return
  sel = Math.max(0, Math.min(i, items.length - 1))
  items.forEach((li, k) => {
    // 고른 줄에만 aria-selected — 다른 줄에 '선택 안 됨'을 읽히지 않게
    if (k === sel) { li.setAttribute('aria-selected', 'true'); li.tabIndex = 0 }
    else { li.removeAttribute('aria-selected'); li.tabIndex = -1 }
  })
  if (focus) items[sel].focus()
  items[sel].scrollIntoView({ block: 'nearest' })
}

/** 고른 줄 실행 — 그 줄이 새 화면을 열면(과 자료를 받은 뒤라도) 경로에 이 줄 번호를 적음 */
export function activate(): void {
  pendingSel = sel
  pendingDepth = stack.length
  cur?.lines[sel]?.act?.()
}

/** 지금 화면을 같은 목록의 이웃 화면으로 바꿈(Alt+Shift+← →) — 브라우저 기록은 늘리지 않고 경로의 마지막 줄 번호만 바꿈 */
export function swapTo(make: () => View, parentLine: number): void {
  const f = stack[stack.length - 1]
  if (!f || stack.length < 2) return
  f.make = make
  f.sel = -1
  f.path = [...f.path.slice(0, -1), parentLine]
  const parent = stack[stack.length - 2]
  parent.sel = parentLine
  history.replaceState({ sdepth: stack.length, spath: f.path }, '')
  draw(true, true)
}

/** 줄이 아니라 단축키로 여는 화면 — 경로에 -1(되살릴 때 여기서 멈춤) */
export function openFromKey(make: () => View): void {
  pendingDepth = 0
  open(make)
}

export const selIndex = (): number => sel
export const depth = (): number => stack.length

