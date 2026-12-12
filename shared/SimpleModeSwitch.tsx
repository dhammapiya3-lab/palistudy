// 단순 화면(시각장애인용)으로 가는 길 — 법보시 도서관과 같은 방식
// - 맨 앞 숨은 링크 '시각장애인용 단순 모드로 보기'(Tab을 누르면 보임)
// - 홈 화면 위 '단순 | 일반'(낭독기에는 '단순 모드 (시각장애인용)')
// - 처음 온 기기(화면 방식을 고른 적 없음): 홈을 열면 숨은 링크에 커서를 두고
//   '시각장애인용 단순 모드로 보기. Enter를 누르면 바뀝니다.'를 낭독기가 맨 먼저 읽게 — 화면에는 보이지 않음.
//   한 번만(기록 palistudy-ui-asked — 대문과 두 앱이 함께 씀, 대문에서 이미 안내했으면 다시 하지 않음)
// 고른 모드는 이 기기에 기억 → 다음에 앱 주소를 처음 열 때 단순 화면으로 (simple-mode.ts)
import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'

import { goSimple, shouldAskSimple, simpleBase } from './simple-mode'

const SHOW = 'focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-3 focus:rounded-lg focus:bg-black focus:text-white focus:text-lg'

export default function SimpleModeSwitch() {
  const { pathname } = useLocation()
  const href = `${simpleBase()}simple/`
  const ref = useRef<HTMLAnchorElement>(null)
  // quiet: 처음 온 기기에 커서만 둔 상태 — 커서가 떠나기 전까지는 화면에 보이지 않음
  const [quiet, setQuiet] = useState(false)
  useEffect(() => {
    if (pathname !== '/' || !shouldAskSimple()) return
    const active = document.activeElement
    if (active && active !== document.body) return
    setQuiet(true)
    requestAnimationFrame(() => ref.current?.focus({ preventScroll: true }))
  }, [pathname])
  return (
    <>
      <a
        ref={ref}
        href={href}
        onClick={goSimple}
        onBlur={() => setQuiet(false)}
        className={`sr-only ${quiet ? '' : SHOW}`}
      >
        {quiet ? '시각장애인용 단순 모드로 보기. Enter를 누르면 바뀝니다.' : '시각장애인용 단순 모드로 보기'}
      </a>
      {pathname === '/' && (
        <nav aria-label="화면 방식" className="max-w-lg mx-auto px-4 pt-3 -mb-3 flex justify-end gap-2 text-sm">
          <a href={href} onClick={goSimple} aria-label="단순 모드 (시각장애인용)" className="underline underline-offset-2 opacity-80 hover:opacity-100">단순</a>
          <span aria-hidden="true" className="opacity-50">|</span>
          <span aria-current="page" className="font-semibold">일반</span>
        </nav>
      )}
    </>
  )
}
