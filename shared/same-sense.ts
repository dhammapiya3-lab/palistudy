// 확인 문제 보기 고르기 — 정답과 뜻이 겹치는 오답 보기를 빼기 위한 비교 (두 앱 공용)
// 예: '예경, 경배' ↔ '경배, 예경', '이것이' ↔ '이것은', '길, 실천도' ↔ '길', '귀에 대해서도' ↔ '귀에 대해'
// (운영자 요청 2026-12-13 — 정답이 둘처럼 보이는 문제를 없앰)

/** 뜻 끝에 붙는 조사·어미 — 떼고 비교함 */
const TAIL = /(들)?(께서|에게서|으로부터|로부터|에서|에게|으로|이여|이라고|라고|이|가|을|를|은|는|의|에|로|께|와|과|도|여|이다|다)?$/

/** 뜻을 쉼표·가운뎃점으로 나눈 낱낱의 말(괄호·직역·'=>' 풀이·따옴표·띄어쓰기를 뺌) */
export function senseParts(meaning: string): string[] {
  const m = meaning
    .replace(/\([^)]*\)|\[[^\]]*\]/g, '')
    .replace(/=>.*/g, '')
    .replace(/["“”‘’'「」]/g, '')
  const out: string[] = []
  for (const p of m.split(/[,，·]/)) {
    const w = p.replace(/\s+/g, '').replace(TAIL, '')
    if (w) out.push(w)
  }
  return out
}

/** 두 뜻이 겹치는지 — 같은 말이 있거나, 두 글자 이상인 말이 다른 말의 앞부분과 같으면 겹침 */
export function sameSense(a: string, b: string): boolean {
  const pa = senseParts(a), pb = senseParts(b)
  for (const x of pa) for (const y of pb) {
    if (x === y) return true
    if (Math.min(x.length, y.length) >= 2 && (x.startsWith(y) || y.startsWith(x))) return true
  }
  return false
}
