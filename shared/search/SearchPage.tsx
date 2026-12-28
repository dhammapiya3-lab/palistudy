// 찾기 화면 (두 앱 공용) — 첫 화면 머리줄의 돋보기 단추로 엶
// 낱말 카드(뜻·한글 발음)·경전 구절·문법 설명을 두 앱에서 찾고, 누르면 그 자리로 감
import { useEffect, useMemo, useRef, useState } from 'react'
import { loadIndex, locHref, searchIndexes, type AppId, type Loc, type Scope } from './search-core'
import type { SearchIndex } from './build-index'
import { clearRecent, pushRecent, readRecent, readScope, saveScope } from './search-prefs'
import { GramCard, LineCard, NoteCard, WordCard } from './SearchResults'

interface Props {
  app: AppId
  /** 앱 안 주소로 가기 (앱 이름 부분 없이, 예: /learn/lesson-02?step=5) */
  goInApp: (path: string) => void
  onBack: () => void
  onSpeak: (text: string) => void
  /** 처음부터 넣어 둘 찾을 말 (주소의 ?q=) */
  initialQuery?: string
}

type Tab = 'all' | 'words' | 'lines' | 'grammar' | 'notes'
const APP_BASE: Record<AppId, string> = { primer: '/primer', sutta: '/suttalog' }
const OTHER: Record<AppId, AppId> = { primer: 'sutta', sutta: 'primer' }
const CHIP = 'rounded-full px-3.5 py-2 text-sm'

