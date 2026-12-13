// 이 앱의 모든 과(과 목록 + 기초 다지기)와 책갈피 이름표
import type { LessonDef, SimpleApp } from './data'

/** 이 앱의 모든 과(과 목록 + 기초 다지기) */
export function allLessons(app: SimpleApp | null | undefined): LessonDef[] {
  return app ? [...app.lessons, ...(app.basics?.lessons ?? [])] : []
}

/** 과 id → 책갈피 이름표(기초 다지기 'vocab/refuge' → 'basic:vocab/refuge' — 일반 화면 책갈피와 같은 칸) */
const markIds = new Map<string, string>()
export const setMarkId = (lessonId: string, markId: string): void => { markIds.set(lessonId, markId) }
/** 과 id의 책갈피 이름표 — 따로 정한 것이 없으면 과 id */
export const markIdOf = (lessonId: string): string => markIds.get(lessonId) ?? lessonId
