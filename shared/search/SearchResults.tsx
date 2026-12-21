// 찾기 결과 카드 — 낱말(나오는 곳 모음)·구절·문법 설명·해설
import { useState } from 'react'
import { APP_NAME, matchRange, type AppId, type GramHit, type LineHit, type Loc, type NoteHit, type WordHit } from './search-core'

const PALI = { fontFamily: 'var(--font-pali)' }
const SUB = { color: 'var(--color-text-secondary)' }
const CARD = { backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }

export interface GoProps { app: AppId; onGo: (loc: Loc) => void }

/** 나오는 곳 이름 — 다른 앱이면 앱 이름을 앞에 */
function placeName(loc: Loc, app: AppId): string {
  return loc.app === app ? loc.title : `${APP_NAME[loc.app]} · ${loc.title}`
}

/** 빠알리 글에서 찾은 부분을 칠함 */
export function Marked({ text, query }: { text: string; query: string }) {
  const r = matchRange(text, query)
  if (!r) return <>{text}</>
  return <>{text.slice(0, r[0])}<mark style={{ backgroundColor: 'var(--color-accent-light)', color: 'inherit', borderRadius: 3 }}>{text.slice(r[0], r[1])}</mark>{text.slice(r[1])}</>
}

function SpeakerIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 9v6h4l5 4V5L8 9H4z" /><path d="M16 9a4 4 0 0 1 0 6" />
    </svg>
  )
}

export function WordCard({ hit, app, onGo, onSpeak }: GoProps & { hit: WordHit; onSpeak: (t: string) => void }) {
  const [open, setOpen] = useState(false)
  const first = hit.locs[0]
  return (
    <li className="rounded-2xl p-3.5" style={CARD}>
      <div className="flex items-start gap-2">
        <div className="flex-1 min-w-0">
          <p className="text-lg font-semibold break-words" style={PALI}>{hit.word}</p>
          <p className="text-base">{hit.meaning}</p>
          {hit.grammar && <p className="text-sm mt-0.5" style={SUB}>{hit.grammar}</p>}
          {hit.base && <p className="text-sm" style={SUB}>원형 · <span style={PALI}>{hit.base}</span></p>}
        </div>
        <button onClick={() => onSpeak(hit.word)} aria-label={`${hit.word} 발음 듣기`}
          className="shrink-0 rounded-xl flex items-center justify-center active:scale-95"
          style={{ width: 44, height: 44, backgroundColor: 'var(--color-surface-hover)', color: 'var(--color-primary)' }}>
          <SpeakerIcon />
        </button>
      </div>
      <button onClick={() => onGo(first)} className="mt-2 text-sm font-semibold text-left py-1"
        style={{ color: 'var(--color-primary)' }}>
        {placeName(first, app)} · 그 자리로 가기 ›
      </button>
      {hit.locs.length > 1 && (
        <>
          <button onClick={() => setOpen(o => !o)} aria-expanded={open}
            className="block text-sm py-1" style={SUB}>
            {open ? '나오는 곳 접기 ▲' : `나오는 곳 ${hit.locs.length}곳 모두 보기 ▼`}
          </button>
          {open && (
            <ul className="mt-1 flex flex-col gap-1">
              {hit.locs.slice(1).map(loc => (
                <li key={`${loc.app}-${loc.lessonId}-${loc.raw}`}>
                  <button onClick={() => onGo(loc)} className="text-sm text-left py-1" style={{ color: 'var(--color-primary)' }}>
                    {placeName(loc, app)} · 그 자리로 가기 ›
                  </button>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </li>
  )
}

export function LineCard({ hit, app, onGo, query }: GoProps & { hit: LineHit; query: string }) {
  return (
    <li>
      <button onClick={() => onGo(hit.loc)} className="w-full text-left rounded-2xl p-3.5 active:scale-[0.99]" style={CARD}>
        <p className="text-sm font-semibold" style={{ color: 'var(--color-primary)' }}>{placeName(hit.loc, app)} · {hit.name}</p>
        <p className="text-base mt-1 break-words" style={PALI}><Marked text={hit.pali} query={query} /></p>
        {hit.ko && <p className="text-sm mt-1" style={SUB}>{hit.ko}</p>}
      </button>
    </li>
  )
}

export function GramCard({ hit, app, onGo }: GoProps & { hit: GramHit }) {
  return (
    <li>
      <button onClick={() => onGo(hit.loc)} className="w-full text-left rounded-2xl p-3.5 active:scale-[0.99]" style={CARD}>
        <p className="text-sm font-semibold" style={{ color: 'var(--color-primary)' }}>{placeName(hit.loc, app)}</p>
        <p className="text-base mt-1 font-semibold">{hit.title}</p>
        {hit.example && <p className="text-sm mt-1 whitespace-pre-line line-clamp-3" style={{ ...SUB, ...PALI }}>{hit.example}</p>}
      </button>
    </li>
  )
}

/** 해설에서 찾은 곳 — 낱말(또는 제목)과 찾은 말 앞뒤 글 */
export function NoteCard({ hit, app, onGo }: GoProps & { hit: NoteHit }) {
  const [a, b] = hit.mark
  return (
    <li>
      <button onClick={() => onGo(hit.loc)} className="w-full text-left rounded-2xl p-3.5 active:scale-[0.99]" style={CARD}>
        <p className="text-sm font-semibold" style={{ color: 'var(--color-primary)' }}>{placeName(hit.loc, app)}</p>
        <p className="text-base mt-1 break-words"><span className="font-semibold" style={PALI}>{hit.head}</span>{hit.meaning && <span style={SUB}> · {hit.meaning}</span>}</p>
        <p className="text-sm mt-1 break-words" style={SUB}>
          {hit.snip.slice(0, a)}<mark style={{ backgroundColor: 'var(--color-accent-light)', color: 'inherit', borderRadius: 3 }}>{hit.snip.slice(a, b)}</mark>{hit.snip.slice(b)}
        </p>
      </button>
    </li>
  )
}
