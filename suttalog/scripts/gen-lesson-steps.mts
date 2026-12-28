// 과마다 단계 수와 소제목(intro) 위치를 실제 레슨 데이터에서 세어 src/utils/lesson-steps.generated.ts 로 만듦.
// (예전에는 손으로 적어 두어, 카드를 넣고 뺄 때 학습맵의 소단원 점·업적·진도율이 어긋났음 — 2026-12-29)
// npm run build·dev 때 자동으로 돎(gen:search). 직접: npx tsx scripts/gen-lesson-steps.mts
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { LESSON_IDS, loadLesson } from '../src/features/lessons/lesson-registry'

const totals: string[] = [], intros: string[] = []
for (const id of LESSON_IDS) {
  const steps = (await loadLesson(id)) as unknown as { type: string }[]
  totals.push(`  '${id}': ${steps.length},`)
  const at = steps.flatMap((s, i) => (s.type === 'intro' ? [i] : []))
  intros.push(`  '${id}': [${at.join(', ')}],`)
}
const out = `// 자동 생성 — 손으로 고치지 말 것 (scripts/gen-lesson-steps.mts)
/** 과마다 원본 단계 수 */
export const RAW_TOTALS: Record<string, number> = {
${totals.join('\n')}
}

/** 과마다 소제목(intro) 단계의 위치 */
export const INTRO_STEPS: Record<string, number[]> = {
${intros.join('\n')}
}
`
writeFileSync(fileURLToPath(new URL('../src/utils/lesson-steps.generated.ts', import.meta.url)), out)
