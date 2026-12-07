// 설정의 '홈 화면에 추가' 칸 — 두 앱 공용
// 버튼 한 번으로 되는 기기(안드로이드 크롬 등)는 바로 설치 창을 띄우고,
// 아이폰처럼 안 되는 기기는 누르면 따라 할 순서를 펼쳐 보여 준다.
import { useEffect, useState } from 'react'
import { canInstallDirectly, currentAppName, detectDevice, isRunningAsApp, nudgeState, onInstallChange, probeInstalled, promptInstall, reinstallHint, waitForInstall } from './install-prompt'
import { STEPS } from './install-steps'

const box = { backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }
const sub = { color: 'var(--color-text-secondary)' }

export default function InstallApp() {
  const [direct, setDirect] = useState(canInstallDirectly)
  const [open, setOpen] = useState(false)
  const [done, setDone] = useState(isRunningAsApp)
  const device = detectDevice()
  const pc = device === 'desktop'

  useEffect(() => onInstallChange(() => setDirect(canInstallDirectly())), [])

  // 누르기 전에 알 수 있게 (운영자 요청 2026-12-06): 화면이 뜬 뒤 2.5초 안에 설치 신호가 없으면 이미 설치됐는지 알아봄
  const [known, setKnown] = useState<true | 'maybe' | false | null>(null)
  const [why, setWhy] = useState(false)
  useEffect(() => {
    if (done) return
    const t = window.setTimeout(async () => { if (!canInstallDirectly()) setKnown(await probeInstalled()) }, 2500)
    return () => window.clearTimeout(t)
  }, [done])

  // 이 브라우저에서 설치한 적이 있고 지금 '설치할 수 있음' 신호가 없으면 = 아직 설치되어 있음
  // (앱을 지우면 브라우저가 다시 신호를 보내 아래의 추가 단추로 돌아감)
  // 삼성 인터넷은 설치했어도 신호를 또 보내므로, 설치 기록이 있으면 신호와 상관없이 '추가됨'으로 봄 (2026-12-07)
  const samsung = device === 'samsung'
  const installedHere = ((!direct || samsung) && nudgeState() === 'installed') || (!direct && known === true)
  const maybeHere = !direct && known === 'maybe'

  // 이미 홈 화면 앱으로 쓰는 중이거나 이 기기에 설치되어 있으면 안내만
  if (done || installedHere) {
    return (
      <div className="flex flex-wrap items-center gap-3 p-4 rounded-2xl" style={box}>
        <span aria-hidden="true" className="flex items-center justify-center w-9 h-9 rounded-xl text-base shrink-0" style={{ backgroundColor: 'var(--color-bg)' }}>📲</span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold">{pc ? '앱으로 설치됨' : '홈 화면에 추가됨'} <span className="font-normal" style={sub}>· {currentAppName()}</span></p>
          <p className="text-xs mt-0.5" style={sub}>{done ? '지금 앱으로 쓰고 계세요' : pc ? '바탕화면·시작 메뉴의 아이콘으로 여세요' : '홈 화면의 아이콘으로 여세요'}</p>
        </div>
        <span aria-hidden="true">✅</span>
        {!done && <HintToggle pc={pc} why={why} setWhy={setWhy} />}
      </div>
    )
  }

  // 크롬 계열인데 설치 신호가 없음 = 이미 설치되어 있을 가능성이 큼 → 누르기 전에 그렇게 보임
  if (maybeHere) {
    return (
      <div className="rounded-2xl" style={box}>
        <div className="flex items-center gap-3 p-4">
          <span aria-hidden="true" className="flex items-center justify-center w-9 h-9 rounded-xl text-base shrink-0" style={{ backgroundColor: 'var(--color-bg)' }}>📲</span>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold">{pc ? '이미 설치되어 있는 것 같아요' : '이미 홈 화면에 추가되어 있는 것 같아요'} <span className="font-normal" style={sub}>· {currentAppName()}</span></p>
            <p className="text-xs mt-0.5" style={sub}>{pc ? '바탕화면·시작 메뉴의 아이콘으로 여세요' : '홈 화면(또는 앱 목록)의 아이콘으로 여세요'}</p>
          </div>
        </div>
        <button onClick={() => setWhy(!why)} aria-expanded={why} className="w-full text-left px-4 pb-3 text-xs underline" style={sub}>아이콘이 안 보이나요?</button>
        {why && (
          <div className="px-5 pb-4 text-sm">
            <p className="text-xs mb-2" style={sub}>{reinstallHint(pc)}</p>
            <ol className="space-y-1.5 list-decimal list-inside">{STEPS[device].map((s, i) => <li key={i}>{s}</li>)}</ol>
          </div>
        )}
      </div>
    )
  }

  // 늘 '지금 추가' (운영자 결정 2026-12-06): 신호가 있으면(없으면 2초까지 기다려) 바로 설치 창, 끝내 없으면 순서를 펼침
  const onTap = async () => {
    if (open) { setOpen(false); return }
    if (await waitForInstall(2000) && await promptInstall()) { setDone(true); return }
    setKnown(await probeInstalled())
    setOpen(true) // 창이 안 떴거나 취소 → 직접 하는 순서를 보여 줌 (이미 설치됐으면 위 칸이 '설치됨'으로 바뀜)
  }

  return (
    <div className="rounded-2xl" style={box}>
      <button onClick={onTap} aria-expanded={open}
        className="w-full flex items-center gap-3 p-4 text-left active:scale-[0.98] transition-transform">
        <span aria-hidden="true" className="flex items-center justify-center w-9 h-9 rounded-xl text-base shrink-0" style={{ backgroundColor: 'var(--color-bg)' }}>📲</span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold">{pc ? '앱으로 설치' : '홈 화면에 추가'} <span className="font-normal" style={sub}>· {currentAppName()}</span></p>
          <p className="text-xs mt-0.5" style={sub}>
            {direct ? '누르면 바로 설치돼요 · 앱처럼 아이콘을 눌러 열기' : pc ? '바탕화면·시작 메뉴에 아이콘을 만들어 앱처럼 열기 · 이미 설치했다면 그 아이콘으로 여세요' : '휴대폰 첫 화면에 아이콘을 만들어 앱처럼 열기'}
          </p>
        </div>
        <span className="shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold text-white" style={{ backgroundColor: 'var(--color-primary-dark)' }}>{open ? '닫기' : '지금 추가'}</span>
      </button>
      {open && (
        <ol className="px-5 pb-4 space-y-1.5 text-sm list-decimal list-inside">
          {STEPS[device].map((s, i) => <li key={i}>{s}</li>)}
        </ol>
      )}
    </div>
  )
}

// '설치됨' 칸 안의 작은 도움말 단추 — 아이콘을 지운 분께 다시 설치하는 법
function HintToggle({ pc, why, setWhy }: { pc: boolean; why: boolean; setWhy: (v: boolean) => void }) {
  return why
    ? <p className="basis-full text-xs mt-1" style={sub} onClick={() => setWhy(false)}>{reinstallHint(pc)}</p>
    : <button onClick={() => setWhy(true)} className="basis-full text-left text-xs underline" style={sub}>아이콘이 안 보이나요?</button>
}
