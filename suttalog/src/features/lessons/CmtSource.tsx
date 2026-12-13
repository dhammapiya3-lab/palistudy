import { useState } from 'react'
import { commentarySource } from './commentary-src'

/** 뜻 깊이 이해하기 — 해설 한 개의 출처 줄 + '원문' 단추(운영자 결정 2026-12-13, B안)
 *  · 출처와 같은 줄 오른쪽 끝에 작은 '원문 ▾' 단추, 누르면 빠알리 원문이 펼쳐짐
 *  · 해설 깊이 '자세히'여도 원문은 늘 접혀 있음
 *  · 원문 상자 첫 줄: 6차 결집본 쪽수 + VRI 단락 번호(6차 결집본 PDF가 없는 문헌도 찾을 수 있게)
 *  · 원문(orig)이 없는 해설은 단추 없이 출처만 보임 */
export default function CmtSource({ src, orig, para }: { src: string; orig?: string; para?: string }) {
  const [open, setOpen] = useState(false)
  const name = commentarySource(src)
  // '쿳다까빠타 주석서 143쪽' → '143쪽', '율장 복주석서 사랏타디빠니 1권 290쪽' → '1권 290쪽'
  const pages = name.match(/(\d+권 )?\d+(–\d+)?쪽.*$/)?.[0] ?? name
  return (
    <>
      <p className="mt-0.5 text-[10px] flex items-start justify-between gap-2" style={{ color: 'var(--color-text-tertiary)' }}>
        <span className="flex-1">— {name}</span>
        {orig && (
          <button type="button" aria-expanded={open} aria-label={open ? '빠알리 원문 접기' : '빠알리 원문 펼치기'}
            onClick={() => setOpen(o => !o)}
            className="shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-bold"
            style={{ border: '1px solid var(--color-border)', color: 'var(--color-text-secondary)', background: 'var(--color-bg)' }}>
            원문 {open ? '▴' : '▾'}
          </button>
        )}
      </p>
      {orig && open && (
        <div className="mt-1.5 rounded-lg px-2.5 py-2" style={{ background: 'var(--color-bg)', borderLeft: '3px solid var(--color-border)' }}>
          <p className="text-[10px] font-bold" style={{ color: 'var(--color-text-tertiary)' }}>
            빠알리 원문 · 6차 결집본 {pages}{para ? ` · VRI 단락 ${para}` : ''}
          </p>
          <p className="pali-text mt-0.5 italic leading-relaxed whitespace-pre-line">{orig}</p>
        </div>
      )}
    </>
  )
}
