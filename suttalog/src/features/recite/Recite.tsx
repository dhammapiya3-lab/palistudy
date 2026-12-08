// 독송문 외우기 — 한 줄씩: ① 듣고 따라 읽기 → ② 첫 글자만 보고 읽기 → ③ 모두 가리고 읽기 → ④ 다음 낱말 고르기
// 레슨 데이터의 구절(verse)을 줄 단위로 나눠 씀(데이터는 바꾸지 않음).
import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { loadLesson, hasLessonData } from '../lessons/lesson-registry'
import { speakPali, stopSpeech, ttsAvailable } from '../../utils/pali-tts'
import { bare, buildFull, buildLines, lineWords, RECITE_LINE_RAW, type Line } from './recite-lines'
import Frame, { MarkButton, ReciteInvalid } from './ReciteFrame'
import { STAGES, usePickOptions } from './recite-pick'
import ReciteFull from './ReciteFull'
import ReciteTools from './ReciteTools'
import { useReciteMark } from './recite-mark'
import { LESSON_META, canonicalLessonId, isReciteLesson } from '../../utils/lessons-meta'

export default function Recite() {
  const { lessonId = '' } = useParams<{ lessonId: string }>()
  const lid = canonicalLessonId(lessonId)
  const nav = useNavigate()
  const [params] = useSearchParams() // 내 서재에서 올 때: ?line=줄 번호 / ?full=1
  const [lines, setLines] = useState<Line[] | null>(null)
  const [full, setFull] = useState<Line[]>([])
  const [showFull, setShowFull] = useState(params.get('full') === '1')
  const [error, setError] = useState(false)
  const [lineIdx, setLineIdx] = useState(() => Math.max(0, Number(params.get('line')) || 0))
  const [stage, setStage] = useState(0)
  const [revealed, setRevealed] = useState<Set<number>>(new Set())
  const [picked, setPicked] = useState(0) // 고르기 단계에서 맞힌 낱말 수
  const [wrongPick, setWrongPick] = useState<string | null>(null)
  const canSpeak = ttsAvailable()
  const valid = hasLessonData(lid) && isReciteLesson(lid)

  useEffect(() => {
    if (!valid) return
    let alive = true
    loadLesson(lid).then(steps => { if (alive) { const ls = buildLines(steps); setLines(ls); setFull(buildFull(steps)); setLineIdx(i => Math.min(i, ls.length - 1)) } }).catch(() => alive && setError(true))
    return () => { alive = false; stopSpeech() }
  }, [lid, valid])

  const line = lines?.[lineIdx]
  const mark = useReciteMark(lid, RECITE_LINE_RAW + lineIdx)
  const words = useMemo(() => line ? lineWords(line.pali) : [], [line])
  const options = usePickOptions(lines, stage, picked, words)


  const close = () => {
    stopSpeech()
    const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0
    if (idx > 0) nav(-1)
    else nav('/review', { replace: true })
  }

  if (!valid || error) return <ReciteInvalid error={error} onBack={() => nav('/review', { replace: true })} />

  const meta = LESSON_META[lid]
  if (lines && showFull) {
    return (
      <Frame title={`${meta.icon} ${meta.title} 전체 경전`} onClose={close}>
        <ReciteFull lessonId={lid} title={meta.title} source={meta.source} units={full}
          onBack={() => { stopSpeech(); setShowFull(false) }} onClose={close} />
      </Frame>
    )
  }
  if (!lines || !line) {
    return <Frame title={`${meta.title} 외우기`} onClose={close}><p className="text-sm text-center pt-20" role="status" style={{ color: 'var(--color-text-secondary)' }}>불러오는 중…</p></Frame>
  }

  const resetLineState = () => { setRevealed(new Set()); setPicked(0); setWrongPick(null) }
  const goStage = (s: number) => { stopSpeech(); setStage(s); resetLineState() }
  const goLine = (i: number) => { stopSpeech(); setLineIdx(i); setStage(0); resetLineState() }
  const isLast = lineIdx === lines.length - 1
  const lineDone = stage === 3 && picked >= words.length

  const choose = (w: string) => {
    if (bare(w) === bare(words[picked])) {
      setPicked(p => p + 1); setWrongPick(null)
    } else {
      setWrongPick(w)
    }
  }

  // 낱말 하나 그리기 (단계에 따라 가림)
  const renderWord = (w: string, i: number) => {
    const shown = stage === 0 || revealed.has(i) || (stage === 3 && i < picked)
    if (stage === 3 && i >= picked) {
      return <span key={i} className="inline-block rounded px-1.5 mx-0.5 my-1 align-middle" aria-label="가린 낱말"
        style={{ backgroundColor: i === picked ? 'color-mix(in srgb, var(--color-primary) 18%, transparent)' : 'var(--color-border-light)', minWidth: '2.5em', height: '1.4em' }} />
    }
    if (shown) return <span key={i} className="inline-block mx-0.5">{w}</span> // inline-block: 낱말 중간에서 줄이 끊기지 않게
    const masked = stage === 1 ? w[0] + '‧'.repeat(Math.max(1, bare(w).length - 1)) : '‧'.repeat(Math.max(2, bare(w).length))
    return (
      <button key={i} onClick={() => { setRevealed(r => new Set(r).add(i)); speakPali(w) }}
        className="mx-0.5 rounded px-1 underline decoration-dotted underline-offset-4"
        aria-label={`가린 낱말 ${i + 1} 보기`} style={{ color: 'var(--color-primary)' }}>
        {masked}
      </button>
    )
  }

  const markBtn = <MarkButton marked={mark.marked} onClick={() => mark.toggle({ pali: line.pali, pronKo: line.pronKo || undefined, translation: line.ko })} />
  return (
    <Frame title={`${meta.icon} ${meta.title} 외우기`} onClose={close}
      right={<ReciteTools mark={markBtn} memoPage={`독송문 외우기: ${meta.title} · ${lineIdx + 1}번째 줄`} memoStepId={`/recite/${lid}?line=${lineIdx}`} pali={line.pali} />}>
      {/* 줄 진행 */}
      <div className="px-4 max-w-lg mx-auto">
        <p className="text-sm font-semibold truncate mb-1">{meta.icon} {meta.title}</p>
        <div className="flex items-center justify-between text-xs mb-1.5" style={{ color: 'var(--color-text-secondary)' }}>
          <span>{lineIdx + 1} / {lines.length}줄</span>
          <span>{STAGES[stage].label} ({stage + 1}/4)</span>
        </div>
        <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--color-border-light)' }} aria-hidden="true">
          <div className="h-full rounded-full" style={{ width: `${((lineIdx * 4 + stage + (lineDone ? 1 : 0)) / (lines.length * 4)) * 100}%`, background: 'var(--color-primary)' }} />
        </div>

        {/* 단계 고르기 */}
        <div className="grid grid-cols-4 gap-1.5 mt-3" role="tablist" aria-label="외우기 단계">
          {STAGES.map((s, i) => (
            <button key={s.key} role="tab" aria-selected={stage === i} onClick={() => goStage(i)}
              className="py-2 rounded-lg text-[11px] font-semibold leading-tight"
              style={{
                backgroundColor: stage === i ? 'var(--color-primary)' : 'var(--color-surface)',
                color: stage === i ? '#fff' : 'var(--color-text-secondary)',
                border: stage === i ? 'none' : '1px solid var(--color-border)',
              }}>
              {i + 1}. {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 pt-5 pb-36 max-w-lg mx-auto">
        <p className="text-xs mb-3" style={{ color: 'var(--color-text-secondary)' }}>{STAGES[stage].tip}</p>

        <div className="rounded-2xl p-5" style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
          <p lang="pi" className="pali-text font-semibold leading-loose" style={{ color: 'var(--color-text)', fontSize: 'var(--pali-fontsize, 1.25rem)' }}>
            {words.map(renderWord)}
          </p>
          {stage === 0 && line.pronKo && <p className="text-sm mt-2" style={{ color: 'var(--color-text-secondary)' }}>[{line.pronKo}]</p>}
          {(stage === 0 || lineDone) && <p className="text-sm mt-3 pt-3" style={{ borderTop: '1px solid var(--color-border-light)' }}>{line.ko}</p>}
          {canSpeak && (
            <button onClick={() => speakPali(line.pali)} className="mt-3 text-sm font-semibold py-1.5" style={{ color: 'var(--color-accent)' }}>
              🔊 이 줄 듣기
            </button>
          )}
        </div>

        {/* 다음 낱말 고르기 */}
        {stage === 3 && !lineDone && (
          <div className="mt-5">
            <p className="text-sm font-semibold mb-2">{picked + 1}번째 낱말은?</p>
            <div className="grid grid-cols-1 gap-2">
              {options.map(o => (
                <button key={o} onClick={() => choose(o)} lang="pi"
                  className="w-full py-3.5 rounded-xl pali-font text-lg font-semibold active:scale-[0.98]"
                  style={{
                    backgroundColor: wrongPick === o ? 'color-mix(in srgb, var(--color-error) 10%, var(--color-surface))' : 'var(--color-surface)',
                    border: wrongPick === o ? '2px solid var(--color-error)' : '1.5px solid var(--color-border)',
                    color: 'var(--color-text)',
                  }}>
                  {o}
                </button>
              ))}
            </div>
            {wrongPick && <p className="text-xs mt-2" role="status" style={{ color: 'var(--color-error)' }}>다른 낱말이에요. 🔊 줄을 다시 들어 보세요.</p>}
          </div>
        )}
        {lineDone && (
          <p className="mt-4 text-center font-bold" role="status" style={{ color: 'var(--color-accent)' }}>🪷 이 줄을 다 외웠어요!</p>
        )}
      </div>

      {/* 아래 단추 */}
      <div className="fixed bottom-0 left-0 right-0 px-4 pt-3 bottom-bar-frost" style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + 14px)' }}>
        <div className="flex gap-2 max-w-lg mx-auto">
          <button onClick={() => stage > 0 ? goStage(stage - 1) : lineIdx > 0 && goLine(lineIdx - 1)}
            disabled={stage === 0 && lineIdx === 0}
            className="px-4 py-3.5 rounded-xl font-bold disabled:opacity-40"
            style={{ border: '1.5px solid var(--color-border)', color: 'var(--color-text-secondary)' }}>
            ← 이전
          </button>
          {stage < 3 ? (
            <button onClick={() => goStage(stage + 1)} className="flex-1 py-3.5 rounded-xl text-white font-bold"
              style={{ background: 'var(--color-primary-gradient)' }}>
              다음: {STAGES[stage + 1].label} →
            </button>
          ) : isLast ? (
            <button onClick={() => { stopSpeech(); setShowFull(true) }} className="flex-1 py-3.5 rounded-xl text-white font-bold"
              style={{ background: lineDone ? 'var(--color-primary-gradient)' : 'var(--color-primary)', opacity: lineDone ? 1 : 0.85 }}>
              📜 전체 경전 보기 →
            </button>
          ) : (
            <button onClick={() => goLine(lineIdx + 1)} className="flex-1 py-3.5 rounded-xl text-white font-bold"
              style={{ background: lineDone ? 'var(--color-primary-gradient)' : 'var(--color-primary)', opacity: lineDone ? 1 : 0.85 }}>
              {lineDone ? '다음 줄 →' : '이 줄 건너뛰기 →'}
            </button>
          )}
        </div>
      </div>
    </Frame>
  )
}
