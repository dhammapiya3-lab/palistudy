// 학습 화면 머리줄의 돋보기 — 목차 단추 바로 옆 (운영자가 고른 자리, 2026-12-13 시안 ①-A)
interface Props { onClick: () => void; className?: string }

export default function StudySearchIcon({ onClick, className = '' }: Props) {
  return (
    <button onClick={onClick} aria-label="찾기 (낱말·구절)" title="찾기"
      className={`flex items-center justify-center rounded-full active:scale-90 transition-transform ${className}`}
      style={{ color: 'var(--color-text-secondary)' }}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-4-4" />
      </svg>
    </button>
  )
}
