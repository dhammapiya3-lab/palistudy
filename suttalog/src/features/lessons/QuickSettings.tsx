// 경전 학습 화면 머리줄의 '빠른 설정'(⚙️) 단추 — 글씨 크기(가가) 단추 오른쪽
// 2026-12-12 운영자 요청: 구절마다 낱말 카드가 겹쳐 나오게 되어, '한 번 학습한 단어는 건너뛰기' 같은
//   설정을 공부하다가 바로 바꿀 수 있게 함. 값은 설정 화면과 같은 기록(localStorage)에 저장됨
// - 소리·속도·목소리·확인 문제: 누르는 즉시 적용
// - 낱말 카드 건너뛰기·쓰기 문제·해설 깊이: 과의 단계 목록을 다시 짜야 해서 창을 닫을 때 적용(지금 단계에서 이어짐)
// 창 모양은 FontSizeQuick과 같음(화면 아래쪽에 낮게, 글자 px 고정, 창 밖을 눌러도 닫히지 않음)
// 2026-12-12 운영자 요청: 글자가 너무 작다 — 제목·항목 18px · 소제목·단추 17px · 설명 16px
import { useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { setVoiceGender, stopSpeech } from '../../utils/pali-tts'
import { readVoiceGender } from '../../shared/voice-setting'
import type { VoiceGender } from '../../shared/pali-voice'
import { isEasyMode, setEasyMode, isMarkHidden, isMemoHidden, setMarkHidden, setMemoHidden } from '../../utils/easy-mode'

type WordMode = 'all' | 'first' | 'limit'
const get = (k: string) => { try { return localStorage.getItem(k) } catch { return null } }
const set = (k: string, v: string) => { try { localStorage.setItem(k, v) } catch { /* 저장 못 해도 이번엔 적용 */ } }

/** 단계 목록에 영향을 주는 설정 — 창을 열 때와 닫을 때 비교해 바뀌었으면 과를 다시 짬 */
function structural(): string {
  return [get('suttalog-easy-mode'), get('suttalog-hide-mark'), get('suttalog-hide-memo'), get('suttalog-skip-learned-words'), get('suttalog-word-mode'), get('suttalog-writing'), get('suttalog-explain-depth')].join('|')
}

export default function QuickSettings({ onApply, className = 'w-10 h-11' }: {
  /** 단계 목록이 바뀌는 설정을 고치고 창을 닫았을 때 — 과를 다시 불러옴 */
  onApply: () => void
  className?: string
}) {
  const [open, setOpen] = useState(false)
  // 넓은 화면(컴퓨터)에서는 두 칸으로 펼쳐 창 아래가 잘리지 않게(2026-12-12 운영자 요청)
  const [wide, setWide] = useState(false)
  const [before, setBefore] = useState('')
  const [easy, setEasy] = useState(false)
  const [hideMark, setHideMark] = useState(false)
  const [hideMemo, setHideMemo] = useState(false)
  const [skip, setSkip] = useState(false)
  const [mode, setMode] = useState<WordMode>('all')
  const [checkQuiz, setCheckQuiz] = useState(true)
  const [writing, setWriting] = useState(true)
  const [depth, setDepth] = useState<'easy' | 'detail'>('easy')
  const [sound, setSound] = useState(true)
  const [rate, setRate] = useState<'0.75' | '1'>('1')
  const [voice, setVoice] = useState<VoiceGender>('m')

  // 열 때마다 설정 화면에서 바꾼 값까지 새로 읽음
  const openBox = () => {
    setBefore(structural())
    setEasy(isEasyMode())
    setHideMark(isMarkHidden())
    setHideMemo(isMemoHidden())
    setSkip(get('suttalog-skip-learned-words') === 'on')
    const m = get('suttalog-word-mode')
    setMode(m === 'first' || m === 'limit' ? m : 'all')
    setCheckQuiz(get('suttalog-check-quiz') !== 'off')
    setWriting(get('suttalog-writing') !== 'off')
    setDepth(get('suttalog-explain-depth') === 'detail' ? 'detail' : 'easy')
    setSound(get('suttalog-sound') !== 'off')
    setRate(get('suttalog-audio-rate') === '0.75' ? '0.75' : '1')
    setVoice(readVoiceGender())
    setWide(window.innerWidth >= 700)
    setOpen(true)
  }
  const close = () => {
    setOpen(false)
    if (structural() !== before) onApply()
  }

  // Esc로 닫음
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  const changed = open && structural() !== before

  return (
    <div className="relative shrink-0">
      <button type="button" onClick={() => (open ? close() : openBox())}
        aria-label="빠른 설정" aria-haspopup="dialog" aria-expanded={open} title="빠른 설정"
        className={`${className} flex items-center justify-center rounded-full active:scale-90 transition-transform`}
        style={{ color: open ? 'var(--color-primary)' : 'var(--color-text-secondary)' }}>
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="4" y1="6" x2="20" y2="6" /><circle cx="9" cy="6" r="2.2" fill="var(--color-bg)" />
          <line x1="4" y1="12" x2="20" y2="12" /><circle cx="15" cy="12" r="2.2" fill="var(--color-bg)" />
          <line x1="4" y1="18" x2="20" y2="18" /><circle cx="7" cy="18" r="2.2" fill="var(--color-bg)" />
        </svg>
      </button>
      {open && createPortal(
        <div role="dialog" aria-label="빠른 설정"
          className="fixed z-[60] rounded-2xl p-3 shadow-lg"
          style={{
            bottom: 'calc(0.5rem + env(safe-area-inset-bottom))', left: '50%', transform: 'translateX(-50%)',
            // 크기는 px — 앱 글씨를 키워도 창이 화면보다 커지지 않게. 높이는 화면 안에 들어오게
            width: wide ? 'min(780px, calc(100vw - 1rem))' : 'min(420px, calc(100vw - 1rem))',
            maxHeight: 'calc(100dvh - 1rem - env(safe-area-inset-bottom))', overflowY: 'auto',
            backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)',
            boxShadow: '0 -4px 24px rgba(0,0,0,0.18)', color: 'var(--color-text)',
          }}>
          {/* 제목 줄은 창을 내려도 위에 붙어 있음 — '닫고 적용' 단추가 늘 보이게 */}
          <div className="sticky -top-3 z-10 -mx-3 -mt-3 px-3 pt-3 pb-1 flex items-center mb-1" style={{ backgroundColor: 'var(--color-surface)' }}>
            <p className="flex-1 font-semibold" style={{ color: 'var(--color-text-secondary)', fontSize: '18px' }}>빠른 설정</p>
            <button type="button" onClick={close} aria-label="빠른 설정 창 닫기"
              className="px-4 h-9 rounded-full font-semibold active:scale-95"
              style={{ backgroundColor: changed ? 'var(--color-primary)' : 'var(--color-border)', color: changed ? '#fff' : 'var(--color-text)', fontSize: '17px' }}>
              {changed ? '닫고 적용' : '닫기'}
            </button>
          </div>

          <div className="mt-2 grid gap-2" style={{ gridTemplateColumns: wide ? '1fr 1fr' : '1fr' }}>
          <Group title="낱말 카드" span={wide}>
            <Row label="⏭️ 한 번 학습한 단어는 건너뛰기"
              desc={skip ? '이미 배운 낱말 카드는 다른 과에서 배웠어도 건너뜀' : '모든 낱말 카드를 빠짐없이 배움'}
              right={<Switch on={skip} label="한 번 학습한 단어는 건너뛰기"
                onClick={() => { const n = !skip; setSkip(n); set('suttalog-skip-learned-words', n ? 'on' : 'off') }} />} />
            {!skip && (
              <div className="pt-1">
                <p style={{ fontSize: '17px', color: 'var(--color-text-secondary)' }}>같은 과 안에서 겹치는 낱말 카드</p>
                <Seg label="같은 과 안에서 겹치는 낱말 카드" value={mode} column={!wide}
                  onChange={v => { setMode(v); set('suttalog-word-mode', v) }}
                  options={[{ value: 'all', label: '모두 보기' }, { value: 'first', label: '처음 한 번만' }, { value: 'limit', label: '여러 번 본 것 건너뛰기' }]} />
              </div>
            )}
          </Group>

          <Group title="문제·해설">
            <Row label="❓ 구절 뒤 확인 문제" desc="구절을 배운 뒤 낱말 뜻을 묻는 짧은 문제"
              right={<Switch on={checkQuiz} label="구절 뒤 확인 문제"
                onClick={() => { const n = !checkQuiz; setCheckQuiz(n); set('suttalog-check-quiz', n ? 'on' : 'off') }} />} />
            {!easy && (
              <Row label="✍️ 쓰기 문제" desc="낱말 철자를 직접 써 보는 문제"
                right={<Switch on={writing} label="쓰기 문제"
                  onClick={() => { const n = !writing; setWriting(n); set('suttalog-writing', n ? 'on' : 'off') }} />} />
            )}
            <div className="pt-1">
              <p style={{ fontSize: '17px', color: 'var(--color-text-secondary)' }}>📖 해설 <span style={{ fontSize: '16px' }}>· 자세히: 문법·뜻 깊이 이해하기를 펼쳐 보임</span></p>
              <Seg label="해설 깊이 — 자세히는 문법·뜻 깊이 이해하기를 처음부터 펼쳐 보임" value={depth} onChange={v => { setDepth(v); set('suttalog-explain-depth', v) }}
                options={[{ value: 'easy', label: '쉽게' }, { value: 'detail', label: '자세히' }]} />
            </div>
          </Group>

          <Group title="화면·소리">
            <Row label="👓 쉬운 화면" desc="해설 글자 크게 · 책갈피·메모·쓰기 숨김 · 보기 2개"
              right={<Switch on={easy} label="쉬운 화면"
                onClick={() => { const n = !easy; setEasy(n); setEasyMode(n); setHideMark(isMarkHidden()); setHideMemo(isMemoHidden()) }} />} />
            {/* 세부: 책갈피·메모 단추를 각각 숨김(쉬운 화면을 켜고 끄면 다시 쉬운 화면을 따름) */}
            <Row label="🔖 책갈피 단추 숨기기" desc="공부 화면의 책갈피 단추"
              right={<Switch on={hideMark} label="책갈피 단추 숨기기"
                onClick={() => { setMarkHidden(!hideMark); setHideMark(!hideMark) }} />} />
            <Row label="📝 메모 단추 숨기기" desc="공부 화면의 메모 단추"
              right={<Switch on={hideMemo} label="메모 단추 숨기기"
                onClick={() => { setMemoHidden(!hideMemo); setHideMemo(!hideMemo) }} />} />
            <Row label="🔊 발음 소리" desc="낱말·구절을 누르면 발음을 들려줌"
              right={<Switch on={sound} label="발음 소리"
                onClick={() => { const n = !sound; setSound(n); set('suttalog-sound', n ? 'on' : 'off'); if (!n) stopSpeech() }} />} />
            <div className="flex gap-2 pt-1">
              <div className="flex-1">
                <p style={{ fontSize: '17px', color: 'var(--color-text-secondary)' }}>🐢 속도</p>
                <Seg label="소리 속도" value={rate} onChange={v => { setRate(v); set('suttalog-audio-rate', v) }}
                  options={[{ value: '0.75', label: '느리게' }, { value: '1', label: '보통' }]} />
              </div>
              <div className="flex-1">
                <p style={{ fontSize: '17px', color: 'var(--color-text-secondary)' }}>🗣️ 목소리</p>
                <Seg label="발음 목소리" value={voice} onChange={v => { stopSpeech(); setVoice(v); setVoiceGender(v) }}
                  options={[{ value: 'm' as VoiceGender, label: '남성' }, { value: 'f' as VoiceGender, label: '여성' }]} />
              </div>
            </div>
          </Group>
          </div>

          <p className="mt-2" style={{ fontSize: '16px', color: 'var(--color-text-tertiary)' }}>
            쉬운 화면·책갈피·메모·낱말 카드·쓰기·해설은 창을 닫으면 지금 단계에서 바로 적용돼요. 다른 설정은 설정 화면에 있어요.
          </p>
        </div>,
        document.body,
      )}
    </div>
  )
}

