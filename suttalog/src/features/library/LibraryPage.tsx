// 내 서재 (경전으로 배우기) — 위에는 책갈피·붙여넣은 글, 아래는 나의 공부(통계·업적). — 화면은 공용 코드 shared/Library.tsx, 이 앱의 소리·과 이름만 넘겨줌
import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import Library, { type LibraryTts } from '../../shared/Library'
import { library } from '../../utils/library'
import MyStudy from './MyStudy'
import { RECITE_FULL_RAW, RECITE_LINE_RAW } from '../recite/recite-lines'
import { getLessonTitle, lessonNumber } from '../../utils/lessons-meta'
import { basicOfMark } from '../lessons/basic-mark'
import { hasRecording, setVoiceGender, speakPali, speakSequence, stopSpeech, ttsAvailable } from '../../utils/pali-tts'

const tts: LibraryTts = {
  speak: speakPali,
  sequence: (texts, onIndex, onDone) => speakSequence(texts, { onIndex, onDone: () => onDone() }),
  stop: stopSpeech,
  available: ttsAvailable,
  hasRecording,
  setGender: setVoiceGender,
}

export default function LibraryPage() {
  const nav = useNavigate()
  const sourceOf = useMemo(() => (b: { lessonId?: string; raw?: number; pali?: string }) => {
    // 기초 다지기 레슨에서 넣은 책갈피(lessonId 'basic:종류/ID')
    const basic = basicOfMark(b.lessonId)
    if (basic) return { title: basic.title, label: `기초 다지기 · ${basic.title}`, open: () => nav(`/learn/${basic.kind}/${basic.id}`) }
    const name = b.lessonId ? `제${lessonNumber(b.lessonId)}과 ${getLessonTitle(b.lessonId)}` : '경전 책갈피'
    const title = b.lessonId ? getLessonTitle(b.lessonId) : undefined // PDF 파일 이름
    // 독송문 외우기·과 전체 경전에서 넣은 책갈피(한 줄·전체 경전). 전체 경전은 경전 과도 열리게 /full/ 로
    if (b.lessonId && b.raw === RECITE_FULL_RAW) return { title, label: `${name} 전체 경전`, openLabel: '전체 경전 보기', open: () => nav(`/full/${b.lessonId}`) }
    if (b.lessonId && b.raw != null && b.raw >= RECITE_LINE_RAW) return { title, label: `${name} 외우기`, openLabel: '외우던 줄로', open: () => nav(`/recite/${b.lessonId}?line=${b.raw! - RECITE_LINE_RAW}`) }
    return { title, label: name, open: b.lessonId && b.raw != null ? () => nav(`/learn/scripture/${b.lessonId}?step=${b.raw}${b.pali ? `&w=${encodeURIComponent(b.pali)}` : ''}`) : undefined }
  }, [nav])
  return (
    <>
      <Library store={library} tts={tts} sourceOf={sourceOf}
        lessonTabLabel="경전 책갈피" bookmarkWhere="경전 공부 화면의 구절·낱말 카드, 독송문 외우기" />
      <MyStudy />
    </>
  )
}
