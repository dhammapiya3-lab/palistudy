// 경전 독해 학습
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { speakPali } from '../../utils/pali-tts'
import { closeBasicLesson, finishBasicLesson } from './basics'
import BasicHeader from './BasicTools'
import BasicLessonMissing from './BasicLessonMissing'
import { READING_DATA } from './basics-data/reading'
import { FoldToggle } from './LearnWidgets'
import { commentarySource } from './commentary-src'
import { useScrollToStep, useStepParam } from './basic-step'

export default function ReadingLesson() {
  const nav = useNavigate()
  const { lessonId } = useParams<{ lessonId: string }>()
  const lesson = lessonId ? READING_DATA[lessonId] : null
  // 펼친 '뜻 깊이 이해하기' (구절 번호)
  const [openCmt, setOpenCmt] = useState<Record<number, boolean>>({})
  // 찾기 결과에서 온 경우(?step=N) N번째 구절로
  useScrollToStep('seg-', useStepParam())

  if (!lesson || !lessonId) return <BasicLessonMissing />

  // 발음: 경전 학습 화면과 같은 빠알리 TTS('발음 소리 끄기' 설정을 따름)
  const speak = (text: string) => speakPali(text)

  return (
    <div className="min-h-screen pb-8" style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}>
      {/* 상단바 — 글씨 크기·책갈피(구절 전체: 빠알리어·번역을 구절마다 번갈아)·메모 */}
      <BasicHeader kind="reading" id={lessonId} title={lesson.title} onClose={() => closeBasicLesson(nav, 'reading', lessonId)}
        mark={{ pali: lesson.segments.map(g => g.pali).join('\n\n'), translation: lesson.segments.map(g => g.translation).join('\n\n') }} />

      <div className="px-5 pt-4 space-y-6">
        <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>📜 {lesson.source}</p>

        {lesson.segments.map((seg, i) => (
          <div key={i} id={`seg-${i}`} className="space-y-3 rounded-2xl" style={{ scrollMarginTop: 72 }}>
            {/* 빠알리 원문 */}
            <div className="rounded-2xl p-4" style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
              <p lang="pi" className="pali-text font-semibold leading-relaxed" style={{ color: 'var(--color-primary)', fontSize: 'calc(var(--pali-fontsize) * 1.15)' }}>
                {seg.pali}
              </p>
              <button onClick={() => speak(seg.pali)}
                className="mt-2 text-sm flex items-center gap-1" style={{ color: 'var(--color-accent)' }}>
                🔊 발음 듣기
              </button>
            </div>

            {/* 단어별 분석 */}
            <div className="rounded-2xl p-4" style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
              <p className="text-xs font-semibold mb-2" style={{ color: 'var(--color-text-secondary)' }}>📝 단어별 분석</p>
              <div className="space-y-3">
                {seg.wordByWord.map((w, j) => (
                  <button key={j} onClick={() => speak(w.word)} className="block w-full text-left">
                    {/* 좁은 휴대폰에서도 넘치지 않게: 낱말·🔊 한 줄, 뜻은 그 아래 전체 너비 */}
                    <span className="flex items-baseline gap-2">
                      <span lang="pi" className="pali-text font-bold text-sm min-w-0 break-words" style={{ color: 'var(--color-primary)' }}>
                        {w.word}
                      </span>
                      <span className="text-xs shrink-0" style={{ color: 'var(--color-accent)' }}>🔊</span>
                    </span>
                    <span className="block text-sm break-words">{w.meaning}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 번역 */}
            <div className="rounded-2xl p-4" style={{ backgroundColor: 'color-mix(in srgb, #F9A825 12%, var(--color-surface))', border: '1px solid color-mix(in srgb, #F9A825 40%, var(--color-surface))' }}>
              <p className="text-xs mb-1" style={{ color: '#F57F17' }}>📖 해석</p>
              <p className="text-sm font-medium">{seg.translation}</p>
            </div>

            {/* 뜻 깊이 이해하기 — 경전 학습 화면과 같은 모양 (해설이 있는 구절에만) */}
            {seg.cmt && seg.cmt.length > 0 && (
              <div>
                <FoldToggle open={!!openCmt[i]} onToggle={() => setOpenCmt(o => ({ ...o, [i]: !o[i] }))} label="📖 뜻 깊이 이해하기" />
                {openCmt[i] && (
                  <div className="note-large mt-2 rounded-xl p-3 text-xs space-y-2" style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
                    {seg.cmt.map((c, k) => (
                      <div key={k}>
                        <p className="whitespace-pre-line leading-relaxed">{c.text}</p>
                        <p className="mt-0.5 text-[10px]" style={{ color: 'var(--color-text-tertiary)' }}>— {commentarySource(c.src)}</p>
                      </div>
                    ))}
                    <p className="text-[10px] pt-1" style={{ color: 'var(--color-text-tertiary)', borderTop: '1px solid var(--color-border)' }}>VRI 6차 결집본 주석서·복주석서 근거 (쪽수: 미얀마본)</p>
                  </div>
                )}
              </div>
            )}

            {i < lesson.segments.length - 1 && (
              <hr style={{ borderColor: 'var(--color-border)' }} />
            )}
          </div>
        ))}

        <button onClick={() => finishBasicLesson(nav, 'reading', lessonId, lesson.title)}
          className="w-full py-4 rounded-xl text-white font-bold active:scale-[0.97]"
          style={{ backgroundColor: 'var(--color-primary)' }}>
          다 읽었어요 · 완료 ✓
        </button>
      </div>
    </div>
  )
}
