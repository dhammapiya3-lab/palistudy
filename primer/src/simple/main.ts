// 빠알리 프라이머 — 단순 화면(시각장애인용) 시안. 화면·동작은 두 앱 공용(shared/simple), 여기서는 과만 넘김.
import { startSimple } from '../shared/simple/app'
import { LESSON_SOURCES } from '../features/grammar/lesson-sources'

const L1 = LESSON_SOURCES.find(l => l.id === 'lesson-01')

void startSimple({
  appName: '빠알리 프라이머',
  lessons: L1 ? [{ id: L1.id, no: 1, title: '주격과 동사', load: L1.load, partsTitle: '문장 차례로 배우기' }] : [],
})
