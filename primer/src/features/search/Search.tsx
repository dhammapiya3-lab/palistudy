// 찾기 화면 — 공용 화면(shared/search)에 이 앱의 소리·이동을 넘김
import { useLocation, useNavigate } from 'react-router-dom'
import SearchPage from '../../shared/search/SearchPage'
import { speakPali } from '../../utils/pali-tts'

export default function Search() {
  const nav = useNavigate()
  // 낱말 카드의 '나오는 곳 보기'에서 오면 ?q=낱말
  const q = new URLSearchParams(useLocation().search).get('q') || ''
  return <SearchPage app="primer" goInApp={path => nav(path)} onBack={() => (window.history.length > 1 ? nav(-1) : nav('/'))} onSpeak={t => speakPali(t)} initialQuery={q} />
}
