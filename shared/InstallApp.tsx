// 설정의 '홈 화면에 추가' 칸 — 두 앱 공용
// 버튼 한 번으로 되는 기기(안드로이드 크롬 등)는 바로 설치 창을 띄우고,
// 아이폰처럼 안 되는 기기는 누르면 따라 할 순서를 펼쳐 보여 준다.
import { useEffect, useState } from 'react'
import { canInstallDirectly, currentAppName, detectDevice, isRunningAsApp, onInstallChange, promptInstall } from './install-prompt'
import { STEPS } from './install-steps'

const box = { backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }
const sub = { color: 'var(--color-text-secondary)' }

export default function InstallApp() {
  const [direct, setDirect] = useState(canInstallDirectly)
  const [open, setOpen] = useState(false)
  const [done, setDone] = useState(isRunningAsApp)
  const device = detectDevice()

  useEffect(() => onInstallChange(() => setDirect(canInstallDirectly())), [])

  // 이미 홈 화면 앱으로 쓰는 중이면 안내만
  if (done) {
    return (
      <div className="flex items-center gap-3 p-4 rounded-2xl" style={box}>
        <span aria-hidden="true" className="flex items-center justify-center w-9 h-9 rounded-xl text-base shrink-0" style={{ backgroundColor: 'var(--color-bg)' }}>📲</span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold">홈 화면에 추가됨</p>
          <p className="text-xs mt-0.5" style={sub}>지금 앱으로 쓰고 계세요</p>
        </div>
        <span aria-hidden="true">✅</span>
      </div>
    )
  }

  const onTap = async () => {
    if (direct) {
      const ok = await promptInstall()
      if (ok) setDone(true)
      else setOpen(true) // 창이 안 떴거나 취소 → 직접 하는 순서를 보여 줌
      return
    }
    setOpen(o => !o)
  }

  return (
    <div className="rounded-2xl" style={box}>
      <button onClick={onTap} aria-expanded={direct ? undefined : open}
        className="w-full flex items-center gap-3 p-4 text-left active:scale-[0.98] transition-transform">
        <span aria-hidden="true" className="flex items-center justify-center w-9 h-9 rounded-xl text-base shrink-0" style={{ backgroundColor: 'var(--color-bg)' }}>📲</span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold">홈 화면에 추가 <span className="font-normal" style={sub}>· {currentAppName()}</span></p>
          <p className="text-xs mt-0.5" style={sub}>
            {direct ? '누르면 바로 설치돼요 · 앱처럼 아이콘을 눌러 열기' : '휴대폰 첫 화면에 아이콘을 만들어 앱처럼 열기'}
          </p>
        </div>
        <span aria-hidden="true" style={{ color: 'var(--color-text-tertiary)' }}>{direct ? '›' : open ? '▴' : '▾'}</span>
      </button>
      {open && (
        <ol className="px-5 pb-4 space-y-1.5 text-sm list-decimal list-inside">
          {STEPS[device].map((s, i) => <li key={i}>{s}</li>)}
        </ol>
      )}
    </div>
  )
}
