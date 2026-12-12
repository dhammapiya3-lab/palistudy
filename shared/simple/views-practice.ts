// 단순 화면 — 소리 내는 법 · 짝 소리 구별 연습
import type { Line, View } from './listbox'
import { open, refresh } from './listbox'
import type { LessonPack, Teach } from './data'
import { DOUBLE_HOW, HOW, LENGTH_HOW, PAIRS, type PairSet, type PairSide } from './sounds'
import { doubles, letterName, uniqueLetters } from './pron'
import { letterUrl, playUrls, recUrl } from './audio'
import { esc } from './listbox'
import { phOn, srLong, srText } from './say'
import { toHangul } from '../pali-hangul'

export const ORDER = ['a', 'ā', 'i', 'ī', 'u', 'ū', 'e', 'o', 'k', 'kh', 'g', 'gh', 'ṅ', 'c', 'ch', 'j', 'jh', 'ñ',
  'ṭ', 'ṭh', 'ḍ', 'ḍh', 'ṇ', 't', 'th', 'd', 'dh', 'n', 'p', 'ph', 'b', 'bh', 'm', 'y', 'r', 'l', 'ḷ', 'v', 's', 'h', 'ṃ']

function letterLine(l: string): Line {
  const u = letterUrl(l)
  return {
    // '알파벳 이, 소리 에'처럼 글자 이름과 소리를 나눠 말함 — e를 '이'로 부른 뒤 '에'라고 하면 헷갈려서(운영자 결정 2026-12-12)
    label: `알파벳 ${letterName(l)}, 소리: ${srText(HOW[l] ?? '')}${u ? ' Enter로 듣기' : ''}`,
    html: `<span class="pali big">${esc(l)}</span> <span class="ko">${esc(HOW[l] ?? '')}</span>`,
    act: () => { if (u) void playUrls([u]) },
  }
}

const HANGUL_NOTE = '한글 발음은 대강의 소리입니다. t와 ṭ, n과 ṇ처럼 한글로는 같게 적히는 소리가 있으니, 바른 소리는 앱 녹음으로 들으세요.'

/** 과 전체(p) 또는 낱말 하나(w)에 나오는 글자의 소리 내는 법 */
export function howView(p: LessonPack | null, w?: Teach): () => View {
  return () => {
    const src = w ? [w.word] : (p?.words.map(x => x.word) ?? [])
    const set = new Set(src.flatMap(x => uniqueLetters(x)))
    const list = w ? uniqueLetters(w.word) : ORDER.filter(l => set.has(l))
    const dbl = [...new Set(src.flatMap(doubles))]
    const lines: Line[] = [
      { label: srText(HANGUL_NOTE), html: esc(HANGUL_NOTE) },
      { label: srText(LENGTH_HOW), html: esc(LENGTH_HOW) },
      ...(dbl.length ? [{ label: `${srText(DOUBLE_HOW)} 이 ${w ? '낱말' : '과'}의 겹자음: ${dbl.map(letterName).join(', ')}`, html: `${esc(DOUBLE_HOW)} <span class="pali">${esc(dbl.join(' · '))}</span>` }] : []),
      ...list.map(letterLine),
    ]
    return {
      title: w ? '이 낱말 소리 내는 법' : '소리 내는 법',
      sub: w ? `${w.word} — 나오는 차례대로 글자 ${list.length}개` : `이 과에 나오는 글자 ${list.length}개`,
      lines,
    }
  }
}

function sideUrl(s: PairSide): string | null {
  return s.letter ? letterUrl(s.letter) : s.word ? recUrl(s.word) : null
}

/** 짝 이름 → 낭독기용: 글자는 글자 이름(ṭ → 티 아래 점), 낱말은 한글 발음(pada → 빠다)
 *  srText를 쓰면 a가 '짧은 아'로 바뀌어 '짧은 아 짧은 아'처럼 겹쳐 들려서 따로 둠 */
function nameSr(name: string): string {
  return name.replace(/[A-Za-zĀāĪīŪūṄṅÑñṬṭḌḍṆṇḶḷṂṃ]+/g, tok =>
    ORDER.includes(tok.toLowerCase()) ? letterName(tok.toLowerCase()) : srLong(toHangul(tok))).replace(/\s*·\s*/g, ', ')
}

