// 법보시 도서관 아이디로 로그인하는 칸 (두 앱 설정 화면이 함께 씀)
// 누르면 아이디·비밀번호 칸이 펼쳐짐. 회원 가입·찾기는 도서관 화면으로 보냄.
import { useState } from 'react'
import { LIBRARY_SIGNUP_URL } from './library-account'

export default function LibraryLogin({ onLogin }: { onLogin: (id: string, pw: string) => Promise<string | null> }) {
  const [open, setOpen] = useState(false)
  const [id, setId] = useState('')
  const [pw, setPw] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')

  const box = { backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }
  const field = 'w-full px-3 py-3 rounded-xl text-base outline-none'
  const fieldStyle = { backgroundColor: 'var(--color-bg)', border: '1px solid var(--color-border)', color: 'var(--color-text)' }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (busy) return
    setBusy(true); setErr('')
    try {
      const msg = await onLogin(id, pw)
      if (msg) setErr(msg)
      else { setPw(''); setOpen(false) }
    } catch {
      setErr('로그인하지 못했어요. 다시 해 주세요.')
    } finally { setBusy(false) }
  }

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className="w-full flex items-center gap-3 p-4 rounded-2xl text-left active:scale-[0.99] transition-transform" style={box}>
        <span aria-hidden="true">📚</span>
        <span className="flex-1 min-w-0">
          <span className="block font-semibold text-sm" style={{ color: 'var(--color-text)' }}>법보시 도서관 아이디로 로그인</span>
          <span className="block text-xs mt-0.5" style={{ color: 'var(--color-text-secondary)' }}>구글 계정이 없어도 됩니다 · 도서관과 같은 아이디</span>
        </span>
        <span aria-hidden="true" style={{ color: 'var(--color-text-tertiary)' }}>›</span>
      </button>
    )
  }

  return (
    <form onSubmit={submit} className="p-4 rounded-2xl space-y-3" style={box}>
      <p className="font-semibold text-sm" style={{ color: 'var(--color-text)' }}>📚 법보시 도서관 아이디로 로그인</p>
      <label className="block">
        <span className="block text-xs mb-1" style={{ color: 'var(--color-text-secondary)' }}>아이디</span>
        <input className={field} style={fieldStyle} value={id} onChange={e => setId(e.target.value)}
          autoComplete="username" autoCapitalize="none" spellCheck={false} required />
      </label>
      <label className="block">
        <span className="block text-xs mb-1" style={{ color: 'var(--color-text-secondary)' }}>비밀번호</span>
        <input className={field} style={fieldStyle} type="password" value={pw} onChange={e => setPw(e.target.value)}
          autoComplete="current-password" required />
      </label>
      {err && <p role="alert" className="text-xs" style={{ color: 'var(--color-danger, #c0392b)' }}>{err}</p>}
      <div className="flex gap-2">
        <button type="button" onClick={() => { setOpen(false); setErr('') }} className="py-3 px-4 rounded-xl text-sm font-medium"
          style={{ border: '1px solid var(--color-border)', color: 'var(--color-text-secondary)' }}>닫기</button>
        <button type="submit" disabled={busy} className="flex-1 py-3 rounded-xl text-sm font-bold active:scale-95 transition-transform"
          style={{ backgroundColor: 'var(--color-accent)', color: '#fff', opacity: busy ? 0.6 : 1 }}>
          {busy ? '⏳ 로그인 중…' : '로그인'}
        </button>
      </div>
      <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
        아이디가 없으면{' '}
        <a href={LIBRARY_SIGNUP_URL} target="_blank" rel="noopener" className="underline font-semibold" style={{ color: 'var(--color-accent)' }}>법보시 도서관에서 회원 가입 ↗</a>
        {' '}(아이디·비밀번호만 있으면 됩니다). 아이디·비밀번호를 잊었으면 같은 곳의 '아이디·비밀번호 찾기'를 쓰세요.
      </p>
    </form>
  )
}
