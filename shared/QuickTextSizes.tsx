// 학습 화면 '가가' 창 아래의 한글 글자 크기·빠알리 글자 크기 조절 칸 — 두 앱 공용(2026-12-08)
// 설정 화면의 같은 칸과 같은 기록에 저장됨(각 앱이 get/set을 넘김)
import { useState } from 'react'
import SizeStepper from './SizeStepper'
import { NOTE_MIN, NOTE_MAX } from './note-size'

type Size = { get: () => number; set: (n: number) => number }

export default function QuickTextSizes({ note, pali }: {
  note: Size
  /** 빠알리 글자 크기(없으면 칸을 넣지 않음) */
  pali?: Size & { title: string; desc: string; min: number; max: number }
}) {
  const [n, setN] = useState(note.get())
  const [p, setP] = useState(pali ? pali.get() : 0)
  return (
    <>
      <SizeStepper icon="📝" title="한글 글자 크기" desc="한국어 뜻·설명·문법 해설 글자"
        compact value={n} min={NOTE_MIN} max={NOTE_MAX} onChange={v => setN(note.set(v))} />
      {pali && (
        <SizeStepper icon="📜" title={pali.title} desc={pali.desc}
          compact value={p} min={pali.min} max={pali.max} onChange={v => setP(pali.set(v))} />
      )}
    </>
  )
}
