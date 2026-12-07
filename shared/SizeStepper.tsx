// 설정 > 글씨 크기의 '− 숫자 +' 조절 칸 — 해설 글자 크기·빠알리 글자 크기에 함께 씀(두 앱 공용)
import type { ReactNode } from 'react'

const stepBtn = 'w-11 h-11 rounded-full flex items-center justify-center text-lg font-bold active:scale-90 shrink-0 disabled:opacity-40'

export default function SizeStepper({ icon, title, desc, value, min, max, onChange, children }: {
  icon: string
  title: string
  /** 무엇이 바뀌는지 한 줄 설명 */
  desc: string
  value: number
  min: number
  max: number
  onChange: (n: number) => void
  /** 미리 보기 */
  children?: ReactNode
}) {
  return (
    <div className="pt-3" style={{ borderTop: '1px solid var(--color-border)' }}>
      <p className="text-sm font-semibold"><span aria-hidden="true">{icon} </span>{title}</p>
      <p className="text-xs mt-0.5 mb-3" style={{ color: 'var(--color-text-secondary)' }}>{desc}</p>
      <div className="flex items-center gap-4">
        <button type="button" onClick={() => onChange(value - 1)} disabled={value <= min} aria-label={`${title} 작게`}
          className={stepBtn} style={{ backgroundColor: 'var(--color-border)' }}>−</button>
        <span className="text-sm font-mono flex-1 text-center" aria-live="polite">{value}px</span>
        <button type="button" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label={`${title} 크게`}
          className={stepBtn} style={{ backgroundColor: 'var(--color-border)' }}>+</button>
      </div>
      {children}
    </div>
  )
}
