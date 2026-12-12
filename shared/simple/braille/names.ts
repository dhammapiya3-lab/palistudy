// 점자 과정의 글자·부호 이름과 칸 — 과 화면·문제·쓰기가 함께 씀
import { letterName } from '../pron'
import { paliName } from '../say'
import { DOTS, MARKS, bits } from './table'

export const isMark = (k: string): boolean => !DOTS[k]
/** 글자·부호 이름(낭독기) — '알파벳 케이 에이치' · '대문자표' */
export const keyName = (k: string): string => isMark(k) ? MARKS[k].name : `알파벳 ${letterName(k)}`
/** 글자·부호의 칸(점 비트) */
export const keyBits = (k: string): number => bits(isMark(k) ? MARKS[k].dots : DOTS[k])
/** 화면에 보일 이름 — 글자는 그대로, 부호는 이름 */
export const keyShow = (k: string): string => isMark(k) ? MARKS[k].name : k
/** 낱말 낭독기 이름 — 생략 부호는 빼고 한글 발음으로 */
export const wordSay = (pali: string): string => paliName(pali.replace(/’/g, ''))
