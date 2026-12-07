// 설정 > 글씨 크기의 '큰 글씨' 켜기와 '빠알리 글자 크기' 조절
// 경전으로 배우기 설정 화면과 같은 모양·같은 기본값(큰 글씨 켜짐, 빠알리 15px)
import { useState } from 'react'
import Toggle from './SettingsToggle'
import { isLargeText, setLargeText, getPaliSize, setPaliSize } from '../../utils/font-size'
import { paliSizeCss } from '../../shared/font-scale'

const stepBtn = 'w-11 h-11 rounded-full flex items-center justify-center text-lg font-bold active:scale-90 shrink-0'
const sub = { color: 'var(--color-text-secondary)' }

export default function TextSizeExtra() {
  const [large, setLarge] = useState(isLargeText())
  const [pali, setPali] = useState(getPaliSize())

  const toggleLarge = () => { const next = !large; setLarge(next); setLargeText(next) }
  const changePali = (n: number) => setPali(setPaliSize(n))

  return (
    <>
      <div className="flex items-center justify-between gap-3 pt-3" style={{ borderTop: '1px solid var(--color-border)' }}>
        <div>
          <p className="text-sm font-semibold"><span aria-hidden="true">🔎 </span>큰 글씨</p>
          <p className="text-xs mt-0.5" style={sub}>한국어 뜻·해설까지 글자를 크게 보여 줘요</p>
        </div>
        <Toggle label="큰 글씨" value={large} onChange={toggleLarge} />
      </div>
      <div className="pt-3" style={{ borderTop: '1px solid var(--color-border)' }}>
        <p className="text-sm font-semibold mb-3"><span aria-hidden="true">🔤 </span>빠알리 글자 크기</p>
        <div className="flex items-center gap-4">
          <button onClick={() => changePali(pali - 1)} aria-label="글자 작게"
            className={stepBtn} style={{ backgroundColor: 'var(--color-border)' }}>−</button>
          <span className="text-sm font-mono flex-1 text-center" aria-live="polite">{pali}px</span>
          <button onClick={() => changePali(pali + 1)} aria-label="글자 크게"
            className={stepBtn} style={{ backgroundColor: 'var(--color-border)' }}>+</button>
        </div>
        <p lang="pi" className="pali-text mt-3 text-center" style={{ fontSize: paliSizeCss(pali), color: 'var(--color-primary)' }}>
          Dhammaṃ care sucaritaṃ
        </p>
        <p className="text-center mt-1" style={{ fontSize: paliSizeCss(pali - 2) }}>법을 잘 실천하라</p>
      </div>
    </>
  )
}
