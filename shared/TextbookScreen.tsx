// 교재 PDF 화면(두 앱 공용) — 앱 내용 전체를 책으로 받기 + 과마다 따로 받기
// PDF는 배포할 때 자동으로 새로 만들어짐 (scripts/textbook/make_textbook.py → /<앱>/textbook/)
// 목록 파일(index.json)에 판(날짜)·쪽수·크기가 들어 있음. 머리(뒤로 단추)는 앱마다 넘겨 줌
import { useEffect, useState, type ReactNode } from 'react'

interface TextbookFile { file: string; pages: number; bytes: number }
interface TextbookIndex {
  edition: string
  full: TextbookFile
  lessons: (TextbookFile & { id: string; title: string })[]
}

const BASE = `${import.meta.env.BASE_URL}textbook/`

/** 바이트 → 'n.nMB' / 'nnnKB' */
function sizeText(bytes: number): string {
  const b = Number.isFinite(bytes) ? bytes : 0
  return b >= 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1)}MB` : `${Math.max(1, Math.round(b / 1024))}KB`
}

/** 내려받을 때 저장될 파일 이름 (파일 이름에 쓸 수 없는 글자는 뺌) */
function saveName(appName: string, title: string): string {
  return `${appName} - ${title.replace(/[\\/:*?"<>|]/g, ' ').replace(/\s+/g, ' ').trim()}.pdf`
}

function DownloadLink({ href, name, label }: { href: string; name: string; label: string }) {
  return (
    <a href={href} download={name} aria-label={label}
      className="shrink-0 rounded-xl px-3.5 py-2 text-sm font-bold active:scale-95 transition-transform"
      style={{ backgroundColor: 'var(--color-accent)', color: '#fff' }}>
      받기
    </a>
  )
}

export default function TextbookScreen({ appName, header }: { appName: string; header: (sub: string) => ReactNode }) {
  const [index, setIndex] = useState<TextbookIndex | null>(null)
  const [state, setState] = useState<'loading' | 'ok' | 'error'>('loading')

  useEffect(() => {
    let alive = true
    fetch(`${BASE}index.json`, { cache: 'no-store' })
      .then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<TextbookIndex> })
      .then(d => { if (alive) { setIndex(d); setState('ok') } })
      .catch(() => { if (alive) setState('error') })
    return () => { alive = false }
  }, [])

  return (
    <div className="min-h-screen pb-24" style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}>
      <div className="max-w-lg mx-auto px-4">
        {header(index ? `앱 내용을 책으로 · ${index.edition}` : '앱 내용을 책으로')}

        {state === 'loading' && <p className="text-sm py-6 text-center" style={{ color: 'var(--color-text-secondary)' }}>교재 목록을 불러오는 중…</p>}
        {state === 'error' && (
          <p className="text-sm py-6 text-center leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
            교재 목록을 불러오지 못했어요.<br />인터넷 연결을 확인한 뒤 다시 열어 주세요.
          </p>
        )}

        {index && (
          <>
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-text-secondary)', wordBreak: 'keep-all' }}>
              앱의 문법 설명·낱말 해설·경전 구절·확인 문제를 책으로 엮었어요. 앱 내용이 바뀌면 교재도 저절로 새로 만들어져요.
            </p>

            {/* 전체 교재 */}
            <div className="rounded-2xl p-4 card-shadow flex items-center gap-3.5 mb-6"
              style={{ backgroundColor: 'var(--color-surface)', border: '1.5px solid var(--color-border)' }}>
              <span className="text-3xl" aria-hidden="true">📕</span>
              <div className="flex-1 min-w-0">
                <p className="font-bold">전체 교재</p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-secondary)' }}>
                  {index.lessons.length}과 · {index.full.pages}쪽 · {sizeText(index.full.bytes)}
                </p>
              </div>
              <DownloadLink href={`${BASE}${index.full.file}`} name={saveName(appName, '전체 교재')} label={`전체 교재 받기, ${index.full.pages}쪽`} />
            </div>

            {/* 과마다 */}
            <h2 className="text-sm font-bold mb-2" style={{ color: 'var(--color-text-secondary)' }}>과마다 받기</h2>
            <ul className="space-y-2">
              {index.lessons.map(l => (
                <li key={l.id} className="rounded-2xl px-4 py-3 flex items-center gap-3"
                  style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm" style={{ wordBreak: 'keep-all' }}>{l.title}</p>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-secondary)' }}>{l.pages}쪽 · {sizeText(l.bytes)}</p>
                  </div>
                  <DownloadLink href={`${BASE}${l.file}`} name={saveName(appName, l.title)} label={`${l.title} 받기, ${l.pages}쪽`} />
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  )
}
