// Firebase 동기화 모듈 (빤디따라마 참고)
// Google 로그인 + Firestore로 기기간 학습 데이터 동기화
import { isSecretStorageKey } from './memo-github'
import { library } from './library'
import { studyMemos } from './study-memo'
import { MEMO_KEYS_FIELD, memoKeysForCloud, mergeMemoKeys, forgetMemoKeys } from '../shared/memo-keyring'
import { deviceKey } from './memo-store'
import { ADMIN_FIELD } from '../shared/admin-cloud'
import { adminCloudValue, adminFromCloud } from './admin'
import { libraryUser, libraryLogin, libraryLogout, libraryRead, libraryWrite } from '../shared/library-account'

// palistudy 전용 Firebase 프로젝트 (빠알리 프라이머와 같은 로그인, 저장 칸만 suttalog-users로 분리)
const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyAa3vmdhPGMJsn3u2TDP5VWTkaz4WfUPGM',
  authDomain: 'palistudy-6ff40.firebaseapp.com',
  projectId: 'palistudy-6ff40',
  storageBucket: 'palistudy-6ff40.firebasestorage.app',
  messagingSenderId: '402524639896',
  appId: '1:402524639896:web:67c26fed6dddf8f105f6ed',
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let auth: any = null
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let db: any = null
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let currentUser: any = null

export function isSyncConfigured(): boolean {
  return !!FIREBASE_CONFIG.apiKey
}

export function isSyncLoggedIn(): boolean {
  return !!currentUser || !!libraryUser()
}

// ── 법보시 도서관 회원 로그인 (구글 계정이 없는 분) — 기록은 도서관 서버의 ps-sutta 칸 ──
const LIB_DOC = 'ps-sutta'
const usingLibrary = () => !currentUser && !!libraryUser()
const cloudReady = () => usingLibrary() || (!!currentUser && !!db && !!fb)
let lastLibDoc: Record<string, unknown> = {}
let lastSyncError = ''
/** 동기화 상태 (설정 화면에 보여 줌): 마지막으로 맞춘 시각, 마지막 실패 이유 */
let lastSyncOkAt = 0
export function syncStatus(): { at: number; error: string } { return { at: lastSyncOkAt, error: lastSyncError } }


async function readDoc(): Promise<Record<string, unknown> | null> {
  if (usingLibrary()) { const d = await libraryRead(LIB_DOC); lastLibDoc = d || {}; return d }
  const snap = await fb!.gd(fb!.d(db, 'suttalog-users', currentUser.uid))
  return snap.exists() ? snap.data() : null
}

async function writeDoc(data: Record<string, string>, merge: boolean) {
  if (usingLibrary()) {
    const doc = merge ? { ...lastLibDoc, ...data } : data
    await libraryWrite(LIB_DOC, doc)
    lastLibDoc = doc
    return
  }
  const ref = fb!.d(db, 'suttalog-users', currentUser.uid)
  if (merge) await fb!.sd(ref, data, { merge: true })
  else await fb!.sd(ref, data)
}

/** 도서관 아이디로 로그인 — 성공하면 null, 실패하면 알려 줄 말 */
export async function syncLoginLibrary(id: string, pw: string): Promise<string | null> {
  const err = await libraryLogin(id, pw)
  if (err) return err
  listeners.forEach(fn => fn(true))
  startAutoSave()
  await pullFromCloud()
  return null
}

export function getSyncUser() {
  if (!currentUser) {
    const lib = libraryUser()
    return lib ? { displayName: lib.id, email: '법보시 도서관 회원', photoURL: '' } : null
  }
  return {
    displayName: currentUser.displayName || '',
    email: currentUser.email || '',
    photoURL: currentUser.photoURL || '',
  }
}

// Firebase 동적 로드
async function loadFirebase() {
  const { initializeApp } = await import('https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js' as string)
  const { getAuth: gAuth, GoogleAuthProvider: GP, signInWithPopup: siwp, signOut: so, onAuthStateChanged: oasc } =
    await import('https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js' as string)
  const { getFirestore: gfs, doc: d, getDoc: gd, setDoc: sd } =
    await import('https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js' as string)
  return { initializeApp, gAuth, GP, siwp, so, oasc, gfs, d, gd, sd }
}

let fb: Awaited<ReturnType<typeof loadFirebase>> | null = null
const SIGNED_IN_FLAG = 'suttalog-sync-google' // 구글로 로그인한 적이 있으면 앱 시작 때 동기화 준비
const listeners = new Set<(loggedIn: boolean) => void>()
let initStarted = false

