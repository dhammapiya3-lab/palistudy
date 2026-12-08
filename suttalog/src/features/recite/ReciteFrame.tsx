// 독송문 외우기 화면 틀 — 위에 닫기(✕)·제목·(있으면) 오른쪽 단추. 책갈피 단추·열 수 없을 때 화면도 여기
import type { ReactNode } from 'react'

export default function Frame({ title, onClose, right, children }: { title: string; onClose: () => void; right?: ReactNode; children: ReactNode }) {
  return (
    <div className="min-h-dvh" style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}>
      <div className="no-print flex items-center gap-2 px-3 pt-3 pb-2 max-w-lg mx-auto">
        <button onClick={onClose} aria-label="외우기 닫기" className="w-11 h-11 flex items-center justify-center rounded-full text-xl">✕</button>
        <h1 className="text-sm font-semibold flex-1 truncate">{title}</h1>
        {right}
      </div>
      {children}
    </div>
  )
}

/** 열 수 없는 과이거나 불러오지 못했을 때 */
export function ReciteInvalid({ error, onBack }: { error: boolean; onBack: () => void }) {
  return (
    <Frame title="독송문 외우기" onClose={onBack}>
      <div className="text-center pt-20 px-6">
        <p className="text-lg font-bold mb-2">{error ? '불러오지 못했어요' : '외우기를 할 수 없는 과예요'}</p>
        <p className="text-sm mb-6" style={{ color: 'var(--color-text-secondary)' }}>
          {error ? '인터넷 연결을 확인한 뒤 다시 열어 주세요.' : '독송문 과(나모땃사·삼귀의·오계·팔계·삼보공덕·자애경·축복경·보배경)에서 쓸 수 있어요.'}
        </p>
        <button onClick={onBack} className="px-6 py-3 rounded-xl text-white font-bold"
          style={{ background: 'var(--color-primary-gradient)' }}>복습 탭으로</button>
      </div>
    </Frame>
  )
}

/** 내 서재 책갈피 단추 */
export function MarkButton({ marked, onClick, label = '책갈피' }: { marked: boolean; onClick: () => void; label?: string }) {
  return (
    <button onClick={onClick} aria-pressed={marked} aria-label={marked ? '책갈피 빼기' : `내 서재에 ${label}`}
      className="shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold"
      style={marked
        ? { backgroundColor: 'var(--color-accent)', color: '#fff' }
        : { border: '1px solid var(--color-border)', color: 'var(--color-text-secondary)', backgroundColor: 'var(--color-surface)' }}>
      {marked ? '🔖 저장됨' : `🔖 ${label}`}
    </button>
  )
}
