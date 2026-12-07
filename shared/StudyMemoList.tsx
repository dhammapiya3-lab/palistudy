// 학습 메모 목록 — 두 앱 메모 창 '내 메모' 탭 공용 (나만 보는 메모)
// 고치기는 목록 안에서 바로, 지우면 잠깐 '되돌리기'를 보여 줌
import { useEffect, useState } from 'react'
import type { Bookmark, LibraryStore } from './library-store'

function when(at: number): string {
  const d = new Date(at)
  return `${d.getMonth() + 1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`
}

export default function StudyMemoList({ store, onOpen, emptyText = '아직 학습 메모가 없어요.' }: {
  store: LibraryStore
  /** 메모를 쓴 자리로 가기 (자리가 없는 메모는 단추를 숨김) */
  onOpen?: (b: Bookmark) => void
  emptyText?: string
}) {
  const [list, setList] = useState<Bookmark[]>(() => store.read())
  const [editId, setEditId] = useState<string | null>(null)
  const [draft, setDraft] = useState('')
  const [gone, setGone] = useState<Bookmark | null>(null)
  useEffect(() => store.onChange(() => setList(store.read())), [store])
  useEffect(() => {
    if (!gone) return
    const t = window.setTimeout(() => setGone(null), 5000)
    return () => window.clearTimeout(t)
  }, [gone])

  const soft = { border: '1px solid var(--color-border)', color: 'var(--color-text-secondary)' }
  return (
    <div className="space-y-2">
      {list.length === 0 && <p className="text-sm py-2" style={{ color: 'var(--color-text-tertiary)' }}>{emptyText}</p>}
      {list.map(b => (
        <div key={b.id} className="rounded-xl p-3" style={{ border: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)' }}>
          <p className="text-xs" style={{ color: 'var(--color-text-tertiary)' }}>
            {b.translation || '메모'} · {when(b.up || b.at)}
          </p>
          {b.pali && <p lang="pi" className="pali-font text-sm mt-1" style={{ color: 'var(--color-primary)' }}>{b.pali}</p>}
          {editId === b.id ? (
            <>
              <textarea value={draft} onChange={e => setDraft(e.target.value)} rows={4} aria-label="학습 메모 고치기"
                className="w-full mt-2 rounded-lg p-2 text-sm bg-transparent resize-none focus:outline-none focus:ring-2 focus:ring-amber-500"
                style={{ border: '1px solid var(--color-border)' }} />
              <div className="flex gap-2 mt-2">
                <button type="button" onClick={() => { if (draft.trim()) store.update(b.id, { note: draft.trim() }); setEditId(null) }}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold text-white" style={{ backgroundColor: 'var(--color-primary)' }}>저장</button>
                <button type="button" onClick={() => setEditId(null)} className="px-3 py-1.5 rounded-full text-xs whitespace-nowrap" style={soft}>취소</button>
              </div>
            </>
          ) : (
            <>
              <p className="text-sm mt-1 whitespace-pre-line">{b.note}</p>
              <div className="flex gap-2 mt-2">
                {onOpen && b.lessonId && (
                  <button type="button" onClick={() => onOpen(b)} className="px-3 py-1.5 rounded-full text-xs whitespace-nowrap" style={soft}>이동</button>
                )}
                <button type="button" onClick={() => { setEditId(b.id); setDraft(b.note || '') }} className="px-3 py-1.5 rounded-full text-xs whitespace-nowrap" style={soft}>고치기</button>
                <button type="button" onClick={() => setGone(store.remove(b.id) || null)} className="px-3 py-1.5 rounded-full text-xs whitespace-nowrap" style={soft}>지우기</button>
              </div>
            </>
          )}
        </div>
      ))}
      {gone && (
        <p role="status" className="text-xs flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
          학습 메모를 지웠어요.
          <button type="button" onClick={() => { store.restore(gone); setGone(null) }} className="underline font-semibold">되돌리기</button>
        </p>
      )}
    </div>
  )
}
