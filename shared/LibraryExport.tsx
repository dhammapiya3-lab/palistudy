// 내 서재 — 복사·PDF로 저장(2026-12-08 운영자 요청). 두 앱 공용.
// 위쪽 '전체 복사·PDF로 저장'은 지금 보이는 글 모두, 카드의 '복사·PDF'는 그 글 하나.
// PDF는 인쇄 창(window.print)을 씀: 인쇄하는 동안만 앱 화면(#root)을 숨기고 인쇄용 글만 찍음 → 맨 뒤 빈 면 없음
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import type { Bookmark } from './library-store'
import { printWithTitle } from './print-title'

type Item = { b: Bookmark; pron: string; source: string }

/** 복사할 글: 빠알리어 → [발음] → 뜻 → 메모 → 출처, 글 사이는 빈 줄 */
export const exportText = (items: Item[]) => items.map(({ b, pron, source }) =>
  [b.pali.trim(), pron && !/\n\s*\n/.test(b.pali) ? `[${pron.trim()}]` : '', (b.translation || '').trim(),
    b.note ? `메모: ${b.note.trim()}` : '', `— ${source}`].filter(Boolean).join('\n')).join('\n\n\n')

async function copyText(text: string) {
  try { await navigator.clipboard.writeText(text) } catch {
    // 옛 브라우저: 숨긴 글상자로 복사
    const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select()
    try { document.execCommand('copy') } catch { /* 무시 */ }
    t.remove()
  }
}

const PRINT_CSS = `.lib-print{display:none}
@media print{body.lib-printing #root{display:none!important}body.lib-printing .lib-print{display:block!important}
body.lib-printing{background:#fff!important;min-height:0!important}}`

/** 복사·PDF 기능과 알림 글, 인쇄용 화면(portal) */
export function useLibraryExport() {
  const [msg, setMsg] = useState('')
  const [printing, setPrinting] = useState<{ items: Item[]; title: string } | null>(null)
  const say = (m: string) => { setMsg(m); window.setTimeout(() => setMsg(''), 2500) }

  useEffect(() => {
    if (!printing) return
    document.body.classList.add('lib-printing')
    const done = () => { document.body.classList.remove('lib-printing'); setPrinting(null) }
    window.addEventListener('afterprint', done)
    // 인쇄용 글이 그려진 다음 인쇄 창을 엶
    const t = window.setTimeout(() => printWithTitle(printing.title), 50)
    return () => { window.clearTimeout(t); window.removeEventListener('afterprint', done); document.body.classList.remove('lib-printing') }
  }, [printing])

  const copy = async (items: Item[]) => {
    await copyText(exportText(items))
    say(items.length > 1 ? `📋 ${items.length}개 글을 복사했어요` : '📋 복사했어요')
  }
  /** title: PDF 기본 파일 이름(경전 이름) */
  const print = (items: Item[], title: string) => setPrinting({ items, title })

  const portal = createPortal(
    <div className="lib-print" style={{ color: '#111', padding: '0 4px' }}>
      <style>{PRINT_CSS}</style>
      {printing && (
        <>
          <h1 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>{printing.title}</h1>
          <ol>
            {printing.items.map(({ b, pron, source }, i) => (
              <li key={b.id} style={{ padding: '12px 0', borderTop: i ? '1px solid #ddd' : 'none', breakInside: 'avoid' }}>
                <p lang="pi" style={{ fontFamily: 'var(--font-pali)', fontWeight: 600, fontSize: 17, whiteSpace: 'pre-line', lineHeight: 1.6 }}>{b.pali.trim()}</p>
                {pron && !/\n\s*\n/.test(b.pali) && <p style={{ fontSize: 12, color: '#555', whiteSpace: 'pre-line' }}>[{pron.trim()}]</p>}
                {b.translation && <p style={{ fontSize: 14, marginTop: 4, whiteSpace: 'pre-line' }}>{b.translation.trim()}</p>}
                {b.note && <p style={{ fontSize: 12, marginTop: 4 }}>📝 {b.note.trim()}</p>}
                <p style={{ fontSize: 11, color: '#777', marginTop: 4 }}>— {source}</p>
              </li>
            ))}
          </ol>
        </>
      )}
    </div>,
    document.body,
  )
  return { msg, copy, print, portal }
}
