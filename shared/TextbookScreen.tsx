// 교재 PDF 화면(두 앱 공용) — 앱 내용 전체를 책으로 받기 + 과마다 따로 받기
// PDF는 배포할 때 자동으로 새로 만들어짐 (scripts/textbook/make_textbook.py → /<앱>/textbook/)
// 목록 파일(index.json)에 판(날짜)·쪽수·크기가 들어 있음. 머리(뒤로 단추)는 앱마다 넘겨 줌
import { useEffect, useState, type ReactNode } from 'react'
import { DownloadDir, ORIG_TAG, loadOrigPref, saveOrigPref, useDownloadDir } from './textbook-orig'
import OrigToggle from './TextbookOrigToggle'

interface TextbookFile { file: string; pages: number; bytes: number }
type LessonFile = TextbookFile & { id: string; title: string; group?: string }
interface TextbookIndex {
  edition: string
  full?: TextbookFile
  lessons: LessonFile[]
  /** 경전으로 배우기 '기초 다지기' — 따로 엮은 한 권 + 과마다(2026-12-13) */
  basics?: TextbookFile & { count: number; lessons?: LessonFile[] }
  /** 경전으로 배우기 전체 교재를 둘로 나눈 판 — 독송문·경전 읽기(2026-12-13) */
  chant?: TextbookFile & { count: number }
  read?: TextbookFile & { count: number }
  /** 경전 읽기에서 대념처경만 뺀 판 — 경전 읽기 카드 안 둘째 줄(2026-12-13) */
  readShort?: TextbookFile & { count: number }
  /** 빠알리 프라이머 전체 교재 간략판 — 문법 '자세히 알아보기'를 뺀 한 권, 전체 교재 카드 안 둘째 줄(2026-12-19) */
  brief?: TextbookFile & { count: number }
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

/** href·name은 파일 이름·저장 이름 — 원문 각주판이면 폴더(orig/)와 이름 꼬리를 여기서 붙임 */
function DownloadLink({ href, name, label }: { href: string; name: string; label: string }) {
  const dir = useDownloadDir()
  return (
    <a href={dir.base + href} download={dir.tag ? name.replace(/\.pdf$/, `${dir.tag}.pdf`) : name} aria-label={dir.tag ? `${label}, 원문 각주판` : label}
      className="shrink-0 rounded-xl px-3.5 py-2 text-sm font-bold active:scale-95 transition-transform"
      style={{ backgroundColor: 'var(--color-accent)', color: '#fff' }}>
      받기
    </a>
  )
}

/** 한 권 받기 카드 (전체 교재·기초 다지기 교재) */
function BookCard({ appName, icon, title, info, f, note, tag, sub }: { appName: string; icon: string; title: string; info: string; f: TextbookFile; note?: string; tag?: string; sub?: { label: string; note?: string; f: TextbookFile & { count: number } } }) {
  return (
    <div className="rounded-2xl p-4 card-shadow mb-3"
      style={{ backgroundColor: 'var(--color-surface)', border: '1.5px solid var(--color-border)' }}>
      <p className="font-bold" style={{ wordBreak: 'keep-all' }}><span aria-hidden="true">{icon} </span>{title}{tag && <span className="block font-normal text-xs mt-0.5" style={{ color: 'var(--color-text-secondary)' }}>({tag})</span>}</p>
      {note && <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-secondary)', wordBreak: 'keep-all' }}>{note}</p>}
      <div className="flex items-center gap-3 mt-2">
        <p className="flex-1 min-w-0 text-xs" style={{ color: 'var(--color-text-secondary)' }}>{info} · {f.pages}쪽 · {sizeText(f.bytes)}</p>
        <DownloadLink href={f.file} name={saveName(appName, title)} label={`${title} 받기, ${f.pages}쪽`} />
      </div>
      {/* 같은 책의 줄인 판 (경전 읽기 → 대념처경 제외, 2026-12-13) */}
      {sub && (
        <div className="mt-3 pt-3" style={{ borderTop: '1px dashed var(--color-border)' }}>
          <p className="text-sm font-bold" style={{ wordBreak: 'keep-all' }}>{sub.label}{sub.note && <span className="font-normal text-xs" style={{ color: 'var(--color-text-secondary)' }}> ({sub.note})</span>}</p>
          <div className="flex items-center gap-3 mt-1">
            <p className="flex-1 min-w-0 text-xs" style={{ color: 'var(--color-text-secondary)' }}>{sub.f.count}과 · {sub.f.pages}쪽 · {sizeText(sub.f.bytes)}</p>
            <DownloadLink href={sub.f.file} name={saveName(appName, `${title} (${sub.label})`)} label={`${title} ${sub.label}${sub.label.endsWith('판') ? '' : ' 판'}${sub.note ? `, ${sub.note}` : ''} 받기, ${sub.f.pages}쪽`} />
          </div>
        </div>
      )}
    </div>
  )
}

/** 전체 교재 묶음 — 아래에 '둘로 나눈 판'(독송문·경전 읽기)을 들여 쓴 가지로 (B안, 2026-12-13) */
function FullBookGroup({ appName, index, full }: { appName: string; index: TextbookIndex; full: TextbookFile }) {
  // 경전으로 배우기는 기초 다지기가 따로 한 권이라 제목 아랫줄에 작고 연하게 표시
  const tag = index.basics ? '기초다지기 미포함' : undefined
  const parts = [index.chant && { icon: '🙏', title: '독송문 교재', f: index.chant },
    index.read && { icon: '📜', title: '경전 읽기 교재', f: index.read, sub: index.readShort && { label: '대념처경 제외', f: index.readShort } }]
    .filter(Boolean) as { icon: string; title: string; f: TextbookFile & { count: number }; sub?: { label: string; f: TextbookFile & { count: number } } }[]
  // 프라이머 간략판 — 카드 안 점선 아래 둘째 줄 (경전 읽기 '대념처경 제외'와 같은 모양)
  const brief = index.brief && { label: '간략판', note: '문법의 자세히 알아보기 제외', f: index.brief }
  const card = <BookCard appName={appName} icon="📕" title="전체 교재" info={`${index.lessons.length}과`} f={full} tag={tag} sub={brief || undefined} />
  if (!parts.length) return card
  return (
    <div className="mb-3">
      {card}
      <div className="ml-4 pl-3 -mt-1" style={{ borderLeft: '2px solid var(--color-border)' }}>
        <p className="text-xs pt-1 pb-2" style={{ color: 'var(--color-text-secondary)', wordBreak: 'keep-all' }}>전체 교재를 둘로 나눈 판 (내용은 같아요)</p>
        {parts.map(p => <BookCard key={p.f.file} appName={appName} icon={p.icon} title={p.title} sub={p.sub} info={`${p.f.count}과`} f={p.f} />)}
      </div>
    </div>
  )
}

/** 과 하나 받기 줄 */
function LessonRow({ appName, l, prefix = '' }: { appName: string; l: LessonFile; prefix?: string }) {
  return (
    <li className="rounded-2xl px-4 py-3"
      style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
      <p className="font-bold text-sm" style={{ wordBreak: 'keep-all' }}>{l.title}</p>
      <div className="flex items-center gap-3 mt-1.5">
        <p className="flex-1 min-w-0 text-xs" style={{ color: 'var(--color-text-secondary)' }}>{l.pages}쪽 · {sizeText(l.bytes)}</p>
        <DownloadLink href={l.file} name={saveName(appName, prefix + l.title)} label={`${prefix}${l.title} 받기, ${l.pages}쪽`} />
      </div>
    </li>
  )
}

/** 기초 다지기 과마다 받기 — 묶음(알파벳·발음, 기초 단어 …)마다 접었다 펴기 */
function BasicsLessons({ appName, lessons }: { appName: string; lessons: LessonFile[] }) {
  const groups = [...new Set(lessons.map(l => l.group ?? ''))]
  return (
    <>
      <h2 className="text-sm font-bold mt-6 mb-2" style={{ color: 'var(--color-text-secondary)' }}>기초 다지기 과마다 받기</h2>
      <div className="space-y-2">
        {groups.map(g => {
          const ls = lessons.filter(l => (l.group ?? '') === g)
          return (
            <details key={g} className="rounded-2xl" style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
              <summary className="px-4 py-3 font-bold text-sm cursor-pointer" style={{ minHeight: 44 }}>{g} · {ls.length}과</summary>
              <ul className="space-y-2 px-2 pb-2">
                {ls.map(l => <LessonRow key={l.id} appName={appName} l={l} prefix="기초 다지기 " />)}
              </ul>
            </details>
          )
        })}
      </div>
    </>
  )
}

export default function TextbookScreen({ appName, header }: { appName: string; header: (sub: string) => ReactNode }) {
  const [plain, setIndex] = useState<TextbookIndex | null>(null)
  const [origIndex, setOrigIndex] = useState<TextbookIndex | null>(null)
  const [orig, setOrig] = useState(loadOrigPref)
  const [state, setState] = useState<'loading' | 'ok' | 'error'>('loading')
  const useOrig = orig && !!origIndex
  const index = useOrig ? origIndex : plain

  useEffect(() => {
    let alive = true
    fetch(`${BASE}index.json`, { cache: 'no-store' })
      .then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<TextbookIndex> })
      .then(d => { if (alive) { setIndex(d); setState('ok') } })
      .catch(() => { if (alive) setState('error') })
    // 원문 각주판 목록 — 없으면(프라이머·아직 안 만듦) 맨 위 줄을 보이지 않음
    fetch(`${BASE}orig/index.json`, { cache: 'no-store' })
      .then(r => (r.ok ? r.json() as Promise<TextbookIndex> : null))
      .then(d => { if (alive && d) setOrigIndex(d) })
      .catch(() => { /* 없어도 됨 */ })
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
          <DownloadDir.Provider value={{ base: useOrig ? `${BASE}orig/` : BASE, tag: useOrig ? ORIG_TAG : '' }}>
            {origIndex && <OrigToggle on={orig} onChange={on => { setOrig(on); saveOrigPref(on) }} />}
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-text-secondary)', wordBreak: 'keep-all' }}>
              앱의 문법 설명·낱말 해설·경전 구절·확인 문제를 책으로 엮었어요. 앱 내용이 바뀌면 교재도 저절로 새로 만들어져요.
            </p>

            {/* 전체 교재 + 둘로 나눈 판(독송문·경전 읽기) — 한 묶음으로 보이게 */}
            {index.full && <FullBookGroup appName={appName} index={index} full={index.full} />}
            {/* 기초 다지기 교재 — 경전 과와 따로 엮은 한 권(경전으로 배우기) */}
            {index.basics && <BookCard appName={appName} icon="📗" title="기초 다지기 교재" info={`${index.basics.count}과`} f={index.basics} />}
            <div className="mb-6" />

            {/* 과마다 */}
            <h2 className="text-sm font-bold mb-2" style={{ color: 'var(--color-text-secondary)' }}>과마다 받기</h2>
            <ul className="space-y-2">
              {index.lessons.map(l => <LessonRow key={l.id} appName={appName} l={l} />)}
            </ul>
            {index.basics?.lessons?.length ? <BasicsLessons appName={appName} lessons={index.basics.lessons} /> : null}
          </DownloadDir.Provider>
        )}
      </div>
    </div>
  )
}
