// 단순 화면 '교재 PDF 받기' — 일반 화면 '복습 > 교재 PDF'(shared/TextbookScreen.tsx)와 같은 파일을 받음 (두 앱)
// PDF는 배포할 때 만들어짐(scripts/textbook) · 목록 index.json 에 판(날짜)·쪽수·크기
import type { View } from './listbox'
import { current, esc, open, refresh, toast } from './listbox'
import { srText } from './say'

type TbFile = { file: string; pages: number; bytes: number }
type TbLesson = TbFile & { id: string; title: string; group?: string }
type TbIndex = { edition: string; full?: TbFile; lessons: TbLesson[]; basics?: TbFile & { count: number; lessons?: TbLesson[] }; chant?: TbFile & { count: number }; read?: TbFile & { count: number }; readShort?: TbFile & { count: number } }

const TITLE = '교재 PDF 받기'
const BASE = `${import.meta.env.BASE_URL}textbook/`
let index: TbIndex | null = null
let state: 'idle' | 'loading' | 'error' = 'idle'

/** 바이트 → 낭독기가 읽기 좋은 크기 */
function sizeSr(bytes: number): string {
  const b = Number.isFinite(bytes) ? bytes : 0
  return b >= 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1)}메가바이트` : `${Math.max(1, Math.round(b / 1024))}킬로바이트`
}

function load(): void {
  state = 'loading'
  fetch(`${BASE}index.json`, { cache: 'no-store' })
    .then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<TbIndex> })
    .then(d => { index = d; state = 'idle' })
    .catch(() => { state = 'error' })
    .finally(() => { if (current()?.title === TITLE) refresh() })
}

/** 파일 받기 — 브라우저의 내려받기로 저장 */
function save(appName: string, file: string, title: string): void {
  try {
    const a = document.createElement('a')
    a.href = `${BASE}${file}`
    a.download = `${appName} - ${title.replace(/[\\/:*?"<>|]/g, ' ').replace(/\s+/g, ' ').trim()}.pdf`
    document.body.appendChild(a); a.click(); a.remove()
    toast(`${srText(title)} 받기를 시작했습니다. 기기의 내려받기 폴더에 저장됩니다.`)
  } catch {
    toast('받지 못했습니다. 인터넷 연결을 확인해 주세요.')
  }
}

/** 기초 다지기 과마다 받기 — 줄마다 묶음 이름을 앞에 */
function basicsView(appName: string, ls: TbLesson[]): View {
  return {
    title: '기초 다지기 과마다 받기',
    lines: ls.map(l => ({
      label: `${l.group ? `${l.group}, ` : ''}${srText(l.title)} 받기, ${l.pages}쪽`,
      html: `${esc(l.group ? `${l.group} · ` : '')}${esc(l.title)} 받기, ${l.pages}쪽`,
      act: () => save(appName, l.file, `기초 다지기 ${l.title}`),
    })),
  }
}

export function textbookView(appName: string): View {
  if (!index && state === 'idle') load()
  if (!index) {
    return {
      title: TITLE,
      lines: [state === 'error'
        ? { label: '교재 목록을 불러오지 못했습니다. 인터넷 연결을 확인한 뒤 Enter로 다시 불러오기', act: () => { load(); refresh() } }
        : { label: '교재 목록을 불러오는 중입니다' }],
    }
  }
  const d = index
  return {
    title: TITLE,
    lines: [
      { label: `안내: 앱의 문법 설명과 낱말 해설과 경전 구절과 확인 문제를 책으로 엮은 PDF입니다. ${d.edition}. 앱 내용이 바뀌면 교재도 새로 만들어집니다. PDF에 글자가 들어 있어 낭독기로 읽을 수 있지만, 표와 상자가 많아 읽는 차례가 화면과 다를 수 있습니다.` },
      ...(d.full ? [{ label: `전체 교재${d.basics ? ' (기초다지기 미포함)' : ''} 받기, ${d.lessons.length}개 과, ${d.full.pages}쪽, ${sizeSr(d.full.bytes)}`, act: () => save(appName, d.full!.file, '전체 교재') }] : []),
      // 둘로 나눈 판 — 독송문·경전 읽기 (경전으로 배우기만, 2026-12-13)
      ...(d.chant ? [{ label: `전체 교재를 둘로 나눈 판 중 독송문 교재 받기, ${d.chant.count}개 과, ${d.chant.pages}쪽, ${sizeSr(d.chant.bytes)}`, act: () => save(appName, d.chant!.file, '독송문 교재') }] : []),
      ...(d.read ? [{ label: `전체 교재를 둘로 나눈 판 중 경전 읽기 교재 받기, ${d.read.count}개 과, ${d.read.pages}쪽, ${sizeSr(d.read.bytes)}`, act: () => save(appName, d.read!.file, '경전 읽기 교재') }] : []),
      ...(d.readShort ? [{ label: `경전 읽기 교재 중 대념처경을 뺀 판 받기, ${d.readShort.count}개 과, ${d.readShort.pages}쪽, ${sizeSr(d.readShort.bytes)}`, act: () => save(appName, d.readShort!.file, '경전 읽기 교재 (대념처경 제외)') }] : []),
      // 기초 다지기 교재 — 경전으로 배우기만, 따로 엮은 한 권(2026-12-13)
      ...(d.basics ? [{ label: `기초 다지기 교재 받기, ${d.basics.count}개 과, ${d.basics.pages}쪽, ${sizeSr(d.basics.bytes)}`, act: () => save(appName, d.basics!.file, '기초 다지기 교재') }] : []),
      ...(d.basics?.lessons?.length ? [{ label: `기초 다지기 과마다 받기, ${d.basics.lessons.length}개 과`, act: () => open(() => basicsView(appName, d.basics!.lessons!)) }] : []),
      ...d.lessons.map(l => ({
        label: `${srText(l.title)} 받기, ${l.pages}쪽`,
        html: `${esc(l.title)} 받기, ${l.pages}쪽`,
        act: () => save(appName, l.file, l.title),
      })),
    ],
  }
}
