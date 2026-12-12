// 본 공부 과(자모와 발음 2·삼귀의·오계)에서 점자 배우기 과로 가는 줄 — 과 폴더와 확인 문제 끝 화면에 붙임
import type { Line } from '../listbox'

/** 본 공부 과 ↔ 점자 배우기 과 연결 줄(점자 과정은 프라이머 단순 화면 안에 있음) */
const BRAILLE_LINK: Record<string, [string, string]> = {
  'lesson-alphabet-2': ['b01', '빠알리어 점자 배우기: 이 글자들을 점자로도 배워 보시겠어요? 1과 모음부터'],
  trisarana: ['b11', '빠알리어 점자 배우기: 삼귀의를 점자로 읽어 보기, 11과'],
  pancasila: ['b11', '빠알리어 점자 배우기: 오계를 점자로 읽어 보기, 11과'],
}
export function brailleLink(id: string): Line[] {
  const b = BRAILLE_LINK[id]
  return b ? [{ label: b[1], act: () => { location.href = `/primer/simple/?braille=${b[0]}` } }] : []
}
