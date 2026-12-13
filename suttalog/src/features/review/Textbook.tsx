// 교재 PDF — 복습 맨 위 '교재 PDF' 카드에서 엶 (화면 본체는 두 앱 공용 shared/TextbookScreen.tsx)
// PDF는 배포할 때 만들어짐 → /suttalog/textbook/ (scripts/textbook/make_textbook.py --app=suttalog)
import { useNavigate } from 'react-router-dom'
import TextbookScreen from '../../shared/TextbookScreen'

function Header({ sub }: { sub: string }) {
  const nav = useNavigate()
  return (
    <div className="flex items-center gap-3 pt-[max(env(safe-area-inset-top),16px)] pb-3 sticky top-0 z-10"
      style={{ backgroundColor: 'var(--color-bg)' }}>
      <button onClick={() => nav('/review')} aria-label="뒤로"
        className="flex items-center justify-center w-11 h-11 rounded-full active:scale-90 transition-transform shrink-0"
        style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
      <div className="flex-1 min-w-0">
        <h1 className="text-lg font-bold truncate">교재 PDF</h1>
        <p className="text-xs truncate" style={{ color: 'var(--color-text-secondary)' }}>{sub}</p>
      </div>
    </div>
  )
}

export default function Textbook() {
  return <TextbookScreen appName="경전으로 배우기" header={sub => <Header sub={sub} />} />
}
