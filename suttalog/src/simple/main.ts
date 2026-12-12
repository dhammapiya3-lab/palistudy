// 경전으로 배우기 — 단순 화면(시각장애인용) 시안. 화면·동작은 두 앱 공용(shared/simple), 여기서는 과만 넘김.
import { startSimple } from '../shared/simple/app'
import { silaName } from '../shared/simple/data'
import { loadLesson } from '../features/lessons/lesson-registry'
import { library } from '../utils/library'
import { getSyncUser, initSync, initSyncOnStart, syncLogin, syncLoginLibrary, syncLogout } from '../utils/sync'

initSyncOnStart() // 로그인한 적이 있으면 책갈피를 다른 기기와 맞춤

void startSimple({
  appName: '경전으로 배우기',
  lessons: [
    { id: 'pancasila', no: 3, title: '오계', load: () => loadLesson('pancasila'), partName: silaName, partsTitle: '다섯 계 차례로 배우기' },
  ],
  library,
  account: {
    user: () => { const u = getSyncUser(); return u ? (u.displayName || u.email || '회원') : null },
    google: async () => { await initSync(); return syncLogin() },
    library: syncLoginLibrary,
    logout: syncLogout,
  },
})
