// 피드백 메모 열쇠 모음 — 두 앱 공용
// 피드백 메모는 기기마다 만든 비밀 열쇠(palistudy-memo-key)로 '내 메모'를 가림.
// 로그인하면 이 열쇠를 계정 기록(memoKeys 칸)으로 내 다른 기기들과 나눠 가져서,
// 다른 기기에서 쓴 피드백 메모도 '내 메모'로 보이고 고치거나 지울 수 있게 함.
// 두 앱이 같은 주소라 한 기기 안에서는 이 모음을 함께 씀. 로그아웃하면 다른 기기 열쇠는 잊음.

const RING_KEY = 'palistudy-memo-keys' // 내 다른 기기들의 열쇠 (JSON 배열)
/** 계정 기록(클라우드)에 열쇠 모음을 담는 칸 이름 */
export const MEMO_KEYS_FIELD = 'memoKeys'
const MAX_KEYS = 30 // 너무 많이 쌓이지 않게 (기기 30대면 충분)

const isKey = (k: unknown): k is string => typeof k === 'string' && k.length >= 16 && k.length <= 200

function readRing(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(RING_KEY) || '[]')
    return Array.isArray(v) ? v.filter(isKey) : []
  } catch { return [] }
}

/** 이 기기 열쇠를 뺀 다른 기기들의 열쇠 */
export function otherMemoKeys(own: string): string[] {
  return readRing().filter(k => k !== own)
}

/** 클라우드에 올릴 값 — 이 기기 열쇠 + 아는 다른 열쇠 전부 */
export function memoKeysForCloud(own: string): string {
  return JSON.stringify([own, ...otherMemoKeys(own)].slice(0, MAX_KEYS))
}

/** 클라우드에서 받은 열쇠들을 모음에 더함 (빼지는 않음) */
export function mergeMemoKeys(raw: unknown, own: string): void {
  let cloud: unknown = raw
  if (typeof raw === 'string') { try { cloud = JSON.parse(raw) } catch { return } }
  if (!Array.isArray(cloud)) return
  const ring = readRing()
  const add = cloud.filter(k => isKey(k) && k !== own && !ring.includes(k))
  if (!add.length) return
  try { localStorage.setItem(RING_KEY, JSON.stringify([...ring, ...add].slice(-MAX_KEYS))) } catch { /* 무시 */ }
}

/** 로그아웃 때 — 다른 기기 열쇠는 잊음 (이 기기 열쇠와 이 기기에서 쓴 메모는 그대로) */
export function forgetMemoKeys(): void {
  try { localStorage.removeItem(RING_KEY) } catch { /* 무시 */ }
}
