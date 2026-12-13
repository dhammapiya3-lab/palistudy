// 기초 다지기 과를 찾기 결과·메모에서 열 때 — 주소의 ?step=N 읽기, 그 자리로 굴러가기
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** 주소의 ?step=N (없거나 잘못되면 null) */
export function useStepParam(): number | null {
  const { search } = useLocation()
  const v = new URLSearchParams(search).get('step')
  const n = v === null ? NaN : Number(v)
  return Number.isInteger(n) && n >= 0 ? n : null
}

/** 화면이 그려진 뒤 id가 '{prefix}{step}'인 칸으로 굴러가 잠깐 칠해 보임 */
export function useScrollToStep(prefix: string, step: number | null): void {
  useEffect(() => {
    if (step === null) return
    const t = window.setTimeout(() => {
      const el = document.getElementById(`${prefix}${step}`)
      if (!el) return
      el.scrollIntoView({ block: 'start', behavior: 'smooth' })
      el.animate?.([{ boxShadow: '0 0 0 3px var(--color-accent)' }, { boxShadow: '0 0 0 0 transparent' }], { duration: 1800 })
    }, 150)
    return () => window.clearTimeout(t)
  }, [prefix, step])
}
