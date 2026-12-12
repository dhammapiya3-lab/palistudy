// 빠알리어 점자 확인 문제 — 보기 4개(본 공부 확인 문제와 같은 방식: ↑↓·숫자로 고르고 Enter, 틀린 문제는 끝에 다시)
// 점 → 글자 · 글자 → 점 · 점 번호를 이어 듣고 낱말 맞히기 · 과마다 규칙 문제
import type { Line, View } from '../listbox'
import { esc, refresh } from '../listbox'
import { letterUrl, playUrls } from '../audio'
import { srText } from '../say'
import { B_LESSONS, type BLesson } from './lessons'
import { DOTS, MARKS, cellHtml, cellsHtml, cellsSay, dotsOf, dotsSay, toCells } from './table'
import { KO, koShow } from './notes'
import { keyBits, keyName, wordSay } from './names'

type Q = { prompt: string; html?: string; hear?: string; opts: string[]; say: string[]; answer: number; hint?: string }

/** 늘 같은 차례로 돌림(문제마다 정답 자리가 달라지게) */
const rotate = <T>(a: T[], k: number): T[] => a.map((_, i) => a[(i + k) % a.length])
const ones = (b: number) => dotsOf(b).length
/** 점이 비슷한 글자 3개(다른 점 수가 적은 차례) — 헷갈리기 쉬운 것으로 */
function near(k: string, pool: string[]): string[] {
  const b = keyBits(k)
  return pool.filter(x => x !== k).map(x => ({ x, d: ones(b ^ keyBits(x)) })).sort((p, q) => p.d - q.d || p.x.localeCompare(q.x)).slice(0, 3).map(p => p.x)
}

const ALL = Object.keys(DOTS)
const MARK_KEYS = ['cap', '’', ',', ';', '.']

function questions(l: BLesson): Q[] {
  const qs: Q[] = []
  l.letters.forEach((k, i) => {
    const pool = DOTS[k] ? ALL : MARK_KEYS
    const keys = rotate([k, ...near(k, pool)], i % 4)
    const b = keyBits(k)
    const ko = koShow(k) && i % 2 === 0 ? ` 한글 점자로는 ${KO[k]}인 칸입니다.` : ''
    qs.push({
      prompt: `점 ${dotsSay(dotsOf(b))}. 이 칸은 빠알리어로 무엇일까요?${ko}`, html: `${cellHtml(b)} 이 칸은 무엇일까요?`,
      opts: keys.map(x => DOTS[x] ? x : MARKS[x].name), say: keys.map(keyName), answer: keys.indexOf(k),
    })
    const ds = rotate([k, ...near(k, pool)], (i + 2) % 4)
    qs.push({
      prompt: `${keyName(k)}, 점자로 어떻게 쓸까요?${DOTS[k] ? ' Enter로 소리 듣기' : ''}`, hear: DOTS[k] ? k : undefined,
      opts: ds.map(x => dotsOf(keyBits(x)).join('·') + '점'), say: ds.map(x => dotsSay(dotsOf(keyBits(x)))), answer: ds.indexOf(k),
    })
  })
  // 낱말: 점 번호를 이어 듣고 맞히기 — 보기는 이 과와 앞 과의 낱말
  const mine = (x: BLesson) => x.quizWords ?? x.words.map(w => w.pali).filter(w => !w.includes(' '))
  const words = B_LESSONS.filter(x => x.no <= l.no).flatMap(mine)
  mine(l).forEach((w, i) => {
    const others = words.filter(x => x !== w).reverse().slice(0, 3)
    if (others.length < 3) return
    const opts = rotate([w, ...others], (i + 1) % 4)
    const cells = toCells(w)
    qs.push({ prompt: `점을 차례로 듣고 낱말을 맞히세요. ${cellsSay(cells)}`, html: `${cellsHtml(cells)} 이 낱말은?`, opts, say: opts.map(wordSay), answer: opts.indexOf(w) })
  })
  for (const q of EXTRA[l.id] ?? []) qs.push(q)
  return qs
}

