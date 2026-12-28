// 긴 경전의 소단원(레슨 데이터의 intro 단계) 위치 — 학습맵의 소단원 점과 업적(경전 이정표)에 사용.
// 홈·학습맵에서 레슨 데이터를 받지 않으려고, 위치는 빌드 때 세어 둔 INTRO_STEPS(lesson-steps.generated.ts)에서 가져옴.
// 여기에는 '몇 번째 소제목(intro)인가'만 적음(0부터) — 카드를 넣고 빼도 위치가 저절로 맞음. 소제목을 넣거나 빼면 여기를 고칠 것
import { getLessonProgress } from './lesson-progress'
import { INTRO_STEPS } from './lesson-steps.generated'

type RawSection = [intro: number, title: string]

const SECTIONS: Record<string, RawSection[]> = {
  'tisarana-guna': [[0, '붓다 9덕'], [2, '담마 6덕'], [3, '상가 9덕']],
  'sn45-8': [[0, '서문'], [1, '바른 견해'], [2, '바른 사유'], [3, '바른 말'], [4, '바른 행위'], [5, '바른 생계'], [6, '바른 정진'], [7, '바른 마음챙김'], [8, '바른 삼매']],
  'mangala': [[0, '서문'], [1, '게송']],
  'sn56-11': [[0, '서문'], [1, '두 극단'], [2, '중도'], [3, '집성제'], [4, '멸성제'], [5, '3전 12행'], [6, '깨달음 선언'], [7, '꼰단냐의 법안'], [8, '천신들의 환호']],
  'sn22-59': [[0, '서문'], [1, '색 무아'], [2, '나머지 4온 무아'], [3, '무상·고·무아 문답'], [4, '11측면 결론'], [5, '해탈 4단계']],
  'ratana': [[0, '천신 초청'], [2, '붓다 보배'], [3, '담마 보배'], [4, '상가 보배'], [5, '결어']],
  'sn35-28': [[0, '서문'], [1, '① 눈'], [2, '② 귀'], [3, '③ 코'], [4, '④ 혀'], [5, '⑤ 몸'], [6, '⑥ 마노'], [7, '염오와 해탈'], [8, '천 명의 해탈']],
  'mn10': [
    [0, '서문'], [2, '① 호흡'], [3, '② 자세'], [4, '③ 분명한 앎'], [5, '④ 32부정관'], [6, '⑤ 사대'], [7, '⑥ 묘지관'],
    [8, '수념처'], [9, '심념처'], [10, '법념처 ① 5장애'], [11, '법념처 ② 5취온'], [12, '법념처 ③ 6내외처'],
    [13, '법념처 ④ 일곱 가지 깨달음의 요소'], [14, '법념처 ⑤ 4성제'], [15, '고성제'], [16, '집성제'], [17, '멸성제'], [18, '도성제'], [19, '수행의 과보'],
  ],
}

const startOf = (id: string, intro: number) => INTRO_STEPS[id]?.[intro] ?? 0

export type SectionState = { title: string; start: number; end: number; done: boolean; current: boolean }

/** 과의 소단원 목록과 각 소단원을 마쳤는지 (소단원이 없으면 빈 배열) */
export function getSections(id: string): SectionState[] {
  const raw = SECTIONS[id]?.map(([n, title]) => [startOf(id, n), title] as const)
  if (!raw) return []
  const p = getLessonProgress(id)
  return raw.map(([start, title], i) => {
    const end = i + 1 < raw.length ? raw[i + 1][0] - 1 : p.total - 1
    const done = p.done || p.step > end
    const current = !done && p.step >= start
    return { title, start, end, done, current }
  })
}

/** 경전 이정표 업적 — 긴 경전 중간 지점을 넘으면 얻음 */
export const MILESTONES: { icon: string; title: string; desc: string; lesson: string; reach: number }[] = [
  // reach: 그다음 소제목이 시작하는 곳까지 왔을 때
  { icon: '☸️', title: '사성제 편', desc: '초전법륜경 사성제까지', lesson: 'sn56-11', reach: startOf('sn56-11', 5) },
  { icon: '🧍', title: '신념처 완료', desc: '대념처경 몸 관찰까지', lesson: 'mn10', reach: startOf('mn10', 8) },
  { icon: '💭', title: '수념처·심념처', desc: '대념처경 느낌·마음 관찰까지', lesson: 'mn10', reach: startOf('mn10', 10) },
  { icon: '🧘', title: '법념처 완료', desc: '대념처경 법 관찰까지', lesson: 'mn10', reach: startOf('mn10', 19) },
]

export function milestoneReached(m: { lesson: string; reach: number }): boolean {
  const p = getLessonProgress(m.lesson)
  return p.done || p.step >= m.reach
}
