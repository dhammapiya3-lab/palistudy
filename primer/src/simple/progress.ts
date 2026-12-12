// 빠알리 프라이머 단순 화면의 진도 — 일반 화면과 같은 기록(suttalog2-storage)에 적고, 로그인했으면 같이 동기화
import type { Progress } from '../shared/simple/data'
import { useStore } from '../store/useStore'
import { LESSONS } from '../features/grammar/lessons'
import { isLessonCompleted, lessonPct, normalizeProgress } from '../utils/lesson-progress'
import { initSyncIfSignedIn } from '../utils/sync'

const meta = (id: string) => LESSONS.find(l => l.id === id)

export function primerProgress(): Progress {
  normalizeProgress()
  initSyncIfSignedIn()
  const st = () => useStore.getState()
  return {
    // 일반 화면 홈 '이어서 학습'과 같은 규칙: 최근 과(안 마침) → 그다음 안 마친 과 → 안 마친 첫 과
    next() {
      const s = st()
      const undone = (l: typeof LESSONS[number]) => !isLessonCompleted(s, l.id, l.stepCount)
      const i = s.lastLesson ? LESSONS.findIndex(l => l.id === s.lastLesson!.id) : -1
      if (i >= 0) {
        if (undone(LESSONS[i])) return LESSONS[i].id
        const after = LESSONS.slice(i + 1).find(undone)
        if (after) return after.id
      }
      return (LESSONS.find(undone) ?? LESSONS[0]).id
    },
    state(id) {
      const m = meta(id)
      if (!m) return { done: false, pct: 0 }
      return { done: isLessonCompleted(st(), id, m.stepCount), pct: lessonPct(st(), id, m.stepCount) }
    },
    // 앞으로만: 일반 화면에서 더 나아간 위치를 되돌리지 않음
    reach(id, at) {
      const s = st()
      const m = meta(id)
      if (!m || at <= (s.progress[id] ?? 0)) return
      s.setProgress(id, Math.min(at, m.stepCount))
      s.recordStudy()
    },
    complete(id) {
      const s = st()
      const m = meta(id)
      if (!m) return
      s.setProgress(id, m.stepCount)
      s.markCompleted(id)
      s.recordStudy()
    },
  }
}
