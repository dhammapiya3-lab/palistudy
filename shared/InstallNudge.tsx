// 처음 오신 분께 한 번만 띄우는 '홈 화면에 추가' 안내 — 두 앱 공용
// 바로 설치할 수 있는 기기(안드로이드 크롬·삼성 인터넷·컴퓨터 크롬/엣지)는 '지금 추가'로 설치 창을 띄우고,
// 아이폰처럼 안 되는 기기는 따라 할 순서를 보여 준다. 설정에서 언제든 다시 할 수 있다고 함께 알린다.
import { useEffect, useState } from 'react'
import { canInstallDirectly, currentAppName, detectDevice, isRunningAsApp, knownInstalled, NUDGE_KEY, nudgeState, probeInstalled, onInstallChange, promptInstall, setNudgeState, waitForInstall } from './install-prompt'
import { STEPS } from './install-steps'

// 학습 화면 한가운데서는 띄우지 않음 (다음 기회로)
const onLearnScreen = () => /\/(learn|lesson|recite)/.test(window.location.pathname + window.location.hash)

export default function InstallNudge() {
  const [show, setShow] = useState(false)
  const [steps, setSteps] = useState(false)
  const [already, setAlready] = useState<true | 'maybe' | false>(false) // 시험 주소로 열었는데 이미 설치된 기기
  const device = detectDevice()
  const pc = device === 'desktop'

  // 언제 띄울지:
  //  - 바로 설치되는 브라우저(크롬·엣지·삼성 인터넷 등)는 '설치할 수 있음' 신호가 온 뒤에만 (단추는 어느 기기든 '지금 추가')
  //    (신호가 안 오는 곳은 이미 설치했거나 설치가 안 되는 브라우저라 띄우지 않음 — 설정에서 순서를 볼 수 있음)
  //  - 신호를 보내지 않는 아이폰·카카오톡 등 앱 안 브라우저는 따라 할 순서와 함께 띄움
  //  - 처음 오신 분 한 번, 설치했다가 지운 뒤 다시 신호가 오면 한 번 더
  //    단, 삼성 인터넷은 이미 설치했어도 신호를 또 보내므로 '한 번 더'를 하지 않음 (2026-12-07 운영자 휴대폰에서 아이콘이 겹쳐 생김)
  //  - 띄우기 직전에 브라우저에 '이미 설치됐나' 물어보고, 그렇다면 띄우지 않음
  const signalDevice = device === 'desktop' || device === 'android' || device === 'samsung'
  useEffect(() => {
    if (isRunningAsApp()) return
    // 시험 주소: 주소 끝에 ?install-test → 이 기기 기록을 지우고 0.8초 뒤 안내 창을 한 번 띄움 (주소에서 그 말은 빠짐)
    const q = new URLSearchParams(window.location.search)
    if (q.has('install-test')) {
      q.delete('install-test')
      const rest = q.toString()
      history.replaceState(history.state, '', window.location.pathname + (rest ? '?' + rest : '') + window.location.hash)
      const was = nudgeState()
      try { localStorage.removeItem(NUDGE_KEY) } catch { /* 넘어감 */ }
      const tt = window.setTimeout(async () => {
        // 설정 칸과 같은 판단: 기록·브라우저 알림 = 확실, 크롬·엣지·삼성 인터넷인데 설치 신호 없음 = '것 같아요'
        setAlready(was === 'installed' ? true : await probeInstalled())
        setShow(true); setNudgeState('1')
      }, 800) // 설치 신호가 올 틈만 두고 바로 (예전 1.5초는 휴대폰에서 늦게 느껴짐)
      return () => window.clearTimeout(tt)
    }
    let t = 0
    const tryShow = () => {
      const st = nudgeState()
      const ok = canInstallDirectly()
      if (signalDevice && !ok) return // 신호가 올 때까지 기다림
      const again = st === 'installed' && ok && device !== 'samsung'
      if ((st !== null && !again) || onLearnScreen()) return
      window.clearTimeout(t)
      t = window.setTimeout(async () => {
        if (await knownInstalled()) return // 이미 설치됨 → 안내하지 않음 (기록도 'installed')
        setShow(true); setNudgeState('1')
      }, 300) // 화면이 그려지자마자
    }
    tryShow()
    const off = onInstallChange(tryShow)
    return () => { off(); window.clearTimeout(t) }
  }, [signalDevice, device])

  if (!show) return null
  const close = () => setShow(false)

  // 단추는 어느 기기든 늘 '지금 추가' (운영자 결정 2026-12-06 — 법보시 도서관과 같게)
  // 누르면 신호가 있으면(없으면 2초까지 기다려) 바로 설치 창, 끝내 없으면(아이폰·이미 설치함) 따라 할 순서
  const add = async () => {
    if (await waitForInstall(2000) && await promptInstall()) { close(); return }
    setSteps(true) // 창이 안 떴거나 취소 → 직접 하는 순서를 보여 줌
  }

  const where = pc ? '바탕화면·작업 표시줄' : '휴대폰 첫 화면'
  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-3"
      style={{ backgroundColor: 'rgba(0,0,0,0.35)' }} onClick={close}>
      <div role="dialog" aria-modal="true" aria-labelledby="install-nudge-title"
        className="w-full max-w-md rounded-3xl p-5 shadow-xl"
        style={{ backgroundColor: 'var(--color-surface)', color: 'var(--color-text)' }}
        onClick={e => e.stopPropagation()}>
        <p id="install-nudge-title" className="text-lg font-bold">{pc ? '💻' : '📲'} ‘{currentAppName()}’{already ? ' 설치 확인' : pc ? '를 앱으로 설치할까요?' : '를 홈 화면에 추가할까요?'}</p>
        {!already && <p className="text-sm mt-2 leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
          {where}에 아이콘을 만들어 두면 앱처럼 한 번에 열 수 있어요. 빠알리 프라이머와 경전으로 배우기는 따로따로 추가해요.
        </p>}
        {already && (
          <p className="text-sm mt-2 leading-relaxed font-bold">{already === true ? '✅ 이 기기에는 이미 설치되어 있어요.' : '✅ 이 기기에는 이미 설치되어 있는 것 같아요.'} {pc ? '바탕화면·시작 메뉴' : '휴대폰 첫 화면(또는 앱 목록)'}의 아이콘으로 여세요.</p>
        )}
        {!pc && !steps && !already && (
          <p className="text-sm mt-2 leading-relaxed font-bold">
            이미 {where}에 ‘{currentAppName()}’ 아이콘이 있다면 ‘나중에’를 누르세요. 또 누르면 아이콘이 하나 더 생겨요.
          </p>
        )}
        {steps && (
          <ol className="mt-3 space-y-1.5 text-sm list-decimal list-inside">
            {STEPS[device].map((s, i) => <li key={i}>{s}</li>)}
          </ol>
        )}
        {!already && <p className="text-xs mt-3 p-3 rounded-xl leading-relaxed" style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text-secondary)' }}>
          나중에 하셔도 돼요. <b>설정 → 도움말 · 오프라인 → ‘홈 화면에 추가’</b>에서 언제든 할 수 있어요.
        </p>}
        <div className="flex gap-2 mt-4">
          {/* '나중에'도 '지금 추가'와 같은 크기·같은 굵기 (운영자 결정 2026-12-06) */}
          <button onClick={close} className="flex-1 py-3 rounded-2xl text-base font-bold"
            style={{ backgroundColor: 'var(--color-surface)', color: 'var(--color-text)', border: '1px solid var(--color-border)' }}>
            {steps || already ? '닫기' : '나중에'}
          </button>
          {!steps && !already && (
            <button onClick={add} className="flex-1 py-3 rounded-2xl text-base font-bold text-white"
              style={{ backgroundColor: 'var(--color-primary-dark)', border: '1px solid var(--color-primary-dark)' }}>
              지금 추가
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
