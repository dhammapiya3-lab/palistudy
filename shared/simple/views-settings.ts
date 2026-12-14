// 단순 화면 설정 화면 (app.ts에서 나눔, 2026-12-14)
import type { View } from './listbox'
import { refresh } from './listbox'
import { SLOW_STEPS, phOn, readVoiceGender, saveVoiceGender, setPh, setSlow, slowRate } from './say'
import { THEMES, nextTheme, themeIdx, zoomNow, zoomStep } from './look'
import { keySayOn, setKeySay } from './toast'

export function settingsView(): View {
  const g = readVoiceGender()
  return {
    title: '설정',
    lines: [
      { label: `한글 음역 읽기: ${phOn() ? '켬. 빠알리 낱말을 한글 발음으로 읽습니다. 한글 발음은 대강의 소리이니 바른 소리는 앱 녹음으로 들으세요' : '끔. 빠알리 낱말은 빠알리 낱말이라고만 알리고 소리는 Space나 Enter로 앱 녹음을 듣습니다'}. Enter로 바꾸기`, act: () => { setPh(!phOn()); refresh() } },
      { label: `녹음 목소리: ${g === 'f' ? '여성' : '남성'}. Enter로 바꾸기`, act: () => { saveVoiceGender(g === 'f' ? 'm' : 'f'); refresh() } },
      { label: `천천히 듣기 빠르기: ${slowRate()}배. Enter로 바꾸기`, act: () => { const i = SLOW_STEPS.indexOf(slowRate()); setSlow(SLOW_STEPS[(i + 1) % SLOW_STEPS.length]); refresh() } },
      { label: `글자 크게, 지금 ${zoomNow()}퍼센트`, act: () => { zoomStep(1); refresh() } },
      { label: `글자 작게, 지금 ${zoomNow()}퍼센트`, act: () => { zoomStep(-1); refresh() } },
      { label: `화면 색: ${THEMES[themeIdx()].name}. Enter로 바꾸기`, act: () => { nextTheme(); refresh() } },
      // 도서관 단순 화면과 같음(2026-12-14) — Alt+Shift 단축키 알림(지금 위치 등)을 기기 목소리로도
      { label: `단축키를 누르면 소리로도 알려 주기: ${keySayOn() ? '켬' : '끔'}. Enter로 바꾸기`, act: () => { setKeySay(!keySayOn()); refresh() } },
    ],
  }
}
