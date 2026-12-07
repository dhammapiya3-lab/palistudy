// 설정 > 글씨 크기의 '한글 글자 크기'·'빠알리 글자 크기' 조절
// 경전으로 배우기 설정 화면과 같은 모양(shared/SizeStepper). 2026-12-08: 학습 카드 빠알리 글씨도 이 설정을 따름(운영자 결정). 2026-12-08: '큰 글씨' 켜기/끄기를 한글 글자 크기(px)로 바꿈.
import { useState } from 'react'
import SizeStepper from '../../shared/SizeStepper'
import { NOTE_MIN, NOTE_MAX } from '../../shared/note-size'
import { getNoteSize, setNoteSize, getPaliSize, setPaliSize, PALI_MIN, PALI_MAX } from '../../utils/font-size'
import { paliSizeCss } from '../../shared/font-scale'

export default function TextSizeExtra() {
  const [note, setNote] = useState(getNoteSize())
  const [pali, setPali] = useState(getPaliSize())

  return (
    <>
      <SizeStepper icon="📝" title="한글 글자 크기" desc="한국어 뜻·설명·문법 해설 글자의 크기예요"
        value={note} min={NOTE_MIN} max={NOTE_MAX} onChange={n => setNote(setNoteSize(n))}>
        <p className="text-sm text-center mt-3">주격은 문장의 주어를 나타내요</p>
      </SizeStepper>
      <SizeStepper icon="📜" title="빠알리 글자 크기"
        desc="학습 카드의 빠알리 낱말(예: Buddha)·문장과 과 제목·경구 글자예요"
        value={pali} min={PALI_MIN} max={PALI_MAX} onChange={n => setPali(setPaliSize(n))}>
        <p lang="pi" className="pali-text mt-3 text-center" style={{ fontSize: paliSizeCss(pali), color: 'var(--color-primary)' }}>
          Appamādo amatapadaṃ
        </p>
      </SizeStepper>
    </>
  )
}
