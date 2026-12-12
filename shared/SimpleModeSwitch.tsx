// 단순 화면(시각장애인용)으로 가는 길 — 법보시 도서관과 같은 방식
// - 맨 앞 숨은 링크 '시각장애인용 단순 모드로 보기'(Tab을 누르면 보임)
// - 홈 화면 위 '단순 | 일반'
// 고른 모드는 이 기기에 기억 → 다음에 앱 주소를 처음 열 때 단순 화면으로 (simple-mode.ts)
import { useLocation } from 'react-router-dom'

import { goSimple, simpleBase } from './simple-mode'

export default function SimpleModeSwitch() {
  const { pathname } = useLocation()
  const href = `${simpleBase()}simple/`
  return (
    <>
      <a
        href={href}
        onClick={goSimple}
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-3 focus:rounded-lg focus:bg-black focus:text-white focus:text-lg"
      >
        시각장애인용 단순 모드로 보기
      </a>
      {pathname === '/' && (
        <nav aria-label="화면 방식" className="max-w-lg mx-auto px-4 pt-3 -mb-3 flex justify-end gap-2 text-sm">
          <a href={href} onClick={goSimple} className="underline underline-offset-2 opacity-80 hover:opacity-100">단순</a>
          <span aria-hidden="true" className="opacity-50">|</span>
          <span aria-current="page" className="font-semibold">일반</span>
        </nav>
      )}
    </>
  )
}