function Group({ title, span, children }: { title: string; span?: boolean; children: ReactNode }) {
  return (
    <section className="rounded-xl p-2.5 space-y-1.5" style={{ gridColumn: span ? '1 / -1' : undefined, backgroundColor: 'var(--color-bg)', border: '1px solid var(--color-border)' }}>
      <h3 className="font-bold" style={{ fontSize: '17px', color: 'var(--color-primary)' }}>{title}</h3>
      {children}
    </section>
  )
}

function Row({ label, desc, right }: { label: string; desc: string; right: ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 min-w-0">
        <p className="font-semibold" style={{ fontSize: '18px' }}>{label}</p>
        <p style={{ fontSize: '16px', color: 'var(--color-text-secondary)' }}>{desc}</p>
      </div>
      {right}
    </div>
  )
}

// 켜기/끄기 스위치(설정 화면과 같은 모양, px 고정)
function Switch({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button type="button" onClick={onClick} role="switch" aria-checked={on} aria-label={label}
      className="shrink-0 flex items-center justify-center" style={{ width: 56, height: 44 }}>
      <span className="rounded-full transition-all relative block"
        style={{ width: 48, height: 28, backgroundColor: on ? 'var(--color-accent)' : 'var(--color-border)' }}>
        <span className="absolute bg-white rounded-full transition-all shadow-sm" style={{ width: 20, height: 20, top: 4, left: on ? 24 : 4 }} />
      </span>
    </button>
  )
}

function Seg<T extends string>({ value, options, onChange, label, column }: {
  value: T; options: { value: T; label: string }[]; onChange: (v: T) => void; label: string
  /** 좁은 화면에서 보기 셋을 세로로 — 글자가 여러 줄로 쪼개지지 않게 */
  column?: boolean
}) {
  return (
    <div role="radiogroup" aria-label={label} className={`flex gap-1.5 mt-1 ${column ? 'flex-col' : ''}`}>
      {options.map(o => (
        <button type="button" key={o.value} role="radio" aria-checked={value === o.value} onClick={() => onChange(o.value)}
          className="flex-1 min-h-11 px-1 py-1.5 rounded-lg font-semibold leading-tight"
          style={{
            fontSize: '17px',
            backgroundColor: value === o.value ? 'color-mix(in srgb, var(--color-primary) 12%, var(--color-surface))' : 'var(--color-surface)',
            border: value === o.value ? '1.5px solid var(--color-primary)' : '1.5px solid var(--color-border)',
            color: value === o.value ? 'var(--color-primary)' : 'var(--color-text)',
          }}>
          {o.label}
        </button>
      ))}
    </div>
  )
}
