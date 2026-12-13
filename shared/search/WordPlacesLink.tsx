// 낱말 카드 안 '🔍 이 낱말이 나오는 곳 보기 (n곳)' — 누르면 찾기 화면에 그 낱말을 넣어 엶
// (운영자가 고른 자리: 책갈피·메모 아래 작은 줄, 2026-12-13 시안 ②-A)
import { useEffect, useState } from 'react'
import { foldPali, loadIndex, type AppId } from './search-core'

interface Props { word: string; app: AppId; onOpen: (word: string) => void }

/** 두 앱에서 같은 꼴 낱말이 나오는 과 수 (뜻이 달라도 같은 꼴이면 셈) (찾기 자료를 못 받으면 null) */
async function countPlaces(word: string, app: AppId): Promise<number | null> {
  const other: AppId = app === 'primer' ? 'sutta' : 'primer'
  const list = (await Promise.all([loadIndex(app), loadIndex(other)])).filter(x => !!x)
  if (!list.length) return null
  const key = foldPali(word)
  const places = new Set<string>()
  for (const idx of list) for (const w of idx!.words) if (foldPali(w[0]) === key) places.add(`${idx!.app}:${w[5]}`)
  return places.size
}

export default function WordPlacesLink({ word, app, onOpen }: Props) {
  // 센 수는 어느 낱말 것인지 함께 둠 (낱말이 바뀌면 새로 셀 때까지 수를 안 보임)
  const [count, setCount] = useState<{ word: string; n: number | null } | null>(null)
  useEffect(() => {
    let alive = true
    countPlaces(word, app).then(n => { if (alive) setCount({ word, n }) })
    return () => { alive = false }
  }, [word, app])
  const n = count?.word === word ? count.n : null
  return (
    <button onClick={() => onOpen(word)} className="block mx-auto mt-2 px-2 py-1 text-sm font-semibold rounded-lg"
      style={{ color: 'var(--color-primary)' }}>
      🔍 이 낱말이 나오는 곳 <span className="whitespace-nowrap">보기{n ? ` (${n}곳)` : ''} ›</span>
    </button>
  )
}
