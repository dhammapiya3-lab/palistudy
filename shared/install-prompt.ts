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
  window.addEventListener('appinstalled', () => { saved = null; markInstalled(); notify() })
}

// 처음 방문 안내를 봤는지·설치했는지 기록 — 앱마다 따로 (예: ps-install-nudge-seen-primer)
// '1' = 안내를 봄, 'installed' = 설치함 → 나중에 지우고 다시 오면(브라우저가 다시 설치할 수 있다고 알려 오면) 한 번 더 안내
export const NUDGE_KEY = 'ps-install-nudge-seen-' + (typeof window !== 'undefined' ? window.location.pathname.split('/')[1] || 'home' : 'home')

export function nudgeState(): string | null {
  try { return localStorage.getItem(NUDGE_KEY) } catch { return '1' }
}
export function setNudgeState(v: '1' | 'installed') {
  try { localStorage.setItem(NUDGE_KEY, v) } catch { /* 저장이 막힌 브라우저는 그냥 넘어감 */ }
}
function markInstalled() { setNudgeState('installed') }

/** 버튼 한 번으로 설치할 수 있는지 (안드로이드 크롬·컴퓨터 크롬/엣지) */
export function canInstallDirectly(): boolean {
  return saved !== null
}

/** 누른 때 신호가 아직 없으면 ms 동안 기다려 봄 (신호가 늦게 오는 브라우저) — 오면 true */
export function waitForInstall(ms = 2000): Promise<boolean> {
  if (saved) return Promise.resolve(true)
  return new Promise(resolve => {
    const t = window.setTimeout(() => { off(); resolve(saved !== null) }, ms)
    const off = onInstallChange(() => { if (saved) { window.clearTimeout(t); off(); resolve(true) } })
  })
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
  const app = iosApp || window.matchMedia('(display-mode: standalone)').matches
  if (app) markInstalled() // 앱으로 열렸으면 설치한 것으로 적어 둠 (지운 뒤 브라우저로 오면 다시 안내)
  return app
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

/** 이미 설치되어 있는지 알아보기 (운영자 요청 2026-12-06 — 누르기 전에 알 수 있게)
 *  true = 확실(설치 기록 'installed' 또는 브라우저가 알려 줌 — manifest related_applications 필요)
 *  'maybe' = 크롬·엣지·삼성 인터넷인데 설치 신호가 안 옴(대개 이미 설치함, 드물게 설치 창을 취소한 뒤 잠시 막힘)
 *  false = 모름(아이폰·파이어폭스 등) */
export async function probeInstalled(): Promise<true | 'maybe' | false> {
  if (nudgeState() === 'installed') return true
  if (await knownInstalled()) return true
  const d = detectDevice(); const ua = navigator.userAgent
  const chromish = d === 'samsung' || (/Chrome|Edg\//.test(ua) && !/Firefox|OPR\/|YaBrowser|Whale/.test(ua))
  return (d === 'desktop' || d === 'android' || d === 'samsung') && chromish && !saved ? 'maybe' : false
}

/** 브라우저가 '이미 설치된 앱'을 알려 주면 true (manifest related_applications 필요, 안 되는 브라우저는 false)
 *  알려 주면 기록도 'installed' 로 적어 둠 */
export async function knownInstalled(): Promise<boolean> {
  try {
    const nav = navigator as Navigator & { getInstalledRelatedApps?: () => Promise<unknown[]> }
    if (nav.getInstalledRelatedApps) {
      // 휴대폰에서 답이 늦게 올 때가 있어 0.7초까지만 기다림 (2026-12-07 '시험 창이 너무 늦게 뜸')
      const late = new Promise<unknown[]>(r => window.setTimeout(() => r([]), 700))
      const a = await Promise.race([nav.getInstalledRelatedApps(), late])
      if (a && a.length) { markInstalled(); return true }
    }
  } catch { /* 지원하지 않는 브라우저 */ }
  return false
}

/** 지우고 다시 설치하는 법 (바로가기 아이콘만 지우면 앱은 남아 있음) */
export function reinstallHint(pc: boolean): string {
  return pc
    ? '바탕화면 아이콘을 지워도 앱은 남아 있어요. 다시 설치하려면 주소창에 chrome://apps(엣지는 edge://apps)를 넣고, 이 앱을 오른쪽 단추로 눌러 삭제한 뒤 새로고침하세요.'
    : '홈 화면 아이콘만 지우면 앱은 남아 있을 수 있어요. 다시 추가하려면 앱 목록에서 이 앱을 꾹 눌러 삭제한 뒤 이 화면을 새로고침하세요.'
}
