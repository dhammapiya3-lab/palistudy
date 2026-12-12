// 쉬운 화면 — 빠알리 프라이머의 '쉬운 화면'과 같은 동작
// 저장 키: 'suttalog-easy-mode' = 'on' | 'off'(기본)
// 켜면: 해설 글자 16px 이상(예전 '큰 글씨') · 책갈피·메모 단추·쓰기 문제 숨김 · 보기 2개 · 구절이 나오면 소리 자동 재생
// 2026-12-12 운영자 요청: 쉬운 화면에서 책갈피도 숨김 + 책갈피·메모를 각각 숨길지 따로 고를 수 있게
//   'suttalog-hide-mark' / 'suttalog-hide-memo' = 'on'(숨김) | 'off'(보임) | 없음(쉬운 화면이면 숨김)
//   쉬운 화면을 켜거나 끄면 두 값을 지워 다시 쉬운 화면을 따름
import { getNoteSize, setNoteSize } from './display-prefs'
import { NOTE_DEFAULT } from '../shared/note-size'

const KEY = 'suttalog-easy-mode'
const BEFORE = 'suttalog-note-before-easy' // 쉬운 화면을 켜기 전의 한글 글자 크기

const HIDE_MARK = 'suttalog-hide-mark'
const HIDE_MEMO = 'suttalog-hide-memo'

function hidden(key: string): boolean {
  try {
    const v = localStorage.getItem(key)
    return v === 'on' ? true : v === 'off' ? false : isEasyMode()
  } catch { return false }
}
/** 책갈피 단추를 숨길지(공부 화면·외우기·복습·기초 다지기) */
export const isMarkHidden = () => hidden(HIDE_MARK)
/** 메모 단추를 숨길지(공부 화면·외우기·복습·기초 다지기 — 다른 화면의 떠 있는 피드백 메모 단추는 그대로) */
export const isMemoHidden = () => hidden(HIDE_MEMO)
export function setMarkHidden(on: boolean) { try { localStorage.setItem(HIDE_MARK, on ? 'on' : 'off') } catch { /* 무시 */ } }
export function setMemoHidden(on: boolean) { try { localStorage.setItem(HIDE_MEMO, on ? 'on' : 'off') } catch { /* 무시 */ } }

export function isEasyMode(): boolean {
  try { return localStorage.getItem(KEY) === 'on' } catch { return false }
}

/** 켜면 해설 글자를 16px 이상으로(끄면 켜기 전 크기로 되돌림) */
export function setEasyMode(on: boolean) {
  try {
    localStorage.setItem(KEY, on ? 'on' : 'off')
    localStorage.removeItem(HIDE_MARK)
    localStorage.removeItem(HIDE_MEMO)
    if (on) {
      const cur = getNoteSize()
      if (cur < NOTE_DEFAULT) {
        localStorage.setItem(BEFORE, String(cur))
        setNoteSize(NOTE_DEFAULT)
      }
    } else {
      const prev = localStorage.getItem(BEFORE)
      if (prev !== null) setNoteSize(Number(prev))
      localStorage.removeItem(BEFORE)
    }
  } catch { /* 무시 */ }
}

/** 보기를 2개로 줄임 — 정답 + 오답 하나(seed로 늘 같은 오답). 순서는 원래 섞인 순서 유지 */
export function twoChoices(options: string[], answerText: string, seed: number): string[] {
  if (options.length <= 2 || !answerText || !options.includes(answerText)) return options
  const others = options.filter(o => o !== answerText)
  const keep = others[Math.abs(seed) % others.length]
  return options.filter(o => o === answerText || o === keep)
}
