// 찾기 자료 만들기 → public/search-index.json (사이트 /suttalog/search-index.json)
// 실행: npm run gen:search  (npm run build 할 때 자동으로 먼저 실행됨)
import { writeFileSync, readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { LESSON_IDS, loadLesson } from '../src/features/lessons/lesson-registry.ts'
import { LESSON_ORDER, getLessonTitle, lessonNumber } from '../src/utils/lessons-meta.ts'
import { basicSources } from './basics-search-src.mts'
import { buildSearchIndex, type IndexSource } from '../../shared/search/build-index.ts'

const here = dirname(fileURLToPath(import.meta.url))
const out = resolve(here, '../public/search-index.json')

// 학습맵 순서대로 (제1과 → 제13과)
const ids = [...LESSON_ORDER].filter(id => LESSON_IDS.includes(id))
const sources: IndexSource[] = []
for (const id of ids) {
  sources.push({ id, title: `${lessonNumber(id)}과 ${getLessonTitle(id)}`, steps: await loadLesson(id) })
}
// 경전 과 다음에 기초 다지기 과 (같은 점수면 경전 과가 앞에 보임)
sources.push(...basicSources())
const content = JSON.stringify(buildSearchIndex('sutta', sources, ['verse'], '구절'))

if (!existsSync(out) || readFileSync(out, 'utf8') !== content) {
  writeFileSync(out, content)
  console.log(`search-index.json 갱신 (${sources.length}과, ${(content.length / 1024).toFixed(0)}KB)`)
} else {
  console.log('search-index.json 변경 없음')
}
