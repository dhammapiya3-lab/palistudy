// 설정의 '홈 화면에 추가' 칸 — 두 앱 공용
// 버튼 한 번으로 되는 기기(안드로이드 크롬 등)는 바로 설치 창을 띄우고,
// 아이폰처럼 안 되는 기기는 누르면 따라 할 순서를 펼쳐 보여 준다.
import { useEffect, useState } from 'react'
import { canInstallDirectly, detectDevice, isRunningAsApp, onInstallChange, promptInstall, type DeviceKind } from './install-prompt'

// 기기별 따라 할 순서
const STEPS: Record<DeviceKind, string[]> = {
  ios: [
    '사파리(Safari)로 이 사이트를 엽니다.',
    '화면 아래(아이패드는 위)의 공유 버튼 □↑ 을 누릅니다.',
    '메뉴를 조금 내려 ‘홈 화면에 추가’를 누릅니다.',
    '오른쪽 위 ‘추가’를 누르면 끝입니다.',
  ],
  android: [
    '크롬(Chrome)으로 이 사이트를 엽니다.',
    '오른쪽 위 점 세 개 ⋮ 를 누릅니다.',
    '‘홈 화면에 추가’ 또는 ‘앱 설치’를 누릅니다.',
    '‘설치’(또는 ‘추가’)를 누르면 끝입니다.',
  ],
  samsung: [
    '삼성 인터넷으로 이 사이트를 엽니다.',
    '주소창 오른쪽에 설치 아이콘(↓ 모양)이 보이면 누르고 \u2018설치\u2019를 누릅니다.',
    '아이콘이 없으면 화면 아래 메뉴 ≡ 를 누르고 \u2018현재 페이지 추가\u2019 → \u2018홈 화면\u2019을 누릅니다.',
  ],
  inapp: [
    '지금은 카카오톡 같은 앱 안에서 열려 있어 홈 화면에 추가할 수 없어요.',
    '오른쪽 위(또는 아래) 메뉴에서 ‘다른 브라우저로 열기’를 누릅니다.',
    '아이폰은 사파리, 안드로이드는 크롬으로 연 뒤 이 칸을 다시 보세요.',
  ],
  desktop: [
    '크롬이나 엣지로 이 사이트를 엽니다.',
    '주소창 오른쪽의 설치 아이콘(모니터에 ↓ 모양)을 누릅니다.',
    '아이콘이 없으면 오른쪽 위 메뉴 ⋮ 에서 ‘앱 설치’ 또는 ‘저장 및 공유 → 바로가기 만들기’를 누릅니다.',
  ],
}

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
          <p className="text-sm font-semibold">홈 화면에 추가</p>
          <p className="text-xs mt-0.5" style={sub}>
            {direct ? '누르면 바로 설치돼요 · 앱처럼 아이콘을 눌러 열기' : '휴대폰 첫 화면에 아이콘을 만들어 앱처럼 열기'}
          </p>
        </div>
        <span aria-hidden="true" style={{ color: 'var(--color-text-tertiary)' }}>{direct ? '›' : open ? '▴' : '▾'}</span>
      </button>
      {open && !direct && (
        <ol className="px-5 pb-4 space-y-1.5 text-sm list-decimal list-inside">
          {STEPS[device].map((s, i) => <li key={i}>{s}</li>)}
        </ol>
      )}
    </div>
  )
}
