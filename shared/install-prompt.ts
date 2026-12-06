// 홈 화면에 추가(앱 설치) 준비 — 두 앱 공용
// 안드로이드 크롬 등은 앱을 처음 열 때 한 번 'beforeinstallprompt' 신호를 보냄.
// 설정 화면에 가기 전에 지나가 버리므로, 앱 시작(main.tsx)에서 이 파일을 불러 신호를 붙잡아 둔다.

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

let saved: InstallPromptEvent | null = null
const listeners = new Set<() => void>()
const notify = () => listeners.forEach(fn => fn())

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault() // 브라우저가 멋대로 띄우지 않게 하고, 설정의 버튼으로 띄움
    saved = e as InstallPromptEvent
    notify()
  })
  window.addEventListener('appinstalled', () => { saved = null; notify() })
}

/** 버튼 한 번으로 설치할 수 있는지 (안드로이드 크롬·컴퓨터 크롬/엣지) */
export function canInstallDirectly(): boolean {
  return saved !== null
}

/** 설치 창 띄우기 — 설치했으면 true */
export async function promptInstall(): Promise<boolean> {
  if (!saved) return false
  const ev = saved
  saved = null // 한 번 쓴 신호는 다시 못 씀
  notify()
  try {
    await ev.prompt()
    const { outcome } = await ev.userChoice
    return outcome === 'accepted'
  } catch {
    return false // 창이 안 뜨면 따라 할 순서를 보여 주도록 false
  }
}

/** 지금 앱 이름 — 두 앱이 한 사이트에 있어 각각 따로 추가하므로 안내에 이름을 넣음 */
export function currentAppName(): string {
  if (typeof window === 'undefined') return '이 앱'
  if (window.location.pathname.startsWith('/primer')) return '빠알리 프라이머'
  if (window.location.pathname.startsWith('/suttalog')) return '경전으로 배우기'
  return '빠알리어 공부'
}

/** 신호가 바뀔 때 알림 받기 — 되돌려 주는 함수로 해제 */
export function onInstallChange(fn: () => void): () => void {
  listeners.add(fn)
  return () => { listeners.delete(fn) }
}

/** 이미 홈 화면 앱으로 열려 있는지 */
export function isRunningAsApp(): boolean {
  if (typeof window === 'undefined') return false
  const iosApp = (navigator as Navigator & { standalone?: boolean }).standalone === true
  return iosApp || window.matchMedia('(display-mode: standalone)').matches
}

export type DeviceKind = 'ios' | 'android' | 'samsung' | 'inapp' | 'desktop'

/** 어떤 기기·브라우저인지 대략 알아보기 (안내 문구를 고르는 데만 씀) */
export function detectDevice(): DeviceKind {
  const ua = navigator.userAgent
  // 카카오톡·네이버·인스타그램 등 앱 안의 브라우저는 홈 화면 추가가 안 됨
  if (/KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV|Line\//i.test(ua)) return 'inapp'
  const iPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1
  if (/iPhone|iPad|iPod/i.test(ua) || iPadOS) return 'ios'
  if (/SamsungBrowser/i.test(ua)) return 'samsung' // 삼성 인터넷
  if (/Android/i.test(ua)) return 'android'
  return 'desktop'
}
