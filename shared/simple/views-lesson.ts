// 단순 화면 — 과 폴더 · 계(구절) 폴더 · 낱말 폴더 · 읽기 화면
import type { Line, Sound, View } from './listbox'
import { open, toast } from './listbox'
import type { LessonPack, Part, Teach } from './data'
import { isPart, partName } from './data'
import { hear, hearLetters, hearSlow, hearSyllables, spell } from './hear'
import { paliHtml, paliName, phOn, srLong, srText } from './say'
import { hangulSyllables, syllables } from './pron'
import { toHangul } from '../pali-hangul'
import { playUrls, recUrl } from './audio'
import { howView, pairsView } from './views-practice'
import { quizView } from './quiz'
import { voiceView, voicePickView } from './recorder'

export const snd = (pali: string, ko?: string): Sound => ({ pali, ko })

/** 글 읽기 화면 — 문단(줄)마다 한 줄 */
export function textView(title: string, text: string, item?: Sound): () => View {
  return () => ({
    title,
    item,
    lines: text.split(/\n+/).map(t => t.trim()).filter(Boolean).map(t => ({ label: srText(t), html: t.replace(/[&<>]/g, '') })),
  })
}

/** 전체 구절 녹음이 있으면 그것, 없으면 구절 녹음을 차례로 */
function playWhole(p: LessonPack): void {
  const w = p.whole[0] && recUrl(p.whole[0].pali)
  void playUrls(w ? [w] : p.parts.map(x => recUrl(x.verse.pali)).filter((u): u is string => !!u), 1, 1200)
}

export function lessonView(p: LessonPack): () => View {
  return () => ({
    title: `${p.no}과 ${p.title}`,
    sub: p.subtitle,
    lines: [
      { label: '이 과 소개', act: () => open(textView(`${p.title} 소개`, p.intro)) },
      { label: `${partsTitle(p)}, ${p.parts.length}개`, act: () => open(partsView(p)) },
      { label: `${p.parts.length > 1 ? '모두 이어 듣기, 앱 녹음으로 처음부터 끝까지' : '문장 듣기'}`, act: () => void playWhole(p) },
      { label: `낱말 모두 보기, ${p.words.length}개`, act: () => open(wordsView('낱말 모두 보기', p.words)) },
      ...p.grammar.map(g => ({ label: `문법: ${g.title}`, act: () => open(textView(g.title, `${g.exampleKo}\n${g.explanation}`, snd(g.example))) })),
      { label: '소리 내는 법, 글자마다 혀 위치와 숨과 길이', act: () => open(howView(p)) },
      { label: '짝 소리 구별 연습, 듣고 고르기', act: () => open(pairsView()) },
      { label: '확인 문제, 보기 4개에서 고르기', act: () => open(quizView(p)) },
      { label: '내 발음 비교 듣기, 내 목소리를 녹음해 앱 녹음과 번갈아 듣기', act: () => open(voicePickView(p)) },
    ],
  })
}

const partsTitle = (p: LessonPack) => p.def.partsTitle ?? '문장 차례로 배우기'

function partsView(p: LessonPack): () => View {
  return () => ({
    title: partsTitle(p),
    lines: p.parts.map(x => ({
      label: `${partName(p, x.no)}: ${x.verse.translation}`,
      item: snd(x.verse.pali, x.verse.pronKo),
      act: () => open(partView(p, x)),
    })),
  })
}

