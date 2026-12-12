// 빠알리 프라이머 — 단순 화면(시각장애인용). 화면·동작은 두 앱 공용(shared/simple), 여기서는 과와 진도 기록만 넘김.
import { startSimple } from '../shared/simple/app'
import type { LessonDef } from '../shared/simple/data'
import { LESSON_SOURCES } from '../features/grammar/lesson-sources'
import { primerProgress } from './progress'

// 과 목록 묶음 — 일반 화면 과목 화면과 같은 나눔 (묶음의 첫 과 id → 묶음 이름)
const GROUP_START: Record<string, string> = {
  'lesson-00': '기초',
  'lesson-01': '남성 -a 명사 8격',
  'lesson-09': '동사 활용',
  'lesson-17': '여성명사와 분사',
  'lesson-24': '고급',
  'lesson-sandhi': '연성법',
  'lesson-absolute': '경전 읽기 문법',
}

let group = ''
const lessons: LessonDef[] = LESSON_SOURCES.map(l => {
  group = GROUP_START[l.id] ?? group
  return { id: l.id, title: l.title, group, load: l.load }
})

void startSimple({ appName: '빠알리 프라이머', lessons, progress: primerProgress() })
