// 화면 글씨 크기 고르기 단추 6개(작게·보통·크게·매우 크게·아주 크게·가장 크게), 한 줄에 3개씩 — 두 앱 설정 화면 공용
import { FONT_SIZES, type FontSizeKey } from './font-scale'

export default function FontSizeButtons({ value, onChange, compact = false }: {
  value: FontSizeKey
  onChange: (key: FontSizeKey) => void
  /** 학습 화면 '가가' 창용 작은 단추(높이를 줄여 창이 화면을 덜 가리게) */
  compact?: boolean
}) {
  return (
    <div className="grid grid-cols-3 gap-2" role="group" aria-label="앱 전체 글씨 크기">
      {FONT_SIZES.map(s => {
        const on = value === s.key
        return (
          <button key={s.key} type="button" onClick={() => onChange(s.key)} aria-pressed={on}
            className={`${compact ? 'min-h-9 py-1' : 'min-h-11 py-2'} px-1 rounded-xl text-center font-semibold transition-all active:scale-95 leading-tight`}
            style={{
              // 단추 글자는 단계별 크기를 미리 보여 줌(좁은 휴대폰에서도 한 줄에 3개가 들어가게 px로 고정, 최대 17px)
              fontSize: `${Math.min(s.px - 6, compact ? 15 : 17)}px`,
              backgroundColor: on ? 'var(--color-primary-dark)' : 'var(--color-surface-elevated)',
              color: on ? 'white' : 'var(--color-text)',
              border: on ? '1.5px solid var(--color-primary-dark)' : '1.5px solid var(--color-border)',
            }}>
            {s.label}
          </button>
        )
      })}
    </div>
  )
}