function partView(p: LessonPack, x: Part): () => View {
  const v = x.verse
  const s = snd(v.pali, v.pronKo)
  const main = x.words.filter(w => !isPart(w))
  return () => ({
    title: partName(p, x.no),
    item: s,
    lines: [
      { label: `문장 듣기, ${paliName(v.pali, v.pronKo)}. Enter로 듣기`, html: paliHtml(v.pali, '— Enter로 듣기'), item: s, act: () => void hear(s) },
      { label: '문장 천천히 듣기', item: s, act: () => void hearSlow(s) },
      { label: `뜻: ${v.translation}`, item: s },
      // 낱말과 뜻: 한글 발음과 뜻을 한 번에 낭독기에 넘김 — 낭독기 빠르기와 관계없이 녹음과 겹치지 않음(운영자 결정 2026-12-12)
      { label: '낱말과 뜻 이어 듣기, 한글 발음과 뜻을 낭독기로', act: () => toast(main.map(w => `${srLong((w.pronKo || toHangul(w.word)).replace(/\./g, ''))}, ${srText(w.meaning)}`).join('. ') + '.') },
      { label: '낱말 녹음만 이어 듣기', act: () => void playUrls(main.map(w => recUrl(w.word)).filter((u): u is string => !!u), 1, 900) },
      ...x.words.map((w, i) => wordLine(w, i)),
      { label: '이 문장 내 발음 비교하기', act: () => open(voiceView(s, partName(p, x.no))) },
    ],
  })
}

function wordLine(w: Teach, i: number): Line {
  const s = snd(w.word, w.pronKo)
  const kind = isPart(w) ? `이루는 낱말, ${w.formInVerse} 안` : '낱말'
  const kindSr = isPart(w) ? `이루는 낱말` : '낱말'
  return {
    label: `${kindSr} ${i + 1}, ${paliName(w.word, w.pronKo)}, ${w.meaning}`,
    html: paliHtml(w.word, `${w.meaning} · ${kind}`),
    item: s,
    act: () => open(wordView(w)),
  }
}

export function wordsView(title: string, ws: Teach[]): () => View {
  return () => ({ title, lines: ws.map(wordLine) })
}

export function wordView(w: Teach): () => View {
  const s = snd(w.word, w.pronKo)
  const n = syllables(w.word).length
  const ko = hangulSyllables(w.word, w.pronKo)
  const more = [
    w.grammar && `문법: ${w.grammar}`, w.baseForm && `원형: ${w.baseForm}`, w.formNote,
    w.buddhism && `불교 뜻: ${w.buddhism}`,
    ...(w.cmt ?? []).map(c => `주석서 풀이 (${c.src}): ${c.text}`),
  ].filter(Boolean).join('\n')
  return () => ({
    title: `${paliName(w.word, w.pronKo) === '빠알리 낱말' ? '낱말' : paliName(w.word, w.pronKo)}: ${w.meaning}`,
    sub: w.word,
    item: s,
    lines: [
      { label: '녹음 듣기, Enter로 듣기', html: paliHtml(w.word, '녹음 듣기, Enter로 듣기'), item: s, act: () => void hear(s) },
      { label: '천천히 듣기', item: s, act: () => void hearSlow(s) },
      { label: `음절 나눠 듣기, 음절 ${n}개${phOn() && ko ? `: ${ko.map(srLong).join(', ')}` : ''}`, item: s, act: () => void hearSyllables(s) },
      { label: '철자 듣기', item: s, act: () => spell(s) },
      { label: '글자 소리 차례로 듣기', item: s, act: () => void hearLetters(s) },
      { label: `뜻: ${w.meaning}`, item: s },
      ...(w.grammar ? [{ label: `문법: ${srText(w.grammar)}`, html: `문법: ${w.grammar}`, item: s }] : []),
      ...(more ? [{ label: '문법 더 보기와 주석서 풀이', act: () => open(textView('문법 더 보기', more, s)) }] : []),
      { label: '이 낱말 소리 내는 법', act: () => open(howView(null, w)) },
      { label: '이 낱말 내 발음 비교하기', act: () => open(voiceView(s, '이 낱말')) },
      ...(w.verseLine ? [{
        label: `경전 속 문장 듣기, 뜻: ${w.verseLineKo ?? ''}`, item: snd(w.verseLine), act: () => void hear(snd(w.verseLine!)),
      }] : []),
    ],
  })
}
