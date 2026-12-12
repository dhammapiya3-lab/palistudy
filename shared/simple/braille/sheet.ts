// 과별 점자 연습지(BRF) 내려받기 — 점자정보단말기·점자 프린터용 파일. 브라우저에서 바로 만들어 내려받음(서버 없음)
// 내용은 빠알리어만(한글 제목·뜻은 한글 점역기가 있어야 해서 넣지 않음): 과 번호 → 글자 → 예시 낱말 → 쓰기 낱말.
// 한 줄 40칸, 한 쪽 25줄(BRF 보통 크기). 쪽 사이는 폼피드(\f).
import { B_LESSONS, type BLesson } from './lessons'
import { DOTS, MARKS, bits, brfOf, toCells } from './table'

const WIDTH = 40
const PAGE = 25
const NUM = bits([3, 4, 5, 6]) // 수표
// 0~9 = 수표 뒤 영문 j, a~i 칸(f는 빠알리 글자표에 없어서 점 번호로 직접)
const DIGIT: number[][] = [[2, 4, 5], [1], [1, 2], [1, 4], [1, 4, 5], [1, 5], [1, 2, 4], [1, 2, 4, 5], [1, 2, 5], [2, 4]]

/** 숫자 → 칸(수표 + 숫자 칸) */
function numCells(n: number): number[] {
  return [NUM, ...[...String(n)].map(d => bits(DIGIT[+d]))]
}

/** 낱말 덩어리(칸 목록)들을 40칸 줄로 — 낱말 사이는 빈 칸, 넘치면 다음 줄 */
function wrap(chunks: number[][]): number[][] {
  const lines: number[][] = []
  let cur: number[] = []
  for (const c of chunks) {
    if (cur.length && cur.length + 1 + c.length > WIDTH) { lines.push(cur); cur = [] }
    cur = cur.length ? [...cur, 0, ...c] : [...c]
  }
  if (cur.length) lines.push(cur)
  return lines
}

const keyCells = (k: string): number[] => [bits(MARKS[k]?.dots ?? DOTS[k] ?? [])]

/** 한 과의 줄 목록(칸) */
function lessonLines(l: BLesson): number[][] {
  const out: number[][] = [numCells(l.no), []]
  if (l.letters.length) out.push(...wrap(l.letters.map(keyCells)), [])
  for (const s of l.shows ?? []) if (s.cells) out.push(...wrap([s.cells.map(bits)]))
  if (l.shows?.length) out.push([])
  for (const w of l.words) out.push(...wrap(w.pali.split(' ').map(toCells)))
  if (l.words.length) out.push([])
  const ws = l.write.filter(x => !l.letters.includes(x) && !l.words.some(w => w.pali === x))
  if (ws.length) for (const w of ws) out.push(...wrap(w.split(' ').map(toCells)))
  while (out.length && !out[out.length - 1].length) out.pop()
  return out
}

/** 줄 목록 → BRF 글(쪽 나눔 포함) */
function toBrf(lines: number[][]): string {
  const pages: string[] = []
  for (let i = 0; i < lines.length; i += PAGE) {
    pages.push(lines.slice(i, i + PAGE).map(c => c.map(brfOf).join('').trimEnd()).join('\r\n'))
  }
  return pages.join('\r\n\f') + '\r\n'
}

/** 한 과 BRF 글 */
export const lessonBrf = (l: BLesson): string => toBrf(lessonLines(l))

/** 모든 과를 한 파일로 — 과마다 새 쪽 */
export const allBrf = (): string => B_LESSONS.map(lessonBrf).join('\f')

/** 파일 내려받기 */
export function download(name: string, text: string): void {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' }))
  a.download = name
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}

export const lessonFile = (l: BLesson): string => `palistudy-braille-${String(l.no).padStart(2, '0')}.brf`
