// 단순 화면(시각장애인용) — 목록 하나(listbox)로 모든 화면을 그림
// 법보시 도서관 단순 화면과 같은 방식: ↑↓ 고르기 · Enter 열기 · Backspace 위로 · Home/End · 글자 키
// 모든 목록 맨 위에 '▲ 위로'(첫 화면 빼고). 보이는 글은 그대로, 낭독기에는 aria-label로 읽을 글을 줌.

/** 소리 낼 빠알리 글 — 단축키(다시 듣기·천천히·음절·철자)가 이것을 씀 */
export type Sound = { pali: string; ko?: string }

export type Line = {
  /** 낭독기가 읽을 글(이름) */
  label: string
  /** 화면에 보일 글(HTML) — 없으면 label을 그대로 보임 */
  html?: string
  /** Enter를 누르면 할 일 */
  act?: () => void
  /** 이 줄을 골랐을 때 단축키가 쓸 소리 */
  item?: Sound
  cls?: string
}

export type View = {
  title: string
  /** 낭독기가 읽을 제목(로마자·기호가 든 제목) — 없으면 title */
  titleSr?: string
  /** 제목 아래 작은 안내(화면에만 보이고 낭독기는 목록 이름으로 제목만 읽음) */
  sub?: string
  lines: Line[]
  /** 이 화면 전체의 소리(낱말 화면 등) */
  item?: Sound
  /** 처음 고를 줄 번호 */
  start?: number
  /** 숫자 키 1~9로 그 번째 보기로 옮김(확인 문제) — 보기 첫 줄의 번호 */
  numberFrom?: number
}

type Frame = { make: () => View; sel: number }

const stack: Frame[] = []
let cur: View | null = null
let sel = 0
const UP = '▲ 위로'

export function esc(s: string): string {
  return s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!))
}

/** 새 화면 열기 — 첫 화면이 아니면 맨 위에 '▲ 위로' 줄을 붙임 */
export function open(make: () => View): void {
  if (stack.length) stack[stack.length - 1].sel = sel
  stack.push({ make, sel: -1 })
  if (stack.length > 1) history.pushState({ depth: stack.length }, '')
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

window.addEventListener('popstate', () => {
  if (stack.length <= 1) return
  stack.pop()
  draw(true, true)
})

export function current(): View | null { return cur }

/** 지금 고른 줄의 소리, 없으면 화면의 소리 */
export function currentSound(): Sound | undefined {
  return cur?.lines[sel]?.item ?? cur?.item
}

function draw(focus: boolean, newScreen = false): void {
  const f = stack[stack.length - 1]
  const v = f.make()
  if (stack.length > 1) v.lines = [{ label: UP, act: up, cls: 'up' }, ...v.lines]
  cur = v
  // 지난 화면의 알림은 지움. 새 화면을 열 때는 아직 띄우지 않은 알림(과를 불러오는 중…)도 취소해 늦게 읽히지 않게
  // (같은 화면을 다시 그릴 때는 취소하지 않음 — '녹음했습니다' 뒤의 refresh 등)
  if (newScreen) window.clearTimeout(toastTimer)
  document.getElementById('s-toast')!.textContent = ''
  const first = stack.length > 1 ? 1 : 0
  sel = f.sel >= 0 && f.sel < v.lines.length ? f.sel : Math.min((v.start ?? 0) + first, v.lines.length - 1)
  const h1 = document.getElementById('s-title')!
  h1.textContent = v.title
  if (v.titleSr) h1.setAttribute('aria-label', v.titleSr); else h1.removeAttribute('aria-label')
  const sub = document.getElementById('s-sub')!
  sub.textContent = v.sub ?? ''
  sub.hidden = !v.sub
  const ul = document.getElementById('s-list')!
  ul.innerHTML = v.lines.map((l, i) =>
    `<li role="option" id="s-o${i}" tabindex="-1" aria-label="${esc(l.label)}"` +
    `${l.cls ? ` class="${l.cls}"` : ''}>${l.html ?? esc(l.label)}</li>`).join('')
  ul.querySelectorAll('li').forEach((li, i) => {
    li.addEventListener('click', () => { pick(i, true); activate() })
  })
  pick(sel, focus)
}

function pick(i: number, focus: boolean): void {
  const ul = document.getElementById('s-list')!
  const items = ul.querySelectorAll<HTMLLIElement>('li')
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

function activate(): void {
  cur?.lines[sel]?.act?.()
}

// 한글 첫소리(초성) — 글자 키로 줄 찾기
const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'
function initial(s: string): string {
  const c = s.replace(/^[^\p{L}\p{N}]+/u, '').charAt(0)
  const code = c.charCodeAt(0) - 0xac00
  return code >= 0 && code < 11172 ? CHO[Math.floor(code / 588)] : c.toLowerCase()
}

function onKey(e: KeyboardEvent): void {
  if (e.altKey || e.ctrlKey || e.metaKey) return
  const n = cur?.lines.length ?? 0
  const k = e.key
  if (k === 'ArrowDown') pick(sel + 1, true)
  else if (k === 'ArrowUp') pick(sel - 1, true)
  else if (k === 'Home') pick(0, true)
  else if (k === 'End') pick(n - 1, true)
  else if (k === ' ') {
    // Space: 소리가 있는 줄(낱말·문장)은 앱 녹음 듣기, 없는 줄은 Enter와 같음 — ↓로 뜻 듣고 Space로 소리 듣기
    const it = cur?.lines[sel]?.item
    if (it && onSpaceSound) onSpaceSound(it); else activate()
  } else if (k === 'Enter') activate()
  else if (k === 'Backspace') up()
  else if (/^[1-9]$/.test(k) && cur?.numberFrom !== undefined) {
    const at = cur.numberFrom + (stack.length > 1 ? 1 : 0) + Number(k) - 1
    if (at < n) pick(at, true)
  } else if (k.length === 1 && /\S/.test(k) && cur) {
    const want = initial(k)
    for (let d = 1; d <= n; d++) {
      const i = (sel + d) % n
      if (initial(cur.lines[i].label) === want) { pick(i, true); break }
    }
    return
  } else return
  e.preventDefault()
}

let onSpaceSound: ((s: Sound) => void) | null = null
/** Space로 소리 듣기 — app.ts가 녹음 재생을 넘김(listbox가 소리 코드를 직접 가져오지 않게) */
export function setSpaceSound(fn: (s: Sound) => void): void { onSpaceSound = fn }

export function initListbox(): void {
  document.getElementById('s-list')!.addEventListener('keydown', onKey)
}

let toastTimer = 0
/** 알림 글(낭독기가 읽음) — 화면 아래 띠에도 보임 */
export function toast(msg: string): void {
  const t = document.getElementById('s-toast')!
  t.textContent = ''
  window.clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => { t.textContent = msg }, 30)
}
