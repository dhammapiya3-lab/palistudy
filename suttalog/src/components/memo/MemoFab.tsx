// 어느 화면에서나 쓰는 메모 버튼 (빠알리 프라이머와 같은 모양)
// 경전 과 화면은 아래 막대 위에 자기 메모 버튼이 따로 있어서 여기서는 숨김
import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import MemoModal from './MemoModal'
import { MEMO_FAB_STYLE } from './fab-style'
import { useHideOnScroll } from './useHideOnScroll'

export default function MemoFab() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const hidden = useHideOnScroll()
  // 설정 화면은 오른쪽에 스위치가 줄지어 있어 버튼이 가리므로 숨김 (메모는 설정 안 '피드백 메모'로 열 수 있음)
  // 학습 화면(경전·기초 다지기)·독송문 외우기·전체 경전·낱말 복습은 머리줄에 메모 단추가 있어 숨김(2026-12-08)
  if (pathname.startsWith('/learn/') || pathname.startsWith('/recite/') || pathname.startsWith('/full/') || pathname === '/review/words'
    || pathname === '/memos' || pathname === '/settings') return null
  // 복습 안쪽 화면은 아래쪽에 큰 버튼이 있어 조금 올림 (빠알리 프라이머와 같은 규칙)
  const raised = pathname.startsWith('/review/')
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        style={raised ? { ...MEMO_FAB_STYLE, bottom: 142 } : MEMO_FAB_STYLE}
        className={`group fixed z-40 rounded-full ${hidden ? 'translate-x-24 opacity-0 pointer-events-none' : ''} bg-amber-600 text-white shadow-lg flex items-center justify-center hover:bg-amber-700 active:scale-95 transition-all duration-300`}
        aria-label="피드백 메모 남기기"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={28} height={28} aria-hidden="true">
          <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
          <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
        </svg>
        <span role="tooltip" className="pointer-events-none absolute right-full mr-2 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-neutral-800 px-2.5 py-1.5 text-xs text-white shadow opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          피드백 메모 — 오류 신고·의견 남기기
        </span>
      </button>
      <MemoModal open={open} onClose={() => setOpen(false)} />
    </>
  )
}
