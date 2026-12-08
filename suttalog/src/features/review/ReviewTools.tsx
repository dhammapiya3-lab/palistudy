// 낱말 복습 머리줄 오른쪽 단추 — 다른 학습 화면과 같은 글씨 크기·책갈피·메모
import ReciteTools from '../recite/ReciteTools'
import { MarkButton } from '../recite/ReciteFrame'
import { useReciteMark } from '../recite/recite-mark'
import type { ReviewItem } from '../../utils/word-review'

/** 머리줄 오른쪽 — 글씨 크기 · 책갈피(낱말 카드와 같은 책갈피: 그 낱말의 과·단계) · 메모 (2026-12-08) */
export default function ReviewTools({ item }: { item: ReviewItem }) {
  const w = item.kind === 'wrong' ? null : item.word
  const { marked, toggle } = useReciteMark(w?.lessonId ?? '', w?.step ?? -1)
  return (
    <ReciteTools memoPage={`낱말 복습${w ? ` · ${w.word}` : ''}`} memoStepId="/review/words" pali={w?.word ?? ''}
      mark={w ? <MarkButton marked={marked} onClick={() => toggle({ pali: w.word, pronKo: w.pronKo, translation: w.grammar ? `${w.meaning} · ${w.grammar}` : w.meaning })} /> : null} />
  )
}

