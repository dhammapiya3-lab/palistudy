// 설정 화면의 켜기/끄기 스위치 (Settings·TextSizeExtra 함께 씀)

/** 애니메이션 토글 스위치 */
export default function Toggle({ value, onChange, label }: { value: boolean; onChange: () => void; label: string }) {
  return (
    <button
      onClick={onChange}
      aria-label={label}
      className="relative w-[50px] h-[28px] rounded-full transition-colors duration-300 flex-shrink-0"
      style={{ backgroundColor: value ? 'var(--color-accent)' : 'var(--color-border)' }}
      role="switch"
      aria-checked={value}
    >
      <span
        className="absolute inset-0.5 rounded-full transition-opacity duration-300"
        style={{
          background: value ? 'linear-gradient(135deg, rgba(255,255,255,0.15), transparent)' : 'none',
        }}
      />
      <span
        className="absolute top-[3px] w-[22px] h-[22px] bg-white rounded-full transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
        style={{
          left: value ? '25px' : '3px',
          boxShadow: '0 1px 4px rgba(0,0,0,0.18)',
        }}
      />
    </button>
  )
}
