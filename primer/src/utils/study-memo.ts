// 학습 메모 저장소 (빠알리 프라이머) — 나만 보는 공부 메모. 공용 코드 shared/library-store.ts
// 로그인하면 내 다른 기기와 맞춤(sync.ts에서 내 서재처럼 합침)
import { createLibraryStore } from '../shared/library-store'

export const studyMemos = createLibraryStore('primer-study-memos')
