// 기초 다지기 레슨 책갈피의 과 이름표 — 내 서재에서 출처 이름·돌아갈 주소를 찾을 때 씀
import { BASIC_SKILLS, type BasicKind } from './basics'

/** 내 서재 책갈피의 과 이름표 — 경전 과 ID와 겹치지 않게 'basic:종류/ID' */
export const basicMarkId = (kind: BasicKind, id: string) => `basic:${kind}/${id}`

/** 책갈피가 기초 다지기 것이면 종류·ID·제목, 아니면 null (내 서재 출처 이름·돌아가기에 씀) */
export function basicOfMark(lessonId?: string): { kind: BasicKind; id: string; title: string } | null {
  const m = lessonId?.match(/^basic:([a-z]+)\/(.+)$/)
  if (!m) return null
  const l = BASIC_SKILLS.flatMap(s => s.lessons).find(x => x.kind === m[1] && x.id === m[2])
  return { kind: m[1] as BasicKind, id: m[2], title: l?.title ?? m[2] }
}
