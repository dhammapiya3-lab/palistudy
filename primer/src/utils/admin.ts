// 피드백 메모 관리자 — 관리자 암호를 한 번 넣은 기기만 모든 메모를 보고 검토 상태를 바꿀 수 있음
// 두 앱이 같은 주소(palistudy.dhammadana.kr)라 이 기기 표시는 두 앱이 함께 씀
// 저장소(Supabase)가 암호를 직접 확인하므로, 암호를 모르면 다른 사람의 메모를 읽을 수 없음
// 관리자 기기 등록: 관리자 링크(…?admin=암호)를 한 번 열면 이 기기가 관리자로 기억됨 — 암호를 외울 필요 없음
import { getAdminCode, rpc, setAdminCode } from './memo-store'
import { keepAdminCode, restoreAdminCode } from '../shared/admin-keep'

const KEY = 'palistudy-memo-admin'

export function isAdmin(): boolean {
  try { return localStorage.getItem(KEY) === 'yes' && !!getAdminCode() } catch { return false }
}

/** 암호가 맞으면(저장소가 직접 확인) 이 기기를 관리자로 */
export async function unlockAdmin(code: string): Promise<boolean> {
  const c = code.trim()
  if (!c) return false
  let ok = false
  try { ok = await rpc<boolean>('memo_is_admin', { p_admin_code: c }) === true } catch { return false }
  if (!ok) return false
  try { localStorage.setItem(KEY, 'yes') } catch { /* 무시 */ }
  setAdminCode(c)
  keepAdminCode(c) // 업데이트 뒤에도 남도록 쿠키·IndexedDB에도 적어 둠
  return true
}

/** 주소에 ?admin=암호 가 붙어 오면 이 기기를 관리자로 등록하고, 주소에서는 바로 지움 */
export function adminFromUrl(): void {
  // 먼저: 예전에 등록한 기기인데 localStorage만 비었으면 보관해 둔 곳에서 되살림
  restoreAdminCode(isAdmin() ? getAdminCode() : '', code => {
    try { localStorage.setItem(KEY, 'yes') } catch { /* 무시 */ }
    setAdminCode(code)
  })
  try {
    const u = new URL(window.location.href)
    const code = u.searchParams.get('admin')
    if (!code) return
    u.searchParams.delete('admin')
    window.history.replaceState(window.history.state, '', u.pathname + u.search + u.hash)
    void unlockAdmin(code).then(ok => {
      window.alert(ok ? '이 기기를 피드백 메모 관리자 기기로 등록했어요.\n이제 모든 메모를 볼 수 있어요.' : '관리자 링크가 맞지 않아요.')
    })
  } catch { /* 무시 */ }
}

export function lockAdmin() {
  try { localStorage.removeItem(KEY) } catch { /* 무시 */ }
  setAdminCode(null)
  keepAdminCode(null) // 보관해 둔 곳에서도 지움
}
