// 단순 화면 '교재 PDF 받기' — 일반 화면 '복습 > 교재 PDF'(shared/TextbookScreen.tsx)와 같은 파일을 받음 (두 앱)
// PDF는 배포할 때 만들어짐(scripts/textbook) · 목록 index.json 에 판(날짜)·쪽수·크기
import type { View } from './listbox'
import { current, esc, open, refresh, toast } from './listbox'
import { srText } from './say'

type TbFile = { file: string; pages: number; bytes: number }
type TbLesson = TbFile & { id: string; title: string; group?: string }
type TbIndex = { edition: string; full?: TbFile; lessons: TbLesson[]; basics?: TbFile & { count: number; lessons?: TbLesson[] }; chant?: TbFile & { count: number }; read?: TbFile & { count: number }; readShort?: TbFile & { count: number }; brief?: TbFile & { count: number } }

const TITLE = '교재 PDF 받기'
const BASE = `${import.meta.env.BASE_URL}textbook/`
let plain: TbIndex | null = null
let origIndex: TbIndex | null = null
let state: 'idle' | 'loading' | 'error' = 'idle'
// 원문 각주판(운영자 결정 2026-12-16) — 첫 줄로 켜고 끔, 켜면 모든 받기가 orig/ 폴더의 같은 파일. 일반 화면과 같은 기록
const ORIG_KEY = 'palistudy-textbook-orig'
const origOn = (): boolean => { try { return localStorage.getItem(ORIG_KEY) === '1' } catch { return false } }
const origActive = (): boolean => origOn() && !!origIndex

/** 바이트 → 낭독기가 읽기 좋은 크기 */
function sizeSr(bytes: number): string {
  const b = Number.isFinite(bytes) ? bytes : 0
  return b >= 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1)}메가바이트` : `${Math.max(1, Math.round(b / 1024))}킬로바이트`
}

function load(): void {
  state = 'loading'
  fetch(`${BASE}index.json`, { cache: 'no-store' })
    .then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<TbIndex> })
    .then(d => { plain = d; state = 'idle' })
    .catch(() => { state = 'error' })
    .finally(() => { if (current()?.title === TITLE) refresh() })
  fetch(`${BASE}orig/index.json`, { cache: 'no-store' })
    .then(r => (r.ok ? r.json() as Promise<TbIndex> : null))
    .then(d => { origIndex = d; if (d && current()?.title === TITLE) refresh() })
    .catch(() => { /* 원문 각주판이 없는 앱 — 첫 줄을 두지 않음 */ })
}

/** 파일 받기 — 브라우저의 내려받기로 저장 */
function save(appName: string, file: string, title: string): void {
  try {
    const a = document.createElement('a')
    const orig = origActive()
    a.href = `${BASE}${orig ? 'orig/' : ''}${file}`
    a.download = `${appName} - ${title.replace(/[\\/:*?"<>|]/g, ' ').replace(/\s+/g, ' ').trim()}${orig ? ' (원문 각주)' : ''}.pdf`
    document.body.appendChild(a); a.click(); a.remove()
    toast(`${srText(title)}${orig ? ' 원문 각주판' : ''} 받기를 시작했습니다. 기기의 내려받기 폴더에 저장됩니다.`)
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
  if (!plain && state === 'idle') load()
  const index = origActive() ? origIndex : plain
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
      ...(origIndex ? [{
        label: `원문 각주판으로 받기, 지금 ${origOn() ? '켜짐' : '꺼짐'}. 켜면 아래 모든 받기가 뜻 깊이 이해하기 해설의 빠알리 원문을 쪽 아래 각주로 넣은 판이 됩니다. Enter로 ${origOn() ? '끄기' : '켜기'}`,
        html: `원문 각주판으로 받기: ${origOn() ? '켜짐' : '꺼짐'}`,
        act: () => {
          const on = !origOn()
          try { if (on) localStorage.setItem(ORIG_KEY, '1'); else localStorage.removeItem(ORIG_KEY) } catch { /* 무시 */ }
          refresh(); toast(on ? '원문 각주판으로 받습니다' : '원문 각주 없는 판으로 받습니다')
        },
      }] : []),
      { label: `안내: 앱의 문법 설명과 낱말 해설과 경전 구절과 확인 문제를 책으로 엮은 PDF입니다. ${d.edition}. 앱 내용이 바뀌면 교재도 새로 만들어집니다. PDF에 글자가 들어 있어 낭독기로 읽을 수 있지만, 표와 상자가 많아 읽는 차례가 화면과 다를 수 있습니다.` },
      ...(d.full ? [{ label: `전체 교재${d.basics ? ' (기초다지기 미포함)' : ''} 받기, ${d.lessons.length}개 과, ${d.full.pages}쪽, ${sizeSr(d.full.bytes)}`, act: () => save(appName, d.full!.file, '전체 교재') }] : []),
      // 프라이머 간략판 — 문법 '자세히 알아보기'를 뺀 전체 교재 (2026-12-19)
      ...(d.brief ? [{ label: `전체 교재 중 문법의 자세히 알아보기를 뺀 간략판 받기, ${d.brief.count}개 과, ${d.brief.pages}쪽, ${sizeSr(d.brief.bytes)}`, act: () => save(appName, d.brief!.file, '전체 교재 (간략판)') }] : []),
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
