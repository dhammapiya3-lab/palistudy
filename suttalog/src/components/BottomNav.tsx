// 하단 네비게이션 바 — 글래스 효과 + SVG 아이콘 + 안전 영역
import { useNavigate, useLocation } from 'react-router-dom'

// 탭 정의
const TABS = [
  {
    key: 'home',
    label: '홈',
    path: '/',
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'}
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        {!active && <polyline points="9 22 9 12 15 12 15 22" />}
      </svg>
    ),
  },
  {
    key: 'courses',
    label: '학습맵',
    path: '/map',
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'}
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
  },
  {
    key: 'review',
    label: '복습',
    path: '/review',
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth={active ? '2.5' : '2'}
        strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 4 23 10 17 10" />
        <polyline points="1 20 1 14 7 14" />
        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
      </svg>
    ),
  },
  {
    key: 'library',
    label: '내 서재',
    path: '/library',
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'}
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    key: 'settings',
    label: '설정',
    path: '/settings',
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth={active ? '2.5' : '2'} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
] as const

/** 하단 메뉴를 숨기는 화면: 학습 화면, 레슨 완료 화면, 낱말 복습, 독송문 외우기, 과 전체 경전 */
export function isNavHidden(pathname: string): boolean {
  return pathname.startsWith('/learn/') || pathname.startsWith('/lesson-complete') || pathname.startsWith('/lesson/')
    || pathname.startsWith('/review/words') || pathname.startsWith('/recite/') || pathname.startsWith('/full/')
}

/** 주소 → 활성 탭. 맞는 탭이 없으면(예: 없는 주소) 아무 탭도 켜지 않음 */
function tabOf(pathname: string): string | null {
  if (pathname === '/') return 'home'
  if (pathname.startsWith('/map') || pathname.startsWith('/skill')) return 'courses'
  if (pathname.startsWith('/review')) return 'review'
  if (pathname.startsWith('/library') || pathname.startsWith('/words')) return 'library'
  if (pathname.startsWith('/settings') || pathname.startsWith('/memos') || pathname.startsWith('/profile')) return 'settings'
  return null
}

export default function BottomNav() {
  const nav = useNavigate()
  const location = useLocation()

  if (isNavHidden(location.pathname)) return null

  const activeTab = tabOf(location.pathname)

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 bottom-bar-frost"
      style={{
        borderTop: '1px solid var(--color-border-light)',
      }}
      aria-label="주요 메뉴"
    >
      <div className="flex items-stretch justify-around max-w-lg mx-auto">
        {TABS.map(tab => {
          const isActive = tab.key === activeTab
          return (
            <button
              key={tab.key}
              onClick={() => nav(tab.path)}
              className="flex flex-col items-center justify-center gap-0.5 py-2 px-2 flex-1
                transition-all duration-200 active:scale-95"
              style={{
                minHeight: '56px',
                color: isActive ? 'var(--color-primary)' : 'var(--color-text-tertiary)',
              }}
              aria-current={isActive ? 'page' : undefined}
            >
              {/* 활성 인디케이터 */}
              <div className="relative">
                {isActive && (
                  <span
                    className="absolute -top-1 left-1/2 -translate-x-1/2 w-5 h-1 rounded-full"
                    style={{ background: 'var(--color-primary-gradient)' }}
                  />
                )}
                <span className="block mt-1" aria-hidden="true">{tab.icon(isActive)}</span>
              </div>
              <span
                className="text-[11px] font-semibold whitespace-nowrap"
              >
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
