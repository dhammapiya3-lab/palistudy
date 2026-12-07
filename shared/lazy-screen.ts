// 화면을 '필요할 때' 받아 오는 도우미 — 두 앱 공용
// 문제: 처음 여는 화면은 그 화면 파일을 인터넷에서 받아야 해서, 받는 동안 예전 화면이 그대로 멈춰 보였음
// 해결 1) 앱이 한가할 때 모든 화면 파일을 미리 받아 둠 → 메뉴를 누르면 바로 넘어감
// 해결 2) 새 배포로 예전 화면 파일이 없어져 받기에 실패하면, 한 번만 새로고침해 새 판을 받음
import { createElement, lazy, type ComponentType } from 'react'

type Loader<T> = () => Promise<{ default: T }>

const loaders: Array<() => Promise<unknown>> = []
const RELOAD_KEY = 'palistudy-chunk-reload'

// 실패하면 한 번 다시 받아 보고, 그래도 안 되면 새로고침
// (1분 안에 또 실패하면 새로고침하지 않음 — 같은 화면에서 계속 되풀이되지 않게)
function withRetry<T>(load: Loader<T>): Loader<T> {
  return () =>
    load()
      .catch(() => new Promise<{ default: T }>(r => setTimeout(r, 800)).then(() => load()))
      .catch(err => {
        let last = 0
        try { last = Number(sessionStorage.getItem(RELOAD_KEY)) || 0 } catch { /* 저장 불가 기기 — 무시 */ }
        if (Date.now() - last > 60_000 && navigator.onLine !== false) {
          try { sessionStorage.setItem(RELOAD_KEY, String(Date.now())) } catch { /* 무시 */ }
          window.location.reload()
          return new Promise<{ default: T }>(() => {}) // 새로고침될 때까지 기다림
        }
        console.warn('화면 파일을 받지 못함', err)
        // 앱 전체가 하얗게 멈추지 않도록 '다시 시도' 안내 화면을 대신 보여 줌
        return { default: LoadFailed as unknown as T }
      })
}

// 화면 파일을 끝내 받지 못했을 때 (인터넷이 끊긴 경우 등)
function LoadFailed() {
  return createElement('div', { className: 'flex flex-col items-center pt-32 px-6 text-center', role: 'alert' },
    createElement('p', { className: 'text-base' }, '화면을 불러오지 못했어요.'),
    createElement('p', { className: 'text-sm opacity-60 mt-1' }, '인터넷 연결을 확인한 뒤 다시 시도해 주세요.'),
    createElement('button', {
      className: 'mt-5 px-5 py-2.5 rounded-xl border text-sm font-bold',
      onClick: () => window.location.reload(),
    }, '다시 시도'))
}

// lazy() 대신 씀 — 미리 받기 목록에도 올려 둠
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function lazyScreen<T extends ComponentType<any>>(load: Loader<T>) {
  // 미리 받기는 실패해도 조용히 넘어감(새로고침하지 않음) — 실제로 열 때 다시 받음
  loaders.push(() => load().catch(() => {}))
  return lazy(withRetry(load))
}

let started = false

// 첫 화면이 다 뜬 뒤 한가할 때 나머지 화면 파일을 하나씩 받아 둠
// (데이터 절약 모드이거나 아주 느린 연결이면 받지 않음 — 그때는 열 때 받음)
export function preloadScreens(delayMs = 1500) {
  if (started) return
  started = true
  try {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
    if (conn?.saveData || conn?.effectiveType === 'slow-2g' || conn?.effectiveType === '2g') return
  } catch { /* 연결 정보가 없는 기기 — 그냥 진행 */ }

  const idle = (cb: () => void) => {
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }
    if (w.requestIdleCallback) w.requestIdleCallback(cb, { timeout: 3000 })
    else setTimeout(cb, 200)
  }
  const next = (i: number) => {
    if (i >= loaders.length) return
    idle(() => { loaders[i]().finally(() => next(i + 1)) })
  }
  setTimeout(() => next(0), delayMs)
}
