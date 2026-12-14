// 단순 화면 — 낱말 줄 · 낱말 목록 · 낱말 화면 (views-lesson.ts에서 나눔, 2026-12-14)
// 낱말 화면에서 Alt+Shift+← →로 같은 목록의 앞·다음 낱말(sibOf)
import type { Line, Mark, Sound, View } from './listbox'
import { esc, open } from './listbox'
import type { Teach } from './data'
import { isPart } from './data'
import { markIdOf } from './all-lessons'
import { reach } from './progress'
import { hear, hearLetters, hearSlow, hearSyllables, spell } from './hear'
import { paliHtml, paliName, phOn, srLong, srText } from './say'
import { hangulSyllables, letterName, syllables } from './pron'
import { ORDER } from './views-practice'
import { markLine } from './views-mine'
import { cmtOrigLabel, cmtOrigText } from './cmt-orig'
import { textView } from './views-lesson'
import { sibOf } from './sib'

const snd = (pali: string, ko?: string): Sound => ({ pali, ko })

/** 낱말 줄 — ws: 같은 목록의 낱말들(앞·다음 낱말로 옮길 때), first: 목록에서 첫 낱말 줄의 번호(▲ 위로 줄 포함) */
export function wordLine(ws: Teach[], i: number, lid: string | undefined, first: number): Line {
  const w = ws[i]
  const letter = ORDER.includes(w.word.toLowerCase())
  const kind = isPart(w) ? `이루는 낱말, ${w.formInVerse} 안` : letter ? '글자' : '낱말'
  const kindSr = isPart(w) ? `이루는 낱말` : letter ? '글자' : '낱말'
  const mk = (j: number): (() => View) => wordView(ws[j], lid, sibOf(ws.length, j, mk, first))
  return {
    // 글자 카드는 '알파벳 이, 소리 긴 에'처럼 글자 이름과 소리를 나눠 말함(운영자 결정 2026-12-12)
    label: letter ? `${kindSr} ${i + 1}, 알파벳 ${letterName(w.word)}, 소리 ${srText(w.meaning, false)}`
      : `${kindSr} ${i + 1}, ${paliName(w.word, w.pronKo)}, ${srText(w.meaning, false)}`,
    html: paliHtml(w.word, `${w.meaning} · ${kind}`),
    item: snd(w.word, w.pronKo),
    mark: wordMark(w, lid),
    folder: true,
    act: () => { if (lid) reach(lid, w.at); open(mk(i)) },
  }
}

export function wordsView(title: string, ws: Teach[], lid?: string): () => View {
  return () => ({ title, lines: ws.map((_, i) => wordLine(ws, i, lid, 1)) })
}

/** 낱말 책갈피 자리 — 일반 화면처럼 과 id와 단계 번호 */
const wordMark = (w: Teach, lid?: string): Mark | undefined =>
  lid && w.at !== undefined ? { lessonId: markIdOf(lid), raw: w.at, pali: w.word, pronKo: w.pronKo, translation: w.meaning } : undefined

export function wordView(w: Teach, lid?: string, sib?: View['sib']): () => View {
  const s = snd(w.word, w.pronKo)
  const mark = wordMark(w, lid)
  const n = syllables(w.word).length
  const ko = hangulSyllables(w.word, w.pronKo)
  const more = [
    w.grammar && `문법: ${w.grammar}`, w.baseForm && `원형: ${w.baseForm}`, w.formNote,
    w.buddhism && `불교 뜻: ${w.buddhism}`,
    ...(w.cmt ?? []).map(c => `주석서 풀이 (${c.src}): ${c.text}`),
  ].filter(Boolean).join('\n')
  const name = paliName(w.word, w.pronKo) === '빠알리 낱말' ? '낱말' : paliName(w.word, w.pronKo)
  return () => ({
    title: `${name}: ${w.meaning}`,
    titleSr: `${name}: ${srText(w.meaning)}`,
    sub: w.word,
    item: s,
    mark,
    sib,
    lines: [
      { label: '녹음 듣기, Enter로 듣기', html: paliHtml(w.word, '녹음 듣기, Enter로 듣기'), item: s, act: () => void hear(s) },
      { label: '천천히 듣기', item: s, act: () => void hearSlow(s) },
      { label: `음절 나눠 듣기, 음절 ${n}개${phOn() && ko ? `: ${ko.map(srLong).join(', ')}` : ''}`, item: s, act: () => void hearSyllables(s) },
      { label: '철자 듣기', item: s, act: () => spell(s) },
      { label: '글자 소리 차례로 듣기', item: s, act: () => void hearLetters(s) },
      { label: `뜻: ${srText(w.meaning)}`, html: `뜻: ${esc(w.meaning)}`, item: s },
      ...(w.grammar ? [{ label: `문법: ${srText(w.grammar)}`, html: `문법: ${w.grammar}`, item: s }] : []),
      ...(more ? [{ label: '문법 더 보기와 주석서 풀이', folder: true, act: () => open(textView('문법 더 보기', more, s)) }] : []),
      ...(cmtOrigLabel(w.cmt) ? [{ label: cmtOrigLabel(w.cmt), folder: true, act: () => open(textView('주석서 빠알리 원문', cmtOrigText(w.cmt), s)) }] : []),
      ...(w.verseLine ? [{ label: `경전 속 문장 듣기, 뜻: ${srText(w.verseLineKo ?? '')}`, html: esc(`경전 속 문장 듣기, 뜻: ${w.verseLineKo ?? ''}`), item: snd(w.verseLine), act: () => void hear(snd(w.verseLine!)) }] : []),
      // 책갈피는 맨 끝(2026-12-13). '소리 내는 법'·'내 발음 비교' 줄은 뺌 — 과 폴더 줄과 Alt+Shift+R로 씀
      ...(mark ? markLine(mark) : []),
    ],
  })
}
