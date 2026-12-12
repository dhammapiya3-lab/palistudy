// 녹음 찾기 열쇠 — src/utils/tts-key.ts 와 똑같아야 함(고치면 둘 다).
// 단순 화면이 그 파일을 직접 가져오면 빌드 도구(rolldown)가 공용 조각을 나누다 멈춰서 같은 내용을 따로 둠.

const QUOTES = /[‘’“”"'`]/g
const DASHES = /[—–…]/g

export function ttsKey(text: string): string {
  return text
    .normalize('NFC')
    .replace(/\r?\n/g, ' ')
    .replace(QUOTES, '')
    .replace(DASHES, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^[\p{P}\s]+|[\p{P}\s]+$/gu, '')
    .toLowerCase()
}
