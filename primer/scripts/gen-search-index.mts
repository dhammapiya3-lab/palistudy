// 찾기 자료 만들기 → public/search-index.json (사이트 /primer/search-index.json)
// 실행: npm run gen:search  (npm run build 할 때 자동으로 먼저 실행됨)
import { writeFileSync, readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { LESSON_SOURCES } from '../src/features/grammar/lesson-sources.ts'
import { assignStepIds } from '../src/utils/step-id-generator.ts'
import { buildSearchIndex, type IndexSource } from '../../shared/search/build-index.ts'

const here = dirname(fileURLToPath(import.meta.url))
const out = resolve(here, '../public/search-index.json')

const sources: IndexSource[] = []
for (const src of LESSON_SOURCES) {
  // 글자 하나씩 배우는 과(자모와 발음 2)는 낱말 찾기에 넣지 않음
  if (src.id === 'lesson-alphabet-2') continue
  sources.push({ id: src.id, title: src.title, steps: assignStepIds(src.id, await src.load()) })
}
const content = JSON.stringify(buildSearchIndex('primer', sources, ['verse', 'speak'], '문장'))

if (!existsSync(out) || readFileSync(out, 'utf8') !== content) {
  writeFileSync(out, content)
  console.log(`search-index.json 갱신 (${sources.length}과, ${(content.length / 1024).toFixed(0)}KB)`)
} else {
  console.log('search-index.json 변경 없음')
}