// 규칙 문제의 글은 로마자가 섞여 있어 낭독기용 글(srText)로 — 화면(html·보기)은 그대로
const q4 = (prompt: string, opts: string[], answer: number, hint?: string): Q => ({ prompt: srText(prompt), html: esc(prompt), opts, say: opts.map(o => srText(o)), answer, hint: hint && srText(hint) })
// 규칙 문제 — 글자표로 만들 수 없는 것
const EXTRA: Record<string, Q[]> = {
  b04: [q4('guṇa의 ṇa는 숫자 1처럼 보입니다. 낱말 가운데 3점 4점 5점 6점은 무엇으로 읽을까요?', ['수표', '빠알리 글자 ṇ', '로마자표', '대문자표'], 1)],
  b08: [q4('Buddho는 몇 칸일까요?', ['5칸', '6칸', '7칸', '4칸'], 1, '대문자표 한 칸, b, u, d, dh, o')],
  b09: [
    q4('한국어 문장 속 빠알리어 앞에 쓰는 표는?', ['대문자표, 6점', '로마자표, 3점 5점 6점', '수표, 3점 4점 5점 6점', '로마자 종료표, 2점 5점 6점'], 1),
    q4('괄호 안의 빠알리어 (Mettā) 뒤에 로마자 종료표를 쓸까요?', ['씁니다', '쓰지 않습니다', '쌍점을 씁니다', '마침표를 씁니다'], 1, '괄호가 끝을 알려 줍니다. 제34항.'),
    q4('게송처럼 문단 전체가 빠알리어일 때는?', ['줄마다 로마자표', '로마자표와 종료표를 쓰지 않음', '낱말마다 종료표', '대문자표만'], 1),
  ],
  b10: [
    q4('taṇhā는 몇 칸일까요?', ['4칸', '5칸', '6칸', '3칸'], 1, 't, a, ṇ, h, ā. ṇh는 두 칸입니다.'),
    q4('dukkha는 몇 칸일까요?', ['6칸', '4칸', '5칸', '7칸'], 2, 'd, u, k, kh, a. kh는 한 칸입니다.'),
  ],
  b11: [q4('삼귀의를 점자로 쓸 때 로마자표를 쓸까요?', ['줄마다 씁니다', '쓰지 않습니다', '첫 줄에만 씁니다', '낱말마다 씁니다'], 1, '문단 전체가 빠알리어입니다.')],
}

export function bquizView(l: BLesson, onDone: () => void): () => View {
  let queue = questions(l)
  const total = queue.length
  let idx = 0, chosen: number | null = null, first = 0, finished = false
  const missed = new Set<Q>()
  return () => {
    const q = queue[idx]
    if (!q) {
      if (!finished) { finished = true; onDone() }
      return { title: '확인 문제 끝', lines: [
        { label: `${total}문제 가운데 처음에 ${first}문제를 맞혔습니다. 틀린 문제는 다시 풀어 모두 맞혔습니다. 이 과를 다 배운 것으로 적었습니다.` },
        { label: '처음부터 다시 풀기', act: () => { queue = questions(l); idx = 0; chosen = null; first = 0; finished = false; missed.clear(); refresh(false) } },
      ] }
    }
    const retry = idx >= total
    const decide = (i: number) => {
      if (chosen !== null) return
      chosen = i
      if (i === q.answer) { if (!retry && !missed.has(q)) first++ } else { missed.add(q); queue.push(q) }
      refresh(false)
    }
    const opts: Line[] = q.opts.map((o, i) => {
      const m = chosen === null ? '' : i === q.answer ? ', 정답' : i === chosen ? ', 고른 답, 틀림' : ''
      return { label: `${i + 1}번, ${q.say[i]}${m}`, html: `${i + 1}번, ${esc(o)}${esc(m)}`, act: () => decide(i) }
    })
    const fb: Line[] = chosen === null ? [] : [{
      label: (chosen === q.answer ? '맞았습니다.' : `틀렸습니다. 바른 답은 ${q.answer + 1}번, ${q.say[q.answer]}입니다. 이 문제는 끝에 다시 나옵니다.`) + (q.hint ? ` 도움말: ${q.hint}` : '') + ' 다음 문제로 가려면 Enter',
      act: () => { idx++; chosen = null; refresh(false) }, cls: chosen === q.answer ? 'ok' : 'no',
    }]
    const u = q.hear ? letterUrl(q.hear) : null
    return {
      title: `확인 문제 ${Math.min(idx + 1, total)}, ${total}개 가운데${retry ? ', 다시 푸는 문제' : ''}`,
      numberFrom: 1, start: chosen === null ? 0 : 5,
      lines: [{ label: q.prompt, html: q.html ?? esc(q.prompt), act: () => { if (u) void playUrls([u]) } }, ...opts, ...fb],
    }
  }
}
