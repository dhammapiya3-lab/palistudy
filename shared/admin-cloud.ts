// 관리자 기기 등록을 로그인한 계정에도 저장 — 두 앱 공용
// 운영자 요청(2026-12-13): 기기 기록이 통째로 지워져도(앱 다시 설치 등) 로그인만 하면 관리자로 돌아오게.
// 계정 기록의 memoAdmin 칸에 {code: 관리자 암호 또는 '', at: 바꾼 시각}을 둠.
//   · 관리자 링크로 등록 → {code, at: 지금}  → 같은 계정으로 로그인한 내 기기들이 관리자가 됨
//   · '끄기'            → {code: '', at: 지금} → 내 기기들 모두 관리자 해제
//   · 더 나중에 바꾼 쪽을 따름. 암호는 저장소(Supabase)에 다시 확인한 뒤에만 씀.

const REC_KEY = 'palistudy-memo-admin-rec' // 이 기기가 아는 마지막 변경 (JSON)
/** 계정 기록(클라우드)에 관리자 등록을 담는 칸 이름 */
export const ADMIN_FIELD = 'memoAdmin'

interface Rec { code: string; at: number }

function parse(raw: unknown): Rec | null {
  let v: unknown = raw
  if (typeof raw === 'string') { try { v = JSON.parse(raw) } catch { return null } }
  if (!v || typeof v !== 'object') return null
  const r = v as Partial<Rec>
  if (typeof r.code !== 'string' || typeof r.at !== 'number' || r.code.length > 200) return null
  return { code: r.code, at: r.at }
}

function readRec(): Rec | null {
  try { return parse(localStorage.getItem(REC_KEY)) } catch { return null }
}
function writeRec(r: Rec): void {
  try { localStorage.setItem(REC_KEY, JSON.stringify(r)) } catch { /* 무시 */ }
}

/** 이 기기에서 직접 등록하거나 끈 때 부름 (null = 끔) */
export function noteAdminChange(code: string | null): void {
  writeRec({ code: code || '', at: Date.now() })
}

/** 이 기기의 기록 — 이번 기능 전에 등록한 기기는 시각 0으로 (나중의 '끄기'를 이기지 않게) */
function localRec(current: string): Rec {
  return readRec() || { code: current, at: current ? 0 : -1 }
}

/** 클라우드에 올릴 값 ('' 이면 올릴 것 없음) */
export function adminForCloud(current: string): string {
  let r = localRec(current)
  if (pending && pending.at > r.at) r = pending // 계정의 더 나중 값을 아직 확인 중이면 그 값을 덮어쓰지 않게
  return r.at < 0 ? '' : JSON.stringify(r)
}

/** 계정에서 받아 확인 중인 값 (확인이 끝나기 전에 올리기가 먼저 일어날 때를 대비) */
let pending: Rec | null = null

interface Apply {
  current: string                          // 지금 이 기기의 관리자 암호 ('' = 관리자 아님)
  verify: (code: string) => Promise<boolean> // 저장소에 암호 확인
  on: (code: string) => void               // 이 기기를 관리자로
  off: () => void                          // 이 기기 관리자 해제
}

/** 클라우드에서 받은 값이 더 나중 것이면 이 기기에 반영 */
export async function mergeAdminFromCloud(raw: unknown, a: Apply): Promise<void> {
  const cloud = parse(raw)
  if (!cloud) return
  const local = localRec(a.current)
  if (cloud.at <= local.at) return
  pending = cloud
  try { await apply(cloud, a) } finally { if (pending === cloud) pending = null }
}

async function apply(cloud: Rec, a: Apply): Promise<void> {
  if (cloud.code) {
    if (cloud.code !== a.current) {
      let ok = false
      try { ok = await a.verify(cloud.code) } catch { return }
      if (!ok) return // 바뀐 예전 암호 등 — 따르지 않음
      a.on(cloud.code)
    }
  } else if (a.current) {
    a.off()
  }
  writeRec(cloud)
  try { window.dispatchEvent(new Event('palistudy-admin-restored')) } catch { /* 무시 */ }
}
