// 교재 PDF 받기 화면 맨 위 '원문 각주판으로 받기' 한 줄 — 기록·폴더 주소는 textbook-orig.ts

export default function OrigToggle({ on, onChange }: { on: boolean; onChange: (on: boolean) => void }) {
  return (
    <label className="flex items-start gap-3 rounded-2xl px-4 py-3 mb-4 cursor-pointer"
      style={{ backgroundColor: 'var(--color-surface)', border: `${on ? 2.5 : 1.5}px solid ${on ? 'var(--color-accent)' : 'var(--color-border)'}` }}>
      <input type="checkbox" checked={on} onChange={e => onChange(e.target.checked)}
        className="mt-1 shrink-0" style={{ width: 22, height: 22, accentColor: 'var(--color-accent)' }} />
      <span className="min-w-0" style={{ wordBreak: 'keep-all' }}>
        <span className="block font-bold text-sm">해설 빠알리 원문을 각주로 넣은 판으로 받기</span>
        <span className="block text-xs mt-0.5" style={{ color: 'var(--color-text-secondary)' }}>
          ‘뜻 깊이 이해하기’ 해설의 주석서 원문을 쪽 아래 각주로 넣어요. 쪽수가 조금 늘어요.
        </span>
      </span>
    </label>
  )
}
