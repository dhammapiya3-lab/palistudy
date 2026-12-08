// 과 전체 경전 보기(/full/:lessonId) — 과를 마친 화면에서 엶. 독송문·경전 과 모두.
// 독송문 외우기 끝의 '전체 경전 보기'(ReciteFull)를 그대로 씀: 구절마다 빠알리어·듣기·번역, 6구절씩 쪽,
// 전체 복사·PDF로 저장·전체 책갈피(내 서재 자리 번호 RECITE_FULL_RAW — 외우기에서 넣은 것과 같은 책갈피)
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { loadLesson, hasLessonData } from '../lessons/lesson-registry'
import { stopSpeech } from '../../utils/pali-tts'
import { buildFull, type Line } from './recite-lines'
import Frame from './ReciteFrame'
import ReciteFull from './ReciteFull'
import { LESSON_META, canonicalLessonId } from '../../utils/lessons-meta'

export default function SuttaFull() {
  const { lessonId = '' } = useParams<{ lessonId: string }>()
  const lid = canonicalLessonId(lessonId)
  const nav = useNavigate()
  const [units, setUnits] = useState<Line[] | null>(null)
  const [error, setError] = useState(false)
  const valid = hasLessonData(lid) && !!LESSON_META[lid]

  useEffect(() => {
    if (!valid) return
    let alive = true
    loadLesson(lid).then(steps => { if (alive) setUnits(buildFull(steps)) }).catch(() => alive && setError(true))
    return () => { alive = false; stopSpeech() }
  }, [lid, valid])

  // 앞 화면이 있으면 그리로, 바로 열었으면 학습맵으로
  const close = () => {
    stopSpeech()
    const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0
    if (idx > 0) nav(-1)
    else nav('/map', { replace: true })
  }

  if (!valid || error) {
    return (
      <Frame title="전체 경전" onClose={close}>
        <p className="text-sm text-center pt-20 px-6" role="status" style={{ color: 'var(--color-text-secondary)' }}>
          {error ? '불러오지 못했어요. 인터넷 연결을 확인한 뒤 다시 열어 주세요.' : '전체 경전을 볼 수 없는 과예요.'}
        </p>
      </Frame>
    )
  }
  const meta = LESSON_META[lid]
  return (
    <Frame title={`${meta.icon} ${meta.title} 전체 경전`} onClose={close}>
      {units
        ? <ReciteFull lessonId={lid} title={meta.title} source={meta.source} units={units} backLabel="← 돌아가기" onBack={close} onClose={close} />
        : <p className="text-sm text-center pt-20" role="status" style={{ color: 'var(--color-text-secondary)' }}>불러오는 중…</p>}
    </Frame>
  )
}
