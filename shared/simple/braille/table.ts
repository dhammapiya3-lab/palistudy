// 빠알리어 점자 표 — 「빨리어 점자 표기」(2023-01-26 박강) 기준, 이용자분들이 실제로 쓰는 표
// 한 글자 = 한 칸. 한 칸으로 묶는 것은 kh·gh·ch·jh·ṭh·ḍh·th·dh·ph·bh 열 가지뿐(ṇh·mh·vh 등은 두 칸).
// 대문자는 앞에 6점(⠠), 생략 부호 ’ 는 3점(⠄). 프로젝트 문서 「palistudy 점자 표기 기준」과 같아야 한다.
import { esc } from '../listbox'

/** 글자 → 점 번호 */
export const DOTS: Record<string, number[]> = {
  a: [1], ā: [3, 4, 5], i: [2, 4], ī: [3, 5], u: [1, 3, 6], ū: [1, 2, 5, 6], e: [1, 5], o: [1, 3, 5],
  k: [1, 3], kh: [4, 6], g: [1, 2, 4, 5], gh: [1, 2, 6], ṅ: [3, 4, 6],
  c: [1, 4], ch: [1, 6], j: [2, 4, 5], jh: [3, 5, 6], ñ: [2, 5],
  ṭ: [2, 3, 4, 5, 6], ṭh: [2, 4, 5, 6], ḍ: [1, 2, 4, 6], ḍh: [1, 2, 3, 4, 5, 6], ṇ: [3, 4, 5, 6],
  t: [2, 3, 4, 5], th: [1, 4, 5, 6], d: [1, 4, 5], dh: [2, 3, 4, 6], n: [1, 3, 4, 5],
  p: [1, 2, 3, 4], ph: [2, 3, 5], b: [1, 2], bh: [4, 5], m: [1, 3, 4],
  y: [1, 3, 4, 5, 6], r: [1, 2, 3, 5], l: [1, 2, 3], v: [1, 2, 3, 6], s: [2, 3, 4], h: [1, 2, 5], ḷ: [4, 5, 6], ṃ: [5, 6],
}

/** 부호 → 점 번호 (8과) */
export const MARKS: Record<string, { dots: number[]; name: string }> = {
  cap: { dots: [6], name: '대문자표' },
  '’': { dots: [3], name: '생략 부호' },
  ',': { dots: [2], name: '쉼표' },
  ';': { dots: [2, 3], name: '쌍반점' },
  '.': { dots: [2, 5, 6], name: '마침표' },
  roman: { dots: [3, 5, 6], name: '로마자표' },
  romanEnd: { dots: [2, 5, 6], name: '로마자 종료표' },
}

/** 칸(점 번호 묶음)을 1~6점 비트로: 1점 = 1, 2점 = 2, 3점 = 4 … 6점 = 32 */
export const bits = (dots: number[]): number => dots.reduce((b, d) => b | (1 << (d - 1)), 0)
export const dotsOf = (b: number): number[] => [1, 2, 3, 4, 5, 6].filter(d => b & (1 << (d - 1)))

/** 점자 글자(유니코드 ⠁) */
export const cellChar = (b: number): string => String.fromCharCode(0x2800 + b)

// BRF(ASCII 점자) — 북미 컴퓨터 점자 글자표. 이 문자열의 i번째 글자가 유니코드 점자 0x2800+i(곧 점 비트 i)와 같다.
// 예: ā(3·4·5점, 비트 28) → '>', kh(4·6점, 비트 40) → '.' — 프로젝트 문서의 BRF 열과 같음
const BRF = ' A1B\'K2L@CIF/MSP"E3H9O6R^DJG>NTQ,*5<-U8V.%[$+X!&;:4\\0Z7(_?W]#Y)='
/** 점자정보단말기 '컴퓨터 점자' 입력 글자 하나 → 칸 비트(모르는 글자는 null) */
export function brfToBits(ch: string): number | null {
  const i = BRF.indexOf(ch.toUpperCase())
  return i < 0 ? null : i
}
/** 칸 비트 → BRF 글자(소문자) */
export const brfOf = (b: number): string => BRF[b].toLowerCase()

/** 낱말·문장 → 칸 목록(비트, 띄어쓰기는 0). 대문자 앞 6점, ’ 는 3점, , ; . 은 문장부호 */
export function toCells(text: string): number[] {
  const t = text.normalize('NFC').replace(/ṁ/g, 'ṃ').replace(/'/g, '’')
  const keys = Object.keys(DOTS).sort((a, b) => b.length - a.length)
  const out: number[] = []
  let i = 0
  while (i < t.length) {
    const ch = t[i]
    if (ch === ' ' || ch === '\n') { out.push(0); i++; continue }
    if (MARKS[ch]) { out.push(bits(MARKS[ch].dots)); i++; continue }
    const low = t.slice(i).toLowerCase()
    const k = keys.find(x => low.startsWith(x))
    if (!k) { i++; continue }
    if (ch !== ch.toLowerCase()) out.push(bits(MARKS.cap.dots))
    out.push(bits(DOTS[k]))
    i += k.length
  }
  return out
}

/** 칸 → 글자(점자 유니코드) */
export const brailleOf = (text: string): string => toCells(text).map(cellChar).join('')

/** '4점 6점' — 낭독기가 읽을 점 번호 */
export const dotsSay = (dots: number[]): string => dots.length ? dots.map(d => `${d}점`).join(' ') : '빈 칸'

/** 여러 칸을 '첫째 칸 1점, 둘째 칸 …'으로 */
const NTH = ['첫째', '둘째', '셋째', '넷째', '다섯째', '여섯째', '일곱째', '여덟째', '아홉째', '열째', '열한째', '열두째']
export function cellsSay(cells: number[]): string {
  return cells.map((b, i) => `${NTH[i] ?? `${i + 1}번째`} 칸 ${b ? dotsSay(dotsOf(b)) : '띄어쓰기'}`).join(', ')
}

/** 화면에 보일 큰 점 그림(낭독기에는 숨김) — 왼쪽 줄 1·2·3점, 오른쪽 줄 4·5·6점 */
export function cellHtml(b: number): string {
  const dot = (d: number) => `<i class="${b & (1 << (d - 1)) ? 'on' : ''}"></i>`
  return `<span class="bcell" aria-hidden="true">${[1, 4, 2, 5, 3, 6].map(dot).join('')}</span>`
}

/** 여러 칸 그림 + 점자 글자 */
export function cellsHtml(cells: number[]): string {
  return `<span class="bcells" aria-hidden="true">${cells.map(b => b ? cellHtml(b) : '<span class="bgap"></span>').join('')}</span>` +
    ` <span class="bchar" aria-hidden="true">${esc(cells.map(cellChar).join(''))}</span>`
}

/** 이 칸이 어느 빠알리 글자인지(없으면 null) */
export function letterOfBits(b: number): string | null {
  return Object.keys(DOTS).find(k => bits(DOTS[k]) === b) ?? null
}
