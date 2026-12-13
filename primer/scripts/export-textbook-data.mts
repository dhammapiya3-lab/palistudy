// 교재 PDF용 자료 내보내기 — 모든 과의 내용을 JSON 하나로
// 실행: npx tsx scripts/export-textbook-data.mts <출력 파일>  (배포할 때 자동, .github/workflows/deploy.yml)
// 만든 JSON은 ../scripts/textbook/make_textbook.py 가 PDF로 바꿈
import { writeFileSync } from 'node:fs'
import { LESSON_SOURCES } from '../src/features/grammar/lesson-sources.ts'

const out = process.argv[2]
if (!out) throw new Error('출력 파일 경로를 주세요')
const lessons = []
for (const s of LESSON_SOURCES) {
  lessons.push({ id: s.id, title: s.title, subtitle: s.subtitle, steps: await s.load() })
}
writeFileSync(out, JSON.stringify(lessons))
console.log(`교재 자료: ${lessons.length}과 → ${out}`)
