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

// 서비스워커 — 같은 빌드에서는 같은 주소(?v=빌드시각)로 등록해 캐시를 유지.
// 강제 새로고침은 하지 않음: 새 빌드는 앱을 닫았다 다시 열 때 자연스럽게 적용됨.
if ('serviceWorker' in navigator) {
  if (__BUILD_TIME__ === 'dev') {
    // 개발 중: 등록하지 않고, 남아 있는 이 앱의 서비스워커·캐시만 정리
    navigator.serviceWorker.getRegistrations().then(regs => {
      regs.filter(r => r.scope.includes('/suttalog/')).forEach(r => r.unregister())
    })
    if (window.caches) {
      caches.keys().then(keys => keys.filter(k => k.startsWith('suttalog-')).forEach(k => caches.delete(k)))
    }
  } else {
    window.addEventListener('load', () => {
      // 새 버전 서비스워커가 자리 잡으면 한 번 새로고침해 최신 화면을 보여 줌 (진도는 저장되어 있음)
      const hadController = !!navigator.serviceWorker.controller
      let reloaded = false
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (hadController && !reloaded) { reloaded = true; window.location.reload() }
      })
      navigator.serviceWorker.register(`/suttalog/sw.js?v=${__BUILD_TIME__}`, { scope: '/suttalog/' })
        .catch(e => console.warn('서비스워커 등록 실패', e))
    })
  }
}

if (!toSimple) createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
