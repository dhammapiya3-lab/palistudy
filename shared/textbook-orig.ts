// 교재 PDF 받기 화면 맨 위 '원문 각주판으로 받기' 한 줄 (운영자 결정 2026-12-16, 방법 1)
// · 켜면 아래 받기 단추가 모두 원문 각주판(/<앱>/textbook/orig/, 같은 파일 이름)을 받음 — 카드 배치는 그대로
// · 원문 각주판 목록(orig/index.json)이 없는 앱(빠알리 프라이머)은 이 줄이 나오지 않음
// · 고른 것은 기기에 기억(palistudy-textbook-orig = '1'), 단순 화면과 같은 기록
import { createContext, useContext } from 'react'

export const ORIG_KEY = 'palistudy-textbook-orig'
export const ORIG_TAG = ' (원문 각주)'

export function loadOrigPref(): boolean {
  try { return localStorage.getItem(ORIG_KEY) === '1' } catch { return false }
}
export function saveOrigPref(on: boolean): void {
  try { if (on) localStorage.setItem(ORIG_KEY, '1'); else localStorage.removeItem(ORIG_KEY) } catch { /* 기록 못 해도 화면은 그대로 */ }
}

/** 받기 단추가 쓸 폴더 주소와 저장 이름 꼬리 */
export const DownloadDir = createContext({ base: '', tag: '' })
export const useDownloadDir = () => useContext(DownloadDir)
