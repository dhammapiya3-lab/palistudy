// 긴 경전의 소단원(레슨 데이터의 intro 단계) 위치 — 학습맵의 소단원 점과 업적(경전 이정표)에 사용.
// 홈·학습맵에서 레슨 데이터(약 2MB)를 받지 않으려고 시작 위치(원본 단계 번호)만 상수로 둠.
// (레슨 데이터의 intro 위치가 바뀌면 함께 고칠 것)
import { getLessonProgress } from './lesson-progress'

type RawSection = [start: number, title: string]

const SECTIONS: Record<string, RawSection[]> = {
  'tisarana-guna': [[0, '붓다 9덕'], [33, '담마 6덕'], [51, '상가 9덕']],
  'sn45-8': [[0, '서문'], [74, '바른 견해'], [90, '바른 사유'], [100, '바른 말'], [115, '바른 행위'], [125, '바른 생계'], [165, '바른 정진'], [179, '바른 마음챙김'], [207, '바른 삼매']],
  'mangala': [[0, '서문'], [54, '게송']],
  'sn56-11': [[0, '서문'], [49, '두 극단'], [75, '중도'], [186, '집성제'], [214, '멸성제'], [236, '3전 12행'], [331, '깨달음 선언'], [365, '꼰단냐의 법안'], [389, '천신들의 환호']],
  'sn22-59': [[0, '서문'], [25, '색 무아'], [58, '나머지 4온 무아'], [84, '무상·고·무아 문답'], [138, '11측면 결론'], [217, '해탈 4단계']],
  'ratana': [[0, '천신 초청'], [52, '붓다 보배'], [84, '담마 보배'], [126, '상가 보배'], [328, '결어']],
  'sn35-28': [[0, '서문'], [26, '① 눈'], [81, '② 귀'], [97, '③ 코'], [113, '④ 혀'], [130, '⑤ 몸'], [146, '⑥ 마노'], [162, '염오와 해탈'], [298, '천 명의 해탈']],
  'mn10': [
    [0, '서문'], [88, '① 호흡'], [207, '② 자세'], [240, '③ 분명한 앎'], [278, '④ 32부정관'], [379, '⑤ 사대'], [418, '⑥ 묘지관'],
    [572, '수념처'], [595, '심념처'], [640, '법념처 ① 5장애'], [696, '법념처 ② 5취온'], [721, '법념처 ③ 6내외처'],
    [769, '법념처 ④ 7각지'], [822, '법념처 ⑤ 4성제'], [847, '고성제'], [1113, '집성제'], [1304, '멸성제'], [1336, '도성제'], [1542, '수행의 과보'],
  ],
}

export type SectionState = { title: string; start: number; end: number; done: boolean; current: boolean }

/** 과의 소단원 목록과 각 소단원을 마쳤는지 (소단원이 없으면 빈 배열) */
export function getSections(id: string): SectionState[] {
  const raw = SECTIONS[id]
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
  { icon: '☸️', title: '사성제 편', desc: '초전법륜경 사성제까지', lesson: 'sn56-11', reach: 145 },
  { icon: '🧍', title: '신념처 완료', desc: '대념처경 몸 관찰까지', lesson: 'mn10', reach: 361 },
  { icon: '💭', title: '수념처·심념처', desc: '대념처경 느낌·마음 관찰까지', lesson: 'mn10', reach: 406 },
  { icon: '🧘', title: '법념처 완료', desc: '대념처경 법 관찰까지', lesson: 'mn10', reach: 941 },
]

export function milestoneReached(m: { lesson: string; reach: number }): boolean {
  const p = getLessonProgress(m.lesson)
  return p.done || p.step >= m.reach
}
