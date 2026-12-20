import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'
// 배포 번호(version.json·sw.js) — 두 앱 공용, 앱 파일 내용이 바뀐 때만 바뀜
import { versionPlugin } from '../scripts/vite-version'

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
