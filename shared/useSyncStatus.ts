// 설정 화면의 '자동 동기화' 상태 한 줄 (두 앱 공용)
import { useEffect, useState } from 'react'

export function useSyncStatusText(get: () => { at: number; error: string }): string {
  const [, tick] = useState(0)
  useEffect(() => { const t = window.setInterval(() => tick(n => n + 1), 3000); return () => window.clearInterval(t) }, [])
  const { at, error } = get()
  if (error) return `⚠️ 동기화하지 못했어요: ${error}`
  if (!at) return '다른 기기와 자동으로 맞춰집니다.'
  const sec = Math.round((Date.now() - at) / 1000)
  const when = sec < 60 ? '방금' : sec < 3600 ? `${Math.floor(sec / 60)}분 전` : new Date(at).toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit' })
  return `✓ 자동으로 맞춰집니다 · 마지막 동기화 ${when}`
}
