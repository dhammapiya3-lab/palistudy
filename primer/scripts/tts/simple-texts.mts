// 단순 화면(시각장애인용)에 필요한 녹음 글을 extra-texts.json 끝에 더함 — 이미 녹음이 있거나 목록에 있는 글은 빼고
// 실행: cd primer && npx tsx scripts/tts/simple-texts.mts  → 그 뒤 main에 올리고 tts/add-te 로 녹음(palistudy-pronunciation 스킬)
// - 낱말의 '음절 나눠 듣기' 글(bud, dho) — shared/simple/pron.ts의 syllableText와 같아야 녹음을 찾음
// - 확인 문제 속 빠알리(교재 연습문제 문장 등) — shared/simple/data.ts의 quizPali와 같음
// - 짝 소리 구별 연습 낱말 — shared/simple/sounds.ts의 PAIRS
import { readFileSync, writeFileSync } from 'fs'
import { LESSON_SOURCES } from '../../src/features/grammar/lesson-sources.ts'
import { syllableText, syllables } from '../../../shared/simple/pron.ts'
import { PAIRS } from '../../../shared/simple/sounds.ts'
import { quizPali } from '../../../shared/simple/data.ts'
import { ttsKey } from '../../../shared/simple/tts-key-copy.ts'

const here = new URL('.', import.meta.url).pathname
const extraPath = `${here}extra-texts.json`
const extra: string[] = JSON.parse(readFileSync(extraPath, 'utf8'))
const manifest: Record<string, string> = JSON.parse(readFileSync(`${here}../../public/audio/manifest.json`, 'utf8'))
const have = new Set([...Object.keys(manifest).map(k => ttsKey(k.replace(/\\n/g, ' '))), ...extra.map(ttsKey)])

const add: string[] = []
const put = (t: string | null | undefined) => {
  if (!t) return
  const k = ttsKey(t)
  if (!k || !/\p{Script=Latin}/u.test(k) || have.has(k)) return
  have.add(k)
  add.push(t)
}

for (const l of LESSON_SOURCES) {
  for (const s of (await l.load()) as { type: string; word?: string; question?: string }[]) {
    if (s.type === 'teach' && s.word && s.word.length > 2 && syllables(s.word).length > 1) put(syllableText(s.word))
    if (s.type === 'quiz' && s.question) put(quizPali(s.question))
  }
}
for (const set of PAIRS) for (const pair of set.pairs) for (const side of pair) put(side.word)

writeFileSync(extraPath, JSON.stringify([...extra, ...add], null, 1) + '\n')
console.log(`더한 글 ${add.length}개 (목록 모두 ${extra.length + add.length}개)`)
