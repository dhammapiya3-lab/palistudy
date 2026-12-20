import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import './shared/install-prompt' // 홈 화면에 추가 신호를 앱 시작 때 붙잡아 둠
import { runMigrations } from './utils/migrate'
import { applySavedDisplayPrefs } from './utils/display-prefs'
import { applyTheme } from './utils/theme'
import { adminFromUrl } from './utils/admin'
import { applySavedFonts } from './utils/ui-font'
import { simpleRedirect } from './shared/simple-mode'
import { startUpdateCheck } from './shared/update-check'

adminFromUrl()

// 단순 화면(시각장애인용)을 고른 기기는 앱 첫 화면을 열면 단순 화면으로
const toSimple = simpleRedirect()

// 새로고침 복원: 404.html이 ?p=원래경로(+?쿼리 +#해시) 로 보내주면 그 주소로 되돌림
try {
  const p = new URLSearchParams(window.location.search).get('p')
  if (p && p.startsWith('/suttalog/')) {
    window.history.replaceState(null, '', p)
  }
} catch (e) {
  console.error('주소 복원 실패', e)
}

// 예전 형식으로 저장된 진도·메모를 새 형식으로 옮김(한 번만 실제로 바뀜)
runMigrations()

// 앱 시작 시 화면 글씨 크기·빠알리 글자 크기 적용(설정 화면과 같은 값)
applySavedFonts()
// 다른 기기에서 바꾼 글씨 크기를 가져오면 바로 적용
window.addEventListener('suttalog-synced', applySavedFonts)

// 한글 글자 크기 (다른 기기에서 바꾼 값도 가져오면 바로 적용)
applySavedDisplayPrefs()
window.addEventListener('suttalog-synced', applySavedDisplayPrefs)

// 다크 모드(밝게/어둡게/휴대폰 설정 따르기)
applyTheme()

// 새 판 적용 — 두 앱 공용(shared/update-check.ts): 안내 띠 없이, 공부 화면이 아닐 때
// 앱을 막 열었을 때·화면이 가려졌을 때 조용히 새로고침 (운영자 결정 2026-12-20)
// 공부 화면 = 낱말·문법·경전 학습(/learn/), 과 공부(/lesson/), 독송문 외우기(/recite/), 경 전체(/full/), 낱말 복습
startUpdateCheck(/\/(learn|lesson|lesson-complete|recite|full)(\/|$)|\/review\/words/)

if (!toSimple) createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
