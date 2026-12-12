// 경전으로 배우기 — 단순 화면(시각장애인용) 시안. 화면·동작은 두 앱 공용(shared/simple), 여기서는 과만 넘김.
import { startSimple } from '../shared/simple/app'
import { silaName } from '../shared/simple/data'
import { loadLesson } from '../features/lessons/lesson-registry'

void startSimple({
  appName: '경전으로 배우기',
  lessons: [
    { id: 'pancasila', no: 3, title: '오계', load: () => loadLesson('pancasila'), partName: silaName, partsTitle: '다섯 계 차례로 배우기' },
  ],
})
