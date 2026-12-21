// 찾기 자료에 넣을 '기초 다지기' 과 — gen-search-index.mts가 부름
// 과 id는 '종류/과'(예: vocab/refuge) → 찾기 결과 '그 자리로 가기'가 /learn/vocab/refuge?step=N 으로 감
// 단계 번호(raw) 약속 — 각 화면이 ?step=N을 이렇게 읽음
//   낱말(vocab): 0 경전 구절, N = N번째 낱말 카드(1부터)
//   독해(reading): N = N번째 구절(0부터) — 그 구절의 낱말 분석도 같은 번호
//   문법(grammar): 0 예문, N = N번째 설명(1부터)
//   알파벳(alphabet): 0 경전 구절
import type { IndexSource } from '../../shared/search/build-index.ts'
import { BASIC_SKILLS } from '../src/features/lessons/basics.ts'
import { VOCAB_DATA } from '../src/features/lessons/basics-data/vocab.ts'
import { READING_DATA } from '../src/features/lessons/basics-data/reading.ts'
import { GRAMMAR_DATA } from '../src/features/lessons/basics-data/grammar.ts'
import { ALPHABET_DATA } from '../src/features/lessons/basics-data/alphabet.ts'

type Step = IndexSource['steps'][number]
// cmt: 뜻 깊이 이해하기 — 찾기에서 해설로도 찾히게
const verse = (pali: string, translation: string, raw: number, cmt?: unknown): Step =>
  ({ type: 'verse', pali: pali.replace(/\n/g, ' '), translation: translation.replace(/\n/g, ' '), raw, cmt })

/** 기초 다지기 과 하나 → 찾기용 단계 목록 (자료가 없으면 null) */
function basicSteps(kind: string, id: string): Step[] | null {
  if (kind === 'vocab') {
    const l = VOCAB_DATA[id]
    if (!l) return null
    return [
      verse(l.sourceVerse, l.sourceKo, 0),
      ...l.words.map((w, i): Step => ({ type: 'teach', word: w.pali, meaning: w.ko, pronKo: w.pronKo, grammar: w.grammar, raw: i + 1 })),
    ]
  }
  if (kind === 'reading') {
    const l = READING_DATA[id]
    if (!l) return null
    return l.segments.flatMap((g, i): Step[] => [
      verse(g.pali, g.translation, i, g.cmt),
      ...g.wordByWord.map((w): Step => ({ type: 'teach', word: w.word, meaning: w.meaning, raw: i })),
    ])
  }
  if (kind === 'grammar') {
    const l = GRAMMAR_DATA[id]
    if (!l) return null
    return [
      verse(l.verse, l.verseKo, 0),
      // 과 이름도 문법 설명으로 찾히게 (예: '처소격 절대구')
      { type: 'teach-grammar', title: l.title, example: l.verse.split('\n')[0], raw: 0 },
      ...l.explanation.map((e, i): Step => ({ type: 'teach-grammar', title: e.title, example: l.verse.split('\n')[0], explanation: e.content, raw: i + 1 })),
    ]
  }
  if (kind === 'alphabet') {
    const l = ALPHABET_DATA[id]
    return l ? [verse(l.verse, l.translationKo, 0)] : null
  }
  return null
}

/** 학습맵 '기초 다지기' 순서대로 모든 과 */
export function basicSources(): IndexSource[] {
  const out: IndexSource[] = []
  for (const skill of BASIC_SKILLS) {
    for (const l of skill.lessons) {
      const steps = basicSteps(l.kind, l.id)
      if (steps) out.push({ id: `${l.kind}/${l.id}`, title: `기초 다지기 · ${l.title}`, steps })
    }
  }
  return out
}
