// 빠알리 프라이머 — 녹음(mp3)이 없는 빠알리 글 찾기
// 실행: (primer 폴더에서) npx tsx scripts/tts/check-missing.mts [--add]
//   --add 를 붙이면 빠진 글을 extra-texts.json 에 넣음 → main에 올린 뒤 tts/add-te 가지로 녹음
// 앱이 소리 내는 글: 낱말 카드·듣기 문제의 word, 경전·따라 읽기의 pali, 그리고 '한 낱말씩 듣기'의 낱말들
// 찾는 방법은 앱(src/utils/pali-tts.ts의 lookup)과 똑같이: 대소문자, 앞뒤 문장부호, 줄바꿈 표기 차이 무시
// 글자 레슨(자모와 발음)은 글자 녹음(audio/letters)을 따로 쓰므로 뺌
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadAllLessons } from '../../src/features/grammar/lessons.ts'

const HERE = dirname(fileURLToPath(import.meta.url))
const AUDIO = join(HERE, '..', '..', 'public', 'audio')
const EXTRA = join(HERE, 'extra-texts.json')
const SKIP = new Set(['lesson-alphabet-2', 'lesson-00-alphabet'])
const WORD_G = /[\p{L}\p{M}]+/gu

// 앱이 소리 낼 글 모으기 (글 → 어디서 나왔는지)
const texts = new Map<string, string>()
const add = (t: unknown, where: string) => {
  if (typeof t === 'string' && t.trim() && /\p{Script=Latin}/u.test(t)) texts.set(t.normalize('NFC'), where)
}
for (const L of await loadAllLessons()) {
  if (SKIP.has(L.id)) continue
  for (const s of L.steps as { type: string; word?: string; pali?: string }[]) {
    if (s.type === 'teach' || s.type === 'match-listen') add(s.word, `${L.id} 낱말`)
    if ((s.type === 'verse' || s.type === 'speak') && s.pali) {
      add(s.pali, `${L.id} 구절`)
      for (const w of s.pali.normalize('NFC').match(WORD_G) || []) add(w, `${L.id} 구절 속 낱말`)
    }
  }
}

// 녹음 목록 (원래 키 + 소문자 키)
function loadManifest(dir: string): Record<string, string> {
  const raw = JSON.parse(readFileSync(join(dir, 'manifest.json'), 'utf8')) as Record<string, string>
  const m: Record<string, string> = {}
  for (const [k, v] of Object.entries(raw)) {
    const n = k.normalize('NFC')
    m[n] = v
    if (!m[n.toLowerCase()]) m[n.toLowerCase()] = v
  }
  return m
}
const escNl = (s: string) => s.replace(/\r?\n/g, '\\n')
function found(m: Record<string, string>, text: string): boolean {
  const t = text.normalize('NFC').trim()
  const stripped = t.replace(/^[\p{P}\s]+|[\p{P}\s]+$/gu, '')
  for (const c of [t, escNl(t), stripped, escNl(stripped), t.replace(/\s*\n\s*/g, ' ')]) {
    if (c && (m[c] || m[c.toLowerCase()])) return true
  }
  return false
}

const male = loadManifest(AUDIO)
const missing = [...texts].filter(([t]) => !found(male, t))
console.log(`소리 내는 글 ${texts.size}개 중 남성 녹음 없음: ${missing.length}개`)
for (const [t, w] of missing) console.log(`  ${JSON.stringify(t).slice(0, 80)}  ← ${w}`)

if (process.argv.includes('--add') && missing.length) {
  const extra = JSON.parse(readFileSync(EXTRA, 'utf8')) as string[]
  const have = new Set(extra.map(e => e.normalize('NFC')))
  let n = 0
  for (const [t] of missing) if (!have.has(t)) { extra.push(t); have.add(t); n++ }
  writeFileSync(EXTRA, JSON.stringify(extra, null, 1) + '\n')
  console.log(`extra-texts.json 에 ${n}개 넣음`)
}
