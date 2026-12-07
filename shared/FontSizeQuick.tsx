// 학습 화면 머리줄의 '글씨 크기' 단추 — 누르면 작은 창에서 작게~가장 크게(6단계)를 바로 고름
// 두 앱 공용. 고른 값은 설정 화면의 '앱 전체 글씨 크기'와 같은 기록에 저장됨(각 앱이 onChange로 저장)
// 2026-12-08: 창 아래에 각 앱이 '한글 글자 크기'·'빠알리 글자 크기' 조절 칸(children)을 넣을 수 있게 함
// 2026-12-08: 창이 아래 '다음' 단추 띠에 가려 눌리지 않던 문제 — 창을 머리줄 밖(body 바로 아래)에 띄워 늘 맨 위에 보이게 함
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import FontSizeButtons from './FontSizeButtons'
import type { FontSizeKey } from './font-scale'

export default function FontSizeQuick({ initial, onChange, className = 'w-11 h-11', children }: {
  initial: FontSizeKey
  onChange: (key: FontSizeKey) => void
  className?: string
  /** 6단계 단추 아래에 넣는 조절 칸(해설·빠알리 글자 크기) */
  children?: ReactNode
}) {
  const [open, setOpen] = useState(false)
  const [top, setTop] = useState(0)
  const [value, setValue] = useState<FontSizeKey>(initial)
  const boxRef = useRef<HTMLDivElement>(null)
  const popRef = useRef<HTMLDivElement>(null)

  // 창 밖을 누르거나 Esc를 누르면 닫음
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node
      if (boxRef.current?.contains(t) || popRef.current?.contains(t)) return
      setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const pick = (key: FontSizeKey) => { setValue(key); onChange(key) }

  return (
    <div ref={boxRef} className="relative shrink-0">
      <button type="button" onClick={e => { setTop(e.currentTarget.getBoundingClientRect().bottom + 4); setOpen(o => !o) }}
        aria-label="글씨 크기 조절" aria-haspopup="dialog" aria-expanded={open} title="글씨 크기"
        className={`${className} flex items-center justify-center rounded-full active:scale-90 transition-transform`}
        style={{ color: open ? 'var(--color-primary)' : 'var(--color-text-secondary)' }}>
        {/* 작은 '가' + 큰 '가' 모양 (화면 글씨 크기와 상관없이 같은 크기) */}
        <span aria-hidden="true" className="font-bold leading-none" style={{ fontSize: '12px' }}>가</span>
        <span aria-hidden="true" className="font-bold leading-none" style={{ fontSize: '18px' }}>가</span>
      </button>
      {open && createPortal(
        <div ref={popRef} role="dialog" aria-label="글씨 크기"
          className="fixed z-[60] rounded-2xl p-3 shadow-lg"
          style={{
            // 화면 오른쪽에 붙여 띄움(머리줄 단추 위치와 상관없이 화면 밖으로 넘치지 않게)
            top, right: '0.5rem',
            width: 'min(22rem, calc(100vw - 1rem))',
            // 조절 칸까지 넣으면 길어지므로 화면 아래로 넘치면 창 안에서 밀어 봄
            maxHeight: `calc(100dvh - ${top}px - 0.5rem)`, overflowY: 'auto',
            backgroundColor: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
          }}>
          <p className="text-sm font-semibold mb-2" style={{ color: 'var(--color-text-secondary)' }}>앱 전체 글씨 크기</p>
          <FontSizeButtons value={value} onChange={pick} />
          {children && <div className="mt-3 space-y-3">{children}</div>}
        </div>,
        document.body,
      )}
    </div>
  )
}
