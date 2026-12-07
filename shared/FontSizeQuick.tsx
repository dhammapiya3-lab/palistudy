// 학습 화면 머리줄의 '글씨 크기' 단추 — 누르면 작은 창에서 작게~가장 크게(6단계)를 바로 고름
// 두 앱 공용. 고른 값은 설정 화면의 '앱 전체 글씨 크기'와 같은 기록에 저장됨(각 앱이 onChange로 저장)
// 2026-12-08: 창 아래에 각 앱이 '한글 글자 크기'·'빠알리 글자 크기' 조절 칸(children)을 넣을 수 있게 함
// 2026-12-08: 창이 아래 '다음' 단추 띠에 가려 눌리지 않던 문제 — 창을 머리줄 밖(body 바로 아래)에 띄워 늘 맨 위에 보이게 함
// 2026-12-08 운영자 요청: 휴대폰에서 창이 학습 카드를 다 가려 바뀐 글씨를 볼 수 없음 —
//   창을 화면 아래쪽에 낮게 띄우고(카드는 위에 보임) 단추·조절 칸을 작게, 글자는 px 고정(앱 글씨를 키워도 창은 그대로)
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
      <button type="button" onClick={() => setOpen(o => !o)}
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
            // 화면 아래쪽 가운데에 낮게 띄움 — 위쪽 학습 카드를 보면서 크기를 고를 수 있게
            bottom: 'calc(0.5rem + env(safe-area-inset-bottom))', left: '50%', transform: 'translateX(-50%)',
            width: 'min(26rem, calc(100vw - 1rem))',
            maxHeight: '60dvh', overflowY: 'auto',
            backgroundColor: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            boxShadow: '0 -4px 24px rgba(0,0,0,0.18)',
          }}>
          <div className="flex items-center mb-2">
            <p className="flex-1 font-semibold" style={{ color: 'var(--color-text-secondary)', fontSize: '15px' }}>앱 전체 글씨 크기</p>
            <button type="button" onClick={() => setOpen(false)} aria-label="글씨 크기 창 닫기"
              className="px-3 h-9 rounded-full font-semibold active:scale-95"
              style={{ backgroundColor: 'var(--color-border)', fontSize: '14px' }}>닫기</button>
          </div>
          <FontSizeButtons value={value} onChange={pick} compact />
          {children && <div className="mt-2 space-y-2">{children}</div>}
        </div>,
        document.body,
      )}
    </div>
  )
}
