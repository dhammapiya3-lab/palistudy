// 기초 다지기 교재 PDF용 자료 내보내기 — 학습맵 기초 다지기 과 전부(묶음 순서)를 JSON 하나로
// 실행: npx tsx scripts/export-basics-textbook-data.mts <출력 파일>  (배포할 때 자동, .github/workflows/deploy.yml)
// 만든 JSON은 ../scripts/textbook/make_textbook.py --app=basics 가 '기초 다지기' 따로 한 권으로 바꿈 (운영자 결정 2026-12-13)
// 단계 모양은 경전 과와 같게(teach·verse·teach-grammar·quiz) — 단순 화면용 basics-steps.ts와 달리 영어 괄호·표를 그대로 둠
import { writeFileSync } from 'node:fs'
import { BASIC_SKILLS, type BasicKind } from '../src/features/lessons/basics.ts'
import { VOCAB_DATA } from '../src/features/lessons/basics-data/vocab.ts'
import { READING_DATA } from '../src/features/lessons/basics-data/reading.ts'
import { GRAMMAR_DATA } from '../src/features/lessons/basics-data/grammar.ts'
import { ALPHABET_DATA } from '../src/features/lessons/basics-data/alphabet.ts'
import { toHangul } from '../../shared/pali-hangul.ts'
import { commentarySource } from '../src/features/lessons/commentary-src.ts'

type Step = Record<string, unknown> & { type: string }
const intro = (description: string): Step => ({ type: 'intro', description })
const verse = (pali: string, translation: string, pronKo = ''): Step => ({ type: 'verse', pali, pronKo, translation })
const quiz = (question: string, options: string[], answer: number, explain?: string): Step =>
  ({ type: 'quiz', question, options, answer, ...(explain ? { explain } : {}) })
/** 표 → 설명 글 표 모양('머리 | 머리' 줄이 이어지면 교재에서 표로 그림) */
const table = (t: { headers: string[]; rows: string[][] }) => [t.headers, ...t.rows].map(r => r.join(' | ')).join('\n')

function steps(kind: BasicKind, id: string): { source: string; steps: Step[] } | null {
  if (kind === 'vocab') {
    const l = VOCAB_DATA[id]
    if (!l) return null
    return { source: l.source, steps: [
      verse(l.sourceVerse, l.sourceKo, l.sourceVerse.split('\n').map(toHangul).join('\n')),
      ...l.words.map((w): Step => ({ type: 'teach', word: w.pali, pronKo: w.pronKo, meaning: w.ko, grammar: w.grammar, baseForm: w.root ?? '', baseLabel: '어근' })),
    ] }
  }
  if (kind === 'reading') {
    const l = READING_DATA[id]
    if (!l) return null
    return { source: l.source, steps: l.segments.flatMap((g): Step[] => [
      { ...verse(g.pali, g.translation, toHangul(g.pali)), cmt: (g.cmt ?? []).map(c => ({ ...c, srcKo: commentarySource(c.src ?? '') })) }, // srcKo: 원문 각주판 각주 머리
      ...g.wordByWord.map((w): Step => ({ type: 'teach', word: w.word, pronKo: toHangul(w.word), meaning: w.meaning })),
    ]) }
  }
  if (kind === 'grammar') {
    const l = GRAMMAR_DATA[id]
    if (!l) return null
    return { source: l.source, steps: [
      verse(l.verse, l.verseKo, l.verse.split('\n').map(toHangul).join('\n')),
      ...l.explanation.map((e): Step => ({ type: 'teach-grammar', title: e.title, explanation: e.content, example: '', exampleKo: '' })),
      ...(l.table ? [{ type: 'teach-grammar', title: '표로 보기', explanation: table(l.table), example: '', exampleKo: '' }] : []),
      ...(l.check ?? []).map(q => quiz(q.q, q.options, q.answer, q.explain)),
    ] }
  }
  const l = ALPHABET_DATA[id]
  if (!l) return null
  return { source: l.source, steps: [
    verse(l.verse, l.translationKo),
    ...l.letters.map((c): Step => ({ type: 'teach', word: c.char, pronKo: c.ipa, meaning: c.ko, grammar: c.type, baseForm: c.example, baseLabel: '보기' })),
    ...l.steps.filter(s => s.type === 'quiz' && s.options).map(s => quiz(s.content, s.options!, s.answer ?? 0)),
  ] }
}

const out = process.argv[2]
if (!out) throw new Error('출력 파일 경로를 주세요')
const lessons = []
let no = 0
for (const skill of BASIC_SKILLS) {
  for (const b of skill.lessons) {
    const d = steps(b.kind, b.id)
    if (!d) continue // 아직 자료가 없는 과(앱에서도 '준비 중')
    no += 1
    lessons.push({
      id: `${b.kind}-${b.id}`, no, title: `${no}. ${b.title}`, subtitle: b.desc, source: d.source, group: skill.title,
      steps: [intro(''), ...d.steps],
    })
  }
}
writeFileSync(out, JSON.stringify(lessons))
console.log(`기초 다지기 교재 자료: ${lessons.length}과 → ${out}`)
