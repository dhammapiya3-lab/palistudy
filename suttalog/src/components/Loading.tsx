// 화면 파일을 받는 동안 보여 주는 안내 (예전 화면이 멈춘 것처럼 보이지 않게)
export default function Loading() {
  return (
    <div className="flex items-center justify-center pt-32" role="status" aria-live="polite">
      <span className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>불러오는 중…</span>
    </div>
  )
}
