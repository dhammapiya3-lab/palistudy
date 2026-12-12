// 이정표 축하 — 묶음을 다 마쳤을 때 한 번 (이제 읽을 수 있는 구절 + 경전 앱으로)
// + 홈에 쌓이는 이정표 배지
import { useEffect, useRef } from 'react'
import { MILESTONES, type Milestone } from '../milestones'
import { speakPali, stopPali } from '../../../utils/pali-tts'

export function MilestoneCelebration({ m, onClose }: { m: Milestone; onClose: () => void }) {
  const btnRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    btnRef.current?.focus({ preventScroll: true }) // 창이 길어도 맨 위부터 보이게
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); stopPali() }
  }, [onClose])

  return (
    // 글자를 크게 해도 잘리지 않게: 창 높이를 화면 안으로 묶고, 넘치면 창 안쪽을 스크롤
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.45)' }} onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="ms-title" onClick={e => e.stopPropagation()}
        className="w-full max-w-md rounded-3xl p-5 text-center animate-slideUp overflow-y-auto overscroll-contain"
        style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)', maxHeight: 'calc(100dvh - 2rem)' }}>
        <div className="text-5xl lotus-bloom" aria-hidden="true">🪷</div>
        <p className="text-xs font-semibold mt-2" style={{ color: 'var(--color-accent)' }}>이정표 달성 {m.badge}</p>
        <h2 id="ms-title" className="text-xl font-bold mt-1">{m.title}</h2>

        <p className="text-xs mt-4 mb-1.5 font-semibold" style={{ color: 'var(--color-text-secondary)' }}>이제 읽을 수 있는 구절</p>
        <button onClick={() => speakPali(m.pali)} className="w-full rounded-2xl px-4 py-3 text-left"
          style={{ backgroundColor: 'var(--color-surface-elevated)', border: '1px solid var(--color-border)' }} aria-label={`${m.pali} 소리 듣기`}>
          <p lang="pi" className="pali-text font-bold [overflow-wrap:anywhere]" style={{ color: 'var(--color-primary)' }}>{m.pali} <span aria-hidden="true">🔊</span></p>
          <p className="text-xs mt-1" style={{ color: 'var(--color-text-secondary)' }}>{m.ko}</p>
        </button>
        <p className="text-sm mt-3 text-left leading-relaxed">{m.explain}</p>

        <div className="mt-5 space-y-2">
          <a href={m.sutta.url} className="block w-full py-3.5 px-3 rounded-2xl text-sm font-bold text-white leading-snug"
            style={{ backgroundColor: 'var(--color-primary-dark)' }}>
            &lsquo;{m.sutta.title}&rsquo; 읽어 보기 →
            <span className="block text-xs font-normal opacity-85 mt-0.5">경전으로 배우기에서</span>
          </a>
          <button ref={btnRef} onClick={onClose} className="w-full py-3 rounded-2xl text-sm font-semibold"
            style={{ border: '1.5px solid var(--color-border)', color: 'var(--color-text-secondary)' }}>
            고마워요, 계속 공부할게요
          </button>
        </div>
      </div>
    </div>
  )
}

export function MilestoneBadges({ list, onOpen }: { list: Milestone[]; onOpen: (m: Milestone) => void }) {
  // 숫자 칸 아래 한 줄 칸: 이정표 7개를 동그라미로 늘 보여 주고, 받은 것만 색을 넣어 누를 수 있게 한다
  // 넓으면 글자와 동그라미가 한 줄, 좁으면 글자가 윗줄로 올라가 동그라미 7개가 한 줄을 다 쓴다
  const all = Object.values(MILESTONES)
  const circle = 'rounded-full flex items-center justify-center'
  const size = { flex: '1 1 0', minWidth: 0, maxWidth: '2.6rem', aspectRatio: '1', fontSize: 'min(1.1rem, 4.6vw)' }
  return (
    <section aria-label="내 이정표" className="mb-5 -mt-2 rounded-xl px-3 py-2.5 flex flex-wrap items-center gap-2"
      style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
      <p className="text-xs font-semibold whitespace-nowrap" style={{ color: 'var(--color-text-secondary)' }}>
        <span aria-hidden="true">🏅 </span>이정표 {list.length}/{all.length}
      </p>
      <div className="flex justify-between gap-1 min-w-0" style={{ flex: '1 1 12rem' }}>
        {all.map(m => list.some(d => d.key === m.key) ? (
          <button key={m.key} onClick={() => onOpen(m)} title={m.short} aria-label={`${m.short} 이정표 보기`}
            className={`${circle} active:scale-95 transition-transform`}
            style={{ ...size, background: 'color-mix(in srgb, var(--color-accent) 14%, var(--color-surface))', border: '1.5px solid color-mix(in srgb, var(--color-accent) 45%, var(--color-border))' }}>
            <span aria-hidden="true">{m.badge}</span>
          </button>
        ) : (
          <span key={m.key} title={`${m.short} (아직 받지 않음)`} role="img" aria-label={`${m.short} (아직 받지 않음)`}
            className={circle} style={{ ...size, border: '1.5px dashed var(--color-border)' }}>
            <span aria-hidden="true" style={{ filter: 'grayscale(1)', opacity: 0.35 }}>{m.badge}</span>
          </span>
        ))}
      </div>
    </section>
  )
}
