// 단순 화면 — 과 폴더 · 계(구절) 폴더 · 낱말 폴더 · 읽기 화면
import type { Line, Mark, Sound, View } from './listbox'
import { esc, open, toast } from './listbox'
import type { Grammar, LessonPack, Part, Teach } from './data'
import { isPart, lessonName, lessonSr, partName, wordsIn } from './data'
import { wordLine, wordsView, wordView } from './views-word'
import { sibOf } from './sib'
export { wordView, wordsView }
import { markIdOf } from './all-lessons'
export { lessonSr }
import { reach } from './progress'
import { hear } from './hear'
import { paliHtml, paliName, srLong, srText } from './say'
import { toHangul } from '../pali-hangul'
import { playUrls, recUrl } from './audio'
import { ORDER, howView, pairsView } from './views-practice'
import { quizView } from './quiz'
import { voiceView, voicePickView } from './recorder'
import { markLine } from './views-mine'
import { cmtOrigLabel, cmtOrigText } from './cmt-orig'
import { brailleLink } from './braille/link'

export const snd = (pali: string, ko?: string): Sound => ({ pali, ko })

/** 글 읽기 화면 — 문단(줄)마다 한 줄 */
export function textView(title: string, text: string, item?: Sound): () => View {
  return () => ({
    title,
    titleSr: srText(title),
    item,
    // 표의 구분 줄(|---|)처럼 낭독기에 읽을 것이 없는 줄은 뺌
    lines: text.split(/\n+/).map(t => t.trim()).filter(Boolean).map(t => ({ label: srText(t), html: t.replace(/[&<>]/g, '') })).filter(l => l.label),
  })
}

/** 전체 구절 녹음이 있으면 그것, 없으면 구절 녹음을 차례로 */
function playWhole(p: LessonPack): void {
  const w = p.whole[0] && recUrl(p.whole[0].pali)
  void playUrls(w ? [w] : p.parts.map(x => recUrl(x.verse.pali)).filter((u): u is string => !!u), 1, 1200)
}

/** 모두 글자 카드인 과(자모와 발음 2) */
const isLetters = (ws: Teach[]) => ws.length > 0 && ws.every(w => ORDER.includes(w.word.toLowerCase()))

/** 소리 내어 따라 읽기 문장 → 구절 모양으로(그 문장에 나오는 낱말과 함께) */
export const speakParts = (p: LessonPack): Part[] => p.speaks.map((s, i) => ({
  no: i + 1,
  verse: { type: 'verse', at: s.at, pali: s.pali, pronKo: s.pronKo, translation: s.translation ?? '' },
  words: wordsIn(s.pali, p.words),
}))
export const speakName = (no: number) => `따라 읽기 ${no}`

export function lessonView(p: LessonPack): () => View {
  const sp = speakParts(p)
  const letters = isLetters(p.words)
  const one = p.parts.length === 1 && partsTitle(p) === partName(p, 1)
  return () => ({
    title: lessonName(p),
    titleSr: lessonSr(p),
    sub: p.subtitle,
    lines: [
      ...(p.intro ? [{ label: '이 과 소개', folder: true, act: () => open(textView(`${p.title} 소개`, p.intro)) }] : []),
      ...(p.parts.length ? [
        // 구절 하나뿐인 기초 다지기(경전 구절·예문·게송)는 목록 없이 바로 그 구절
        one ? { label: `${partsTitle(p)}: ${srText(p.parts[0].verse.translation)}`, html: esc(`${partsTitle(p)}: ${p.parts[0].verse.translation}`), item: snd(p.parts[0].verse.pali), folder: true, act: () => open(partView(p, p.parts[0], partsTitle(p))) }
          : { label: `${partsTitle(p)}, ${p.parts.length}개`, folder: true, act: () => open(partsView(p)) },
        { label: `${p.parts.length > 1 ? '모두 이어 듣기, 앱 녹음으로 처음부터 끝까지' : '문장 듣기'}`, act: () => void playWhole(p) },
      ] : []),
      ...(p.words.length ? [{
        label: letters ? `글자 하나씩 배우기, ${p.words.length}자` : `낱말 모두 보기, ${p.words.length}개`, folder: true,
        act: () => open(wordsView(letters ? '글자 하나씩 배우기' : '낱말 모두 보기', p.words, p.id)),
      }] : []),
      ...p.grammar.map(g => ({
        label: `${g.more ? '더 알아보기' : '문법'}: ${srText(g.title)}`, html: `${g.more ? '더 알아보기' : '문법'}: ${esc(g.title)}`,
        folder: true, act: () => openGrammar(p, g),
      })),
      ...(sp.length ? [{ label: `소리 내어 따라 읽기, ${sp.length}개`, folder: true, act: () => open(speaksView(p, sp)) }] : []),
      ...(p.words.length ? [{ label: '소리 내는 법, 글자마다 혀 위치와 숨과 길이', folder: true, act: () => open(howView(p)) }] : []),
      { label: '짝 소리 구별 연습, 듣고 고르기', folder: true, act: () => open(pairsView()) },
      { label: '확인 문제, 보기 4개에서 고르기', folder: true, act: () => open(quizView(p)) },
      { label: '내 발음 비교 듣기, 내 목소리를 녹음해 앱 녹음과 번갈아 듣기', folder: true, act: () => open(voicePickView(p)) },
      ...brailleLink(p.id),
    ],
  })
}

