// 메모 플로팅 버튼 + 모달 셸
// 작성/수정은 MemoWriteTab, 목록은 MemoListTab에 위임

import { useState, useRef, useCallback, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { getMemos } from '../utils/memo'
import type { Memo } from '../utils/memo'
import type { ImageItem, Tab } from './memo-utils'
import MemoWriteTab from './MemoWriteTab'
import MemoListTab from './MemoListTab'
import AdminUnlock from './AdminUnlock'
import { isAdmin } from '../utils/admin'
import { useHideOnScroll } from './useHideOnScroll'
import { useMemoKind } from '../shared/memo-kind'
import StudyMemoList from '../shared/StudyMemoList'
import { studyMemos } from '../utils/study-memo'

const DRAFT_KEY = 'pali-memo-draft'

export default function MemoFab() {
  const [open, setOpen] = useState(false)
  const [admin, setAdmin] = useState(isAdmin)
  // 보관해 둔 곳(IndexedDB)에서 관리자 표시를 늦게 되살렸을 때 바로 반영
  useEffect(() => {
    const on = () => setAdmin(isAdmin())
    window.addEventListener('palistudy-admin-restored', on)
    return () => window.removeEventListener('palistudy-admin-restored', on)
  }, [])
  // 복습·문법표 안쪽 화면은 아래쪽에 큰 버튼이 있어 메모 버튼을 조금 올림
  const { pathname } = useLocation()
  const hidden = useHideOnScroll()
  const raised = pathname.startsWith("/review/") || pathname.startsWith("/tables")
  // 메모 단추를 누르면 먼저 쓰는 칸 (목록은 위쪽 탭으로)
  const [tab, setTab] = useState<Tab>('write')
  const [kind, setKind] = useMemoKind()
  const navigate = useNavigate()
  // 쓰던 새 메모는 기기에 임시 저장 → 창을 닫거나 새로고침해도 남아 있음
  const [text, setTextState] = useState(() => {
    try { return localStorage.getItem(DRAFT_KEY) || '' } catch { return '' }
  })
  const setText = useCallback((v: string) => {
    setTextState(v)
    try { if (v) localStorage.setItem(DRAFT_KEY, v); else localStorage.removeItem(DRAFT_KEY) } catch { /* 무시 */ }
  }, [])
  const [images, setImages] = useState<ImageItem[]>([])
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(false)
  const [memos, setMemos] = useState<Memo[]>([])
  const [loading, setLoading] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const orderCounter = useRef(0)

  // 메모 불러오기
  const loadMemos = useCallback(async () => {
    setLoading(true)
    const list = await getMemos()
    setMemos(list)
    setLoading(false)
  }, [])

  // 목록 탭 열 때 자동 로드
  useEffect(() => {
    if (open && tab === 'list') loadMemos()
  }, [open, tab, loadMemos])

  // 폼 초기화
  const resetForm = () => {
    setText('')
    images.forEach(i => { if (i.file) URL.revokeObjectURL(i.preview) })
    setImages([])
    orderCounter.current = 0
    setEditingId(null)
  }

  // 수정 모드 진입
  const startEdit = (memo: Memo) => {
    resetForm()
    setText(memo.text)
    setEditingId(memo.id!)
    const restored: ImageItem[] = memo.images.map((img, i) => ({
      preview: img.dataUrl,
      dataUrl: img.dataUrl,
      name: img.name,
      order: i + 1,
    }))
    setImages(restored)
    orderCounter.current = restored.length
    setTab('write')
  }

  const handleClose = () => {
    setOpen(false)
    // 수정 중이던 것만 초기화. 새 메모로 쓰던 글·사진은 남겨 둠 (다시 열면 이어 쓰기)
    if (editingId) resetForm()
    setTab('write')
    // 메모 버튼으로 포커스 되돌리기
    requestAnimationFrame(() => fabRef.current?.focus())
  }

  const fabRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const handleCloseRef = useRef(handleClose)
  useEffect(() => { handleCloseRef.current = handleClose })

  // 창이 열리면: Esc로 닫기 + Tab 이동을 창 안에 가둠
  useEffect(() => {
    if (!open) return
    const box = dialogRef.current
    const focusables = () => Array.from(box?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), textarea, input:not([type=hidden]):not(.hidden), [href], select, [tabindex]:not([tabindex="-1"])'
    ) || []).filter(el => el.offsetParent !== null)
    const first = focusables()[0]
    first?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); handleCloseRef.current() }
      if (e.key === 'Tab') {
        const list = focusables()
        if (!list.length) return
        const a = list[0], z = list[list.length - 1]
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus() }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      {/* 플로팅 메모 버튼 */}
      <button
        ref={fabRef}
        onClick={() => setOpen(true)}
        style={raised ? { bottom: 'calc(7.5rem + env(safe-area-inset-bottom))' } : undefined}
        className={`group fixed right-4 bottom-20 z-40 w-12 h-12 rounded-full
          bg-amber-600 text-white shadow-lg flex items-center justify-center
          hover:bg-amber-700 active:scale-95 transition-all duration-300 ${hidden ? 'translate-x-24 opacity-0 pointer-events-none' : ''}`}
        aria-label="메모 남기기"
        data-memo-fab=""
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth={2} className="w-6 h-6" aria-hidden="true">
          <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
          <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
        </svg>
        <span role="tooltip" className="pointer-events-none absolute right-full mr-2 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-neutral-800 px-2.5 py-1.5 text-xs text-white shadow opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          메모 — 학습 메모·피드백 메모
        </span>
      </button>

      {/* 모달 */}
      {open && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center
          justify-center bg-black/50"
          onClick={(e) => e.target === e.currentTarget && handleClose()}
        >
          <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="memo-title"
            className="bg-white dark:bg-neutral-800 text-neutral-900
            dark:text-neutral-100 w-full max-w-lg rounded-t-2xl sm:rounded-2xl
            max-h-[85vh] flex flex-col animate-[slideUp_0.2s_ease-out]">

            {/* 헤더 + 탭 */}
            <div className="border-b border-neutral-200 dark:border-neutral-700">
              <div className="flex items-center justify-between px-4 pt-3 pb-1">
                <h2 id="memo-title" className="font-bold text-lg">메모</h2>
                <button onClick={handleClose} aria-label="메모 닫기"
                  className="w-11 h-11 -mr-2 flex items-center justify-center rounded-full hover:bg-neutral-100
                    dark:hover:bg-neutral-700">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="w-5 h-5" fill="none"
                    stroke="currentColor" strokeWidth={2}>
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="flex px-4 gap-4" role="tablist">
                <button role="tab" aria-selected={tab === 'write'}
                  onClick={() => {
                    // 수정 중일 때만 비우고 새 메모로. 쓰던 새 메모 초안은 그대로 둠
                    if (editingId) resetForm()
                    setTab('write')
                  }}
                  className={`pb-2 text-sm font-medium border-b-2 transition-colors ${
                    tab === 'write'
                      ? 'border-amber-600 text-amber-700 dark:text-amber-400'
                      : 'border-transparent text-neutral-500 dark:text-neutral-400'
                  }`}>새 메모</button>
                <button role="tab" aria-selected={tab === 'study'} onClick={() => setTab('study')}
                  className={`pb-2 text-sm font-medium border-b-2 transition-colors ${
                    tab === 'study'
                      ? 'border-amber-600 text-amber-700 dark:text-amber-400'
                      : 'border-transparent text-neutral-500 dark:text-neutral-400'
                  }`}>학습 메모</button>
                <button role="tab" aria-selected={tab === 'list'} onClick={() => setTab('list')}
                  className={`pb-2 text-sm font-medium border-b-2 transition-colors ${
                    tab === 'list'
                      ? 'border-amber-600 text-amber-700 dark:text-amber-400'
                      : 'border-transparent text-neutral-500 dark:text-neutral-400'
                  }`}>{admin ? '전체 피드백' : '피드백 메모'}</button>
              </div>
            </div>

            {/* 작성/수정 탭 */}
            {tab === 'write' && (
              <MemoWriteTab
                text={text} setText={setText}
                images={images} setImages={setImages}
                editingId={editingId}
                sending={sending} setSending={setSending}
                done={done} setDone={setDone}
                resetForm={resetForm}
                setTab={setTab} loadMemos={loadMemos}
                orderCounter={orderCounter}
                kind={kind} setKind={setKind}
              />
            )}

            {/* 학습 메모 목록 — 나만 보는 메모 */}
            {tab === 'study' && (
              <div className="flex-1 overflow-y-auto p-4">
                <p className="text-xs mb-3 text-neutral-500 dark:text-neutral-400">🔒 학습 메모는 나만 봐요. 로그인하면 내 다른 기기에서도 보여요.</p>
                <StudyMemoList store={studyMemos}
                  onOpen={b => { navigate(`/learn/${b.lessonId}?step=${b.raw ?? 0}`); handleClose() }} />
              </div>
            )}

            {/* 목록 탭 */}
            {tab === 'list' && (
              <MemoListTab
                admin={admin}
                memos={memos} loading={loading}
                loadMemos={loadMemos}
                startEdit={startEdit}
                onClose={handleClose}
              />
            )}
            {tab === 'list' && <AdminUnlock admin={admin} onChange={setAdmin} />}
          </div>
        </div>
      )}
    </>
  )
}
