// 새 배포 적용 — 안내 띠 없이 조용히 (운영자 결정 2026-12-20, 경전으로 배우기와 같은 방식)
// 예전에는 '새 버전이 있어요' 띠를 띄웠는데, 휴대폰 앱은 잘 닫히지 않아 열 때마다 띠가 다시 나왔음.
// 이제 새 판이 준비되면 공부를 방해하지 않는 때에만 저절로 새로고침한다:
//  ① 앱을 막 열었을 때(아직 아무것도 하지 않았을 때)  ② 다른 앱으로 넘어가 화면이 가려졌을 때
// 학습 화면(/learn/)이거나 글을 쓰는 중이면 미루고 다음 기회에 적용한다. 진도는 저장되어 있다.

const CHECK_INTERVAL = 10 * 60 * 1000 // 10분마다
const START_WINDOW = 4000 // 앱을 연 뒤 이 시간 안에 새 판이 준비되면 바로 적용
const BASE = import.meta.env.BASE_URL || '/'

let currentVersion: string | null = null
let updateReady = false
let applying = false
let registration: ServiceWorkerRegistration | null = null
const startedAt = Date.now()

/** 지금 새로고침해도 공부를 방해하지 않는지 */
function safeToReload(): boolean {
  const here = window.location.pathname + window.location.hash
  if (/\/learn\//.test(here)) return false // 학습 화면 한가운데
  const el = document.activeElement as HTMLInputElement | HTMLTextAreaElement | null
  const typing = !!el && (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT') && !!el.value
  return !typing // 내 서재 붙여넣기·메모 등 쓰는 중이면 미룸
}

function tryApply(reason: 'start' | 'hidden') {
  if (!updateReady || applying) return
  if (reason === 'start' && Date.now() - startedAt > START_WINDOW) return
  if (!safeToReload()) return
  applying = true
  console.info(`[version-check] 새 판 적용 (${reason === 'start' ? '앱을 열 때' : '화면이 가려졌을 때'})`)
  applyUpdate()
}

function setReady() {
  if (updateReady) return
  updateReady = true
  tryApply(document.visibilityState === 'hidden' ? 'hidden' : 'start')
}

async function fetchVersion(): Promise<string | null> {
  try {
    const res = await fetch(`${BASE}version.json?_=${Date.now()}`, { cache: 'no-store' })
    if (!res.ok) return null
    const data = await res.json()
    return data.v || null
  } catch {
    return null
  }
}

async function check() {
  const latest = await fetchVersion()
  if (!latest) return
  if (currentVersion === null) { currentVersion = latest; return }
  if (latest !== currentVersion) {
    console.info(`[version-check] 새 판: ${currentVersion} → ${latest}`)
    // 새 서비스워커를 받아 두면 준비 끝(setReady). 서비스워커가 없는 브라우저는 바로 준비 끝.
    if (registration) registration.update().catch(() => {})
    else setReady()
  }
}

/** 기다리는 새 서비스워커를 켜고 새로고침 */
function applyUpdate() {
  const waiting = registration?.waiting
  if (waiting) {
    navigator.serviceWorker.addEventListener('controllerchange', () => window.location.reload(), { once: true })
    waiting.postMessage({ type: 'SKIP_WAITING' })
    // 혹시 전환 신호가 오지 않으면 그냥 새로고침
    setTimeout(() => window.location.reload(), 1500)
  } else {
    window.location.reload()
  }
}

/** 앱 시작 시 호출 — 서비스워커 등록 + 새 판 확인 */
export function startVersionCheck() {
  if ('serviceWorker' in navigator && !import.meta.env.DEV) {
    navigator.serviceWorker.register(`${BASE}sw.js`).then(reg => {
      registration = reg
      if (reg.waiting && navigator.serviceWorker.controller) setReady()
      reg.addEventListener('updatefound', () => {
        const w = reg.installing
        w?.addEventListener('statechange', () => {
          if (w.state === 'installed' && navigator.serviceWorker.controller) setReady()
        })
      })
    }).catch(() => { /* 무시 */ })
  }

  if (import.meta.env.DEV) return
  check()
  setInterval(check, CHECK_INTERVAL)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') tryApply('hidden')
    else check()
  })
}
