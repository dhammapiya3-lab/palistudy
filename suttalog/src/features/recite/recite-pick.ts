// 독송문 외우기 — 네 단계 이름과 '다음 낱말 고르기' 보기 만들기
import { useMemo } from 'react'
import { bare, type Line } from './recite-lines'

export const STAGES = [
  { key: 'listen', label: '듣고 따라 읽기', tip: '🔊를 눌러 듣고, 소리 내어 따라 읽어 보세요.' },
  { key: 'initial', label: '첫 글자만 보고', tip: '첫 글자만 보고 소리 내어 읽어 보세요. 막히면 낱말을 누르면 보여요.' },
  { key: 'hidden', label: '모두 가리고', tip: '모두 가렸어요. 외워서 읽어 보세요. 막히면 낱말을 누르세요.' },
  { key: 'pick', label: '다음 낱말 고르기', tip: '이어지는 낱말을 차례로 골라 보세요.' },
] as const

const clean = (w: string) => w.replace(/[.,;:!?'"‘’“”—–()]/g, '')

/** 고르기 단계 보기: 정답 + 이 과의 다른 낱말 2개 */
export function usePickOptions(lines: Line[] | null, stage: number, picked: number, words: string[]): string[] {
  const pool = useMemo(() => {
    const all = new Map<string, string>()
    for (const l of lines ?? []) for (const w of l.pali.split(/\s+/)) if (bare(w)) all.set(bare(w), clean(w))
    return [...all.values()]
  }, [lines])
  return useMemo(() => {
    if (stage !== 3 || picked >= words.length) return []
    const ans = clean(words[picked])
    const others = pool.filter(w => bare(w) !== bare(ans))
    const shuffled = [...others].sort(() => Math.random() - 0.5).slice(0, 2)
    return [ans, ...shuffled].sort(() => Math.random() - 0.5)
  }, [stage, picked, words, pool])
}
