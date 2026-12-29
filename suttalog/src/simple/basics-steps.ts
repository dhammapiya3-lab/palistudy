// 기초 다지기 과 하나 → 단순 화면 단계 목록(shared/simple/data.ts가 읽는 모양)
// 단계 번호(at)는 일반 화면·찾기 자료(scripts/basics-search-src.mts)와 같게 —
//   낱말: 0 경전 구절, N = N번째 낱말 · 독해: N = N번째 구절(0부터, 그 구절 낱말도 같은 번호)
//   문법: 0 예문, N = N번째 설명 · 알파벳: 0 게송(글자는 100부터 — 일반 화면에 없는 번호)
// 낱말 카드는 구절보다 먼저 넣음(data.ts가 바로 앞 낱말을 그 구절 낱말로 묶음)
import type { BasicKind } from '../features/lessons/basics'
import { VOCAB_DATA } from '../features/lessons/basics-data/vocab'
import { READING_DATA } from '../features/lessons/basics-data/reading'
import { GRAMMAR_DATA } from '../features/lessons/basics-data/grammar'
import { ALPHABET_DATA } from '../features/lessons/basics-data/alphabet'
import { toHangul } from '../shared/pali-hangul'
import { simpleCmt } from './cmt-ko'

type Step = { type: string; at?: number } & Record<string, unknown>

const one = (s: string) => s.replace(/\n+/g, ' ').trim()
const intro = (subtitle: string, description: string): Step => ({ type: 'intro', at: -1, subtitle, description })
const verse = (at: number, pali: string, translation: string, deep?: string, deepCmt?: { src: string; orig?: string; para?: string }[]): Step =>
  ({ type: 'verse', at, pali: one(pali), pronKo: '', translation: one(translation), ...(deep ? { deep } : {}), ...(deepCmt?.some(c => c.orig) ? { deepCmt } : {}) })
const quiz = (question: string, options: string[], answer: number, hint?: string): Step =>
  ({ type: 'quiz', question, options, answer, ...(hint ? { hint } : {}) })

/** 표 → 줄마다 '머리칸 값, 머리칸 값' (낭독기가 칸 이름과 함께 읽게) */
function tableText(t: { headers: string[]; rows: string[][] }): string {
  return t.rows.map(r => r.map((c, j) => `${t.headers[j] ?? ''} ${c}`.trim()).join(', ')).join('\n')
}

// 독해 낱말 풀이의 영어 괄호 '(heard)'는 단순 화면에서만 뺀다(운영자 결정 2026-12-13).
// 낭독기가 영어를 한글 발음으로 읽어서. 부호 없는 로마자만이라 빠알리(ā 등)·한글 괄호는 남는다.
const noEnglish = (s: string) => s.replace(/\s*\([A-Za-z][A-Za-z /'-]*\)/g, '')

export function basicSteps(kind: BasicKind, id: string, desc: string): Step[] {
  if (kind === 'vocab') {
    const l = VOCAB_DATA[id]
    if (!l) return []
    return [
      intro(desc, `${l.title}. 출처: ${l.source}. 경전 구절을 듣고 낱말을 하나씩 익힙니다.`),
      ...l.words.map((w, i): Step => ({
        type: 'teach', at: i + 1, word: w.pali, pronKo: w.pronKo, meaning: w.ko, grammar: w.grammar,
        ...(w.root ? { formNote: `어근: ${w.root}` } : {}),
      })),
      verse(0, l.sourceVerse, l.sourceKo),
    ]
  }
  if (kind === 'reading') {
    const l = READING_DATA[id]
    if (!l) return []
    return [
      intro(desc, `${l.title}. 출처: ${l.source}. 구절마다 낱말 풀이와 함께 읽습니다.`),
      ...l.segments.flatMap((g, i): Step[] => [
        ...g.wordByWord.map((w): Step => ({ type: 'teach', at: i, word: w.word, pronKo: toHangul(w.word), meaning: noEnglish(w.meaning) })),
        verse(i, g.pali, g.translation, g.cmt && simpleCmt(g.cmt).map(c => `${c.text} (${c.src})`).join('\n'), g.cmt && simpleCmt(g.cmt)),
      ]),
    ]
  }
  if (kind === 'grammar') {
    const l = GRAMMAR_DATA[id]
    if (!l) return []
    const ex = { example: one(l.verse), exampleKo: `예문 뜻: ${one(l.verseKo)}` }
    return [
      intro(desc, `${l.title}. 출처: ${l.source}. 예문을 듣고 문법 설명을 차례로 읽은 뒤 확인 문제를 풉니다.`),
      verse(0, l.verse, l.verseKo),
      ...l.explanation.map((e, i): Step => ({ type: 'teach-grammar', at: i + 1, title: e.title, explanation: e.content, ...ex })),
      ...(l.table ? [{ type: 'teach-grammar', at: -1, title: '표로 보기', explanation: tableText(l.table), ...ex }] : []),
      ...(l.check ?? []).map(q => quiz(q.q, q.options, q.answer, q.explain)),
    ]
  }
  if (kind === 'alphabet') {
    const l = ALPHABET_DATA[id]
    if (!l) return []
    const say = l.steps.filter(s => s.type === 'intro').map(s => s.content)
    return [
      intro(desc, [`${l.title}. 출처: ${l.source}.`, ...say, `${l.focus}.`].join(' ')),
      ...l.letters.map((c, i): Step => ({
        type: 'teach', at: 100 + i, word: c.char, pronKo: '', meaning: c.ko, formNote: `${c.type}. 예: ${c.example}`,
      })),
      verse(0, l.verse, l.translationKo),
      ...l.steps.filter(s => s.type === 'quiz' && s.options).map(s => quiz(s.content, s.options!, s.answer ?? 0)),
    ]
  }
  return []
}
