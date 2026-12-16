// 교재 PDF용 자료 내보내기 — 경전 13과(학습맵 순서)의 내용을 JSON 하나로
// 실행: npx tsx scripts/export-textbook-data.mts <출력 파일>  (배포할 때 자동, .github/workflows/deploy.yml)
// 만든 JSON은 ../scripts/textbook/make_textbook.py --app suttalog 가 PDF로 바꿈
import { writeFileSync } from 'node:fs'
import { LESSON_ORDER, LESSON_META, LESSON_GROUPS } from '../src/utils/lessons-meta.ts'
import { loadLesson } from '../src/features/lessons/lesson-registry.ts'
import { commentarySource } from '../src/features/lessons/commentary-src.ts'

const out = process.argv[2]
if (!out) throw new Error('출력 파일 경로를 주세요')
// 뜻 깊이 해설마다 앱과 같은 한글 출처 이름(srcKo) — 원문 각주판의 각주 머리에 씀
const withSrcName = (steps: any[]) => steps.map(s => s.cmt
  ? { ...s, cmt: s.cmt.map((c: any) => ({ ...c, srcKo: commentarySource(c.src ?? '') })) } : s)
const lessons = []
for (const [i, id] of LESSON_ORDER.entries()) {
  const m = LESSON_META[id]
  const group = LESSON_GROUPS.find(g => g.ids.includes(id))?.title ?? ''
  lessons.push({ id, no: i + 1, title: `제${i + 1}과 ${m.title}`, subtitle: m.subtitle, source: m.source, group, steps: withSrcName(await loadLesson(id)) })
}
writeFileSync(out, JSON.stringify(lessons))
console.log(`교재 자료: ${lessons.length}과 → ${out}`)
