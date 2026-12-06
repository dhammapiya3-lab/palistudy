// 메모 창 아래 — 관리자 기기에서만 '관리자 모드' 띠와 끄기 버튼을 보여 줌
// 일반 사용자에게는 아무것도 보이지 않음 — 관리자 기기 등록은 관리자 링크(…?admin=암호)로만 함
import { lockAdmin } from '../../utils/admin'

export default function AdminUnlock({ admin, onChange }: { admin: boolean; onChange: (v: boolean) => void }) {
  if (!admin) return null
  return (
    <div className="px-4 py-2 border-t border-neutral-200 dark:border-neutral-700 flex items-center justify-between text-xs text-neutral-500">
      <span>🛠️ 관리자 모드 — 모든 메모와 검토 상태를 볼 수 있어요</span>
      <button onClick={() => { lockAdmin(); onChange(false) }} className="underline">끄기</button>
    </div>
  )
}