export async function initSync(onStateChange?: (loggedIn: boolean) => void) {
  if (!isSyncConfigured()) return
  if (onStateChange) { listeners.add(onStateChange); if (isSyncLoggedIn()) onStateChange(true) }
  if (initStarted) return
  initStarted = true
  if (libraryUser()) { startAutoSave(); pullFromCloud() }
  try {
    fb = await loadFirebase()
    const app = fb.initializeApp(FIREBASE_CONFIG)
    auth = fb.gAuth(app)
    db = fb.gfs(app)
    fb.oasc(auth, async (user: unknown) => {
      currentUser = user
      try { if (user) localStorage.setItem(SIGNED_IN_FLAG, '1'); else localStorage.removeItem(SIGNED_IN_FLAG) } catch { /* 무시 */ }
      listeners.forEach(fn => fn(isSyncLoggedIn()))
      if (user) { startAutoSave(); await pullFromCloud() }
    })
  } catch (e) {
    console.error('Firebase 초기화 실패:', e)
  }
}

/** 앱 시작 때: 로그인한 적이 있을 때만 동기화 준비 (설정 화면을 열지 않아도 진도를 맞춤) */
export function initSyncOnStart() {
  let google = false
  try { google = localStorage.getItem(SIGNED_IN_FLAG) === '1' } catch { /* 무시 */ }
  if (google || libraryUser()) initSync()
}

// ── 자동 저장: 로그인 중에 suttalog- 기록이 바뀌면 몇 초 뒤 저장, 앱을 벗어날 때 바로 저장,
//    앱으로 돌아오면 다른 기기 기록을 가져옴 ──
let applying = false // 클라우드 기록을 이 기기에 넣는 중에는 저장하지 않음
let autoSaveOn = false
const isSyncKey = (k: string) => k.startsWith('suttalog-') && !isSecretStorageKey(k) && k !== SIGNED_IN_FLAG
function startAutoSave() {
  if (autoSaveOn) return
  autoSaveOn = true
  const set = localStorage.setItem.bind(localStorage)
  const del = localStorage.removeItem.bind(localStorage)
  localStorage.setItem = (k: string, v: string) => { set(k, v); if (!applying && isSyncKey(k)) debouncedPush() }
  localStorage.removeItem = (k: string) => { del(k); if (!applying && isSyncKey(k)) debouncedPush() }
  document.addEventListener('visibilitychange', () => {
    if (!isSyncLoggedIn()) return
    if (document.visibilityState === 'hidden') { if (syncTimer) { clearTimeout(syncTimer); syncTimer = null; pushToCloud() } }
    else pullFromCloud()
  })
  // 컴퓨터는 창을 옮겨 다녀도 '숨김'이 되지 않는 일이 많음 → 창으로 돌아올 때도 가져옴 (20초에 한 번까지)
  let lastFocusPull = 0
  const onBack = () => {
    if (!isSyncLoggedIn() || Date.now() - lastFocusPull < 20_000) return
    lastFocusPull = Date.now()
    pullFromCloud()
  }
  window.addEventListener('focus', onBack)
  window.addEventListener('pageshow', e => { if (e.persisted) onBack() })
}

export async function syncLogin(): Promise<boolean> {
  if (!auth || !fb) return false
  try {
    const provider = new fb.GP()
    await fb.siwp(auth, provider)
    return true
  } catch { return false }
}

export async function syncLogout() {
  forgetMemoKeys() // 다른 기기 피드백 메모는 이 기기에서 더 보이지 않게
  if (usingLibrary()) { await libraryLogout(); listeners.forEach(fn => fn(false)); return }
  if (!auth || !fb) return
  await fb.so(auth)
  currentUser = null
  try { localStorage.removeItem(SIGNED_IN_FLAG) } catch { /* 무시 */ }
}

const LAST_STUDIED = 'suttalog-last-studied'
const POS_AT = 'suttalog-posat-'
function studiedAt(raw: string | null): number {
  try { return Number(JSON.parse(raw || 'null')?.at) || 0 } catch { return 0 }
}

