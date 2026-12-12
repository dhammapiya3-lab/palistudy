// 첫 화면 머리줄의 돋보기 단추 — 누르면 찾기 화면(/search)이 열림
interface Props { onClick: () => void; className?: string }

export default function SearchButton({ onClick, className = 'bg-white/20' }: Props) {
  return (
    <button onClick={onClick} aria-label="찾기 (낱말·구절)"
      className={`shrink-0 rounded-full flex items-center justify-center active:scale-95 transition-transform ${className}`}
      style={{ width: 40, height: 40 }}>
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-4-4" />
      </svg>
    </button>
  )
}
