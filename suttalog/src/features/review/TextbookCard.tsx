// 복습 화면 맨 위 '교재 PDF' 카드 — 빠알리 프라이머 복습의 카드와 같은 모양 (운영자 결정 2026-12-13, 시안 A)
import { useNavigate } from 'react-router-dom'

export default function TextbookCard() {
  const nav = useNavigate()
  return (
    <button onClick={() => nav('/review/textbook')}
      className="w-full mb-4 rounded-2xl p-3.5 text-left card-shadow transition-all active:scale-[0.98] flex items-center gap-3.5"
      style={{ backgroundColor: 'var(--color-surface)', border: '1.5px solid var(--color-border)', minHeight: 64 }}>
      <span className="text-2xl" aria-hidden="true">📕</span>
      <span className="flex-1 min-w-0">
        <span className="block font-bold text-sm">교재 PDF</span>
        <span className="block text-[11px] mt-0.5 leading-snug" style={{ color: 'var(--color-text-secondary)', wordBreak: 'keep-all' }}>앱 내용을 책으로 받기 · 전체 또는 과마다</span>
      </span>
      <span aria-hidden="true" style={{ color: 'var(--color-text-secondary)' }}>›</span>
    </button>
  )
}
