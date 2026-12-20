import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import './index.css'
import App from './App'
import './shared/install-prompt' // 홈 화면에 추가 신호를 앱 시작 때 붙잡아 둠
import { startUpdateCheck } from './shared/update-check'
import { applyFontSize } from './utils/font-size'
import { applyTheme } from './utils/theme'
import { useStore } from './store/useStore'
import { normalizeProgress } from './utils/lesson-progress'
import { adminFromUrl } from './utils/admin'
import { simpleRedirect } from './shared/simple-mode'

adminFromUrl()

// 단순 화면(시각장애인용)을 고른 기기는 앱 첫 화면을 열면 단순 화면으로
const toSimple = simpleRedirect()

// 글씨 크기 적용 (localStorage에서 읽어 html font-size 설정)
applyFontSize()

// 저장된 화면 테마 적용 (밝게/어둡게/휴대폰 설정 따르기)
applyTheme(useStore.getState().theme)

// 예전 판에 저장된 진도를 새 형식으로 정리
normalizeProgress()

// 새 배포 확인 — 안내 띠 없이, 공부를 방해하지 않는 때(앱을 열 때·화면이 가려졌을 때) 조용히 적용
startUpdateCheck(/\/learn\//) // 학습 화면에서는 새로고침하지 않음

if (!toSimple) createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* 화면 전환을 '기다렸다 바꾸기'로 하지 않음 — 새 화면 파일을 받는 동안 예전 화면이 멈춰 보이던 문제 */}
    <HashRouter unstable_useTransitions={false}>
      <App />
    </HashRouter>
  </StrictMode>,
)
