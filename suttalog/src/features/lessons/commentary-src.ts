// 뜻 깊이 이해하기 — 출처 약어 → 한글 이름 (모두 VRI 6차 결집본, 쪽수는 미얀마본)
const NAMES: Record<string, string> = {
  KhpA: '쿳다까빠타 주석서',
  VinA: '율장 주석서 사만따빠사디까',
  AA: '앙굿따라 니까야 주석서',
  UdA: '우다나 주석서',
  VibhA: '위방가 주석서',
  'VibhṬ': '위방가 복주석서',
  'VibhAnuṬ': '위방가 아누띠까',
  SnA: '숫따니빠따 주석서',
  DA: '디가 니까야 주석서',
  DṬ: '디가 니까야 복주석서',
  'DṬn': '디가 니까야 새 복주석서',
  MA: '맛지마 니까야 주석서',
  'MṬ': '맛지마 니까야 복주석서',
  SA: '상윳따 니까야 주석서',
  'SṬ': '상윳따 니까야 복주석서',
  Sārattha: '율장 복주석서 사랏타디빠니',
  Vimati: '율장 복주석서 위마띠위노다니',
  Vajira: '율장 복주석서 와지라붓디',
  Mohavicchedanī: '아비담마 마띠까 주석서 모하윗체다니',
  PsA: '빠띠삼비다막가 주석서',
  ThagA: '장로게 주석서',
  DhsA: '담마상가니 주석서',
  'DhsṬ': '담마상가니 근본복주석서',
  'DhsAnuṬ': '담마상가니 아누띠까',
  Vism: '청정도론',
  'VismṬ': '청정도론 복주석서',
  'KkvAbhṬ': '깡카위따라니 새 복주석서',
  Nidd1: '마하닛데사',
  Nidd1A: '마하닛데사 주석서',
  PugA: '뿍갈라빤냣띠 주석서',
  JA: '자따까 주석서',
  ItA: '이띠웃따까 주석서',
  'AbhavṬ': '아비담마아와따라 새 복주석서',
}

const pages = (s: string) => s.replace(/(\d+)\.(\d+)(?:[–-](\d+))?/g, (_, v: string, p: string, q?: string) => {
  const pg = q ? `${Number(p)}–${Number(q)}쪽` : `${Number(p)}쪽`
  return v === '0' ? pg : `${v}권 ${pg}`
})

/** 'MA 1.247' → '맛지마 니까야 주석서 1권 247쪽' / 'KhpA 0.17' → '쿳다까빠타 주석서 17쪽'
 *  ' · '·'; '로 이은 출처는 하나씩 바꿈 — 경 번호(AN 7.67, Dhp 21 등)는 쪽수가 아니므로 그대로 둠 */
export function commentarySource(src: string): string {
  let named = false
  return src.split(/(\s*[·;]\s*)/).map((seg) => {
    if (/^\s*[·;]\s*$/.test(seg)) return seg
    const m = seg.match(/^(\S+)\s+(.+)$/)
    if (m && NAMES[m[1]]) { named = true; return `${NAMES[m[1]]} ${/^\d+$/.test(m[2]) ? `${m[2]}쪽` : pages(m[2])}` } // 'DhsṬ 47'처럼 권 없이 쪽수만 적은 것도
    if (!m && NAMES[seg]) { named = true; return NAMES[seg] }
    // '1.264'처럼 쪽수만 이어 쓴 것은 앞의 주석서 쪽수로 읽음
    if (named && /^[\d.–-]+$/.test(seg)) return pages(seg)
    named = false
    return seg
  }).join('')
}
