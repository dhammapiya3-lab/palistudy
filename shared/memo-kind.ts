// 메모 종류 고르기 — 두 앱 메모 창 공용
//  · 학습 메모: 나만 보는 공부 메모 (기기에 저장, 로그인하면 내 다른 기기와 맞춤)
//  · 피드백 메모: 오류 수정·개선 의견 (나와 운영자가 봄, 온라인 저장소)
import { useState } from 'react'

export type MemoKind = 'study' | 'feedback'

const KIND_KEY = 'palistudy-memo-kind' // 마지막으로 고른 종류 (기기마다)

/** 마지막으로 고른 종류를 기억하는 상태 — 처음에는 '학습 메모' */
export function useMemoKind(): [MemoKind, (k: MemoKind) => void] {
  const [kind, setKindState] = useState<MemoKind>(() => {
    try { return localStorage.getItem(KIND_KEY) === 'feedback' ? 'feedback' : 'study' } catch { return 'study' }
  })
  const setKind = (k: MemoKind) => {
    setKindState(k)
    try { localStorage.setItem(KIND_KEY, k) } catch { /* 무시 */ }
  }
  return [kind, setKind]
}

/** 종류별 안내 한 줄 */
export function memoKindHint(kind: MemoKind, place: string): string {
  return kind === 'study'
    ? `공부하며 떠오른 생각을 적어 두세요. 운영자도 볼 수 없어요 — ${place}`
    : `오류 수정, 개선 의견을 남겨 주세요. 운영자가 읽고 고쳐요 — ${place}`
}
