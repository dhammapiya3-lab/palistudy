// 점자 써 보기 — 컴퓨터: F D S J K L(1~6점)을 한꺼번에 눌렀다 떼면 한 칸(점자 타자기와 같은 방식)
// 한 점씩: 숫자 1~6으로 켜고 끈 뒤 스페이스(키보드가 여섯 키를 한꺼번에 못 알아들을 때)
// 점자정보단말기: 설정 '컴퓨터 점자'면 들어온 글자(BRF)를 칸으로 되돌림. 휴대폰: 화면의 점 줄 6개를 눌러 켜고 '이 칸 쓰기'
// 이 화면에서는 백스페이스가 '위로'가 아니라 '한 칸 지우기'(위로는 맨 위 줄이나 Alt+Shift+M)
import type { Line, View } from '../listbox'
import { current, esc, refresh, toast } from '../listbox'
import { letterUrl, playText, playUrls } from '../audio'
import { paliName } from '../say'
import { DOTS, brfToBits, cellsHtml, cellsSay, dotsOf, dotsSay, letterOfBits, toCells } from './table'
import { keyName } from './names'

const K_INPUT = 'palistudy-simple-braille-input'
export function inputMode(): 'six' | 'brf' { try { return localStorage.getItem(K_INPUT) === 'brf' ? 'brf' : 'six' } catch { return 'six' } }
export function setInputMode(m: 'six' | 'brf'): void { try { if (m === 'six') localStorage.removeItem(K_INPUT); else localStorage.setItem(K_INPUT, m) } catch { /* 무시 */ } }

const CODE_DOT: Record<string, number> = { KeyF: 1, KeyD: 2, KeyS: 3, KeyJ: 4, KeyK: 5, KeyL: 6 }

/** 지금 키를 받는 쓰기 화면 */
type Writer = { view: View | null; push(b: number): void; toggle(d: number): void; commit(): void; erase(): void; test: boolean }
let active: Writer | null = null
const down = new Set<string>()
let chord = 0

/** 칸 하나를 알림 글로 — '써짐: 4점 6점, kh' */
function cellSay(b: number): string {
  if (!b) return '띄어쓰기'
  const l = letterOfBits(b)
  return `${dotsSay(dotsOf(b))}${l ? `, ${keyName(l)}` : ''}`
}

document.addEventListener('keydown', e => {
  const w = active
  if (!w || current() !== w.view || e.altKey || e.ctrlKey || e.metaKey) return
  if (inputMode() === 'six' && CODE_DOT[e.code]) {
    if (!e.repeat) { down.add(e.code); chord |= 1 << (CODE_DOT[e.code] - 1) }
  } else if (/^Digit[1-6]$/.test(e.code)) w.toggle(Number(e.code.slice(5)))
  else if (e.key === ' ') w.commit()
  else if (e.key === 'Backspace') w.erase()
  else if (inputMode() === 'brf' && e.key.length === 1 && brfToBits(e.key) !== null) w.push(brfToBits(e.key)!)
  else return
  e.preventDefault(); e.stopPropagation()
}, true)

document.addEventListener('keyup', e => {
  if (!down.has(e.code)) return
  down.delete(e.code)
  e.preventDefault(); e.stopPropagation()
  if (!down.size && chord && active) { const b = chord; chord = 0; active.push(b) }
}, true)

/** 키보드 검사 — 여섯 키를 한꺼번에 눌러 보고 어느 점이 들렸는지 알려 줌 */
export function keyTestView(): View {
  const w: Writer = {
    view: null, test: true,
    push: b => toast(`들린 점: ${dotsSay(dotsOf(b))}. ${dotsOf(b).length === 6 ? '여섯 점이 모두 들렸습니다. 이 키보드로 점자를 쓸 수 있습니다.'
      : '여섯 키를 모두 한꺼번에 눌렀는데 이렇게 들렸다면, 이 키보드는 여러 키를 한꺼번에 알아듣지 못합니다. 쓰기 화면에서 숫자 1부터 6으로 한 점씩 켠 뒤 스페이스를 누르세요.'}`),
    toggle: () => toast('검사에서는 F D S J K L 여섯 키를 한꺼번에 누르세요.'), commit: () => undefined, erase: () => undefined,
  }
  active = w
  w.view = {
    title: '키보드 검사',
    sub: '왼손 F D S, 오른손 J K L. 여섯 키를 한꺼번에 눌렀다 떼세요.',
    lines: [
      { label: '왼손 검지 F가 1점, 중지 D가 2점, 약지 S가 3점, 오른손 검지 J가 4점, 중지 K가 5점, 약지 L이 6점입니다. 여섯 키를 한꺼번에 눌렀다 떼면 들린 점을 알려 드립니다.' },
      { label: '낭독기가 키를 먼저 가져가면 들린 점을 알리지 않습니다. 그때는 낭독기를 입력 모드(포커스 모드)로 바꾸세요.' },
    ],
  }
  return w.view
}

