import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'
// 배포 번호(version.json·sw.js) — 두 앱 공용, 앱 파일 내용이 바뀐 때만 바뀜 (운영자 결정 2026-12-20)
import { versionPlugin } from '../scripts/vite-version'

export default defineConfig(() => ({
  plugins: [react(), tailwindcss(), versionPlugin()],
  base: '/suttalog/',
  // 두 페이지: 앱(index.html) + 단순 화면(시각장애인용, simple/index.html)
  build: {
    rollupOptions: {
      input: { main: resolve(__dirname, 'index.html'), simple: resolve(__dirname, 'simple/index.html') },
    },
  },
  server: {
    port: 3022,
    host: true,
  },
  preview: {
    port: 3022,
  },
}))
