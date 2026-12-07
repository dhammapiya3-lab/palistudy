// 메모 작성/수정 탭 UI
import { useRef, useCallback, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { saveMemo, updateMemo, fileToDataUrl, lastMemoError } from '../utils/memo'
import { friendlyError } from '../utils/memo-fit'
import type { MemoImage } from '../utils/memo'
import { getPageName, getCurrentPageId, type ImageItem, type Tab } from './memo-utils'
import { isAdmin } from '../utils/admin'
import { studyMemos } from '../utils/study-memo'
import { getLoadedLesson } from '../features/grammar/lessons'
import MemoKindPicker from '../shared/MemoKindPicker'
import { memoKindHint, type MemoKind } from '../shared/memo-kind'

/** 학습 메모에 함께 적을 자리 — 지금 보고 있는 과·단계와 그 단계의 빠알리 */
function studyPlace(path: string) {
  const info = window.currentLessonInfo
  if (!path.startsWith('/learn/') || !info) return { translation: getPageName(path) }
  const lesson = getLoadedLesson(info.lessonId)
  const step = lesson?.steps[info.stepIndex] as { word?: string; pali?: string } | undefined
  return {
    translation: `${lesson?.title || info.lessonId} · ${info.stepIndex + 1}단계`,
    pali: step?.word || step?.pali || '', lessonId: info.lessonId, raw: info.stepIndex,
  }
}

interface Props {
  text: string
  setText: (v: string) => void
  images: ImageItem[]
  setImages: React.Dispatch<React.SetStateAction<ImageItem[]>>
  editingId: string | null
  sending: boolean
  setSending: (v: boolean) => void
  done: boolean
  setDone: (v: boolean) => void
  resetForm: () => void
  setTab: (t: Tab) => void
  loadMemos: () => void
  orderCounter: React.MutableRefObject<number>
  /** 학습 메모(나만 봄) / 피드백 메모(운영자도 봄) */
  kind: MemoKind
  setKind: (k: MemoKind) => void
}

export default function MemoWriteTab({
  text, setText, images, setImages,
  editingId, sending, setSending, done, setDone,
  resetForm, setTab, loadMemos, orderCounter, kind, setKind,
}: Props) {
  const fileRef = useRef<HTMLInputElement>(null)
  const location = useLocation()
  const [error, setError] = useState('')  // 저장 실패 이유

  // 이미지 추가
  const addImages = useCallback((files: FileList | File[]) => {
    setImages(prev => {
      const next = [...prev]
      for (const f of Array.from(files)) {
        // 휴대폰 사진은 5MB가 넘는 경우가 많음 → 어차피 줄여서 저장하므로 25MB까지 허용
        if (f.size > 25 * 1024 * 1024) { setError(`사진이 너무 커서 뺐어요: ${f.name}`); continue }
        orderCounter.current += 1
        next.push({
          file: f,
          preview: URL.createObjectURL(f),
          name: f.name,
          order: orderCounter.current,
        })
      }
      return next
    })
  }, [setImages, orderCounter])

  // 붙여넣기
  const handlePaste = useCallback((e: React.ClipboardEvent) => {
    const items = e.clipboardData?.items
    if (!items) return
    const files: File[] = []
    for (const item of Array.from(items)) {
      if (item.type.startsWith('image/')) {
        const f = item.getAsFile()
        if (f) files.push(f)
      }
    }
    if (files.length > 0) {
      e.preventDefault()
      addImages(files)
    }
  }, [addImages])

  const removeImage = (order: number) => {
    setImages(prev => {
      const item = prev.find(i => i.order === order)
      if (item?.file) URL.revokeObjectURL(item.preview)
      return prev.filter(i => i.order !== order)
    })
  }

  // 새 메모 전송 또는 수정 저장
  const handleSubmit = async () => {
    if (!text.trim() && images.length === 0) return
    setSending(true)
    setError('')
    const pageId = getCurrentPageId(location.pathname)

    // 학습 메모: 이 기기에 저장(로그인하면 내 다른 기기와 맞춤) — 사진은 넣지 않음
    const study = kind === 'study' && !editingId

    let ok = false
    try {
      if (study) {
        const { pali = '', ...place } = studyPlace(location.pathname)
        studyMemos.addNote({ note: text.trim(), pali, ...place })
        ok = true
      } else if (editingId) {
        const finalImages: MemoImage[] = []
        const sorted = [...images].sort((a, b) => a.order - b.order)
        for (let i = 0; i < sorted.length; i++) {
          const img = sorted[i]
          if (img.file) {
            const dataUrl = await fileToDataUrl(img.file)
            finalImages.push({ order: i + 1, dataUrl, name: img.name })
          } else if (img.dataUrl) {
            finalImages.push({ order: i + 1, dataUrl: img.dataUrl, name: img.name })
          }
        }
        ok = await updateMemo(editingId, text, finalImages, pageId)
      } else {
        const files = [...images].sort((a, b) => a.order - b.order).map(i => i.file!).filter(Boolean)
        ok = await saveMemo(getPageName(location.pathname), text, files, pageId)
      }
      if (!ok) setError(lastMemoError || '저장하지 못했어요. 잠시 후 다시 시도해 주세요.')
    } catch (e) {
      setError(friendlyError(e))
    }

    setSending(false)
    if (ok) {
      setDone(true)
      setTimeout(() => {
        setDone(false)
        resetForm()
        if (study) setTab('study')
        else if (editingId) {
          setTab('list')
          loadMemos()
        }
      }, 1200)
    }
  }

  return (
    <>
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {editingId && (
          <p className="text-xs text-amber-600 font-medium">수정 중...</p>
        )}
        {/* 메모 종류 — 고치는 중(피드백 메모)에는 바꿀 수 없음 */}
        <MemoKindPicker kind={editingId ? 'feedback' : kind} onChange={setKind} disabled={!!editingId} />
        <p className="text-xs text-neutral-500 dark:text-neutral-400">
          {editingId
            ? '내용을 수정하고 저장하세요.'
            : memoKindHint(kind, studyPlace(location.pathname).translation)}
        </p>
        {/* 위치 번호는 관리자 기기에서만 (일반 사용자에게는 필요 없는 글자) */}
        {isAdmin() && (
          <p className="text-[11px] text-neutral-500 dark:text-neutral-400 font-mono">
            단계 ID: {getCurrentPageId(location.pathname)}
          </p>
        )}

        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          onPaste={handlePaste}
          placeholder="메모 내용을 입력하세요..."
          aria-label="메모 내용"
          rows={5}
          className="w-full rounded-lg border border-neutral-300
            dark:border-neutral-600 bg-transparent p-3 text-sm
            resize-none focus:outline-none focus:ring-2
            focus:ring-amber-500"
        />

        {/* 이미지 미리보기 */}
        {images.length > 0 && (
          <div className="grid grid-cols-3 gap-2">
            {[...images].sort((a, b) => a.order - b.order).map(img => (
              <div key={img.order} className="relative group">
                <img src={img.preview} alt={`이미지 ${img.order}`}
                  className="w-full h-24 object-cover rounded-lg
                    border border-neutral-200 dark:border-neutral-600" />
                <span className="absolute top-1 left-1 bg-amber-600
                  text-white text-xs w-5 h-5 rounded-full flex
                  items-center justify-center font-bold">
                  {img.order}
                </span>
                <button onClick={() => removeImage(img.order)}
                  aria-label={`이미지 ${img.order} 빼기`}
                  className="absolute top-0 right-0 w-11 h-11 flex items-start justify-end p-1">
                  <span aria-hidden="true" className="bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">×</span>
                </button>
              </div>
            ))}
          </div>
        )}

        {(kind === 'feedback' || editingId) && <>
        <input ref={fileRef} type="file" accept="image/*" multiple
          className="hidden"
          onChange={e => e.target.files && addImages(e.target.files)} />
        <button onClick={() => fileRef.current?.click()}
          className="flex items-center gap-2 text-sm text-amber-600
            hover:text-amber-700 dark:text-amber-400">
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none"
            stroke="currentColor" strokeWidth={2}>
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>
          이미지 첨부
        </button>
        </>}
      </div>

      {/* 저장 실패 안내 — 쓴 글은 그대로 남아 있으니 다시 보내기 가능 */}
      {error && (
        <div role="alert" className="mx-4 mb-1 rounded-lg bg-red-50 dark:bg-red-950/40
          border border-red-200 dark:border-red-800 px-3 py-2 text-xs text-red-700 dark:text-red-300">
          {error}
          <span className="block mt-1 opacity-70">쓴 내용은 지워지지 않았어요. 버튼을 다시 눌러 보세요.</span>
        </div>
      )}

      {/* 하단 버튼 */}
      <div className="px-4 py-3 border-t border-neutral-200
        dark:border-neutral-700 flex gap-2">
        {editingId && (
          <button onClick={() => { resetForm(); setTab('list') }}
            className="px-4 py-2.5 rounded-lg border border-neutral-300
              dark:border-neutral-600 text-sm">
            취소
          </button>
        )}
        <div className="flex-1">
          {done ? (
            <div className="text-center text-green-600 font-medium py-2">
              {editingId ? '수정 완료!' : kind === 'study' ? '저장했어요!' : '전송 완료!'}
            </div>
          ) : (
            <button onClick={handleSubmit} disabled={sending}
              className="w-full py-2.5 rounded-lg bg-amber-600 text-white
                font-medium hover:bg-amber-700 disabled:opacity-50
                transition-colors">
              {sending ? '저장 중...' : editingId ? '수정 저장' : kind === 'study' ? '학습 메모 저장' : error ? '다시 보내기' : '피드백 보내기'}
            </button>
          )}
        </div>
      </div>
    </>
  )
}
