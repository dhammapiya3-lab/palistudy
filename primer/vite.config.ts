import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { writeFileSync, readFileSync, existsSync, readdirSync, statSync } from 'fs'
import { resolve, join } from 'path'
import { createHash } from 'crypto'

// 폴더 안 파일 내용으로 짧은 지문 만들기 — 같은 내용이면 늘 같은 값
function contentHash(dir: string): string {
  const skip = (rel: string) => /^(audio|audio-f|textbook)(\/|$)/.test(rel) || rel === 'version.json'
  const files: string[] = []
  const walk = (d: string, rel: string) => {
    for (const name of readdirSync(d).sort()) {
      const r = rel ? rel + '/' + name : name
      if (skip(r)) continue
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

// 빌드 시 version.json 생성 + sw.js에 배포 번호 써 넣기
// (앱이 새 판을 알아채고, 서비스워커 캐시 이름이 배포마다 바뀌어 예전 파일이 쌓이지 않게)
function versionPlugin(): Plugin {
  return {
    name: 'version-json',
    apply: 'build',
    writeBundle(options) {
      const outDir = options.dir || 'dist'
      // 배포 번호 = 이 앱 파일 내용으로 만든 지문 (운영자 결정 2026-12-20)
      // 예전에는 올릴 때마다 시각으로 번호를 붙여, 경전으로 배우기만 고친 날에도 프라이머가
      // '새 판'으로 여겨졌음. 이제 프라이머 화면·프로그램이 실제로 바뀐 때만 번호가 바뀐다.
      // (녹음 mp3·교재 PDF·version.json은 빼고 셈. sw.js는 번호를 써 넣기 전 모습으로 셈)
      const v = contentHash(outDir)
      const version = {
        v,
        t: new Date().toISOString(),
      }
      writeFileSync(
        resolve(outDir, 'version.json'),
        JSON.stringify(version),
      )
      const swPath = resolve(outDir, 'sw.js')
      if (existsSync(swPath)) {
        writeFileSync(swPath, readFileSync(swPath, 'utf8').replace(/__BUILD_VERSION__/g, v))
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), versionPlugin()],
  base: '/primer/',
  server: {
    port: 3023,
    host: true,
  },
  preview: {
    port: 3023,
  },
  build: {
    rollupOptions: {
      // 두 페이지: 앱(index.html) + 단순 화면(시각장애인용, simple/index.html)
      input: { main: resolve(__dirname, 'index.html'), simple: resolve(__dirname, 'simple/index.html') },
      output: {
        entryFileNames: 'assets/[name]-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]',
      },
    },
  },
})
