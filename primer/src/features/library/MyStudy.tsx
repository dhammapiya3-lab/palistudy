// 나의 공부 — 내 서재 아래쪽에 보이는 학습 통계·이번 주·업적 (경전으로 배우기와 같은 모양)
import { useNavigate } from 'react-router-dom'
import { useStore } from '../../store/useStore'
import { LESSONS } from '../grammar/lessons'
import { CATEGORIES } from '../courses/hooks/useCourses'
import { MILESTONES, doneMilestones } from '../home/milestones'
import { completedLessons } from '../../utils/lesson-progress'
import { localDateStr, localDateStrDaysAgo } from '../../utils/date'

function readStudyDates(): Set<string> {
  try {
    const v = JSON.parse(localStorage.getItem('pali-study-dates') || '[]')
    return new Set(Array.isArray(v) ? v.filter((d: unknown) => typeof d === 'string') : [])
  } catch { return new Set() }
}

/** 가장 길게 이어서 공부한 날 수 */
function longestStreak(dates: Set<string>): number {
  const days = [...dates].map(d => Math.round(new Date(d + 'T00:00:00').getTime() / 864e5)).sort((a, b) => a - b)
  let best = 0, run = 0
  for (let i = 0; i < days.length; i++) {
    run = i > 0 && days[i] === days[i - 1] + 1 ? run + 1 : days[i] === days[i - 1] ? run : 1
    best = Math.max(best, run)
  }
  return best
}

/** 지금 이어 가는 날 수 (오늘이나 어제 공부했으면 거기서부터 거꾸로 셈) */
function currentStreak(dates: Set<string>): number {
  let n = 0
  let i = dates.has(localDateStr()) ? 0 : 1
  while (dates.has(localDateStrDaysAgo(i))) { n++; i++ }
  return n
}

/** 이번 주 (일~토) — 홈 달력과 같은 순서 */
function thisWeek(dates: Set<string>) {
  const today = new Date()
  const sundayOffset = today.getDay()
  return ['일', '월', '화', '수', '목', '금', '토'].map((label, i) => {
    const d = new Date(today)
    d.setDate(today.getDate() - sundayOffset + i)
    const key = localDateStr(d)
    return { label, studied: dates.has(key), isToday: i === sundayOffset }
  })
}

