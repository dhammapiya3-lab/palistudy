// 피드백 메모 저장소 (Supabase) — 두 앱이 함께 씀
// 메모는 함수(memo_list 등)를 거쳐서만 읽고 쓸 수 있음:
//   · 보통 기기: 이 기기에서 쓴 메모만 (기기마다 만든 비밀 열쇠로 구분)
//   · 관리자: 관리자 암호가 맞을 때만 모든 메모
//   · 로그인하면 내 다른 기기들의 열쇠도 함께 씀 (shared/memo-keyring.ts) → 다른 기기에서 쓴 메모도 '내 메모'
import { otherMemoKeys } from '../shared/memo-keyring'
const URL_ = 'https://ncoghwflcgdkedchdimd.supabase.co/rest/v1/rpc/'
const KEY = 'sb_publishable_uvVDjOPLa4kn7F-LTGiEUA_PbjOjSfk'
const DEVICE_KEY = 'palistudy-memo-key'
const ADMIN_CODE = 'palistudy-memo-admin-code'

/** 이 기기의 비밀 열쇠 (다른 기기·다른 사람은 모름) */
export function deviceKey(): string {
  let k = ''
  try { k = localStorage.getItem(DEVICE_KEY) || '' } catch { /* 무시 */ }
  if (k.length < 16) {
    const a = new Uint8Array(24)
    crypto.getRandomValues(a)
    k = Array.from(a).map(b => b.toString(16).padStart(2, '0')).join('')
    try { localStorage.setItem(DEVICE_KEY, k) } catch { /* 무시 */ }
  }
  return k
}

export function getAdminCode(): string {
  try { return localStorage.getItem(ADMIN_CODE) || '' } catch { return '' }
}
export function setAdminCode(code: string | null) {
  try { if (code) localStorage.setItem(ADMIN_CODE, code); else localStorage.removeItem(ADMIN_CODE) } catch { /* 무시 */ }
}

export async function rpc<T = unknown>(name: string, body: Record<string, unknown>): Promise<T> {
  const res = await fetch(URL_ + name, {
    method: 'POST',
    headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) {
    let msg = ''
    try { msg = (await res.json())?.message || '' } catch { /* 무시 */ }
    const err = new Error(msg || `http-${res.status}`) as Error & { code?: string }
    err.code = res.status === 401 || res.status === 403 ? 'permission-denied' : res.status === 400 ? 'invalid-argument' : res.status >= 500 ? 'unavailable' : ''
    throw err
  }
  const t = await res.text()
  return (t ? JSON.parse(t) : null) as T
}

export interface MemoRow {
  id: string; app: string; page: string; step_id: string | null; status: string | null; text: string
  images: unknown; snapshot: string | null; created_at: string; updated_at: string | null
  device_id: string | null; user_agent: string | null; mine: boolean
}

/** 이 기기 열쇠 + 로그인으로 받은 내 다른 기기들의 열쇠 */
export function allMemoKeys(): string[] {
  const own = deviceKey()
  return [own, ...otherMemoKeys(own)]
}

/** 열쇠를 하나씩 넣어 보며 될 때까지 (다른 기기에서 쓴 메모 고치기·지우기) */
export async function tryEachKey(fn: (key: string) => Promise<boolean>): Promise<boolean> {
  for (const k of allMemoKeys()) if (await fn(k)) return true
  return false
}

/** 메모 목록 — 열쇠마다 받아 합침 (관리자 암호는 이 기기 열쇠와 함께 한 번만) */
export async function listMemoRows(app: string, adminCode: string | null): Promise<MemoRow[]> {
  const keys = allMemoKeys()
  const lists = await Promise.all(keys.map((k, i) =>
    rpc<MemoRow[]>('memo_list', { p_app: app, p_device_key: k, p_admin_code: i === 0 ? adminCode : null })
      .catch(e => { if (i === 0) throw e; return [] as MemoRow[] }))) // 다른 기기 열쇠 쪽 실패는 건너뜀
  if (keys.length === 1) return lists[0] || []
  const byId = new Map<string, MemoRow>()
  for (const rows of lists) for (const r of rows || []) {
    const prev = byId.get(r.id)
    byId.set(r.id, prev ? { ...prev, mine: prev.mine || r.mine } : r)
  }
  // 저장소가 주던 순서(새것 먼저인지 옛것 먼저인지)를 그대로 따름
  const first = lists[0] || []
  const oldFirst = first.length > 1 && first[0].created_at < first[first.length - 1].created_at
  return [...byId.values()].sort((a, b) => (a.created_at < b.created_at ? -1 : a.created_at > b.created_at ? 1 : 0) * (oldFirst ? 1 : -1))
}
