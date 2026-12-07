// 학습 메모 저장소 (경전으로 배우기) — 나만 보는 공부 메모. 공용 코드 shared/library-store.ts
// 'suttalog-'로 시작해서 로그인하면 내 다른 기기와 맞춤(sync.ts에서 내 서재처럼 합침)
import { createLibraryStore } from '../shared/library-store'

export const studyMemos = createLibraryStore('suttalog-study-memos')
