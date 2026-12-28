// 단순 화면 찾기(Alt+Shift+F · 첫 화면 '찾기' 줄) — 일반 화면 찾기(shared/search)와 같은 자료·같은 맞추기
// 법보시 도서관 단순 화면 '책 제목으로 찾기'와 같은 방식(2026-12-13 운영자 결정):
// 찾을 말 칸에 쓰면 잠깐 뒤 아래 목록에 결과, 칸 아래 안내 글이 몇 개인지 알림, ↓·Enter로 결과 목록에 들어감
import { loadIndex, searchIndexes, type AppId, type SearchResult } from '../search/search-core'
import type { SearchIndex } from '../search/build-index'
import { pushRecent, readRecent, readScope, saveScope } from '../search/search-prefs'
import type { Line, View } from './listbox'
import { current, open, pick, refresh } from './listbox'
import type { SimpleApp } from './data'
import { gramLine, lineLine, noteLine, setFindApp, wordLine } from './find-views'

const OTHER: Record<AppId, AppId> = { primer: 'sutta', sutta: 'primer' }
const Q_KEY = 'palistudy-simple-find-q'
const WAIT = 250

let app: AppId = 'primer'
let q = ''
let result: SearchResult | null = null
let indexes: Promise<(SearchIndex | null)[]> | null = null
let timer = 0
/** 이번에 처음 연 찾기 화면 — 커서를 칸에(돌아왔을 때는 고르던 결과 줄에) */
let fresh = false

export function initFind(a: SimpleApp): void {
  app = a.searchApp
  setFindApp(a)
  try { q = sessionStorage.getItem(Q_KEY) ?? '' } catch { q = '' }
}

function loadAll(): Promise<(SearchIndex | null)[]> {
  indexes ??= Promise.all([loadIndex(app), loadIndex(OTHER[app])])
  return indexes
}

/** 찾기 — 자료를 받은 뒤 결과를 만들고 목록을 다시 그림 */
async function run(text: string, toList = false, keepLast = false): Promise<void> {
  q = text
  try { sessionStorage.setItem(Q_KEY, q) } catch { /* 무시 */ }
  const [mine, other] = await loadAll()
  if (q !== text) return // 그사이 더 씀
  const list = [mine, readScope() === 'all' ? other : null].filter((x): x is SearchIndex => !!x)
  result = q.trim() ? searchIndexes(list, q) : null
  if (current()?.form?.id === 'find') refresh(false)
  if (toList) toResults()
  // 범위 줄에서 바꿨으면 커서를 그 줄(맨 끝)에 그대로
  if (keepLast) pick((current()?.lines.length ?? 1) - 1, true)
}

/** 결과 첫 줄로 (↓ · Enter) */
function toResults(): void {
  const lines = current()?.lines ?? []
  const at = lines.findIndex(l => l.cls === 'hit')
  if (at >= 0) { if (q.trim()) pushRecent(q); pick(at, true) }
}

function count(r: SearchResult): number { return r.words.length + r.lines.length + r.grammar.length + r.notes.length }

function statusText(): string {
  if (!indexes) return '찾기 자료를 받는 중입니다.'
  if (!q.trim() || !result) return '두 앱의 낱말 카드, 경전 구절, 문법 설명, 해설 글, 구절 메모, 과 소개 글에서 찾습니다. 빠알리 낱말은 부호 없이 써도 되고, 한글 발음이나 뜻으로도 찾습니다. 찾을 말을 넣으면 아래에 결과가 나오고, 아래 화살표로 결과에 들어갑니다.'
  if (!count(result)) return '찾은 것이 없습니다. 낱말의 앞부분만 쓰거나 뜻으로 찾아 보세요.'
  const parts = [result.words.length && `낱말 ${result.words.length}개`, result.lines.length && `구절 ${result.lines.length}개`, result.grammar.length && `문법 ${result.grammar.length}개`, result.notes.length && `해설 ${result.notes.length}개`].filter(Boolean)
  return `${parts.join(', ')}를 찾았습니다. 아래 화살표로 결과에 들어갑니다.`
}

function scopeLine(): Line {
  const all = readScope() === 'all'
  return {
    label: `찾는 범위: ${all ? '두 앱 모두' : '이 앱만'}. Enter로 바꾸기`,
    act: () => { saveScope(all ? 'this' : 'all'); void run(q, false, true) },
  }
}

function findView(): View {
  const noFocus = !fresh && !!result && count(result) > 0
  fresh = false
  const hits: Line[] = result
    ? [...result.words.map(wordLine), ...result.lines.map(lineLine), ...result.grammar.map(gramLine), ...result.notes.map(noteLine)].map(l => ({ ...l, cls: 'hit' }))
    : []
  const recent = q.trim() ? [] : readRecent().map(r => ({ label: `최근 찾은 말: ${r}`, act: () => { setInput(r); void run(r, true) } }))
  return {
    title: '찾기',
    form: {
      id: 'find', noFocus,
      fields: [{ name: 'q', label: '찾을 말 (빠알리 낱말, 한글 발음, 뜻)', type: 'search', value: q }],
      status: statusText(),
      onInput: v => { window.clearTimeout(timer); const t = v.q ?? ''; timer = window.setTimeout(() => void run(t), WAIT) },
      onDown: toResults,
      onSubmit: async v => { window.clearTimeout(timer); await run(v.q ?? '', true); return null },
    },
    lines: [
      ...(q.trim() ? [{ label: '찾을 말 칸으로 가기', act: focusInput }] : []),
      ...hits, ...recent, scopeLine(),
    ],
    // 처음 고를 줄: 결과 첫 줄(없으면 맨 앞)
    start: Math.max(0, (q.trim() ? 1 : 0)),
  }
}

function focusInput(): void {
  const i = document.querySelector<HTMLInputElement>('#s-form input')
  if (!i) return
  i.focus()
  i.select()
}

function setInput(v: string): void {
  const i = document.querySelector<HTMLInputElement>('#s-form input')
  if (i) i.value = v
}

/** 찾기 화면 열기 — key: 단축키로 엶(경로에 적지 않음) */
export function openFind(opener: (make: () => View) => void = open): void {
  fresh = true
  void loadAll().then(() => { if (current()?.form?.id === 'find') refresh() })
  if (q.trim() && !result) void run(q)
  opener(findView)
}
