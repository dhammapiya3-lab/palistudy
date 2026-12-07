import { Outlet, useLocation } from 'react-router-dom'
import { Suspense, useEffect, useState } from 'react'
import BottomNav, { isNavHidden } from './BottomNav'
import Loading from './Loading'

export default function Layout() {
  const location = useLocation()
  const navHidden = isNavHidden(location.pathname)
  // 하단 메뉴의 실제 높이(글자 크기·기기 아래 여백 포함)를 재서 그만큼 아래 여백을 둠
  const [navH, setNavH] = useState(96)

  useEffect(() => {
    if (navHidden) return
    const el = document.querySelector('nav[aria-label="주요 메뉴"]')
    if (!el) return
    const measure = () => setNavH(Math.ceil(el.getBoundingClientRect().height))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [navHidden])

  useEffect(() => {
    if ('speechSynthesis' in window) speechSynthesis.cancel()
  }, [location.pathname])

  return (
    <div className="min-h-dvh" style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}>
      {/* 하단 메뉴가 있는 화면은 메뉴 높이 + 넉넉한 틈만큼 아래 여백 → 맨 아래 상자가 메뉴에 가려지지 않음 */}
      <div style={{ paddingBottom: navHidden ? undefined : navH + 24 }}>
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </div>
      <BottomNav />
    </div>
  )
}
