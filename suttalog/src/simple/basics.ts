// 경전으로 배우기 단순 화면 — '기초 다지기' 과 목록(일반 화면 학습맵과 같은 순서·묶음)
// 첫 화면 '과 목록' 바로 아래 따로 한 줄(운영자 결정 2026-12-13). 과 자료는 열 때 basics-steps.ts에서 받음.
// 과 id는 찾기 자료와 같은 '종류/과'(vocab/refuge), 책갈피는 일반 화면과 같은 'basic:종류/과'
import type { LessonDef } from '../shared/simple/data'
import { BASIC_SKILLS } from '../features/lessons/basics'

const PARTS = {
  alphabet: { name: () => '게송', title: '게송' },
  vocab: { name: () => '경전 구절', title: '경전 구절' },
  grammar: { name: () => '예문', title: '예문' },
  reading: { name: (n: number) => `구절 ${n}`, title: '구절 차례로 배우기' },
} as const

export const BASIC_LESSONS: LessonDef[] = BASIC_SKILLS.flatMap(skill => skill.lessons.map((l): LessonDef => ({
  id: `${l.kind}/${l.id}`,
  // '주어-목적어-동사'의 '-'는 낭독기에서 장음으로 읽히므로 가운뎃점으로(낭독기는 쉼표로 읽음)
  title: l.title.replace(/([가-힣])-(?=[가-힣])/g, '$1·'),
  group: skill.title,
  markId: `basic:${l.kind}/${l.id}`,
  load: () => import('./basics-steps').then(m => m.basicSteps(l.kind, l.id, l.desc)),
  partName: PARTS[l.kind].name,
  partsTitle: PARTS[l.kind].title,
})))