export default function MyStudy() {
  const nav = useNavigate()
  const st = useStore()
  const dates = readStudyDates()
  const streak = currentStreak(dates)
  const best = Math.max(longestStreak(dates), st.streak || 0)
  const words = Object.keys(st.seenWords || {}).length
  const done = completedLessons(st).length
  const started = Object.values(st.progress || {}).some(v => v > 0) || done > 0
  const doneKeys = new Set(doneMilestones(st).map(m => m.key))
  const week = thisWeek(dates)

  const achievements = [
    { icon: '🌱', title: '첫걸음', desc: '문법 공부 시작', got: started },
    { icon: '🪷', title: '첫 과 완료', desc: '한 과를 끝까지', got: done >= 1 },
    { icon: '🔥', title: '7일 연속', desc: '7일 연속 학습', got: best >= 7 },
    { icon: '🌕', title: '30일 학습', desc: '모두 30일 공부', got: dates.size >= 30 },
    { icon: '📚', title: '낱말 50개', desc: '낱말 50개 학습', got: words >= 50 },
    { icon: '📖', title: '낱말 200개', desc: '낱말 200개 학습', got: words >= 200 },
    // 과목 묶음을 다 마치면 (과목 화면 순서)
    ...CATEGORIES.map(c => MILESTONES[c.key]).filter(Boolean).map(m => ({
      icon: m.badge, title: m.short, desc: `${m.short} 모두`, got: doneKeys.has(m.key),
    })),
    { icon: '🌳', title: '전 과정 완료', desc: `${LESSONS.length}과 모두`, got: done === LESSONS.length },
  ]
  const gotCount = achievements.filter(a => a.got).length
  const card = { backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }
  const sub = { color: 'var(--color-text-secondary)' }

  return (
    <div className="px-4 pt-6 space-y-5 max-w-lg mx-auto">
      {/* 나의 공부 요약 */}
      <div className="rounded-2xl p-5 text-center" style={card}>
        <div className="text-5xl mb-3" aria-hidden="true">🧘</div>
        <h2 className="font-bold text-lg">나의 공부</h2>
        <p className="text-xs mt-1" style={sub}>{LESSONS.length}과 중 {done}과 완료</p>
      </div>

      {/* 통계 4칸 */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { icon: '🔥', value: `${streak}일`, label: '연속 학습' },
          { icon: '📅', value: `${dates.size}일`, label: '모두 공부한 날' },
          { icon: '📚', value: `${words}개`, label: '배운 낱말 · 낱말장 ›', to: '/review/words' },
          { icon: '🏅', value: `${gotCount}/${achievements.length}`, label: '업적' },
        ].map((s, i) => {
          const body = (
            <>
              <span className="text-2xl" aria-hidden="true">{s.icon}</span>
              <p className="font-bold text-lg mt-1" style={{ color: 'var(--color-primary)' }}>{s.value}</p>
              <p className="text-xs" style={sub}>{s.label}</p>
            </>
          )
          return s.to
            ? <button key={i} onClick={() => nav(s.to!)} className="rounded-xl p-4 text-center active:scale-[0.98]" style={card}>{body}</button>
            : <div key={i} className="rounded-xl p-4 text-center" style={card}>{body}</div>
        })}
      </div>

      {/* 이번 주 학습 */}
      <div className="rounded-2xl p-4" style={card}>
        <p className="text-sm font-semibold mb-3">📊 이번 주 학습 <span className="text-xs font-normal" style={sub}>({week.filter(d => d.studied).length}/7일)</span></p>
        <div className="flex justify-between gap-1">
          {week.map(d => (
            <div key={d.label} className="flex-1 min-w-0 flex flex-col items-center gap-1"
              aria-label={`${d.label}요일 ${d.studied ? '공부함' : '공부 안 함'}`}>
              <div className="w-full max-w-8 aspect-square rounded-full flex items-center justify-center text-xs font-bold"
                style={{
                  backgroundColor: d.studied ? 'var(--color-primary)' : 'var(--color-border)',
                  color: d.studied ? '#fff' : 'var(--color-text-tertiary)',
                  outline: d.isToday ? '2px solid var(--color-primary)' : undefined,
                  outlineOffset: 2,
                }} aria-hidden="true">
                {d.studied ? '✓' : ''}
              </div>
              <span className="text-xs" style={sub} aria-hidden="true">{d.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 업적 */}
      <div>
        <p className="text-sm font-semibold mb-3">🏅 업적 <span className="text-xs font-normal" style={sub}>({gotCount}/{achievements.length})</span></p>
        <div className="grid grid-cols-4 gap-2">
          {achievements.map(a => (
            <div key={a.title} className="rounded-xl p-2 text-center"
              aria-label={`${a.title}: ${a.desc} — ${a.got ? '얻음' : '아직'}`}
              style={{
                backgroundColor: 'var(--color-surface)',
                border: a.got ? '1.5px solid var(--color-primary)' : '1px dashed var(--color-border)',
              }}>
              <span className="text-2xl block" aria-hidden="true" style={{ filter: a.got ? undefined : 'grayscale(1)', opacity: a.got ? 1 : 0.35 }}>{a.icon}</span>
              <p className="text-[11px] font-semibold mt-1 leading-tight" style={{ color: a.got ? 'var(--color-text)' : 'var(--color-text-tertiary)' }}>{a.title}</p>
              <p className="text-[10px] leading-tight mt-0.5" style={{ color: 'var(--color-text-tertiary)' }}>{a.got ? '얻음' : a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
