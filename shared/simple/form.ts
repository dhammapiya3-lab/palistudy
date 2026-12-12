// 단순 화면 입력 칸(로그인 등) — 목록 위에 칸을 그리고 커서를 첫 칸에 둠
// 칸 이름은 보이는 글(label)과 같게, 잘못되면 role=alert 글로 알림(낭독기가 바로 읽음)
export type FormField = { name: string; label: string; type?: 'text' | 'password'; auto?: string }
export type FormSpec = {
  fields: FormField[]
  submit: string
  /** 보내기 — 성공하면 null, 실패하면 알려 줄 말 */
  onSubmit: (vals: Record<string, string>) => Promise<string | null>
}

const escA = (s: string) => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!))

/** 칸을 그림(없으면 숨김) — 그렸으면 true(커서는 첫 칸) */
export function drawForm(spec: FormSpec | undefined, focus: boolean): boolean {
  const form = document.getElementById('s-form') as HTMLFormElement | null
  if (!form) return false
  form.onsubmit = null
  if (!spec) { form.hidden = true; form.innerHTML = ''; return false }
  form.hidden = false
  form.innerHTML = spec.fields.map(f =>
    `<label><span>${escA(f.label)}</span><input name="${escA(f.name)}" type="${f.type ?? 'text'}"` +
    `${f.auto ? ` autocomplete="${escA(f.auto)}"` : ''} autocapitalize="none" spellcheck="false" required></label>`).join('') +
    `<p class="s-err" role="alert"></p><button type="submit">${escA(spec.submit)}</button>`
  let busy = false
  form.onsubmit = async e => {
    e.preventDefault()
    if (busy) return
    busy = true
    const err = form.querySelector<HTMLElement>('.s-err')!
    const btn = form.querySelector<HTMLButtonElement>('button')!
    err.textContent = ''
    btn.textContent = `${spec.submit} 중…`
    const vals: Record<string, string> = {}
    form.querySelectorAll<HTMLInputElement>('input').forEach(i => { vals[i.name] = i.value })
    try {
      const msg = await spec.onSubmit(vals)
      if (msg) err.textContent = msg
    } catch {
      err.textContent = '하지 못했습니다. 잠시 뒤 다시 해 주세요.'
    } finally {
      busy = false
      if (btn.isConnected) btn.textContent = spec.submit
    }
  }
  if (focus) form.querySelector('input')?.focus()
  return true
}
