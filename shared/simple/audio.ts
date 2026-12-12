// 단순 화면 소리 — 앱 녹음(텔루구 Mohan 남·Shruti 여) mp3만 씀. 낭독기 목소리로 빠알리어를 읽히지 않음.
// - 낱말·문장: audio/manifest.json (여성은 audio-f/manifest.json, 없으면 남성 녹음)
// - 글자 하나: audio/letters.json (빠알리 프라이머 '자모와 발음 2'에서 고른 글자 목소리)
import { ttsKey } from './tts-key-copy'
import { readVoiceGender } from './say'

const BASE = import.meta.env.BASE_URL || '/'
let male: Record<string, string> = {}
let female: Record<string, string> = {}
let letters: Record<string, { file: string }> = {}

async function getJson<T>(url: string): Promise<T | null> {
  try {
    const r = await fetch(url, { cache: 'no-cache' })
    return r.ok ? (await r.json()) as T : null
  } catch { return null }
}

function keyed(raw: Record<string, string> | null): Record<string, string> {
  const m: Record<string, string> = {}
  // 녹음 목록에는 줄바꿈이 '\\n' 두 글자로 적혀 있음 → 띄어쓰기로 맞춤
  for (const [k, v] of Object.entries(raw ?? {})) { const key = ttsKey(k.replace(/\\n/g, ' ')); if (key && !m[key]) m[key] = v }
  return m
}

export async function loadRecordings(): Promise<void> {
  const [m, f, l] = await Promise.all([
    getJson<Record<string, string>>(`${BASE}audio/manifest.json`),
    getJson<Record<string, string>>(`${BASE}audio-f/manifest.json`),
    getJson<Record<string, { file: string }>>(`${BASE}audio/letters.json`),
  ])
  male = keyed(m); female = keyed(f); letters = l ?? {}
}

/** 이 글의 녹음 주소 — 없으면 null */
export function recUrl(text: string): string | null {
  const key = ttsKey(text)
  if (readVoiceGender() === 'f' && female[key]) return `${BASE}audio-f/${female[key]}`
  return male[key] ? `${BASE}audio/${male[key]}` : null
}

/** 글자 하나(a, kh, ṇ …)의 녹음 주소 */
export function letterUrl(letter: string): string | null {
  const f = letters[letter]?.file
  return f ? `${BASE}audio/${f}` : null
}

const player = new Audio()
let seq = 0

/** 소리 멈춤(Esc) */
export function stopSound(): void {
  seq++
  player.pause()
}

/** 녹음 여러 개를 차례로 — gap: 사이 쉼(ms). 다 끝나면 true, 중간에 멈추면 false */
export async function playUrls(urls: string[], rate = 1, gap = 350): Promise<boolean> {
  const my = ++seq
  for (let i = 0; i < urls.length; i++) {
    if (my !== seq) return false
    if (i > 0) await wait(gap)
    if (my !== seq) return false
    const ok = await playOne(urls[i], rate, my)
    if (!ok) return false
  }
  return my === seq
}

function playOne(url: string, rate: number, my: number): Promise<boolean> {
  return new Promise(resolve => {
    player.onended = () => resolve(my === seq)
    player.onerror = () => resolve(false)
    player.onpause = () => { if (my !== seq) resolve(false) }
    player.src = url
    player.preservesPitch = true
    player.playbackRate = rate
    player.play().catch(() => resolve(false))
  })
}

export function wait(ms: number): Promise<void> {
  return new Promise(r => window.setTimeout(r, ms))
}

/** 빠알리 글 녹음 듣기 — 녹음이 없으면 false */
export async function playText(text: string, rate = 1): Promise<boolean> {
  // 글자 하나(자모와 발음 과의 a, kh …)는 글자 녹음
  const u = (text.length <= 2 ? letterUrl(text.toLowerCase()) : null) ?? recUrl(text)
  if (!u) return false
  await playUrls([u], rate)
  return true
}

/** 짧은 알림음(녹음 시작·끝) — 낭독기 말과 겹치지 않게 짧게 */
export function beep(freq: number, ms = 150): Promise<void> {
  try {
    const ctx = new AudioContext()
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.frequency.value = freq
    g.gain.value = 0.15
    o.connect(g).connect(ctx.destination)
    o.start()
    o.stop(ctx.currentTime + ms / 1000)
    return wait(ms + 30).then(() => { void ctx.close() })
  } catch { return Promise.resolve() }
}
