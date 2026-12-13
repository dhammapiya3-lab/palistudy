// 단순 화면 확인 문제 — 모두 보기 4개 목록
// ↑↓(숫자 1~4도)로 고르고 Enter로 정함 → 맞음·틀림과 바른 답을 다음 줄 글로 알림 → Enter로 다음 문제
// 틀린 문제는 끝에 다시 나옴. 시간 제한 없음.
import type { Line, Sound, View } from './listbox'
import { esc, refresh } from './listbox'
import type { LessonPack } from './data'
import { isPart, quizPali } from './data'
import { recUrl } from './audio'
import { hear } from './hear'
import { srText } from './say'
import { letterName, spelling } from './pron'
import { ORDER } from './views-practice'
import { complete, hasProgress } from './progress'
import { brailleLink } from './braille/link'
import { sameSense } from '../same-sense'

type Q = { prompt: string; sound?: Sound; listen?: boolean; spell?: boolean; options: string[]; answer: number; hint?: string }

/** 섞되 늘 같은 차례(문제마다 정답 자리가 달라지게) */
function rotate<T>(arr: T[], k: number): T[] {
  const n = arr.length
  return arr.map((_, i) => arr[(i + k) % n])
}

function buildQuestions(p: LessonPack): Q[] {
  const qs: Q[] = []
  for (const q of p.quizzes) {
    const t = quizPali(q.question)
    const sound = q.sound ?? (t ? { pali: t } : undefined)
    qs.push({ prompt: q.question, sound, listen: q.listen, spell: q.spell, options: q.options, answer: q.answer, hint: q.hint })
  }
  // 듣고 고르기: 낱말 녹음을 듣고 뜻 고르기 — 녹음 있는 주요 낱말 가운데 고루 5개
  // 같은 낱말(같은 꼴)은 과 안에서 처음 나온 카드 하나만 — 구절마다 다시 넣은 반복 카드는 묻지 않음(일반 화면과 같음)
  const seen = new Set<string>()
  const main = p.words.filter(w => {
    if (isPart(w) || !recUrl(w.word)) return false
    const k = w.word.toLowerCase().replace(/[^a-zāīūṃṅñṭḍṇḷ]/g, '')
    if (seen.has(k)) return false
    seen.add(k)
    return true
  })
  const step = Math.max(1, Math.floor(main.length / 5))
  const pick = main.filter((_, i) => i % step === 0).slice(0, 5)
  pick.forEach((w, k) => {
    // 정답과 뜻이 겹치는 보기(귀의처로 ↔ 귀의처)는 빼고, 오답끼리도 겹치지 않게 (운영자 요청 2026-12-13)
    const others = [...new Set(main.filter(x => x !== w && !sameSense(x.meaning, w.meaning)).map(x => x.meaning))]
    const wrong: string[] = []
    for (const o of rotate(others, k * 2)) {
      if (wrong.length >= 3) break
      if (!wrong.some(x => sameSense(x, o))) wrong.push(o)
    }
    if (wrong.length < 3) return
    const opts = rotate([w.meaning, ...wrong], k % 4)
    qs.push({ prompt: '녹음을 듣고 이 낱말의 뜻을 고르세요.', sound: { pali: w.word, ko: w.pronKo }, listen: true, options: opts, answer: opts.indexOf(w.meaning) })
  })
  // 문장을 듣고 뜻 고르기 (구절이 4개 이상일 때)
  const ps = p.parts.filter(x => recUrl(x.verse.pali))
  if (ps.length >= 4) {
    const k = Math.min(2, ps.length - 1)
    const four = rotate(ps, Math.max(0, k - 2)).slice(0, 4)
    const opts = four.map(x => x.verse.translation)
    qs.push({ prompt: '문장 녹음을 듣고 뜻을 고르세요.', sound: { pali: ps[k].verse.pali }, listen: true, options: opts, answer: opts.indexOf(ps[k].verse.translation) })
  }
  return qs
}

