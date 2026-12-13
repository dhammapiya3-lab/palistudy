// 단순 화면 입력 칸(로그인·찾기) — 목록 위에 칸을 그리고 커서를 첫 칸에 둠
// 칸 이름은 보이는 글(label)과 같게, 잘못되면 role=alert 글로 알림(낭독기가 바로 읽음)
// 찾기 칸(id가 있는 칸)은 다시 그려도 칸을 새로 만들지 않음 — 쓰는 중에 결과 목록만 바뀌고 커서·글자가 그대로
export type FormField = { name: string; label: string; type?: 'text' | 'password' | 'search'; auto?: string; value?: string }
export type FormSpec = {
  fields: FormField[]
  /** 보내기 단추 글 — 없으면 단추 없이(찾기: 쓰는 대로 찾음) */
  submit?: string
  /** 보내기(Enter) — 성공하면 null, 실패하면 알려 줄 말 */
  onSubmit: (vals: Record<string, string>) => Promise<string | null>
  /** 같은 칸 표시 — 같으면 다시 그릴 때 칸을 그대로 둠 */
  id?: string
  /** 칸 아래 안내 글(role=status — 바뀌면 낭독기가 읽음) */
  status?: string
  /** 글을 쓸 때마다 */
  onInput?: (vals: Record<string, string>) => void
  /** 칸에서 ↓ 키 */
  onDown?: () => void
  /** 처음 그릴 때 커서를 칸에 두지 않음(결과 목록으로 돌아올 때) */
  noFocus?: boolean
}

const escA = (s: string) => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!))

function values(form: HTMLFormElement): Record<string, string> {
  const vals: Record<string, string> = {}
  form.querySelectorAll<HTMLInputElement>('input').forEach(i => { vals[i.name] = i.value })
  return vals
}

/** 칸을 그림(없으면 숨김) — 그렸으면 true(새로 그린 칸이면 커서는 첫 칸) */
export function drawForm(spec: FormSpec | undefined, focus: boolean): boolean {
  const form = document.getElementById('s-form') as HTMLFormElement | null
  if (!form) return false
  if (spec?.id && form.dataset.fid === spec.id && !form.hidden) {
    // 같은 찾기 칸 — 안내 글만 바꿈
    const st = form.querySelector<HTMLElement>('.s-status')
    if (st && st.textContent !== (spec.status ?? '')) st.textContent = spec.status ?? ''
    return true
  }
  form.onsubmit = null
  form.dataset.fid = spec?.id ?? ''
  if (!spec) { form.hidden = true; form.innerHTML = ''; return false }
  form.hidden = false
  form.innerHTML = spec.fields.map(f =>
    `<label><span>${escA(f.label)}</span><input name="${escA(f.name)}" type="${f.type ?? 'text'}"` +
    `${f.value ? ` value="${escA(f.value)}"` : ''}${f.auto ? ` autocomplete="${escA(f.auto)}"` : ''}` +
    ` autocapitalize="none" spellcheck="false"${f.type === 'search' ? ' autocomplete="off"' : ' required'}></label>`).join('') +
    (spec.status !== undefined ? `<p class="s-status" role="status" aria-live="polite">${escA(spec.status)}</p>` : '') +
    `<p class="s-err" role="alert"></p>${spec.submit ? `<button type="submit">${escA(spec.submit)}</button>` : ''}`
  let busy = false
  form.onsubmit = async e => {
    e.preventDefault()
    if (busy) return
    busy = true
    const err = form.querySelector<HTMLElement>('.s-err')!
    const btn = form.querySelector<HTMLButtonElement>('button')
    err.textContent = ''
    if (btn && spec.submit) btn.textContent = `${spec.submit} 중…`
    try {
      const msg = await spec.onSubmit(values(form))
      if (msg) err.textContent = msg
    } catch {
      err.textContent = '하지 못했습니다. 잠시 뒤 다시 해 주세요.'
    } finally {
      busy = false
      if (btn?.isConnected && spec.submit) btn.textContent = spec.submit
    }
  }
  const first = form.querySelector('input')
  if (spec.onInput) first?.addEventListener('input', () => spec.onInput!(values(form)))
  if (spec.onDown) {
    first?.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' && !e.altKey && !e.ctrlKey && !e.metaKey) { e.preventDefault(); spec.onDown!() }
    })
  }
  if (focus && !spec.noFocus) first?.focus()
  return true
}
