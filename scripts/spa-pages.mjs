// 경전으로 배우기의 깊은 주소마다 index.html 사본을 만들어 둠
// 왜: GitHub Pages는 없는 주소에 404.html을 보여 주면서 "페이지 없음(404)" 신호를 함께 보냄.
//     화면은 404.html이 앱으로 넘겨 주어 잘 나오지만, 카카오톡 등 링크 미리보기는
//     404 신호를 보고 미리보기를 만들지 않을 수 있음.
//     → 자주 쓰는 주소(경전 과·외우기·메뉴 화면)에 진짜 파일을 두어 정상(200) 신호를 보냄.
// 쓰는 법: node scripts/spa-pages.mjs site   (site = 합친 사이트 폴더, 그 안에 suttalog/index.html)
import { readFileSync, mkdirSync, copyFileSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const site = process.argv[2] || 'site'
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const appDir = join(site, 'suttalog')
const index = join(appDir, 'index.html')
if (!existsSync(index)) { console.error(`없음: ${index}`); process.exit(1) }

// 경전 과 id는 레슨 목록 파일(lesson-registry.ts)의 LOADERS에서 읽음 — 과가 늘면 저절로 따라감
const reg = readFileSync(join(root, 'suttalog/src/features/lessons/lesson-registry.ts'), 'utf8')
const block = reg.slice(reg.indexOf('const LOADERS'), reg.indexOf('\n}', reg.indexOf('const LOADERS')))
const ids = [...block.matchAll(/^\s*'([^']+)':/gm)].map(m => m[1])
if (ids.length === 0) { console.error('경전 과 id를 찾지 못함'); process.exit(1) }

// 메뉴 화면 주소(App.tsx의 고정 주소)
const fixed = ['map', 'review', 'review/words', 'settings', 'memos', 'words', 'library', 'lesson-complete', 'profile']
const paths = [
  ...fixed,
  ...ids.map(id => `learn/scripture/${id}`),
  ...ids.map(id => `recite/${id}`),
]

for (const p of paths) {
  const dir = join(appDir, p)
  mkdirSync(dir, { recursive: true })
  copyFileSync(index, join(dir, 'index.html'))
}
console.log(`경전 앱 깊은 주소 ${paths.length}곳에 index.html 사본을 만듦 (경전 ${ids.length}개)`)
