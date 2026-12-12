// 기초 다지기 레슨(알파벳·단어·문법·독해) 머리줄 — ✕ | 글씨 크기 · 책갈피 · 메모, 아래 줄에 과 이름
// 2026-12-08 운영자 요청: 경전 공부 화면·독송문 외우기처럼 기초 다지기에도 세 단추를 둠(같은 '가가' 창·메모 창)
import ReciteTools from '../recite/ReciteTools'
import { MarkButton } from '../recite/ReciteFrame'
import { useReciteMark } from '../recite/recite-mark'
import type { BasicKind } from './basics'
import { basicMarkId } from './basic-mark'

type Mark = { pali: string; pronKo?: string; translation?: string }

type Props = {
  kind: BasicKind
  id: string
  title: string
  onClose: () => void
  /** 책갈피할 글(예문·게송·낱말). 없으면 책갈피 단추를 숨김 */
  mark: Mark | null
  /** 같은 레슨 안의 자리(0 = 예문·게송, 1부터 = 낱말 카드 등) */
  raw?: number
}

export default function BasicHeader({ kind, id, title, onClose, mark, raw = 0 }: Props) {
  const { marked, toggle } = useReciteMark(basicMarkId(kind, id), raw)
  return (
    <div className="max-w-lg mx-auto px-2 pt-3 pb-1">
      <div className="flex items-center gap-1">
        <button onClick={onClose} aria-label="레슨 닫기" className="text-xl w-11 h-11 flex items-center justify-center rounded-full shrink-0">✕</button>
        <div className="flex-1 min-w-0 flex justify-end">
          <ReciteTools memoPage={`기초 다지기 · ${title}`} memoStepId={`${kind}/${id}/${raw}`} pali={mark?.pali ?? ''}
            mark={mark ? <MarkButton marked={marked} onClick={() => toggle(mark)} /> : null} />
        </div>
      </div>
      {/* 과 이름은 단추 아래 줄에(좁은 휴대폰에서도 잘리지 않게) */}
      <h1 className="text-sm font-semibold px-2 pb-1">{title}</h1>
    </div>
  )
}
