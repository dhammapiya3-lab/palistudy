// 내 서재 — 복사·PDF로 저장(2026-12-08 운영자 요청). 두 앱 공용.
// 위쪽 '전체 복사·PDF로 저장'은 지금 보이는 글 모두, 카드의 '복사·PDF'는 그 글 하나.
// PDF는 인쇄 창(window.print)을 씀: 인쇄하는 동안만 앱 화면(#root)을 숨기고 인쇄용 글만 찍음 → 맨 뒤 빈 면 없음
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import type { Bookmark } from './library-store'
import { printWithTitle } from './print-title'

type Item = { b: Bookmark; pron: string; source: string }

type Pair = { pali: string; ko: string; pron: string }
const paras = (s: string) => s.trim().split(/\n\s*\n/).map(x => x.trim()).filter(Boolean)
const rows = (s: string) => s.trim().split('\n').map(x => x.trim()).filter(Boolean)

/** 빠알리어 문장과 한국어 문장을 짝지음(독송문 외우기처럼 번갈아 보이게).
 *  빈 줄로 나뉜 문단 수가 같으면 문단끼리, 아니면 줄 수가 같으면 줄끼리, 둘 다 아니면 통째로 한 짝 */
export function pairsOf(pali: string, ko: string, pron: string): Pair[] {
  const one = (): Pair[] => [{ pali: pali.trim(), ko: ko.trim(), pron: paras(pali).length > 1 ? '' : pron.trim() }]
  if (!ko.trim()) return one()
  for (const split of [paras, rows]) {
    const ps = split(pali), ks = split(ko)
    // 여러 짝일 때는 독송문 외우기 전체 보기처럼 빠알리어·뜻만(발음은 빼서 읽기 쉽게)
    if (ps.length > 1 && ps.length === ks.length) return ps.map((p, i) => ({ pali: p, ko: ks[i], pron: '' }))
  }
  return one()
}

/** 복사할 글: (빠알리어 → [발음] → 뜻)을 짝마다 번갈아 → 메모 → 출처, 글 사이는 빈 줄 두 개 */
export const exportText = (items: Item[]) => items.map(({ b, pron, source }) =>
  [pairsOf(b.pali, b.translation || '', pron).map(p => [p.pali, p.pron && `[${p.pron}]`, p.ko].filter(Boolean).join('\n')).join('\n\n'),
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
@page{margin:16mm 14mm}
@media print{body.lib-printing #root{display:none!important}body.lib-printing .lib-print{display:block!important}
html,body.lib-printing{background:#fff!important;min-height:0!important;height:auto!important;overflow:visible!important}
body.lib-printing{padding:0!important;margin:0!important}}`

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
          <h1 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 8px', breakAfter: 'avoid' }}>{printing.title}</h1>
          <ol style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {printing.items.map(({ b, pron, source }, i) => (
              // 글 전체가 아니라 짝(빠알리어+뜻)마다 쪽이 갈리지 않게 함 → 긴 글이 다음 쪽으로 통째로 밀려 첫 쪽이 비는 일 없음
              <li key={b.id} style={{ padding: '10px 0', borderTop: i ? '1px solid #ccc' : 'none' }}>
                {pairsOf(b.pali, b.translation || '', pron).map((p, j) => (
                  <div key={j} style={{ breakInside: 'avoid', marginTop: j ? 10 : 0 }}>
                    <p lang="pi" style={{ fontFamily: 'var(--font-pali)', fontWeight: 600, fontSize: 16, whiteSpace: 'pre-line', lineHeight: 1.6, margin: 0 }}>{p.pali}</p>
                    {p.pron && <p style={{ fontSize: 12, color: '#555', whiteSpace: 'pre-line', margin: '2px 0 0' }}>[{p.pron}]</p>}
                    {p.ko && <p style={{ fontSize: 14, whiteSpace: 'pre-line', lineHeight: 1.6, margin: '2px 0 0' }}>{p.ko}</p>}
                  </div>
                ))}
                {b.note && <p style={{ fontSize: 12, margin: '6px 0 0', breakInside: 'avoid' }}>📝 {b.note.trim()}</p>}
                <p style={{ fontSize: 11, color: '#777', margin: '4px 0 0', breakBefore: 'avoid' }}>— {source}</p>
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
