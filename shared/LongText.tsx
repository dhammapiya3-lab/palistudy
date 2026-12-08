// 내 서재 — 긴 글(독송문 전체 경전 책갈피 등)은 앞부분만 보여 주고 '전체 펼치기'로 모두 봄
// 빈 줄로 나뉜 덩어리가 빠알리어·번역에 같은 수로 있으면 덩어리마다 빠알리어 → 번역 차례로 보여 줌
import { useState, type CSSProperties } from 'react'

const blocksOf = (s: string) => s.split(/\n\s*\n/).map(x => x.trim()).filter(Boolean)

/** 길어서 접어 둘 글인지 */
export const isLongText = (pali: string) => blocksOf(pali).length > 1 || pali.split('\n').filter(l => l.trim()).length > 6

export default function LongText({ pali, translation, paliStyle, onSpeak }: {
  pali: string; translation?: string; paliStyle: CSSProperties; onSpeak?: (text: string) => void
}) {
  const [open, setOpen] = useState(false)
  const pb = blocksOf(pali), tb = blocksOf(translation ?? '')
  const paired = tb.length === pb.length
  const first = pali.split('\n').filter(l => l.trim()).slice(0, 2).join('\n')
  const big = { ...paliStyle, color: 'var(--color-primary)', fontSize: 'var(--pali-fontsize, 18px)' }
  if (!open) {
    return (
      <>
        <p lang="pi" className="font-semibold whitespace-pre-line leading-relaxed" style={big}>{first} …</p>
        <button onClick={() => setOpen(true)} aria-expanded={false} className="text-sm font-semibold mt-1 py-1" style={{ color: 'var(--color-accent)' }}>
          📜 전체 펼치기 ▾
        </button>
      </>
    )
  }
  return (
    <>
      <ol>
        {(paired ? pb : [pali]).map((p, i) => (
          <li key={i} className="py-2" style={{ borderTop: i ? '1px solid var(--color-border-light)' : 'none' }}>
            <p lang="pi" className="font-semibold whitespace-pre-line leading-relaxed" style={big}>{p}</p>
            {onSpeak && <button onClick={() => onSpeak(p)} className="text-xs font-semibold py-1" style={{ color: 'var(--color-accent)' }}>🔊 듣기</button>}
            {paired && <p className="text-sm whitespace-pre-line" style={{ color: 'var(--color-text-secondary)' }}>{tb[i]}</p>}
          </li>
        ))}
      </ol>
      {!paired && translation && <p className="text-sm mt-1.5 whitespace-pre-line" style={{ color: 'var(--color-text-secondary)' }}>{translation}</p>}
      <button onClick={() => setOpen(false)} aria-expanded className="text-sm font-semibold mt-1 py-1" style={{ color: 'var(--color-accent)' }}>접기 ▴</button>
    </>
  )
}
