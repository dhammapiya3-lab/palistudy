// 독송문 전체 경전 보기 — 구절마다 빠알리어 → 🔊 듣기 → 한글 번역. 길면 쪽으로 나눠 봄.
// 전체 복사, PDF로 저장(인쇄 창), 글씨 크기·전체 책갈피·메모.
import { useEffect, useState } from 'react'
import { speakPali, stopSpeech, ttsAvailable } from '../../utils/pali-tts'
import { fullText, RECITE_FULL_RAW, type Line } from './recite-lines'
import { useReciteMark } from './recite-mark'
import { MarkButton } from './ReciteFrame'
import ReciteTools from './ReciteTools'
import { printWithTitle } from '../../shared/print-title'

const PAGE = 6 // 한 쪽에 구절 몇 개
// 인쇄(PDF)할 때는 단추를 숨기고 모든 쪽을 한꺼번에 찍음.
// 화면용 '화면 높이 채우기'·아래 여백(pb-36)을 없애 맨 뒤 빈 면이 생기지 않게 함
const PRINT_CSS = `.print-only{display:none}
@media print{.no-print{display:none!important}.print-only{display:block!important}body{background:#fff!important}
html,body,#root,#root *{min-height:0!important}.print-tight{padding-bottom:0!important;margin-bottom:0!important}
.print-only>li:last-child{padding-bottom:0!important}}`

type Props = { lessonId: string; title: string; source: string; units: Line[]; onBack: () => void; onClose: () => void; backLabel?: string; closeLabel?: string }

export default function ReciteFull({ lessonId, title, source, units, onBack, onClose, backLabel = '← 외우기로', closeLabel = '🪷 마치기' }: Props) {
  const [page, setPage] = useState(0)
  const [msg, setMsg] = useState('')
  const canSpeak = ttsAvailable()
  const pages = Math.max(1, Math.ceil(units.length / PAGE))
  const text = fullText(title, source, units)
  const { marked, toggle } = useReciteMark(lessonId, RECITE_FULL_RAW)

  useEffect(() => { window.scrollTo(0, 0) }, [page])
  useEffect(() => () => stopSpeech(), [])
  const say = (m: string) => { setMsg(m); window.setTimeout(() => setMsg(''), 2500) }

  const copy = async () => {
    try { await navigator.clipboard.writeText(text) } catch {
      // 옛 브라우저: 숨긴 글상자로 복사
      const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select()
      try { document.execCommand('copy') } catch { /* 무시 */ }
      t.remove()
    }
    say('📋 전체 경전을 복사했어요')
  }
  const mark = () => {
    const on = toggle({ pali: units.map(u => u.pali).join('\n\n'), pronKo: units.map(u => u.pronKo).join('\n\n'), translation: units.map(u => u.ko).join('\n\n') })
    say(on ? '🔖 내 서재에 전체 경전을 저장했어요' : '책갈피를 뺐어요')
  }

  const unit = (u: Line, i: number, buttons: boolean) => (
    <li key={i} className="py-4" style={{ borderTop: i ? '1px solid var(--color-border-light)' : 'none', breakInside: 'avoid' }}>
      <p lang="pi" className="pali-text font-semibold whitespace-pre-line leading-relaxed"
        style={{ color: 'var(--color-primary)', fontSize: 'var(--pali-fontsize, 18px)' }}>{u.pali}</p>
      {buttons && canSpeak && (
        <button onClick={() => speakPali(u.pali)} className="mt-1 text-sm font-semibold py-1.5" style={{ color: 'var(--color-accent)' }}>🔊 듣기</button>
      )}
      <p className="mt-1 whitespace-pre-line leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>{u.ko}</p>
    </li>
  )
  const btn = { border: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)', color: 'var(--color-text)' }

  return (
    <div className="print-tight px-5 pb-36 max-w-lg mx-auto">
      <style>{PRINT_CSS}</style>
      <h2 className="text-xl font-bold mt-1">📜 {title} 전체</h2>
      <p className="text-sm mt-1" style={{ color: 'var(--color-text-secondary)' }}>{source}</p>

      <div className="no-print flex flex-wrap gap-2 mt-4">
        <button onClick={copy} className="px-3 py-2 rounded-xl text-sm font-semibold" style={btn}>📋 전체 복사</button>
        <button onClick={() => printWithTitle(title)} className="px-3 py-2 rounded-xl text-sm font-semibold" style={btn}>📄 PDF로 저장</button>
        {/* 글씨 크기 · 전체 책갈피 · 메모 (2026-12-08: 다른 학습 화면과 같게) */}
        <ReciteTools memoPage={`${title} 전체 경전`} memoStepId={`${lessonId}/full`} pali=""
          mark={<MarkButton marked={marked} onClick={mark} label="전체 책갈피" />} />
      </div>
      <p className="no-print text-xs mt-2" style={{ color: 'var(--color-text-tertiary)' }}>
        PDF로 저장: 인쇄 창이 열리면 프린터를 ‘PDF로 저장’으로 고르세요.
      </p>
      {msg && <p className="no-print text-sm mt-2 font-semibold" role="status" style={{ color: 'var(--color-accent)' }}>{msg}</p>}

      {/* 화면용: 쪽마다 */}
      <ol className="no-print mt-3">{units.slice(page * PAGE, page * PAGE + PAGE).map((u, i) => unit(u, page * PAGE + i, true))}</ol>
      {/* 인쇄용: 모든 구절 */}
      <ol className="print-only mt-3">{units.map((u, i) => unit(u, i, false))}</ol>

      <div className="no-print fixed bottom-0 left-0 right-0 px-4 pt-3 bottom-bar-frost" style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + 14px)' }}>
        {pages > 1 && <p className="text-xs text-center mb-2" style={{ color: 'var(--color-text-secondary)' }}>{page + 1} / {pages}쪽</p>}
        <div className="flex gap-2 max-w-lg mx-auto">
          <button onClick={() => page > 0 ? setPage(page - 1) : onBack()}
            className="px-4 py-3.5 rounded-xl font-bold" style={{ border: '1.5px solid var(--color-border)', color: 'var(--color-text-secondary)' }}>
            {page > 0 ? '← 앞 쪽' : backLabel}
          </button>
          {page < pages - 1 ? (
            <button onClick={() => setPage(page + 1)} className="flex-1 py-3.5 rounded-xl text-white font-bold" style={{ background: 'var(--color-primary-gradient)' }}>다음 쪽 →</button>
          ) : (
            <button onClick={onClose} className="flex-1 py-3.5 rounded-xl text-white font-bold" style={{ background: 'var(--color-primary-gradient)' }}>{closeLabel}</button>
          )}
        </div>
      </div>
    </div>
  )
}
