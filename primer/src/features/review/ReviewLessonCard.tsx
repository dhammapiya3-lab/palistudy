// 복습 화면의 과 한 칸 — '이어서 학습' / '처음부터 다시' (경전으로 배우기 복습 화면과 같은 방식)
// 처음부터 다시: 진도를 첫 단계로 돌리고, 전에 고른 답(정답·오답 기록)도 지워서 새로 풀게 함. '완료' 표시는 그대로 남음
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../../store/useStore'
import { saveSession } from '../../utils/lesson-session'

interface Props { lesson: { id: string; title: string; subtitle: string; stepCount: number } }

export default function ReviewLessonCard({ lesson }: Props) {
  const nav = useNavigate()
  const pos = useStore(s => s.progress[lesson.id] || 0)
  const setProgress = useStore(s => s.setProgress)
  const [confirming, setConfirming] = useState(false)

  // 과 중간에 멈춘 자리가 있으면 '이어서 학습'을 보여 줌 (끝까지 마친 뒤 다시 열지 않았으면 없음)
  const midway = pos > 0 && pos < lesson.stepCount
  const open = () => nav(`/learn/${lesson.id}`, { state: { from: '/review' } })
  const restart = () => {
    setConfirming(false)
    saveSession(lesson.id, null)
    setProgress(lesson.id, 0)
    open()
  }

  return (
    <div className="flex-1 min-w-0 pr-3.5 py-3">
      <div className="flex items-center gap-3">
        {/* 완료 아이콘 */}
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
          style={{ backgroundColor: 'color-mix(in srgb, var(--color-accent) 10%, transparent)' }}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="var(--color-accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-[13px] truncate">{lesson.title}</p>
          <p className="text-[11px] mt-0.5 leading-snug line-clamp-2" style={{ color: 'var(--color-text-secondary)' }}>
            {lesson.subtitle}
          </p>
        </div>
      </div>

      <div className="flex gap-2 mt-3">
        {midway && (
          <button onClick={open}
            className="flex-1 py-2.5 rounded-lg text-sm font-semibold text-white active:scale-[0.98]"
            style={{ background: 'var(--color-primary-gradient, var(--color-primary))', minHeight: '44px' }}>
            이어서 학습
          </button>
        )}
        <button onClick={() => (midway ? setConfirming(true) : restart())}
          className="flex-1 py-2.5 rounded-lg text-sm font-semibold active:scale-[0.98]"
          style={{ border: '1.5px solid var(--color-primary)', color: 'var(--color-primary)', minHeight: '44px' }}>
          처음부터 다시
        </button>
      </div>

      {/* 중간에 멈춘 과를 처음으로 되돌리기 전에 확인 */}
      {confirming && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-4"
          style={{ backgroundColor: 'var(--color-overlay, rgba(0,0,0,0.45))' }} onClick={() => setConfirming(false)}>
          <div role="alertdialog" aria-modal="true" aria-labelledby={`rv-confirm-${lesson.id}`}
            className="w-full max-w-sm rounded-2xl p-5" onClick={e => e.stopPropagation()}
            style={{ backgroundColor: 'var(--color-surface)', boxShadow: '0 12px 32px rgba(0,0,0,0.25)' }}>
            <p id={`rv-confirm-${lesson.id}`} className="font-bold text-base mb-2">처음부터 다시 할까요?</p>
            <p className="text-sm mb-4" style={{ color: 'var(--color-text-secondary)' }}>
              ‘{lesson.title}’을(를) 지금 {pos + 1}단계까지 다시 보고 있어요.
              처음부터 다시 하면 첫 단계로 돌아가고, 전에 고른 답도 지워져서 새로 풀게 됩니다.
              ‘완료’ 표시는 그대로 남아요.
            </p>
            <div className="flex flex-col gap-2">
              <button onClick={() => { setConfirming(false); open() }}
                className="w-full py-3 rounded-xl text-white font-bold"
                style={{ background: 'var(--color-primary-gradient, var(--color-primary))' }}>
                진도 그대로 두고 이어서 하기
              </button>
              <button onClick={restart} className="w-full py-3 rounded-xl font-semibold"
                style={{ border: '1.5px solid var(--color-primary)', color: 'var(--color-primary)' }}>
                처음부터 다시 하기
              </button>
              <button onClick={() => setConfirming(false)} className="w-full py-2.5 text-sm"
                style={{ color: 'var(--color-text-secondary)' }}>
                취소
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
