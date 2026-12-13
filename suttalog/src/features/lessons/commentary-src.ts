// 뜻 깊이 이해하기 — 출처 약어 → 한글 이름 (모두 VRI 6차 결집본, 쪽수는 미얀마본)
const NAMES: Record<string, string> = {
  KhpA: '쿳다까빠타 주석서',
  VinA: '율장 주석서 사만따빠사디까',
  AA: '앙굿따라 니까야 주석서',
  UdA: '우다나 주석서',
  VibhA: '위방가 주석서',
  'VibhṬ': '위방가 복주석서',
  SnA: '숫따니빠따 주석서',
  DA: '디가 니까야 주석서',
  DṬ: '디가 니까야 복주석서',
  MA: '맛지마 니까야 주석서',
  'MṬ': '맛지마 니까야 복주석서',
  SA: '상윳따 니까야 주석서',
  'SṬ': '상윳따 니까야 복주석서',
  Sārattha: '율장 복주석서 사랏타디빠니',
  Vimati: '율장 복주석서 위마띠위노다니',
  Mohavicchedanī: '아비담마 마띠까 주석서 모하윗체다니',
  PsA: '빠띠삼비다막가 주석서',
  ThagA: '장로게 주석서',
  DhsA: '담마상가니 주석서',
  Vism: '청정도론',
  'VismṬ': '청정도론 복주석서',
  'KkvAbhṬ': '깡카위따라니 새 복주석서',
  Nidd1: '마하닛데사',
}

/** 'MA 1.247' → '맛지마 니까야 주석서 1권 247쪽' / 'KhpA 0.17' → '쿳다까빠타 주석서 17쪽' */
export function commentarySource(src: string): string {
  const m = src.match(/^(\S+)\s+(.+)$/)
  if (!m) return NAMES[src] ?? src
  const name = NAMES[m[1]] ?? m[1]
  const pages = m[2].replace(/(\d+)\.(\d+)(?:[–-](\d+))?/g, (_, v: string, p: string, q?: string) => {
    const pg = q ? `${Number(p)}–${Number(q)}쪽` : `${Number(p)}쪽`
    return v === '0' ? pg : `${v}권 ${pg}`
  })
  return `${name} ${pages}`
}
