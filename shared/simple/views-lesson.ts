// 단순 화면 — 과 폴더 · 계(구절) 폴더 · 낱말 폴더 · 읽기 화면
import type { Line, Mark, Sound, View } from './listbox'
import { esc, open, toast } from './listbox'
import type { Grammar, LessonPack, Part, Teach } from './data'
import { isPart, lessonName, lessonSr, partName, wordsIn } from './data'
import { markIdOf } from './all-lessons'
export { lessonSr }
import { reach } from './progress'
import { hear, hearLetters, hearSlow, hearSyllables, spell } from './hear'
import { paliHtml, paliName, phOn, srLong, srText } from './say'
import { hangulSyllables, letterName, syllables } from './pron'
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
      ...(p.intro ? [{ label: '이 과 소개', act: () => open(textView(`${p.title} 소개`, p.intro)) }] : []),
      ...(p.parts.length ? [
        // 구절 하나뿐인 기초 다지기(경전 구절·예문·게송)는 목록 없이 바로 그 구절
        one ? { label: `${partsTitle(p)}: ${srText(p.parts[0].verse.translation)}`, html: esc(`${partsTitle(p)}: ${p.parts[0].verse.translation}`), item: snd(p.parts[0].verse.pali), act: () => open(partView(p, p.parts[0], partsTitle(p))) }
          : { label: `${partsTitle(p)}, ${p.parts.length}개`, act: () => open(partsView(p)) },
        { label: `${p.parts.length > 1 ? '모두 이어 듣기, 앱 녹음으로 처음부터 끝까지' : '문장 듣기'}`, act: () => void playWhole(p) },
      ] : []),
      ...(p.words.length ? [{
        label: letters ? `글자 하나씩 배우기, ${p.words.length}자` : `낱말 모두 보기, ${p.words.length}개`,
        act: () => open(wordsView(letters ? '글자 하나씩 배우기' : '낱말 모두 보기', p.words, p.id)),
      }] : []),
      ...p.grammar.map(g => ({
        label: `${g.more ? '더 알아보기' : '문법'}: ${srText(g.title)}`, html: `${g.more ? '더 알아보기' : '문법'}: ${esc(g.title)}`,
        act: () => openGrammar(p, g),
      })),
      ...(sp.length ? [{ label: `소리 내어 따라 읽기, ${sp.length}개`, act: () => open(speaksView(p, sp)) }] : []),
      ...(p.words.length ? [{ label: '소리 내는 법, 글자마다 혀 위치와 숨과 길이', act: () => open(howView(p)) }] : []),
      { label: '짝 소리 구별 연습, 듣고 고르기', act: () => open(pairsView()) },
      { label: '확인 문제, 보기 4개에서 고르기', act: () => open(quizView(p)) },
      { label: '내 발음 비교 듣기, 내 목소리를 녹음해 앱 녹음과 번갈아 듣기', act: () => open(voicePickView(p)) },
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
  return () => ({
    title: partsTitle(p),
    lines: p.parts.map(x => ({
      label: `${partName(p, x.no)}: ${srText(x.verse.translation)}`, html: esc(`${partName(p, x.no)}: ${x.verse.translation}`),
      item: snd(x.verse.pali, x.verse.pronKo),
      act: () => open(partView(p, x, partName(p, x.no))),
    })),
  })
}

function speaksView(p: LessonPack, sp: Part[]): () => View {
  return () => ({
    title: '소리 내어 따라 읽기',
    sub: '문장을 듣고 소리 내어 따라 읽어 보세요. 내 목소리를 녹음해 비교할 수도 있습니다.',
    lines: sp.map(x => ({
      label: `${speakName(x.no)}: ${x.verse.translation ? srText(x.verse.translation) : paliName(x.verse.pali, x.verse.pronKo)}`,
      html: x.verse.translation ? esc(`${speakName(x.no)}: ${x.verse.translation}`) : paliHtml(x.verse.pali, speakName(x.no)),
      item: snd(x.verse.pali, x.verse.pronKo),
      act: () => open(partView(p, x, speakName(x.no))),
    })),
  })
}

export function partView(p: LessonPack, x: Part, name: string): () => View {
  const v = x.verse
  const s = snd(v.pali, v.pronKo)
  const main = x.words.filter(w => !isPart(w))
  const mark: Mark | undefined = v.at !== undefined ? { lessonId: markIdOf(p.id), raw: v.at, pali: v.pali, pronKo: v.pronKo, translation: v.translation } : undefined
  reach(p.id, v.at)
  return () => ({
    title: name,
    item: s,
    mark,
    lines: [
      { label: `문장 듣기, ${paliName(v.pali, v.pronKo)}. Enter로 듣기`, html: paliHtml(v.pali, '— Enter로 듣기'), item: s, act: () => void hear(s) },
      { label: '문장 천천히 듣기', item: s, act: () => void hearSlow(s) },
      ...(v.translation ? [{ label: `뜻: ${srText(v.translation)}`, html: `뜻: ${esc(v.translation)}`, item: s }] : []),
      ...(v.deep ? [{ label: '뜻 깊이 이해하기, 주석서 해설', act: () => open(textView('뜻 깊이 이해하기', v.deep!, s)) }] : []),
      ...(cmtOrigLabel(v.deepCmt) ? [{ label: cmtOrigLabel(v.deepCmt), act: () => open(textView('주석서 빠알리 원문', cmtOrigText(v.deepCmt), s)) }] : []),
      ...(mark ? markLine(mark) : []),
      // 낱말과 뜻: 한글 발음과 뜻을 한 번에 낭독기에 넘김 — 낭독기 빠르기와 관계없이 녹음과 겹치지 않음(운영자 결정 2026-12-12)
      ...(main.length ? [
        { label: '낱말과 뜻 이어 듣기, 한글 발음과 뜻을 낭독기로', act: () => toast(main.map(w => `${srLong((w.pronKo || toHangul(w.word)).replace(/\./g, ''))}, ${srText(w.meaning)}`).join('. ') + '.') },
        { label: '낱말 녹음만 이어 듣기', act: () => void playUrls(main.map(w => recUrl(w.word)).filter((u): u is string => !!u), 1, 900) },
      ] : []),
      ...x.words.map((w, i) => wordLine(w, i, p.id)),
      { label: '이 문장 내 발음 비교하기', act: () => open(voiceView(s, name)) },
    ],
  })
}

