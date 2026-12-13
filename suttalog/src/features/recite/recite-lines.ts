// 따라 외우기(Recite) — 경전 구절을 외울 줄 단위로 나누는 함수 (발음 녹음 목록 scripts/tts-texts.mts도 이 파일을 씀)
import type { StepType } from '../lessons/lesson-data-sn56-11'

export type Line = { pali: string; ko: string; pronKo: string }

/** 문장부호를 뺀 비교용 형태 */
export const bare = (w: string) => w.toLowerCase().replace(/[.,;:!?'"‘’“”—–()]/g, '')

/** 긴 줄(12낱말 넘음)은 쉼표에서 나눠 8낱말 안팎으로 */
function splitLong(line: string): string[] {
  const words = line.split(/\s+/).filter(Boolean)
  if (words.length <= 12) return [line]
  const out: string[] = []
  let cur: string[] = []
  for (const w of words) {
    cur.push(w)
    if (cur.length >= 6 && /[,;.]$/.test(w)) { out.push(cur.join(' ')); cur = [] }
  }
  if (cur.length) {
    if (cur.length < 3 && out.length) out[out.length - 1] += ' ' + cur.join(' ')
    else out.push(cur.join(' '))
  }
  return out
}

export function buildLines(steps: StepType[]): Line[] {
  const out: Line[] = []
  const seen = new Set<string>()
  for (const s of steps) {
    if (s.type !== 'verse' || s.isTitle) continue // 과 첫머리 경 제목은 외울 줄에서 뺌
    const lines = s.pali.split('\n').map(l => l.trim()).filter(Boolean)
    const kos = s.translation.split('\n').map(l => l.trim()).filter(Boolean)
    const prons = s.pronKo.split('\n').map(l => l.trim()).filter(Boolean)
    lines.forEach((l, i) => {
      if (/niṭṭhit/i.test(l)) return // '…경 끝' 맺음말은 빼고
      const key = bare(l).replace(/\s+/g, ' ')
      if (seen.has(key)) return // 반복되는 줄(후렴·모아 읽기)은 한 번만
      seen.add(key)
      const ko = kos.length === lines.length ? kos[i] : s.translation
      const pron = prons.length === lines.length ? prons[i] : ''
      for (const part of splitLong(l)) out.push({ pali: part, ko, pronKo: part === l ? pron : '' })
    })
  }
  return out
}

/** 낱말 누르기용: 화면과 같은 방식으로 줄을 낱말로 나눔 */
export const lineWords = (pali: string): string[] => pali.split(/\s+/).filter(Boolean)

/** 전체 경전 보기용: 구절(verse) 단위로 모음. 앞에서 이미 다 나온 줄만 있는 구절(모아 읽기)은 뺌 */
export function buildFull(steps: StepType[]): Line[] {
  const out: Line[] = []
  const seen = new Set<string>()
  for (const s of steps) {
    if (s.type !== 'verse' || s.isTitle) continue // 경 제목은 전체 보기 머리(title)에 이미 있음
    const keys = s.pali.split('\n').map(l => bare(l.trim()).replace(/\s+/g, ' ')).filter(Boolean)
    if (keys.every(k => seen.has(k))) continue
    keys.forEach(k => seen.add(k))
    out.push({ pali: s.pali.trim(), ko: s.translation.trim(), pronKo: s.pronKo.trim() })
  }
  return out
}

/** 전체 경전을 글로 (복사·내 서재 저장용) */
export const fullText = (title: string, source: string, units: Line[]) =>
  `${title} (${source})\n\n` + units.map(u => `${u.pali}\n${u.ko}`).join('\n\n')

// 내 서재 책갈피 자리 번호 — 과 공부 화면의 단계 번호(0~)와 겹치지 않게 큰 수를 씀
export const RECITE_LINE_RAW = 20000 // + 줄 번호
export const RECITE_FULL_RAW = 29999 // 전체 경전
