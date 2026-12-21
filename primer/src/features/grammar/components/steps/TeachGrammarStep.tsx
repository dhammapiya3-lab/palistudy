import { useState } from 'react'
import type { TeachGrammarStep as TeachGrammarStepType } from '../../types'

interface TeachGrammarStepProps {
  step: TeachGrammarStepType
}

export default function TeachGrammarStep({ step }: TeachGrammarStepProps) {
  return (
    <div className="flex-1 flex flex-col pt-2">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-3xl" aria-hidden="true">{step.icon ?? '📐'}</span>
        <h2 className="text-lg font-bold">{step.title}</h2>
      </div>

      {/* 예문 하이라이트 박스 */}
      <div
        className="rounded-2xl p-5"
        style={{
          background: 'linear-gradient(135deg, color-mix(in srgb, var(--color-primary) 8%, var(--color-surface)), color-mix(in srgb, var(--color-accent) 6%, var(--color-surface)))',
          border: '1.5px solid color-mix(in srgb, var(--color-primary) 20%, transparent)',
        }}
      >
        <p
          lang="pi"
          className="pali-text text-lg font-bold text-center whitespace-pre-line"
          style={{ color: 'var(--color-primary)' }}
        >
          {step.example}
        </p>
        <p className="text-center mt-2 font-semibold text-sm whitespace-pre-line">
          {step.exampleKo}
        </p>
      </div>

      {/* 설명 (핵심) */}
      <ExplanationBox text={step.explanation} />

      {/* 자세히 알아보기 — 긴 전체 설명은 눌러야 펼침 (과마다 새로 접힘) */}
      {step.detail && <DetailToggle key={step.id} text={step.detail} />}
    </div>
  )
}

/** 가운뎃점(·) 뒤에 줄바꿈 자리(<wbr>)를 넣음 — 'manas·cetas·…'가 낱말 중간보다 점 뒤에서 먼저 끊기게. 복사한 글에는 아무것도 더해지지 않음 */
function breakAtDots(text: string) {
  const parts = text.split('·')
  return parts.map((p, i) => (i < parts.length - 1 ? <span key={i}>{p}·<wbr /></span> : <span key={i}>{p}</span>))
}

/** 설명 상자 — '•' 또는 '- '로 시작하는 줄은 목록 점으로 보여 줌 */
function ExplanationBox({ text }: { text: string }) {
  return (
    <div
      className="mt-4 rounded-2xl p-4 text-sm leading-relaxed whitespace-pre-line"
      style={{
        backgroundColor: 'var(--color-info-bg)',
        border: '1px solid var(--color-info-border)',
      }}
    >
      {text.split('\n').map((line, i) => (
        <p key={i} className={`${i > 0 ? 'mt-2' : ''} flex gap-2`}>
          {/* 목록 점: '•' 또는 '- '(뒤에 빈칸)만. '-nta형'처럼 어미로 시작하는 줄은 그대로 보여 준다 */}
          {line.startsWith('- ') || line.startsWith('•') ? (
            <>
              <span
                className="shrink-0 w-1.5 h-1.5 rounded-full mt-2"
                style={{ backgroundColor: 'var(--color-primary)' }}
              />
              {/* min-w-0 + anywhere: 'manas·cetas·…'처럼 빈칸 없는 긴 줄도 상자 안에서 줄을 바꿈 */}
              <span className="min-w-0 [overflow-wrap:anywhere]">{breakAtDots(line.replace(/^(?:- |•)\s*/, ''))}</span>
            </>
          ) : (
            <span className="min-w-0 [overflow-wrap:anywhere]">{breakAtDots(line)}</span>
          )}
        </p>
      ))}
    </div>
  )
}

/** '자세히 알아보기' 단추 — 누르면 전체 설명을 펼침 */
function DetailToggle({ text }: { text: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="mt-3">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        className="w-full py-3 rounded-2xl text-sm font-bold active:scale-[0.98] transition-transform"
        style={{
          color: 'var(--color-primary)',
          border: '1.5px solid color-mix(in srgb, var(--color-primary) 35%, transparent)',
          backgroundColor: 'var(--color-surface)',
        }}
      >
        {open ? '자세한 설명 접기 ▲' : '자세히 알아보기 ▼'}
      </button>
      {open && <ExplanationBox text={text} />}
    </div>
  )
}
