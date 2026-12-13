// 찾기 — 자료 받기·글자 맞추기·결과 고르기 (두 앱 공용)
import type { SearchIndex } from './build-index'

export type AppId = SearchIndex['app']
export type Scope = 'all' | 'this'

/** 결과에서 '그 자리로 가기'에 쓰는 위치 */
export interface Loc { app: AppId; lessonId: string; raw: number; title: string }
export interface WordHit { word: string; meaning: string; pronKo: string; grammar: string; base: string; locs: Loc[]; score: number }
export interface LineHit { pali: string; ko: string; name: string; loc: Loc; score: number }
export interface GramHit { title: string; example: string; loc: Loc; score: number }
export interface SearchResult { words: WordHit[]; lines: LineHit[]; grammar: GramHit[] }

const FILES: Record<AppId, string> = { primer: '/primer/search-index.json', sutta: '/suttalog/search-index.json' }
const cache: Partial<Record<AppId, Promise<SearchIndex | null>>> = {}

/** 한 앱의 찾기 자료 받기 — 못 받으면 null (다른 앱 자료가 없는 개발 화면 등) */
export function loadIndex(app: AppId): Promise<SearchIndex | null> {
  if (!cache[app]) {
    cache[app] = fetch(FILES[app])
      .then(r => (r.ok ? (r.json() as Promise<SearchIndex>) : null))
      .catch(() => null)
  }
  return cache[app]!
}

/** 빠알리 글자 맞추기용 — 대소문자·장음 기호·아래 점(ā ṃ ñ ṭ …)을 무시 */
export const foldPali = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[’'‘]/g, '')
/** 한글 발음 맞추기용 — 장음 표시(-)와 띄어쓰기 무시 */
export const foldKo = (s: string) => s.replace(/[-\s·]/g, '')

/** 낮을수록 앞: 0 똑같음, 1 앞부분이 같음, 2 안에 들어 있음, -1 맞지 않음 */
function rank(text: string, q: string): number {
  if (!q || !text) return -1
  if (text === q) return 0
  if (text.startsWith(q)) return 1
  return text.includes(q) ? 2 : -1
}
const best = (...rs: number[]) => {
  const ok = rs.filter(r => r >= 0)
  return ok.length ? Math.min(...ok) : -1
}

const MAX_WORDS = 60, MAX_LINES = 40, MAX_GRAM = 20

/** 자료에서 찾기 — 낱말은 같은 꼴·같은 뜻을 하나로 묶고 나오는 곳을 모음 */
export function searchIndexes(indexes: SearchIndex[], query: string): SearchResult {
  const qp = foldPali(query.trim())
  const qk = foldKo(query.trim())
  const res: SearchResult = { words: [], lines: [], grammar: [] }
  if (!qp && !qk) return res
  const byKey = new Map<string, WordHit>()
  for (const idx of indexes) {
    const title = (id: string) => idx.lessons[id] || id
    for (const [w, m, p, g, b, l, r] of idx.words) {
      // 낱말·원형은 빠알리로, 뜻은 그대로, 한글 발음은 장음 표시 없이 맞춤
      const s = best(rank(foldPali(w), qp), rank(foldKo(p), qk), rank(m, query.trim()) >= 0 ? 3 : -1, foldPali(b).includes(qp) && qp.length > 1 ? 4 : -1)
      if (s < 0) continue
      const key = `${foldPali(w)}\u0000${m}`
      const loc = { app: idx.app, lessonId: l, raw: r, title: title(l) }
      const hit = byKey.get(key)
      if (hit) { hit.locs.push(loc); hit.score = Math.min(hit.score, s) }
      else byKey.set(key, { word: w, meaning: m, pronKo: p, grammar: g, base: b, locs: [loc], score: s })
    }
    for (const [pali, ko, l, r, name] of idx.lines) {
      const s = best(foldPali(pali).includes(qp) && qp ? 2 : -1, ko.includes(query.trim()) ? 3 : -1)
      if (s >= 0) res.lines.push({ pali, ko, name, loc: { app: idx.app, lessonId: l, raw: r, title: title(l) }, score: s })
    }
    for (const [t, ex, l, r] of idx.grammar) {
      const s = best(t.includes(query.trim()) ? 2 : -1, foldPali(ex).includes(qp) && qp ? 3 : -1)
      if (s >= 0) res.grammar.push({ title: t, example: ex, loc: { app: idx.app, lessonId: l, raw: r, title: title(l) }, score: s })
    }
  }
  const byScore = <T extends { score: number }>(a: T, b: T) => a.score - b.score
  res.words = [...byKey.values()].sort((a, b) => byScore(a, b) || a.word.length - b.word.length).slice(0, MAX_WORDS)
  res.lines = res.lines.sort(byScore).slice(0, MAX_LINES)
  res.grammar = res.grammar.sort(byScore).slice(0, MAX_GRAM)
  return res
}

/** 그 자리(과·단계)로 가는 주소 — 사이트 맨 위부터 */
export function locHref(loc: Loc): string {
  if (loc.app === 'primer') return `/primer/learn/${loc.lessonId}?step=${loc.raw}`
  // 경전 앱 기초 다지기 과는 id가 '종류/과'(vocab/refuge)
  return loc.lessonId.includes('/')
    ? `/suttalog/learn/${loc.lessonId}?step=${loc.raw}`
    : `/suttalog/learn/scripture/${loc.lessonId}?step=${loc.raw}`
}

/** 앱 이름 (결과 줄에 보임) */
export const APP_NAME: Record<AppId, string> = { primer: '빠알리 프라이머', sutta: '경전으로 배우기' }

/**
 * 빠알리 글 속 찾은 부분 위치 [시작, 끝] — 없거나 글자 수가 어긋나면 null
 * 글자를 하나씩 맞추기용으로 바꿔 위치를 원래 글과 맞춤
 */
export function matchRange(text: string, query: string): [number, number] | null {
  const q = foldPali(query.trim())
  if (!q) return null
  const chars = Array.from(text)
  const folded = chars.map(c => foldPali(c))
  if (folded.some(f => f.length !== 1)) return null
  const at = folded.join('').indexOf(q)
  if (at < 0) return null
  // 글자 위치 → 원래 글(UTF-16) 위치
  const start = chars.slice(0, at).join('').length
  return [start, start + chars.slice(at, at + q.length).join('').length]
}
