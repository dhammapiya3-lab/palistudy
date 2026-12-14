// 단순 화면 목록 키 — ↑↓ · PageUp/Down · Home/End · Enter · Space(소리) · Backspace · 숫자(문제 보기) · 글자 키(초성도)
import type { Sound } from './listbox'
import { activate, current, depth, pick, selIndex, toast, up } from './listbox'

/** 한 줄 옮기기 — 끝에서 더 누르면 알림(소리 없이 멈추면 고장으로 알기 쉬움, 도서관 JAWS 시험 뒤 고친 것) */
function step(d: number): void {
  const n = current()?.lines.length ?? 0
  if (d > 0 && selIndex() >= n - 1) { toast('목록의 끝입니다.'); return }
  if (d < 0 && selIndex() <= 0) { toast('목록의 처음입니다.'); return }
  pick(selIndex() + d, true)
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
  const cur = current()
  const sel = selIndex()
  const n = cur?.lines.length ?? 0
  const k = e.key
  if (k === 'ArrowDown') step(1)
  else if (k === 'ArrowUp') step(-1)
  else if (k === 'PageDown') pick(sel + 10, true)
  else if (k === 'PageUp') pick(sel - 10, true)
  else if (k === 'Home') pick(0, true)
  else if (k === 'End') pick(n - 1, true)
  else if (k === ' ') {
    // Space: 소리가 있는 줄(낱말·문장)은 앱 녹음 듣기, 없는 줄은 Enter와 같음 — ↓로 뜻 듣고 Space로 소리 듣기
    const it = cur?.lines[sel]?.item
    if (it && onSpaceSound) onSpaceSound(it); else activate()
  } else if (k === 'Enter') activate()
  else if (k === 'Backspace') up()
  else if (/^[1-9]$/.test(k) && cur?.numberFrom !== undefined) {
    const at = cur.numberFrom + (depth() > 1 ? 1 : 0) + Number(k) - 1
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
  // 다른 창(메모장 등)에 갔다 돌아오면 커서를 고른 줄에 되돌림 — 커서가 사라져 낭독기가 아무것도 읽지 않던 것(2026-12-14 이용자 시험)
  window.addEventListener('focus', () => {
    setTimeout(() => {
      const a = document.activeElement
      if (a && a !== document.body && a !== document.documentElement) return
      if (current()) pick(selIndex(), true)
    }, 50)
  })
}
