// 클라우드 목소리 — 녹음(mp3)이 없는 글(내 서재에 직접 넣은 글 등)을
// 앱 녹음과 같은 목소리(텔루구어 Mohan/Shruti, 30% 느리게)로 받아 와 읽음. 두 앱이 함께 씀.
// - 서버: Supabase 함수 pali-tts (저장소 supabase/functions/pali-tts) → Azure 무료 목소리(F0)
// - 한 번 받은 소리는 기기에 저장(Cache)해 두어, 다시 들을 때는 인터넷·무료 한도를 쓰지 않음
// - 실패하면(인터넷 없음·한 달 한도 넘음 등) null → 앱은 기기 목소리로 읽음
import { textForVoice, type VoiceGender } from './pali-voice'

const ENDPOINT = 'https://ncoghwflcgdkedchdimd.supabase.co/functions/v1/pali-tts'
const MAX_CHARS = 2000 // 서버 한도와 같게
const TIMEOUT_MS = 12000
const CACHE_NAME = 'palistudy-cloud-voice-v1'

const memo = new Map<string, string>() // 이번에 받은 소리 (글 → 재생 주소)
let pauseUntil = 0 // 서버가 안 될 때 잠시 다시 묻지 않음

/** 글을 서버에 보낼 텔루구 문자로 — 바꿀 수 없는 글자(영어·한글 등)가 남으면 null */
function teluguOf(text: string): string | null {
  const te = textForVoice(text.trim(), 'te').trim()
  if (!te || te.length > MAX_CHARS) return null
  if (/[A-Za-z\u0905-\u0939\uAC00-\uD7A3]/.test(te)) return null
  return /[\u0C05-\u0C39]/.test(te) ? te : null
}

/** 기기 저장소에서 찾을 이름 (글의 지문) */
async function cacheUrl(id: string): Promise<string> {
  const data = new TextEncoder().encode(id)
  const hash = await crypto.subtle.digest('SHA-256', data)
  const hex = Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2, '0')).join('')
  return `${location.origin}/__cloud-voice/${hex}.mp3`
}

function remember(id: string, blob: Blob): string {
  const url = URL.createObjectURL(blob)
  memo.set(id, url)
  return url
}

/** 이 글을 클라우드 목소리로 읽을 수 있는 글인지 (빠알리 글자로만 된 글) */
export function cloudVoiceUsable(text: string): boolean {
  return typeof window !== 'undefined' && typeof fetch !== 'undefined' && teluguOf(text) !== null
}

/** 녹음 목소리로 읽은 소리의 재생 주소 — 받을 수 없으면 null */
export async function cloudVoiceUrl(text: string, gender: VoiceGender): Promise<string | null> {
  if (typeof window === 'undefined' || typeof fetch === 'undefined') return null
  const te = teluguOf(text)
  if (!te) return null
  const id = `${gender}:${te}`
  const hit = memo.get(id)
  if (hit) return hit

  // 1) 기기에 저장해 둔 소리
  let cache: Cache | null = null
  let key = ''
  try {
    if ('caches' in window && crypto?.subtle) {
      key = await cacheUrl(id)
      cache = await caches.open(CACHE_NAME)
      const saved = await cache.match(key)
      if (saved) return remember(id, await saved.blob())
    }
  } catch { cache = null /* 저장소를 못 쓰는 기기 — 그냥 받아 옴 */ }

  // 2) 서버에서 받아 옴
  if (Date.now() < pauseUntil) return null
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return null
  const ctrl = new AbortController()
  const timer = window.setTimeout(() => ctrl.abort(), TIMEOUT_MS)
  try {
    const r = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: te, gender }),
      signal: ctrl.signal,
    })
    if (!r.ok) {
      // 한도 넘음(429)·열쇠 없음(503)은 오래, 그 밖의 오류는 잠깐 쉬었다가 다시
      pauseUntil = Date.now() + (r.status === 429 || r.status === 503 ? 10 * 60_000 : 60_000)
      return null
    }
    const blob = await r.blob()
    if (!blob.size) return null
    if (cache && key) {
      try { await cache.put(key, new Response(blob, { headers: { 'Content-Type': 'audio/mpeg' } })) } catch { /* 저장 못 해도 재생은 함 */ }
    }
    return remember(id, blob)
  } catch {
    pauseUntil = Date.now() + 30_000
    return null
  } finally {
    window.clearTimeout(timer)
  }
}

// ───── 아이폰 등: 누른 순간이 지나면 소리를 막는 기기 ─────
// 서버에서 소리를 받아 오는 동안 '누른 순간'이 지나가므로,
// 누른 순간에 재생기 하나를 미리 깨워 두고 받아 온 소리를 그 재생기로 틂.
let player: HTMLAudioElement | null = null
let unlocked = false
const SILENT = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQQAAAAAAAAA'

/** 클라우드 소리용 재생기 — 누르는 순간(같은 흐름 안)에 불러야 아이폰에서도 소리가 남 */
export function cloudPlayer(): HTMLAudioElement | null {
  if (typeof Audio === 'undefined') return null
  if (!player) player = new Audio()
  if (!unlocked) {
    unlocked = true
    try {
      player.src = SILENT
      const p = player.play()
      if (p && typeof p.catch === 'function') p.catch(() => { unlocked = false })
    } catch { unlocked = false }
  }
  return player
}
