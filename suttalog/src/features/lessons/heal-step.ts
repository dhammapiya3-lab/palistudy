// 책갈피로 과를 열 때 — 저장해 둔 단계 번호에 카드를 더하거나 빼서 번호가 밀렸으면,
// 책갈피의 빠알리(낱말·구절)와 같은 카드를 가까운 데서 찾아 그 번호로 바로잡음
type AnyStep = { type: string; word?: string; pali?: string }

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase()

/** raw 자리의 카드가 pali와 같으면 그대로, 아니면 가장 가까운 같은 카드의 번호(없으면 raw) */
export function healStep(steps: AnyStep[], raw: number, pali: string | null): number {
  if (!pali) return raw
  const hit = (r: number) => {
    const s = steps[r]
    return !!s && ((s.type === 'teach' && !!s.word && same(s.word, pali)) || (s.type === 'verse' && !!s.pali && same(s.pali, pali)))
  }
  if (hit(raw)) return raw
  for (let d = 1; d <= 60; d++) {
    if (hit(raw + d)) return raw + d
    if (hit(raw - d)) return raw - d
  }
  return raw
}
