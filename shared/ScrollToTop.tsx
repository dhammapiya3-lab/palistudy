// 새 화면으로 넘어가면 맨 위부터 보여 줌 (두 앱 공용)
// 주소가 바뀌어도 앞 화면의 스크롤 위치가 그대로 남아, 새 화면이 아래쪽에서 시작하던 문제를 막는다.
// '뒤로 가기'(POP)는 브라우저가 예전 위치로 되돌려 주도록 그대로 둔다.
import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

export default function ScrollToTop() {
  const { pathname } = useLocation()
  const navType = useNavigationType()

  useEffect(() => {
    if (navType === 'POP') return
    window.scrollTo(0, 0)
    // 화면 파일을 받은 뒤 새 화면이 그려질 때 한 번 더 (늦게 그려지는 화면 대비)
    const t = requestAnimationFrame(() => window.scrollTo(0, 0))
    return () => cancelAnimationFrame(t)
  }, [pathname, navType])

  return null
}