export default function SearchPage({ app, goInApp, onBack, onSpeak, initialQuery = '' }: Props) {
  const [q, setQ] = useState(initialQuery)
  const [shownQ, setShownQ] = useState(initialQuery)   // 잠깐 멈춘 뒤의 글 (치는 동안 화면이 깜빡이지 않게)
  const [scope, setScope] = useState<Scope>(readScope)
  const [tab, setTab] = useState<Tab>('all')
  const [recent, setRecent] = useState<string[]>(readRecent)
  const [indexes, setIndexes] = useState<Record<AppId, SearchIndex | null> | null>(null)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    let alive = true
    Promise.all([loadIndex(app), loadIndex(OTHER[app])]).then(([mine, other]) => {
      if (alive) setIndexes({ [app]: mine, [OTHER[app]]: other } as Record<AppId, SearchIndex | null>)
    })
    // 낱말 카드에서 낱말을 넣어 왔으면 글자판을 띄우지 않음(결과가 가려지지 않게)
    if (!initialQuery) input.current?.focus()
    return () => { alive = false }
  }, [app, initialQuery])

  useEffect(() => {
    const t = window.setTimeout(() => setShownQ(q), 250)
    return () => window.clearTimeout(t)
  }, [q])

  const result = useMemo(() => {
    if (!indexes || !shownQ.trim()) return null
    const list = [indexes[app], scope === 'all' ? indexes[OTHER[app]] : null].filter((x): x is SearchIndex => !!x)
    return searchIndexes(list, shownQ)
  }, [indexes, shownQ, scope, app])

  const changeScope = (s: Scope) => { setScope(s); saveScope(s) }

  // 그 자리로 가기 — 같은 앱이면 앱 안에서, 다른 앱이면 그 앱 주소로
  const go = (loc: Loc) => {
    setRecent(pushRecent(shownQ || q))
    const href = locHref(loc)
    if (loc.app === app) goInApp(href.slice(APP_BASE[app].length))
    else window.location.assign(href)
  }

  const counts = result ? { words: result.words.length, lines: result.lines.length, grammar: result.grammar.length, notes: result.notes.length } : null
  const total = counts ? counts.words + counts.lines + counts.grammar + counts.notes : 0
  const show = (t: Tab) => tab === 'all' || tab === t
  const TABS: [Tab, string][] = [['all', '전체'], ['words', '낱말'], ['lines', '구절'], ['grammar', '문법'], ['notes', '해설']]
  const chipStyle = (on: boolean) => on
    ? { backgroundColor: 'var(--color-primary)', color: '#fff', border: '1px solid var(--color-primary)' }
    : { backgroundColor: 'var(--color-surface)', color: 'var(--color-text)', border: '1px solid var(--color-border)' }

  return (
    <div className="px-4 pt-3 pb-28 max-w-lg mx-auto" style={{ color: 'var(--color-text)' }}>
      {/* 머리줄: 뒤로 · 찾을 말 */}
      <form role="search" onSubmit={e => { e.preventDefault(); setShownQ(q); setRecent(pushRecent(q)); input.current?.blur() }}
        className="flex items-center gap-1 sticky top-0 py-2 z-10" style={{ backgroundColor: 'var(--color-bg)' }}>
        <button type="button" onClick={onBack} aria-label="뒤로" className="shrink-0 flex items-center justify-center" style={{ width: 44, height: 44 }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <label htmlFor="ps-search" className="sr-only">찾기</label>
        <input id="ps-search" ref={input} type="search" value={q} onChange={e => setQ(e.target.value)}
          placeholder="낱말·뜻·구절" autoComplete="off" enterKeyHint="search"
          className="flex-1 min-w-0 rounded-xl px-3.5 text-base"
          style={{ height: 44, backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }} />
      </form>

      {!shownQ.trim() && (
        <div className="flex flex-col gap-5 mt-3">
          <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
            ā·ṃ 같은 부호 없이 쳐도, 한글 발음(둑카)이나 뜻(괴로움)으로 쳐도 찾아요. 문법 설명·뜻 깊이 이해하기 같은 해설 글과 구절 아래 메모, 과 소개 글에서도 찾아요.
          </p>
          {recent.length > 0 && (
            <section>
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-sm font-semibold">최근 찾은 말</h2>
                <button onClick={() => { clearRecent(); setRecent([]) }} className="text-sm py-1 px-2" style={{ color: 'var(--color-text-secondary)' }}>지우기</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {recent.map(r => (
                  <button key={r} onClick={() => { setQ(r); setShownQ(r) }} className={CHIP} style={{ ...chipStyle(false), fontFamily: 'var(--font-pali)' }}>{r}</button>
                ))}
              </div>
            </section>
          )}
          <section>
            <h2 className="text-sm font-semibold mb-2">찾는 범위</h2>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => changeScope('all')} aria-pressed={scope === 'all'} className={CHIP} style={chipStyle(scope === 'all')}>두 앱 모두</button>
              <button onClick={() => changeScope('this')} aria-pressed={scope === 'this'} className={CHIP} style={chipStyle(scope === 'this')}>이 앱만</button>
            </div>
          </section>
        </div>
      )}

      {shownQ.trim() && (
        <div className="mt-2">
          <p className="text-sm mb-2" role="status" aria-live="polite">
            {!indexes ? '찾기 자료를 받는 중…'
              : total === 0 ? '찾은 것이 없어요. 부호를 빼거나 낱말 앞부분만 쳐 보세요.'
              : `낱말 ${counts!.words} · 구절 ${counts!.lines} · 문법 ${counts!.grammar} · 해설 ${counts!.notes}개를 찾았어요`}
          </p>
          {total > 0 && (
            <div className="flex gap-1.5 mb-3 flex-wrap">
              {TABS.map(([t, name]) => (
                <button key={t} onClick={() => setTab(t)} aria-pressed={tab === t} className="rounded-full px-3 py-1.5 text-sm" style={chipStyle(tab === t)}>{name}</button>
              ))}
            </div>
          )}
          {result && show('words') && result.words.length > 0 && (
            <section className="mb-4">
              {tab === 'all' && <h2 className="text-sm font-bold mb-2">낱말</h2>}
              <ul className="flex flex-col gap-2">
                {result.words.map(h => <WordCard key={`${h.word}-${h.meaning}`} hit={h} app={app} onGo={go} onSpeak={onSpeak} />)}
              </ul>
            </section>
          )}
          {result && show('lines') && result.lines.length > 0 && (
            <section className="mb-4">
              {tab === 'all' && <h2 className="text-sm font-bold mb-2">구절</h2>}
              <ul className="flex flex-col gap-2">
                {result.lines.map(h => <LineCard key={`${h.loc.app}-${h.loc.lessonId}-${h.loc.raw}`} hit={h} app={app} onGo={go} query={shownQ} />)}
              </ul>
            </section>
          )}
          {result && show('grammar') && result.grammar.length > 0 && (
            <section className="mb-4">
              {tab === 'all' && <h2 className="text-sm font-bold mb-2">문법</h2>}
              <ul className="flex flex-col gap-2">
                {result.grammar.map(h => <GramCard key={`${h.loc.app}-${h.loc.lessonId}-${h.loc.raw}`} hit={h} app={app} onGo={go} />)}
              </ul>
            </section>
          )}
          {result && show('notes') && result.notes.length > 0 && (
            <section className="mb-4">
              {tab === 'all' && <h2 className="text-sm font-bold mb-2">해설</h2>}
              <ul className="flex flex-col gap-2">
                {result.notes.map(h => <NoteCard key={`${h.loc.app}-${h.loc.lessonId}-${h.loc.raw}-${h.mark[0]}`} hit={h} app={app} onGo={go} />)}
              </ul>
            </section>
          )}
        </div>
      )}
    </div>
  )
}