/** 문법 설명 열기(과 폴더 · 찾기 결과) */
export function openGrammar(p: LessonPack, g: Grammar): void {
  reach(p.id, g.at)
  open(textView(g.title, `${g.exampleKo}\n${g.explanation}${g.detail ? `\n\n자세히 알아보기\n${g.detail}` : ''}`, snd(g.example)))
}

const partsTitle = (p: LessonPack) => p.def.partsTitle ?? '문장 차례로 배우기'

function partsView(p: LessonPack): () => View {
  // 구절 화면에서 Alt+Shift+← →로 앞·다음 구절(대념처경처럼 구절이 많을 때 — 2026-12-14 이용자 의견)
  const mk = (j: number): (() => View) => partView(p, p.parts[j], partName(p, p.parts[j].no), sibOf(p.parts.length, j, mk, 1))
  return () => ({
    title: partsTitle(p),
    lines: p.parts.map((x, j) => ({
      label: `${partName(p, x.no)}: ${srText(x.verse.translation)}`, html: esc(`${partName(p, x.no)}: ${x.verse.translation}`),
      item: snd(x.verse.pali, x.verse.pronKo), folder: true,
      act: () => open(mk(j)),
    })),
  })
}

function speaksView(p: LessonPack, sp: Part[]): () => View {
  const mk = (j: number): (() => View) => partView(p, sp[j], speakName(sp[j].no), sibOf(sp.length, j, mk, 1))
  return () => ({
    title: '소리 내어 따라 읽기',
    sub: '문장을 듣고 소리 내어 따라 읽어 보세요. 내 목소리를 녹음해 비교할 수도 있습니다.',
    lines: sp.map((x, j) => ({
      label: `${speakName(x.no)}: ${x.verse.translation ? srText(x.verse.translation) : paliName(x.verse.pali, x.verse.pronKo)}`,
      html: x.verse.translation ? esc(`${speakName(x.no)}: ${x.verse.translation}`) : paliHtml(x.verse.pali, speakName(x.no)),
      item: snd(x.verse.pali, x.verse.pronKo), folder: true,
      act: () => open(mk(j)),
    })),
  })
}

export function partView(p: LessonPack, x: Part, name: string, sib?: View['sib']): () => View {
  const v = x.verse
  const s = snd(v.pali, v.pronKo)
  const main = x.words.filter(w => !isPart(w))
  const mark: Mark | undefined = v.at !== undefined ? { lessonId: markIdOf(p.id), raw: v.at, pali: v.pali, pronKo: v.pronKo, translation: v.translation } : undefined
  reach(p.id, v.at)
  return () => {
    const head: Line[] = [
      { label: `문장 듣기, ${paliName(v.pali, v.pronKo)}. Enter로 듣기`, html: paliHtml(v.pali, '— Enter로 듣기'), item: s, act: () => void hear(s) },
      // '문장 천천히 듣기' 줄은 뺌 — 이용자 의견(2026-12-14): 자연스러운 빠르기로 듣는 것이 공부에 낫다. 천천히는 Alt+Shift+T로
      ...(v.translation ? [{ label: `뜻: ${srText(v.translation)}`, html: `뜻: ${esc(v.translation)}`, item: s }] : []),
      ...(v.deep ? [{ label: '뜻 깊이 이해하기, 주석서 해설', folder: true, act: () => open(textView('뜻 깊이 이해하기', v.deep!, s)) }] : []),
      ...(cmtOrigLabel(v.deepCmt) ? [{ label: cmtOrigLabel(v.deepCmt), folder: true, act: () => open(textView('주석서 빠알리 원문', cmtOrigText(v.deepCmt), s)) }] : []),
      ...(mark ? markLine(mark) : []),
      // 낱말과 뜻: 한글 발음과 뜻을 한 번에 낭독기에 넘김 — 낭독기 빠르기와 관계없이 녹음과 겹치지 않음(운영자 결정 2026-12-12)
      ...(main.length ? [
        { label: '낱말과 뜻 이어 듣기, 한글 발음과 뜻을 낭독기로', act: () => toast(main.map(w => `${srLong((w.pronKo || toHangul(w.word)).replace(/\./g, ''))}, ${srText(w.meaning)}`).join('. ') + '.') },
        { label: '낱말 녹음만 이어 듣기', act: () => void playUrls(main.map(w => recUrl(w.word)).filter((u): u is string => !!u), 1, 900) },
      ] : []),
    ]
    // 낱말 줄 번호: 맨 위 '▲ 위로' 줄 + head 줄 다음
    const first = head.length + 1
    return {
      title: name, item: s, mark, sib,
      lines: [
        ...head,
        ...x.words.map((_, i) => wordLine(x.words, i, p.id, first)),
        { label: '이 문장 내 발음 비교하기', folder: true, act: () => open(voiceView(s, name)) },
      ],
    }
  }
}