/** 문제 글 → 낭독기용. 따옴표 안의 글자 하나("ā", "kh")는 '알파벳 에이 위 줄'처럼 글자 이름으로 —
 *  소리('긴 아아')로 읽으면 '"긴 아아"의 발음은?'처럼 문제가 답을 알려 줌 */
function promptText(prompt: string): string {
  const marked = prompt.replace(/"([^"]+)"/g, (m, t: string) => ORDER.includes(t.trim().toLowerCase()) ? `알파벳 ${letterName(t.trim().toLowerCase())}` : m)
  return srText(marked, false)
}

export function quizView(p: LessonPack): () => View {
  let queue = buildQuestions(p)
  const total = queue.length
  let firstRight = 0, idx = 0, chosen: number | null = null, finished = false
  const missed = new Set<Q>()
  const restart = () => { queue = buildQuestions(p); idx = 0; finished = false; firstRight = 0; chosen = null; missed.clear(); refresh(false) }
  return () => {
    const q = queue[idx]
    if (!q && !finished) { finished = true; complete(p.id) }
    if (!q) return {
      title: '확인 문제 끝',
      lines: [
        { label: `${total}문제 가운데 처음에 ${firstRight}문제를 맞혔습니다. 틀린 문제는 다시 풀어 모두 맞혔습니다.${hasProgress() ? ' 이 과를 다 배운 것으로 적었습니다.' : ''}` },
        { label: '처음부터 다시 풀기', act: restart },
        ...brailleLink(p.id),
      ],
    }
    const retry = idx >= total
    const decide = (i: number) => {
      if (chosen !== null) return
      chosen = i
      if (i === q.answer) { if (!retry && !missed.has(q)) firstRight++ }
      else { missed.add(q); queue.push(q) } // 틀린 문제는 끝에 다시
      refresh(false)
    }
    const next = () => { idx++; chosen = null; refresh(false) }
    const promptSr = promptText(q.prompt) + (q.sound ? ' Enter로 듣기' : '')
    // 쓰기 문제의 보기는 철자로(한글 발음으로 읽히면 모두 같게 들림).
    // 다른 문제도 한글 발음으로 둘 이상 같게 들리면(연성법 nassa·natthi 등) 모든 보기를 철자로
    const spoken = q.options.map(o => srText(o, false))
    const bySpell = q.spell || new Set(spoken).size < spoken.length
    const say = (o: string) => bySpell ? spelling(o) : srText(o, false)
    const opts: Line[] = q.options.map((o, i) => {
      const mark = chosen === null ? '' : i === q.answer ? ', 정답' : i === chosen ? ', 고른 답, 틀림' : ''
      return { label: `${i + 1}번, ${say(o)}${mark}`, html: `${i + 1}번, ${esc(o)}${esc(mark)}`, act: () => decide(i) }
    })
    const fb: Line[] = chosen === null ? [] : [{
      label: (chosen === q.answer ? '맞았습니다.' : `틀렸습니다. 바른 답은 ${q.answer + 1}번, ${say(q.options[q.answer])}입니다. 이 문제는 끝에 다시 나옵니다.`)
        + (q.hint ? ` 도움말: ${srText(q.hint)}` : '') + ' 다음 문제로 가려면 Enter',
      act: next, cls: chosen === q.answer ? 'ok' : 'no',
    }]
    return {
      title: `확인 문제 ${Math.min(idx + 1, total)}, ${total}개 가운데${retry ? ', 다시 푸는 문제' : ''}`,
      sub: q.listen ? '먼저 Enter로 녹음을 들으세요.' : undefined,
      item: q.sound,
      numberFrom: 1,
      start: chosen === null ? (q.sound ? 0 : 1) : 1 + q.options.length,
      lines: [
        { label: promptSr, html: q.prompt.replace(/"([^"]*)"/, (_m, w: string) => `"<span class="pali" aria-hidden="true">${esc(w)}</span>"`) + (q.sound ? ' Enter로 듣기' : ''), item: q.sound, act: () => void hear(q.sound) },
        ...opts,
        ...fb,
      ],
    }
  }
}

