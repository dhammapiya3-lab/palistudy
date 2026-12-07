// 메모 종류 고르기 단추 두 개 — 두 앱 메모 창 공용 (종류 이름·기억은 memo-kind.ts)
import type { MemoKind } from './memo-kind'

const KINDS: { key: MemoKind; icon: string; title: string; who: string }[] = [
  { key: 'study', icon: '📒', title: '학습 메모', who: '나만 봐요' },
  { key: 'feedback', icon: '💬', title: '피드백 메모', who: '나와 운영자가 봐요' },
]

/** 고치는 중에는 바꿀 수 없게 disabled */
export default function MemoKindPicker({ kind, onChange, disabled }: {
  kind: MemoKind
  onChange: (k: MemoKind) => void
  disabled?: boolean
}) {
  return (
    <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="메모 종류">
      {KINDS.map(k => {
        const on = kind === k.key
        return (
          <button key={k.key} type="button" role="radio" aria-checked={on} disabled={disabled && !on}
            onClick={() => onChange(k.key)}
            className="rounded-xl px-2 py-2 text-left active:scale-[0.98] transition-transform disabled:opacity-40"
            style={{
              border: on ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
              backgroundColor: on ? 'color-mix(in srgb, var(--color-primary) 10%, var(--color-surface))' : 'var(--color-surface)',
            }}>
            <span className="block text-sm font-bold" style={{ color: on ? 'var(--color-primary)' : 'var(--color-text)' }}>
              <span aria-hidden="true">{k.icon} </span>{k.title}
            </span>
            <span className="block text-xs mt-0.5" style={{ color: 'var(--color-text-secondary)' }}>🔒 {k.who}</span>
          </button>
        )
      })}
    </div>
  )
}

