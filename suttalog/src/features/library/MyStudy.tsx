// 나의 공부 — 내 서재 화면 위쪽에 보이는 학습 통계·이번 주·업적 (예전 '프로필' 화면 내용)
import { useNavigate } from 'react-router-dom'
import { getAllProgress } from '../../utils/lesson-progress'
import { countBasicDone } from '../lessons/basics'
import { forgivingStreak, longestStreak, readStudyDates, thisWeek } from '../../utils/study-time'
import { MILESTONES, milestoneReached } from '../../utils/lesson-sections'
import { RECITE_LESSONS } from '../../utils/lessons-meta'

function countLearnedWords(): number {
  try { return Object.keys(JSON.parse(localStorage.getItem('suttalog-word-counts') || '{}')).length } catch { return 0 }
}

export default function MyStudy() {
  const nav = useNavigate()
  const dates = readStudyDates()
  const streak = forgivingStreak(dates)
  const best = longestStreak(dates)
  const words = countLearnedWords()
  const progress = getAllProgress()
  const doneSuttas = progress.filter(p => p.done).length
  const startedSuttas = progress.filter(p => p.started).length
  const basics = countBasicDone()
  const week = thisWeek(dates)

  const achievements = [
    { icon: '🌱', title: '첫걸음', desc: '경전 학습 시작', got: startedSuttas > 0 || basics.done > 0 },
    { icon: '🪷', title: '첫 과 완료', desc: '경전 한 과를 끝까지', got: doneSuttas >= 1 },
    { icon: '🔥', title: '7일 연속', desc: '7일 연속 학습', got: best >= 7 },
    { icon: '🌕', title: '30일 학습', desc: '모두 30일 공부', got: dates.size >= 30 },
    { icon: '📚', title: '단어 50개', desc: '단어 50개 학습', got: words >= 50 },
    { icon: '📖', title: '단어 200개', desc: '단어 200개 학습', got: words >= 200 },
    { icon: '🔤', title: '기초 완성', desc: '기초 다지기 모두', got: basics.total > 0 && basics.done === basics.total },
    { icon: '🙏', title: '독송문 완료', desc: '독송문 과 모두', got: RECITE_LESSONS.every(id => progress.find(p => p.id === id)?.done) },
    // 긴 경전 중간 이정표
    ...MILESTONES.map(m => ({ icon: m.icon, title: m.title, desc: m.desc, got: milestoneReached(m) })),
    { icon: '🌳', title: '전 과정 완료', desc: `경전 ${progress.length}과 모두`, got: doneSuttas === progress.length },
  ]
  const gotCount = achievements.filter(a => a.got).length

  return (
    <div className="px-4 pt-6 space-y-5 max-w-lg mx-auto">
      {/* 나의 공부 요약 */}
      <div className="rounded-2xl p-5 text-center"
        style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
        <div className="text-5xl mb-3" aria-hidden="true">🧘</div>
        <h2 className="font-bold text-lg">나의 공부</h2>
        <p className="text-xs mt-1" style={{ color: 'var(--color-text-secondary)' }}>
          경전 {doneSuttas}과 완료 · 기초 레슨 {basics.done}/{basics.total} 완료
        </p>
      </div>

      {/* 통계 4박스 */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { icon: '🔥', value: `${streak}일`, label: '이어 가는 학습 (주 1일 쉼 포함)' },
          { icon: '📅', value: `${dates.size}일`, label: '모두 공부한 날' },
          { icon: '📚', value: `${words}개`, label: '배운 낱말 · 낱말장 ›', to: '/words' },
          { icon: '🏅', value: `${gotCount}/${achievements.length}`, label: '업적' },
        ].map((s, i) => {
          const body = (
            <>
              <span className="text-2xl" aria-hidden="true">{s.icon}</span>
              <p className="font-bold text-lg mt-1" style={{ color: 'var(--color-primary)' }}>{s.value}</p>
              <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>{s.label}</p>
            </>
          )
          const style = { backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }
          return s.to
            ? <button key={i} onClick={() => nav(s.to!)} className="rounded-xl p-4 text-center active:scale-[0.98]" style={style}>{body}</button>
            : <div key={i} className="rounded-xl p-4 text-center" style={style}>{body}</div>
        })}
      </div>

      {/* 이번 주 학습 */}
      <div className="rounded-2xl p-4"
        style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
        <p className="text-sm font-semibold mb-3">📊 이번 주 학습 <span className="text-xs font-normal" style={{ color: 'var(--color-text-secondary)' }}>({week.filter(d => d.studied).length}/7일)</span></p>
        <div className="flex justify-between gap-1">
          {week.map(d => (
            <div key={d.label} className="flex-1 min-w-0 flex flex-col items-center gap-1"
              aria-label={`${d.label}요일 ${d.studied ? '공부함' : '공부 안 함'}`}>
              {/* 큰 글씨에서도 일주일이 한 줄에 들어가게: 칸 폭에 맞춰 줄어듦 */}
              <div className="w-full max-w-8 aspect-square rounded-full flex items-center justify-center text-xs font-bold"
                style={{
                  backgroundColor: d.studied ? 'var(--color-primary)' : 'var(--color-border-light)',
                  color: d.studied ? '#fff' : 'var(--color-text-tertiary)',
                  outline: d.isToday ? '2px solid var(--color-primary-light)' : undefined,
                  outlineOffset: 2,
                }} aria-hidden="true">
                {d.studied ? '✓' : ''}
              </div>
              <span className="text-xs" style={{ color: 'var(--color-text-secondary)' }} aria-hidden="true">{d.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 업적 */}
      <div>
        <p className="text-sm font-semibold mb-3">🏅 업적 <span className="text-xs font-normal" style={{ color: 'var(--color-text-secondary)' }}>({gotCount}/{achievements.length})</span></p>
        <div className="grid grid-cols-4 gap-2">
          {achievements.map(a => (
            <div key={a.title} className="rounded-xl p-2 text-center"
              aria-label={`${a.title}: ${a.desc} — ${a.got ? '얻음' : '아직'}`}
              style={{
                backgroundColor: 'var(--color-surface)',
                border: a.got ? '1.5px solid var(--color-primary-light)' : '1px dashed var(--color-border)',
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