function sideName(s: PairSide): string {
  if (!s.word) return nameSr(s.name)
  const base = nameSr(s.name.split(',')[0])
  return phOn() ? `${base}, ${srLong(s.ko ?? toHangul(s.word))}` : base
}

export function pairsView(): () => View {
  return () => ({
    title: '짝 소리 구별 연습',
    sub: '두 소리를 번갈아 듣고, 문제에서 방금 들은 소리를 고릅니다.',
    lines: PAIRS.map(set => ({ label: nameSr(set.title), html: esc(set.title), act: () => open(pairSetView(set)) })),
  })
}

function pairSetView(set: PairSet): () => View {
  const usable = set.pairs.filter(([a, b]) => sideUrl(a) && sideUrl(b))
  return () => ({
    title: set.title,
    titleSr: nameSr(set.title),
    lines: [
      ...usable.flatMap(([a, b], i): Line[] => [{
        label: `${i + 1}번 짝 번갈아 듣기: ${sideName(a)}, 그다음 ${sideName(b)}`,
        html: `${i + 1}번 짝 번갈아 듣기: ${esc(a.name)} → ${esc(b.name)}`,
        act: () => void playUrls([sideUrl(a)!, sideUrl(b)!, sideUrl(a)!, sideUrl(b)!], 1, 700),
      }]),
      { label: `소리 내는 법: ${srText(set.how)}`, html: `소리 내는 법: ${esc(set.how)}` },
      { label: '듣고 고르기 문제, 10문제', act: () => open(pairQuiz(set, usable)) },
      ...(usable.length < set.pairs.length ? [{ label: `녹음이 아직 없는 짝 ${set.pairs.length - usable.length}개는 빼고 보여 드립니다.` }] : []),
    ],
  })
}

/** 짝 소리 문제 — 둘 중 하나를 들려주고 '방금 들은 것은?' */
function pairQuiz(set: PairSet, pairs: [PairSide, PairSide][]): () => View {
  const total = 10
  let n = 0, right = 0, answered: number | null = null
  let pick = Math.floor(Math.random() * pairs.length), side = Math.random() < 0.5 ? 0 : 1
  const next = () => {
    n++; answered = null
    pick = Math.floor(Math.random() * pairs.length); side = Math.random() < 0.5 ? 0 : 1
    refresh(false)
  }
  return () => {
    const pair = pairs[pick]
    const playIt = () => void playUrls([sideUrl(pair[side])!])
    if (n >= total) return {
      title: '짝 소리 문제 끝', lines: [
        { label: `${total}문제 가운데 ${right}문제를 맞혔습니다.` },
        { label: '다시 풀기', act: () => { n = -1; right = 0; next() } },
      ],
    }
    const choose = (i: number) => {
      if (answered !== null) return
      answered = i
      if (i === side) right++
      refresh(false)
    }
    const opts: Line[] = pair.map((s, i) => ({
      label: `${i + 1}번, ${sideName(s)}${answered !== null && i === side ? ', 정답' : ''}`,
      html: `${i + 1}번, ${esc(s.name)}${answered !== null && i === side ? ', 정답' : ''}`,
      act: () => choose(i),
    }))
    const fb: Line[] = answered === null ? [] : [{
      label: `${answered === side ? '맞았습니다.' : `틀렸습니다. 방금 들은 소리는 ${sideName(pair[side])}입니다.`} 다음 문제로 가려면 Enter`,
      act: next, cls: answered === side ? 'ok' : 'no',
    }]
    return {
      title: `짝 소리 문제 ${n + 1}, ${total}개 가운데`,
      sub: `${set.title} — 소리를 듣고 방금 들은 것을 고르세요.`,
      numberFrom: 1,
      start: answered === null ? 0 : 3,
      lines: [
        { label: '소리 듣기, Enter로 다시 듣기', act: playIt },
        ...opts,
        ...fb,
        { label: `두 소리 비교해 듣기: ${sideName(pair[0])}, 그다음 ${sideName(pair[1])}`, act: () => void playUrls([sideUrl(pair[0])!, sideUrl(pair[1])!], 1, 700) },
      ],
    }
  }
}

