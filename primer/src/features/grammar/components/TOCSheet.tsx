import { stepLabel } from './step-label'
import type { StepType } from '../types'

interface TOCSheetProps {
  STEPS: StepType[]
  stepIdx: number
  isSkipped?: (index: number) => boolean
  /** 건너뛰는 이유 — 'more'(더 알아보기)는 눌러서 열 수 있음 */
  skipReason?: (index: number) => 'writing' | 'more' | null
  onSelect: (index: number) => void
  onClose: () => void
}

export default function TOCSheet({
  STEPS,
  stepIdx,
  isSkipped,
  skipReason,
  onSelect,
  onClose
}: TOCSheetProps) {
  return (
    // 화면 위쪽(머리줄 바로 아래)에 띄움 — 아래에 붙어 있으면 끝 쪽 목차까지 스크롤하기 불편함
    <div className="fixed inset-0 z-50 flex items-start justify-center px-3"
      style={{ backgroundColor: 'var(--color-overlay)', paddingTop: 'calc(env(safe-area-inset-top, 0px) + 56px)' }}
      onClick={onClose}
      onKeyDown={e => { if (e.key === 'Escape') onClose() }}
      role="dialog" aria-modal="true" aria-label="단계 목차">
      <div className="w-full max-w-lg rounded-3xl overflow-hidden animate-fadeIn shadow-lg"
        style={{ backgroundColor: 'var(--color-bg)', maxHeight: '70vh' }}
        onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 pt-5 pb-3">
          <h3 className="text-base font-bold">단계 목차</h3>
          <button onClick={onClose} autoFocus
            className="w-11 h-11 flex items-center justify-center rounded-full shrink-0
                       active:scale-90 transition-transform"
            style={{ color: 'var(--color-text-secondary)' }}
            aria-label="목차 닫기">✕</button>
        </div>
        <div className="overflow-y-auto px-3 pb-4" style={{ maxHeight: 'calc(70vh - 68px)' }}>
          {STEPS.map((s, i) => {
            const label = stepLabel(s, i)
            const isCur = i === stepIdx
            const reason = skipReason?.(i) ?? null
            const skipped = (isSkipped?.(i) ?? false) && reason !== 'more'
            const isMore = reason === 'more'
            const typeIcon = s.type === 'intro' ? '📖' : s.type === 'teach' ? '📝'
              : s.type === 'teach-grammar' ? (s.icon ?? '📐') : s.type === 'quiz' ? '❓'
              : s.type === 'match-listen' ? '🔊' : s.type === 'match-reverse' ? '🎯'
              : s.type === 'writing' ? '✍️' : s.type === 'speak' ? '🎤'
              : s.type === 'arrange' ? '🧩' : s.type === 'verse' ? '☸️' : '•'

            return (
              <button key={i}
                onClick={() => onSelect(i)}
                disabled={skipped}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left
                           transition-all duration-200 active:scale-[0.98]"
                style={{
                  backgroundColor: isCur
                    ? 'color-mix(in srgb, var(--color-primary) 10%, var(--color-surface))'
                    : 'transparent',
                  border: isCur ? '1px solid var(--color-primary-light)' : '1px solid transparent',
                  opacity: skipped ? 0.45 : isMore ? 0.75 : 1,
                }}>
                <span className="text-sm shrink-0">{typeIcon}</span>
                <span className="text-xs font-medium truncate flex-1"
                  style={{ color: isCur ? 'var(--color-primary)' : 'var(--color-text)' }}>
                  {i + 1}. {label}
                </span>
                {skipped && reason === 'writing' && (
                  <span className="text-[10px] shrink-0" style={{ color: 'var(--color-text-secondary)' }}>쓰기 모드 꺼짐</span>
                )}
                {isMore && (
                  <span className="text-[10px] shrink-0" style={{ color: 'var(--color-text-secondary)' }}>더 알아보기</span>
                )}
                {isCur && (
                  <span className="text-[10px] font-bold shrink-0"
                    style={{ color: 'var(--color-primary)' }}>현재</span>
                )}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