function wordLine(w: Teach, i: number, lid?: string): Line {
  const s = snd(w.word, w.pronKo)
  const letter = ORDER.includes(w.word.toLowerCase())
  const kind = isPart(w) ? `이루는 낱말, ${w.formInVerse} 안` : letter ? '글자' : '낱말'
  const kindSr = isPart(w) ? `이루는 낱말` : letter ? '글자' : '낱말'
  return {
    // 글자 카드는 '알파벳 이, 소리 긴 에'처럼 글자 이름과 소리를 나눠 말함(운영자 결정 2026-12-12)
    label: letter ? `${kindSr} ${i + 1}, 알파벳 ${letterName(w.word)}, 소리 ${srText(w.meaning, false)}`
      : `${kindSr} ${i + 1}, ${paliName(w.word, w.pronKo)}, ${srText(w.meaning, false)}`,
    html: paliHtml(w.word, `${w.meaning} · ${kind}`),
    item: s,
    mark: wordMark(w, lid),
    act: () => { if (lid) reach(lid, w.at); open(wordView(w, lid)) },
  }
}

export function wordsView(title: string, ws: Teach[], lid?: string): () => View {
  return () => ({ title, lines: ws.map((w, i) => wordLine(w, i, lid)) })
}

/** 낱말 책갈피 자리 — 일반 화면처럼 과 id와 단계 번호 */
const wordMark = (w: Teach, lid?: string): Mark | undefined =>
  lid && w.at !== undefined ? { lessonId: markIdOf(lid), raw: w.at, pali: w.word, pronKo: w.pronKo, translation: w.meaning } : undefined

export function wordView(w: Teach, lid?: string): () => View {
  const s = snd(w.word, w.pronKo)
  const mark = wordMark(w, lid)
  const n = syllables(w.word).length
  const ko = hangulSyllables(w.word, w.pronKo)
  const more = [
    w.grammar && `문법: ${w.grammar}`, w.baseForm && `원형: ${w.baseForm}`, w.formNote,
    w.buddhism && `불교 뜻: ${w.buddhism}`,
    ...(w.cmt ?? []).map(c => `주석서 풀이 (${c.src}): ${c.text}`),
  ].filter(Boolean).join('\n')
  return () => ({
    title: `${paliName(w.word, w.pronKo) === '빠알리 낱말' ? '낱말' : paliName(w.word, w.pronKo)}: ${w.meaning}`,
    titleSr: `${paliName(w.word, w.pronKo) === '빠알리 낱말' ? '낱말' : paliName(w.word, w.pronKo)}: ${srText(w.meaning)}`,
    sub: w.word,
    item: s,
    mark,
    lines: [
      { label: '녹음 듣기, Enter로 듣기', html: paliHtml(w.word, '녹음 듣기, Enter로 듣기'), item: s, act: () => void hear(s) },
      { label: '천천히 듣기', item: s, act: () => void hearSlow(s) },
      { label: `음절 나눠 듣기, 음절 ${n}개${phOn() && ko ? `: ${ko.map(srLong).join(', ')}` : ''}`, item: s, act: () => void hearSyllables(s) },
      { label: '철자 듣기', item: s, act: () => spell(s) },
      { label: '글자 소리 차례로 듣기', item: s, act: () => void hearLetters(s) },
      { label: `뜻: ${srText(w.meaning)}`, html: `뜻: ${esc(w.meaning)}`, item: s },
      ...(w.grammar ? [{ label: `문법: ${srText(w.grammar)}`, html: `문법: ${w.grammar}`, item: s }] : []),
      ...(more ? [{ label: '문법 더 보기와 주석서 풀이', act: () => open(textView('문법 더 보기', more, s)) }] : []),
      ...(cmtOrigLabel(w.cmt) ? [{ label: cmtOrigLabel(w.cmt), act: () => open(textView('주석서 빠알리 원문', cmtOrigText(w.cmt), s)) }] : []),
      ...(w.verseLine ? [{ label: `경전 속 문장 듣기, 뜻: ${srText(w.verseLineKo ?? '')}`, html: esc(`경전 속 문장 듣기, 뜻: ${w.verseLineKo ?? ''}`), item: snd(w.verseLine), act: () => void hear(snd(w.verseLine!)) }] : []),
      // 책갈피는 맨 끝(2026-12-13). '소리 내는 법'·'내 발음 비교' 줄은 뺌 — 과 폴더 줄과 Alt+Shift+R로 씀
      ...(mark ? markLine(mark) : []),
    ],
  })
}
