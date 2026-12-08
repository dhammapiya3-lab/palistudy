// 독송문 외우기 책갈피 — 한 줄(RECITE_LINE_RAW + 줄 번호) 또는 전체 경전(RECITE_FULL_RAW)을 내 서재에 넣고 뺌
import { useEffect, useState } from 'react'
import { library } from '../../utils/library'

type Mark = { pali: string; pronKo?: string; translation?: string }

export function useReciteMark(lessonId: string, raw: number) {
  const [marked, setMarked] = useState(false)
  useEffect(() => {
    const check = () => setMarked(!!library.findLesson(lessonId, raw))
    check()
    return library.onChange(check)
  }, [lessonId, raw])
  const toggle = (m: Mark) => library.toggleLesson({ lessonId, raw, ...m })
  return { marked, toggle }
}
