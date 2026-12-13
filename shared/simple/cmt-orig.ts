// 뜻 깊이 이해하기의 빠알리 원문 — 단순 화면 짝(운영자 결정 2026-12-13)
// 일반 화면처럼 원문은 따로 접어 두고, '주석서 빠알리 원문 보기' 줄을 눌러야 열림
type Cmt = { src: string; orig?: string; para?: string }

/** 원문이 있는 해설만 모아 글로 — 줄마다 '출처, VRI 단락' 다음 줄에 원문 */
export function cmtOrigText(cmts?: Cmt[]): string {
  return (cmts ?? []).filter(c => c.orig)
    .map(c => `출처: ${c.src}${c.para ? `, VRI 단락 ${c.para}` : ''}\n${c.orig}`).join('\n')
}

/** 단순 화면 줄 이름 — 원문이 없으면 빈 글 */
export function cmtOrigLabel(cmts?: Cmt[]): string {
  const n = (cmts ?? []).filter(c => c.orig).length
  return n ? `주석서 빠알리 원문 보기${n > 1 ? `, ${n}개` : ''}` : ''
}
