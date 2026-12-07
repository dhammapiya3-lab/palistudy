// 홈 화면 — SuttaLog3 스타일 콤팩트 디자인
import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useHome } from './hooks/useHome'
import GreetingCard from './components/GreetingCard'
import HeroCard from './components/HeroCard'
import StatCards from './components/StatCards'
import StudyCalendar from './components/StudyCalendar'
import QuoteCard from './components/QuoteCard'
import ReturnCard from './components/ReturnCard'
import SuttaShortcuts from './components/SuttaShortcuts'
import { MilestoneBadges, MilestoneCelebration } from './components/MilestoneCelebration'
import { getSeenMilestones, markMilestoneSeen, type Milestone } from './milestones'
import { friendlySubtitle } from '../courses/subtitles'

// 연꽃이 피는 움직임 (하루 목표 달성·이정표) — 움직임 줄이기 설정이면 멈춤
const LOTUS_CSS = `
@keyframes lotusBloom { 0% { transform: scale(0.2) rotate(-20deg); opacity: 0 } 55% { transform: scale(1.35) rotate(6deg); opacity: 1 } 100% { transform: scale(1) rotate(0) } }
@keyframes lotusBurst { 0% { transform: scale(0.3); opacity: 0 } 30% { opacity: 1 } 70% { transform: scale(1.6); opacity: 0.9 } 100% { transform: scale(2.2); opacity: 0 } }
.lotus-bloom { display: inline-block; animation: lotusBloom 0.9s cubic-bezier(0.34,1.56,0.64,1) both }
.lotus-burst { display: inline-block; animation: lotusBurst 2.4s ease-out both }
@media (prefers-reduced-motion: reduce) { .lotus-bloom, .lotus-burst { animation: none } .lotus-burst { display: none } }
`

export default function Home() {
  const nav = useNavigate()
  const {
    streak,
    stats,
    currentLesson,
    currentPct,
    todayQuote,
    greeting,
    APP_NAME,
    todayMin,
    goalMin,
    monthDays,
    totalDays,
    daysAway,
    isReturning,
    reviewLesson,
    milestones,
    suttaSuggestion,
    heroMeta,
  } = useHome()

  // 새로 마친 묶음이 있으면 한 번 축하 (여러 개면 가장 나중 것만, 나머지는 배지로)
  const [celebrate, setCelebrate] = useState<Milestone | null>(null)
  useEffect(() => {
    const seen = getSeenMilestones()
    const fresh = milestones.filter(m => !seen.includes(m.key))
    if (fresh.length) setCelebrate(fresh[fresh.length - 1])
  }, [milestones])
  const closeCelebrate = useCallback(() => {
    milestones.forEach(m => markMilestoneSeen(m.key))
    setCelebrate(null)
  }, [milestones])

  // 학습 달력은 접어 두고 눌러야 펼침
  const [showCal, setShowCal] = useState(false)

  const handleCTA = () => {
    nav(`/learn/${currentLesson.id}`, { state: { from: '/' } })
  }

  return (
    <div className="pb-24 px-4 pt-6 max-w-lg mx-auto">
      <style>{LOTUS_CSS}</style>

      <GreetingCard
        greeting={greeting}
        appName={APP_NAME}
        onProfileClick={() => nav('/profile')}
      />

      {isReturning && (
        <ReturnCard daysAway={daysAway} lesson={reviewLesson} monthDays={monthDays} />
      )}

      <HeroCard
        currentLesson={{ ...currentLesson, subtitle: friendlySubtitle(currentLesson.id, currentLesson.subtitle) }}
        currentPct={currentPct}
        todayMin={todayMin}
        goalMin={goalMin}
        meta={heroMeta}
        onStart={handleCTA}
      />

      <StatCards
        completed={stats.completed}
        streak={streak}
        pct={stats.pct}
        monthDays={monthDays}
        totalDays={totalDays}
      />

      <MilestoneBadges list={milestones} onOpen={setCelebrate} />

      <QuoteCard
        quote={todayQuote}
      />

      {/* ── 학습 달력 (접어 둠 — 경전으로 배우기 홈과 같은 모양) ── */}
      <button onClick={() => setShowCal(v => !v)} aria-expanded={showCal}
        className="w-full rounded-xl px-3 py-2.5 mt-3 mb-2 text-xs font-semibold flex items-center justify-between"
        style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-light)', color: 'var(--color-text)' }}>
        <span><span aria-hidden="true">📅 </span>학습 달력 · 모두 {totalDays}일 공부</span>
        <span aria-hidden="true" style={{ color: 'var(--color-text-tertiary)' }}>{showCal ? '▲' : '▼'}</span>
      </button>
      {showCal && <div className="mb-3"><StudyCalendar /></div>}

      <SuttaShortcuts suggestion={suttaSuggestion} />

      {/* ── 푸터 ── */}
      <div className="pt-6 pb-4 text-center">
        <p className="text-[11px]" style={{ color: 'var(--color-text-tertiary)' }}>
          제작: 혜통, 담마삐야
        </p>
        <p className="text-[11px] mt-1" style={{ color: 'var(--color-text-tertiary)' }}>
          Lily de Silva, 『Pali Primer』(위빳사나 연구소 VRI 펴냄, 2008년 무료 전자책판)<br />
          백도수 편역 『빠알리 프라이머』(2024, 고요한소리)<br />
          위 법보시 교재를 바탕으로 법보시 학습용으로 엮음<br />
          용어·번역은 이 앱에서 새로 다듬었고, 경전 읽기 문법은 새로 더한 내용
        </p>
        <p className="text-[11px] mt-1" style={{ color: 'var(--color-text-tertiary)' }}>
          원서: <a href="https://www.vridhamma.org/node/361" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">VRI 사이트에서 무료로 읽기 ↗</a>
        </p>
        <p className="text-[11px] mt-1" style={{ color: 'var(--color-text-tertiary)' }}>
          의견·오류 알리기: <a href="mailto:dhammapiya3@gmail.com" className="underline underline-offset-2">dhammapiya3@gmail.com</a>
        </p>
        <p className="text-[11px] mt-1" style={{ color: 'var(--color-text-tertiary)' }}>
          앱과 새로 더한 내용: <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.ko" className="underline underline-offset-2" target="_blank" rel="noopener noreferrer">CC BY-NC-SA 4.0 (저작자표시-비영리-동일조건변경허락)</a>
        </p>
        <p className="text-[11px] mt-1" style={{ color: 'var(--color-text-tertiary)' }}>
          앱 소스(GitHub): <a href="https://github.com/dhammapiya3-lab/palistudy" className="underline underline-offset-2" target="_blank" rel="noopener noreferrer">github.com/dhammapiya3-lab/palistudy</a>
        </p>
      </div>

      {celebrate && <MilestoneCelebration m={celebrate} onClose={closeCelebrate} />}
    </div>
  )
}
