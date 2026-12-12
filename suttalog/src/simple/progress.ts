// 경전으로 배우기 단순 화면의 진도 — 일반 화면과 같은 기록(suttalog-progress-·done-·last-studied)에 적음
// 로그인했으면 sync.ts가 이 기록이 바뀔 때 저절로 다른 기기와 맞춤
import type { Progress } from '../shared/simple/data'
import { PEEK_STEPS, RAW_TOTALS, getCurrentLessonId, getLessonProgress, setLessonPos } from '../utils/lesson-progress'
import { markStudyToday } from '../utils/study-time'

// 마지막으로 공부한 과 — 일반 화면(learn-extras.ts touchLastStudied)과 같은 기록
const touchLastStudied = (id: string) => localStorage.setItem('suttalog-last-studied', JSON.stringify({ id, at: Date.now() }))

const total = (id: string) => getLessonProgress(id).total || RAW_TOTALS[id] || 1

export function suttaProgress(): Progress {
  return {
    // 일반 화면 홈 '이어서 학습하기'와 같은 규칙(lesson-progress.ts)
    next: () => getCurrentLessonId(),
    state(id) {
      const p = getLessonProgress(id)
      return { done: p.done, pct: Math.floor(p.ratio * 100) }
    },
    // 앞으로만: 일반 화면에서 더 나아간 위치를 되돌리지 않음. at은 원본 단계 번호(다음에 열 단계)
    reach(id, at) {
      const p = getLessonProgress(id)
      const to = Math.min(at, total(id) - 1)
      if (to <= p.step) return
      setLessonPos(id, to)
      markStudyToday()
      // 잠깐 열어 본 과(5단계 미만)는 '이어서 학습하기'로 치지 않음 — 일반 화면과 같음
      if (to >= PEEK_STEPS) touchLastStudied(id)
    },
    complete(id) {
      localStorage.setItem(`suttalog-done-${id}`, 'true')
      setLessonPos(id, total(id) - 1)
      markStudyToday()
      touchLastStudied(id)
    },
  }
}
