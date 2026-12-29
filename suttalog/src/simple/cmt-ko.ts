// 단순 화면 해설 출처 — 약어(Vism 1.233)를 한글 책 이름과 쪽수로(운영자 결정 2026-12-29)
// 약어는 낭독기가 '윗므 1.233'처럼 읽어 알아들을 수 없음. 책 이름은 일반 화면과 같은 commentary-src.ts 를 씀
import { commentarySource } from '../features/lessons/commentary-src'

type Cmt = { src: string; text: string; orig?: string; para?: string }

/** 경 번호 앞의 약어 — 일반 화면은 약어 그대로 두고 단순 화면에서만 바꿈 */
const SUTTA: Record<string, string> = {
  DN: '디가 니까야', MN: '맛지마 니까야', SN: '상윳따 니까야', AN: '앙굿따라 니까야',
  Dhp: '법구경', Ud: '우다나', It: '이띠웃따까', Iti: '이띠웃따까', Snp: '숫따니빠따',
  Khp: '쿳다까빠타', Vibh: '위방가', Pp: '뿍갈라빤냣띠',
}

/** 'KhpA 0.114 · Snp 3.3' → '쿳다까빠타 주석서 114쪽 · 숫따니빠따 3.3' (쪽 범위의 –는 낭독기가 '부터'로 읽는 ~로) */
export function simpleSource(src: string): string {
  return commentarySource(src)
    .replace(/DhsṬ (\d+)/g, '담마상가니 근본복주석서 $1쪽') // 책 이름표(commentary-src.ts)에 없는 약어
    .replace(/(^|[\s(])([A-Z][A-Za-z]*)(?= \d)/g, (m, pre: string, ab: string) => SUTTA[ab] ? pre + SUTTA[ab] : m)
    .replace(/(\d)–(?=\d)/g, '$1~')
}

/** 해설 글 첫머리 '청정도론: …'의 책 이름이 출처와 겹치면 뺌.
 *  출처에 책이 둘 이상이면 어느 책의 풀이인지 알려 주는 말이라 그대로 두고, '청정도론의 비유:'처럼 다른 말이 붙은 것도 그대로 둠 */
function dropBookName(text: string, ko: string): string {
  const m = text.match(/^([^:\n]{2,25}):\s+/)
  if (!m) return text
  const books = new Set(ko.split(/\s*[·;]\s*/).map(s => s.replace(/\s*(?:\d+권\s*)?[\d.~]+쪽?$/, '').trim()).filter(Boolean))
  if (books.size !== 1) return text
  const [book] = books
  const same = book === m[1] || book.endsWith(` ${m[1]}`) || (m[1] === '율장 복주석서' && book.startsWith(m[1]))
  return same ? text.slice(m[0].length) : text
}

/** 해설 묶음을 단순 화면용으로 — 원본 자료는 바꾸지 않음(복사본) */
export function simpleCmt<T extends Cmt>(cmt: T[]): T[] {
  return cmt.map(c => { const src = simpleSource(c.src); return { ...c, src, text: dropBookName(c.text, src) } })
}

/** 과 단계 목록에서 해설이 든 카드만 바꿈 */
export function simpleSteps<T extends { type: string }>(steps: T[]): T[] {
  return steps.map(s => {
    const cmt = (s as { cmt?: Cmt[] }).cmt
    return cmt?.length ? { ...s, cmt: simpleCmt(cmt) } : s
  })
}
