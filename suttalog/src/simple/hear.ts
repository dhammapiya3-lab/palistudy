// 듣기 도우미 — 녹음 듣기 · 천천히 · 음절 나눠 · 철자 · 글자 소리 차례로
// 줄(Enter)과 단축키(Alt+Shift+글자)가 같은 함수를 씀
import type { Sound } from './listbox'
import { toast } from './listbox'
import { letterUrl, playText, playUrls, recUrl } from './audio'
import { hangulSyllables, letters, spelling, syllableText, syllables } from './pron'
import { phOn, slowRate, srLong } from './say'

const NO_REC = '이 글은 아직 앱 녹음이 없습니다.'

export async function hear(s: Sound | undefined): Promise<void> {
  if (!s) return toast('들을 빠알리 글이 없습니다.')
  if (!(await playText(s.pali))) toast(NO_REC)
}

export async function hearSlow(s: Sound | undefined): Promise<void> {
  if (!s) return toast('들을 빠알리 글이 없습니다.')
  if (!(await playText(s.pali, slowRate()))) toast(NO_REC)
}

/** 음절 나눠 듣기 — 음절 녹음(음절 사이 쉼)이 있으면 그것, 없으면 천천히 듣기로 대신함 */
export async function hearSyllables(s: Sound | undefined): Promise<void> {
  if (!s) return toast('들을 빠알리 글이 없습니다.')
  if (s.pali.trim().includes(' ')) return toast('음절 나눠 듣기는 낱말에서 씁니다. 문장 안의 낱말을 골라 주세요.')
  const n = syllables(s.pali).length
  const ko = hangulSyllables(s.pali, s.ko)
  toast(`음절 ${n}개${phOn() && ko ? `: ${ko.map(srLong).join(', ')}` : ''}`)
  const u = recUrl(syllableText(s.pali))
  if (u) { await playUrls([u], 1); return }
  if (await playText(s.pali, 0.5)) toast(`음절 녹음은 아직 준비 중이라 아주 천천히(0.5배) 들려 드렸습니다.`)
  else toast(NO_REC)
}

/** 철자 듣기 — 글자 이름을 알림 글로(낭독기가 읽음) */
export function spell(s: Sound | undefined): void {
  if (!s) return toast('철자를 들을 빠알리 글이 없습니다.')
  toast(`철자: ${spelling(s.pali)}`)
}

/** 글자 소리 차례로 — 글자마다 프라이머 글자 녹음 */
export async function hearLetters(s: Sound | undefined): Promise<void> {
  if (!s) return
  const urls = letters(s.pali).map(t => letterUrl(t.s)).filter((u): u is string => !!u)
  if (!urls.length) return toast('글자 녹음이 없습니다.')
  await playUrls(urls, 1, 450)
}