/** 클라우드 기록을 이 기기에 넣음 (진도는 더 많이 한 쪽) */
function applyCloud(data: Record<string, unknown>, all: boolean): boolean {
  let changed = false
  const put = (k: string, v: string) => { if (localStorage.getItem(k) !== v) { localStorage.setItem(k, v); changed = true } }
  applying = true
  try {
    // 내 서재: 통째로 바꾸지 않고 양쪽 것을 모두 남김 (지운 것은 지운 채로)
    if (data['suttalog-library'] !== undefined || data['suttalog-library-removed'] !== undefined) {
      if (library.mergeFrom(data['suttalog-library'], data['suttalog-library-removed'])) changed = true
    }
    // 피드백 메모 열쇠: 내 다른 기기 열쇠를 더함 (그 기기에서 쓴 피드백 메모도 '내 메모'로)
    mergeMemoKeys(data[MEMO_KEYS_FIELD], deviceKey())
    // 관리자 기기 등록: 계정에 더 나중 것이 있으면 따름 (로그인만 해도 관리자로 돌아옴)
    void adminFromCloud(data[ADMIN_FIELD])
    // 학습 메모(나만 보는 메모)도 같은 방식
    if (data['suttalog-study-memos'] !== undefined || data['suttalog-study-memos-removed'] !== undefined) {
      if (studyMemos.mergeFrom(data['suttalog-study-memos'], data['suttalog-study-memos-removed'])) changed = true
    }
    for (const [key, value] of Object.entries(data)) {
      if (!isSyncKey(key) || typeof value !== 'string') continue
      if (key === 'suttalog-library' || key === 'suttalog-library-removed') continue
      if (key === 'suttalog-study-memos' || key === 'suttalog-study-memos-removed') continue
      if (key === LAST_STUDIED) {
        // 마지막으로 공부한 과: 더 늦게 공부한 기기 쪽 ('이어서 학습하기'가 두 기기에서 같게)
        if (studiedAt(value) > studiedAt(localStorage.getItem(key))) put(key, value)
      } else if (key.startsWith(POS_AT)) {
        continue // 아래 진도와 함께 다룸
      } else if (key.startsWith('suttalog-progress-')) {
        // 과 안의 지금 위치: 더 늦게 공부한 기기 쪽 (되돌아가 복습하거나 처음부터 다시 한 것도 그대로)
        const atKey = POS_AT + key.slice('suttalog-progress-'.length)
        const cAt = Number(data[atKey]) || 0, lAt = Number(localStorage.getItem(atKey)) || 0
        if (cAt || lAt) {
          if (cAt > lAt) { put(key, value); put(atKey, String(cAt)) }
        } else {
          // 시각 기록이 없는 예전 기록: 더 많이 한 쪽
          const local = Number(localStorage.getItem(key) || '0')
          put(key, String(Math.max(local, Number(value) || 0)))
        }
      } else if (all || localStorage.getItem(key) === null) {
        put(key, value)
      }
    }
  } finally { applying = false }
  return changed
}

async function writeLocal() {
  const data: Record<string, string> = {}
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)
    // GitHub 토큰 같은 비밀 값은 클라우드에 올리지 않음
    if (key && isSyncKey(key)) data[key] = localStorage.getItem(key) || ''
  }
  data[MEMO_KEYS_FIELD] = memoKeysForCloud(deviceKey()) // 피드백 메모 열쇠 (내 기기들끼리 나눔)
  const adm = adminCloudValue(); if (adm) data[ADMIN_FIELD] = adm // 관리자 기기 등록
  data['lastSyncAt'] = new Date().toISOString()
  await writeDoc(data, true)
}

/** 클라우드에서 가져오기 — 합친 결과를 다시 올려 두 기기가 같아지게 */
export async function pullFromCloud(): Promise<boolean> {
  if (!cloudReady()) return false
  try {
    const data = await readDoc()
    const changed = data ? applyCloud(data, true) : false
    await writeLocal()
    lastSyncOkAt = Date.now(); lastSyncError = ''
    if (changed) window.dispatchEvent(new Event('suttalog-synced'))
    return true
  } catch (e) {
    console.error('동기화 실패:', e)
    lastSyncError = e instanceof Error ? e.message : String(e)
    return false
  }
}

/** 클라우드에 저장 — 먼저 클라우드 진도와 합친 뒤 올림 (다른 기기의 진도를 덮어쓰지 않게) */
export async function pushToCloud(): Promise<boolean> {
  if (!cloudReady()) return false
  try {
    const data = await readDoc()
    if (data) applyCloud(data, false)
    await writeLocal()
    lastSyncOkAt = Date.now(); lastSyncError = ''
    return true
  } catch (e) {
    console.error('클라우드 저장 실패:', e)
    lastSyncError = e instanceof Error ? e.message : String(e)
    return false
  }
}

let syncTimer: ReturnType<typeof setTimeout> | null = null
export function debouncedPush() {
  if (!isSyncLoggedIn()) return
  if (syncTimer) clearTimeout(syncTimer)
  syncTimer = setTimeout(() => { syncTimer = null; pushToCloud() }, 3000)
}

/** 클라우드 기록을 지금 기기 내용으로 통째로 바꿈(진도 초기화 때 — 그러지 않으면 다음 동기화 때 진도가 되살아남) */
export async function overwriteCloud(): Promise<boolean> {
  if (!cloudReady()) return false
  try {
    const adm = adminCloudValue() // 진도 초기화해도 관리자 등록은 남김
    await writeDoc({ lastSyncAt: new Date().toISOString(), ...(adm ? { [ADMIN_FIELD]: adm } : {}) }, false)
    return true
  } catch (e) {
    console.error('클라우드 초기화 실패:', e)
    return false
  }
}
