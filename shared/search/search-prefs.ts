// 찾기 — 최근 찾은 말·찾는 범위 기억 (이 기기에만, 두 앱이 함께 씀)
import type { Scope } from './search-core'

const RECENT_KEY = 'palistudy-search-recent'
const SCOPE_KEY = 'palistudy-search-scope'
const MAX_RECENT = 6

export function readRecent(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]')
    return Array.isArray(v) ? v.filter(x => typeof x === 'string').slice(0, MAX_RECENT) : []
  } catch {
    return []
  }
}

/** 찾은 말을 맨 앞에 (같은 말은 하나만) */
export function pushRecent(q: string): string[] {
  const t = q.trim()
  if (!t) return readRecent()
  const list = [t, ...readRecent().filter(x => x !== t)].slice(0, MAX_RECENT)
  try { localStorage.setItem(RECENT_KEY, JSON.stringify(list)) } catch { /* 저장 공간이 없으면 기억하지 않음 */ }
  return list
}

export function clearRecent(): void {
  try { localStorage.removeItem(RECENT_KEY) } catch { /* 무시 */ }
}

export function readScope(): Scope {
  try { return localStorage.getItem(SCOPE_KEY) === 'this' ? 'this' : 'all' } catch { return 'all' }
}

export function saveScope(s: Scope): void {
  try { localStorage.setItem(SCOPE_KEY, s) } catch { /* 무시 */ }
}
