// 두 앱 공용 빌드 도구 — version.json 만들기 + sw.js 에 배포 번호 써 넣기 (운영자 결정 2026-12-20)
// 배포 번호 = 그 앱 파일 내용으로 만든 지문. 예전에는 올린 시각을 번호로 써서, 한 앱만 고쳐도
// 다른 앱까지 '새 판'으로 여겨져 새로고침되었음. 이제 그 앱 화면·프로그램이 실제로 바뀐 때만 번호가 바뀐다.
// (녹음 mp3·교재 PDF·version.json은 빼고 셈. sw.js는 번호를 써 넣기 전 모습으로 셈)
import { writeFileSync, readFileSync, existsSync, readdirSync, statSync } from 'fs'
import { resolve, join } from 'path'
import { createHash } from 'crypto'

const SKIP = /^(audio|audio-f|textbook|kmbook)(\/|$)/

// 폴더 안 파일 내용으로 짧은 지문 만들기 — 같은 내용이면 늘 같은 값
function contentHash(dir: string): string {
  const files: string[] = []
  const walk = (d: string, rel: string) => {
    for (const name of readdirSync(d).sort()) {
      const r = rel ? rel + '/' + name : name
      if (SKIP.test(r) || r === 'version.json') continue
      const full = join(d, name)
      if (statSync(full).isDirectory()) walk(full, r)
      else files.push(r)
    }
  }
  walk(dir, '')
  const h = createHash('sha1')
  for (const r of files) { h.update(r); h.update(readFileSync(join(dir, r))) }
  return h.digest('hex').slice(0, 12)
}

// vite 플러그인 모양 — 이 파일은 저장소 맨 위에 있어 vite 타입을 불러오지 못하므로 필요한 만큼만 적음
interface VersionPlugin { name: string, apply: 'build', writeBundle: (options: { dir?: string }) => void }

export function versionPlugin(): VersionPlugin {
  return {
    name: 'version-json',
    apply: 'build',
    writeBundle(options) {
      const outDir = options.dir || 'dist'
      const v = contentHash(outDir)
      writeFileSync(resolve(outDir, 'version.json'), JSON.stringify({ v, t: new Date().toISOString() }))
      const swPath = resolve(outDir, 'sw.js')
      if (existsSync(swPath)) {
        writeFileSync(swPath, readFileSync(swPath, 'utf8').replace(/__BUILD_VERSION__/g, v))
      }
    },
  }
}