/** 쓰기 연습 — 글자·낱말을 차례로 */
export function writeView(targets: string[], title: string): () => View {
  let idx = 0, cells: number[] = [], pending = 0, result: boolean | null = null
  const want = () => toCells(targets[idx] ?? '')
  const w: Writer = {
    view: null, test: false,
    push: b => { cells.push(b); result = null; refresh(); toast(`써짐: ${cellSay(b)}`) },
    toggle: d => { pending ^= 1 << (d - 1); refresh(); toast(`${d}점 ${pending & (1 << (d - 1)) ? '켬' : '끔'}`) },
    commit: () => { if (pending) { const b = pending; pending = 0; w.push(b) } else if (inputMode() === 'brf' || targets[idx]?.includes(' ')) w.push(0); else toast('켠 점이 없습니다. 숫자 1부터 6으로 점을 켜세요.') },
    erase: () => { if (pending) { pending = 0; refresh(); toast('켠 점을 모두 껐습니다.') } else if (cells.length) { cells.pop(); result = null; refresh(); toast(`한 칸 지움. 남은 칸 ${cells.length}개`) } else toast('지울 칸이 없습니다.') },
  }
  const check = () => {
    const a = want(), got = [...cells]
    while (got.length && !got[got.length - 1]) got.pop()
    result = got.length === a.length && got.every((b, i) => b === a[i])
    refresh(false) // 맞음·틀림 줄로 옮겨 바로 읽힘(start)
  }
  const hear = () => {
    const t = targets[idx]
    if (!t) return
    if (DOTS[t]) { const u = letterUrl(t); if (u) void playUrls([u]); return }
    void playText(t.replace(/’/g, '')).then(ok => { if (!ok) toast('이 낱말은 아직 앱 녹음이 없습니다.') })
  }
  return () => {
    active = w
    const t = targets[idx]
    if (t === undefined) {
      w.view = { title: '쓰기 연습 끝', lines: [
        { label: `${targets.length}문제를 모두 썼습니다.` },
        { label: '처음부터 다시 쓰기', act: () => { idx = 0; cells = []; pending = 0; result = null; refresh(false) } },
      ] }
      return w.view
    }
    const a = want()
    const name = DOTS[t] ? keyName(t) : paliName(t)
    const dotLines: Line[] = [1, 2, 3, 4, 5, 6].map(d => ({
      label: `${d}점, ${pending & (1 << (d - 1)) ? '켜짐' : '꺼짐'}`, cls: 'bdot', act: () => w.toggle(d),
    }))
    const fb: Line[] = result === null ? [] : result
      ? [{ label: '맞았습니다. 다음 문제로 가려면 Enter', cls: 'ok', act: () => { idx++; cells = []; pending = 0; result = null; refresh(false) } }]
      : [{ label: `틀렸습니다. 쓴 것: ${cells.length ? cellsSay(cells) : '없음'}. 바른 점: ${cellsSay(a)}. 고쳐서 다시 답을 내세요.`, cls: 'no' }]
    w.view = {
      title: `${title}, ${idx + 1}번째, ${targets.length}개 가운데`,
      sub: inputMode() === 'brf' ? '점자정보단말기 컴퓨터 점자로 쓰세요. 백스페이스: 한 칸 지우기.' : 'F D S J K L을 한꺼번에 눌렀다 떼면 한 칸. 한 점씩은 숫자 1~6 뒤 스페이스. 백스페이스: 한 칸 지우기.',
      start: result === null ? 1 : 11,
      lines: [
        { label: `써 볼 것: ${name}, ${a.length}칸. Enter로 소리 듣기`, html: `써 볼 것: <span class="pali" lang="pi">${esc(t)}</span>, ${a.length}칸`, act: hear },
        { label: `지금까지 쓴 것: ${cells.length ? cellsSay(cells) : '아직 없음'}. Enter로 답 내기`, html: `지금까지 쓴 것: ${cells.length ? cellsHtml(cells) : '아직 없음'}`, act: check },
        ...dotLines,
        { label: '이 칸 쓰기, 켠 점으로 한 칸', act: () => w.commit() },
        { label: '한 칸 지우기', act: () => w.erase() },
        { label: '도움: 바른 점 듣기', act: () => toast(`바른 점: ${cellsSay(a)}`) },
        ...fb,
      ],
    }
    return w.view
  }
}
