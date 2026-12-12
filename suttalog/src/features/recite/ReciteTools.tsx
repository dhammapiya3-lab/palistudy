// 독송문 외우기 머리줄 오른쪽 단추 — 글씨 크기 | 책갈피 | 메모 (2026-12-08 운영자 요청)
// 글씨 크기는 경전 공부 화면의 '가가' 창과 같은 값, 메모는 같은 메모 창(학습 메모·피드백)을 씀
import { useEffect, useState, type ReactNode } from 'react'
import FontSizeQuick from '../../shared/FontSizeQuick'
import QuickTextSizes from '../../shared/QuickTextSizes'
import MemoModal from '../../components/memo/MemoModal'
import { setMemoContext } from '../../utils/memo-cloud'
import { getUiFont, setUiFont } from '../../utils/ui-font'
import { getNoteSize, setNoteSize, getPaliSize, setPaliSize, PALI_MIN, PALI_MAX } from '../../utils/display-prefs'
import { isMarkHidden, isMemoHidden } from '../../utils/easy-mode'

type Props = {
  /** 책갈피 단추(가운데) */
  mark: ReactNode
  /** 메모 창이 알 '지금 위치' — 이름·화면 주소·빠알리 줄 */
  memoPage: string
  memoStepId: string
  pali: string
}

export default function ReciteTools({ mark, memoPage, memoStepId, pali }: Props) {
  const [showMemo, setShowMemo] = useState(false)
  // 쉬운 화면(또는 설정의 '책갈피 숨기기'·'메모 숨기기')이면 단추를 숨김
  const [hideMark] = useState(isMarkHidden)
  const [hideMemo] = useState(isMemoHidden)

  useEffect(() => { setMemoContext({ stepId: memoStepId, page: memoPage, pali }) }, [memoStepId, memoPage, pali])
  useEffect(() => () => setMemoContext(null), [])

  return (
    // 좁은 휴대폰·큰 글씨에서 단추가 화면 밖으로 나가지 않게 줄을 바꿔 오른쪽 정렬
    <div className="flex flex-wrap items-center justify-end gap-1.5 min-w-0">
      <FontSizeQuick initial={getUiFont()} onChange={setUiFont} className="w-10 h-11">
        <QuickTextSizes note={{ get: getNoteSize, set: setNoteSize }}
          pali={{ get: getPaliSize, set: setPaliSize, min: PALI_MIN, max: PALI_MAX,
            title: '빠알리 글자 크기', desc: '외우는 줄의 빠알리 글자' }} />
      </FontSizeQuick>
      {!hideMark && mark}
      {!hideMemo && (
        <button onClick={() => setShowMemo(true)} aria-label="메모 남기기"
          className="shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold"
          style={{ border: '1px solid var(--color-border)', color: 'var(--color-text-secondary)', backgroundColor: 'var(--color-surface)' }}>
          📝 메모
        </button>
      )}
      <MemoModal open={showMemo} onClose={() => setShowMemo(false)} />
    </div>
  )
}
