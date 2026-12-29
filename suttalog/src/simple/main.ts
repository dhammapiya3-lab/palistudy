// 경전으로 배우기 — 단순 화면(시각장애인용). 화면·동작은 두 앱 공용(shared/simple), 여기서는 과·진도·책갈피·로그인 연결만 넘김.
import { startSimple } from '../shared/simple/app'
import type { LessonDef } from '../shared/simple/data'
import { silaName } from '../shared/simple/data'
import { loadLesson } from '../features/lessons/lesson-registry'
import { LESSON_GROUPS, LESSON_META, LESSON_ORDER } from '../utils/lessons-meta'
import { library } from '../utils/library'
import { getSyncUser, initSync, initSyncOnStart, syncLogin, syncLoginLibrary, syncLogout } from '../utils/sync'
import { suttaProgress } from './progress'
import { BASIC_LESSONS } from './basics'
import { simpleSteps } from './cmt-ko'

initSyncOnStart() // 로그인한 적이 있으면 진도·책갈피를 다른 기기와 맞춤

// 과 목록 — 일반 화면 학습맵과 같은 순서·번호·묶음(독송문 먼저 · 경전 읽기)
const lessons: LessonDef[] = LESSON_ORDER.map((id, i) => {
  const g = LESSON_GROUPS.find(x => x.ids.includes(id))
  const sila = id === 'pancasila' || id === 'atthasila'
  const sutta = g?.key === 'sutta'
  return {
    id, no: i + 1, title: LESSON_META[id].title, group: g?.title,
    load: async () => simpleSteps(await loadLesson(id)),
    // 오계·팔계는 '첫째 계', 경전은 '구절 1', 나머지 독송문은 '문장 1'
    partName: sila ? silaName : sutta ? (n: number) => `구절 ${n}` : undefined,
    partsTitle: sila ? `${id === 'pancasila' ? '다섯' : '여덟'} 계 차례로 배우기` : sutta ? '구절 차례로 배우기' : undefined,
  }
})

void startSimple({
  searchApp: 'sutta',
  appName: '경전으로 배우기', lessons, progress: suttaProgress(), library,
  // 기초 다지기 — 첫 화면 '과 목록' 바로 아래 한 줄(운영자 결정 2026-12-13)
  basics: { title: '기초 다지기', lessons: BASIC_LESSONS },
  // 교재 PDF 받기 줄 — 일반 화면 '복습 맨 위 교재 PDF'의 짝(2026-12-13)
  textbook: true,
  account: {
    user: () => { const u = getSyncUser(); return u ? (u.displayName || u.email || '회원') : null },
    google: async () => { await initSync(); return syncLogin() },
    library: syncLoginLibrary,
    logout: syncLogout,
  },
})
