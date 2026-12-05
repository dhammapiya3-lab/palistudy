// 법보시 도서관(dhammadana.kr) 회원으로 로그인·학습 기록 이어 보기
// - 회원 가입·아이디/비밀번호 찾기는 도서관에서 (SIGNUP_URL)
// - 비밀번호는 도서관 서버로만 보내고 이 앱에는 저장하지 않음 (받은 로그인 표만 이 기기에 둠)
// - 도서관 서버는 이 사이트에서 온 요청에는 ps-primer·ps-sutta 칸만 읽고 쓰게 함

export const LIBRARY_API = 'https://dhammadana.kr/api/account'
export const LIBRARY_SIGNUP_URL = 'https://dhammadana.kr/account/'
const SAVE_KEY = 'ps-library-account' // { id, token }

export type LibraryDocKey = 'ps-primer' | 'ps-sutta'

interface Saved { id: string; token: string }

function load(): Saved | null {
  try {
    const v = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null')
    return v && typeof v.id === 'string' && typeof v.token === 'string' ? v : null
  } catch { return null }
}

/** 로그인한 도서관 회원 (없으면 null) */
export function libraryUser(): { id: string } | null {
  const s = load()
  return s ? { id: s.id } : null
}

class LibraryError extends Error {
  relogin: boolean
  constructor(msg: string, relogin = false) { super(msg); this.relogin = relogin }
}

async function call(body: Record<string, unknown>): Promise<Record<string, unknown>> {
  let r: Response
  try {
    r = await fetch(LIBRARY_API, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
  } catch {
    throw new LibraryError('도서관 서버에 연결하지 못했어요. 인터넷 연결을 확인해 주세요.')
  }
  let j: Record<string, unknown> = {}
  try { j = await r.json() } catch { /* 빈 응답 */ }
  if (!r.ok || !j.ok) {
    const relogin = !!j.relogin || r.status === 401
    throw new LibraryError(typeof j.error === 'string' ? j.error : '도서관 서버가 응답하지 않아요. 잠시 뒤 다시 해 주세요.', relogin)
  }
  return j
}

/** 로그인 — 성공하면 null, 실패하면 알려 줄 말 */
export async function libraryLogin(id: string, pw: string): Promise<string | null> {
  if (!id.trim() || !pw) return '아이디와 비밀번호를 넣어 주세요.'
  try {
    const j = await call({ op: 'login', id: id.trim(), pw })
    localStorage.setItem(SAVE_KEY, JSON.stringify({ id: String(j.id || id.trim()), token: String(j.token || '') }))
    return null
  } catch (e) {
    return e instanceof Error ? e.message : '로그인하지 못했어요.'
  }
}

/** 로그아웃 (서버의 로그인 표도 지움, 실패해도 이 기기에서는 로그아웃) */
export async function libraryLogout(): Promise<void> {
  const s = load()
  try { localStorage.removeItem(SAVE_KEY) } catch { /* 무시 */ }
  if (s) { try { await call({ op: 'logout', token: s.token }) } catch { /* 무시 */ } }
}

function handle(e: unknown): never {
  // 로그인 표가 끝났으면(90일) 이 기기에서 로그아웃 — 다시 로그인하라고 알림
  if (e instanceof LibraryError && e.relogin) { try { localStorage.removeItem(SAVE_KEY) } catch { /* 무시 */ } }
  throw e
}

/** 저장된 학습 기록 한 칸 읽기 (없으면 null) */
export async function libraryRead(key: LibraryDocKey): Promise<Record<string, unknown> | null> {
  const s = load()
  if (!s) return null
  try {
    const j = await call({ op: 'sync', token: s.token, data: {}, only: 'ps' })
    const box = (j.data as Record<string, { v?: unknown }> | undefined)?.[key]
    return box && box.v && typeof box.v === 'object' ? box.v as Record<string, unknown> : null
  } catch (e) { return handle(e) }
}

/** 학습 기록 한 칸을 통째로 저장 */
export async function libraryWrite(key: LibraryDocKey, doc: Record<string, unknown>): Promise<void> {
  const s = load()
  if (!s) return
  try {
    await call({ op: 'sync', token: s.token, data: { [key]: { v: doc, t: Date.now() } }, only: 'ps' })
  } catch (e) { handle(e) }
}
