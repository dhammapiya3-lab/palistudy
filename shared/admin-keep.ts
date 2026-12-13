// 관리자 기기 표시 보관 — 두 앱 공용
// 관리자 기기 표시는 원래 localStorage 한 곳에만 있어서, 업데이트나 브라우저 정리 때 그곳이 비면
// 관리자 링크를 다시 열어야 했음 (운영자 요청 2026-12-13: 한 번 등록하면 계속 유지)
// → 같은 내용을 쿠키·IndexedDB 두 곳에 더 적어 두고, localStorage가 비었으면 거기서 되살림.
//   브라우저에게 '이 사이트 기록은 지우지 말아 달라'(storage.persist)도 함께 부탁함.
// '끄기'를 누르면 세 곳 모두에서 지움.

const COOKIE = 'palistudy_admin'
const MAX_AGE = 400 * 24 * 60 * 60 // 브라우저가 허락하는 가장 긴 기간(약 400일) — 앱을 열 때마다 다시 늘림
const DB_NAME = 'palistudy-keep'
const STORE = 'kv'
const DB_KEY = 'memo-admin-code'

function readCookie(): string {
  try {
    const hit = document.cookie.split('; ').find(c => c.startsWith(COOKIE + '='))
    return hit ? decodeURIComponent(hit.slice(COOKIE.length + 1)) : ''
  } catch { return '' }
}

function writeCookie(code: string | null): void {
  try {
    document.cookie = code
      ? `${COOKIE}=${encodeURIComponent(code)}; max-age=${MAX_AGE}; path=/; secure; samesite=strict`
      : `${COOKIE}=; max-age=0; path=/; secure; samesite=strict`
  } catch { /* 무시 */ }
}

function openDb(): Promise<IDBDatabase | null> {
  return new Promise(resolve => {
    try {
      const req = indexedDB.open(DB_NAME, 1)
      req.onupgradeneeded = () => { req.result.createObjectStore(STORE) }
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => resolve(null)
    } catch { resolve(null) }
  })
}

async function dbRead(): Promise<string> {
  const db = await openDb()
  if (!db) return ''
  return new Promise(resolve => {
    try {
      const req = db.transaction(STORE, 'readonly').objectStore(STORE).get(DB_KEY)
      req.onsuccess = () => { resolve(typeof req.result === 'string' ? req.result : ''); db.close() }
      req.onerror = () => { resolve(''); db.close() }
    } catch { resolve(''); db.close() }
  })
}

async function dbWrite(code: string | null): Promise<void> {
  const db = await openDb()
  if (!db) return
  await new Promise<void>(resolve => {
    try {
      const tx = db.transaction(STORE, 'readwrite')
      const st = tx.objectStore(STORE)
      if (code) st.put(code, DB_KEY); else st.delete(DB_KEY)
      tx.oncomplete = () => resolve()
      tx.onerror = () => resolve()
    } catch { resolve() }
  })
  db.close()
}

/** 브라우저에게 이 사이트 기록을 지우지 말아 달라고 부탁 (허락 여부는 브라우저가 정함) */
function askPersist(): void {
  try { void navigator.storage?.persist?.() } catch { /* 무시 */ }
}

/** 관리자 암호를 다른 두 곳에도 적어 둠 (null이면 모두 지움) */
export function keepAdminCode(code: string | null): void {
  writeCookie(code)
  void dbWrite(code)
  if (code) askPersist()
}

/**
 * 앱 시작 때 부름. localStorage에 관리자 표시가 없으면 쿠키 → IndexedDB 순서로 찾아 되살림.
 * 쿠키는 바로 읽혀 첫 화면부터 관리자로 보이고, IndexedDB에서 찾으면 'palistudy-admin-restored' 신호를 보냄.
 * restore(code)는 localStorage에 다시 적는 일 (각 앱 admin.ts가 넘겨줌)
 */
export function restoreAdminCode(current: string, restore: (code: string) => void): void {
  if (current) { keepAdminCode(current); return } // 이미 관리자 — 보관 기간만 다시 늘림
  const fromCookie = readCookie()
  if (fromCookie) { restore(fromCookie); void dbWrite(fromCookie); askPersist(); return }
  void dbRead().then(code => {
    if (!code) return
    restore(code)
    writeCookie(code)
    askPersist()
    try { window.dispatchEvent(new Event('palistudy-admin-restored')) } catch { /* 무시 */ }
  })
}
