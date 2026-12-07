// 학습 데이터 내보내기·가져오기, 자주 묻는 질문 (설정 화면에서 씀)
import { isSecretStorageKey } from '../../utils/memo-github'
import { localDateStr } from '../../utils/local-date'

// 학습 데이터 내보내기 — 이 앱(suttalog-) 데이터만, GitHub 토큰 같은 비밀 값은 제외
export function exportData() {
  const data: Record<string, string> = {}
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)
    if (key?.startsWith('suttalog-') && !isSecretStorageKey(key)) {
      data[key] = localStorage.getItem(key) || ''
    }
  }
  const json = JSON.stringify(data, null, 2)
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `suttalog-backup-${localDateStr()}.json`
  a.click()
  URL.revokeObjectURL(url)
}

// 학습 데이터 가져오기
export function importData(file: File) {
  const reader = new FileReader()
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target?.result as string)
      let count = 0
      for (const [key, value] of Object.entries(data)) {
        if (key.startsWith('suttalog-') && !isSecretStorageKey(key) && typeof value === 'string') {
          localStorage.setItem(key, value)
          count++
        }
      }
      alert(`${count}개 항목을 가져왔습니다. 화면을 새로 불러옵니다.`)
      window.location.reload()
    } catch {
      alert('파일 형식이 올바르지 않습니다. 이 앱에서 내보낸 백업 파일(.json)인지 확인해 주세요.')
    }
  }
  reader.readAsText(file)
}

export const HELP = [
  { q: '어떻게 공부하나요?', a: '홈의 주황색 카드를 누르면 지금 배울 경전이 열립니다. 단어 → 퀴즈 → 경전 구절 순서로 한 단계씩 넘어가요. 학습맵에서 원하는 과를 골라도 됩니다.' },
  { q: '중간에 그만둬도 되나요?', a: '네. 진도는 자동으로 저장되어 다음에 그 자리부터 이어집니다.' },
  { q: '발음이 안 들려요', a: '설정의 ‘발음 소리’가 켜져 있는지, 기기 소리가 켜져 있는지 확인해 주세요. 기기에 따라 음성 엔진이 없으면 소리가 나지 않을 수 있습니다.' },
  { q: '글자가 작아요', a: '설정의 ‘한글 글자 크기’로 한국어 뜻·해설 글자를, ‘빠알리 글자 크기’로 빠알리 글자를 따로 키울 수 있어요.' },
  { q: '메모는 어떻게 남기나요?', a: '학습 화면 오른쪽 아래 ✏️(내 메모) 단추를 누르면 그 단계에 메모를 남길 수 있어요. 남긴 메모는 설정 → 피드백 메모에서 모아 봅니다.' },
  { q: '배운 낱말을 다시 보려면?', a: '복습 탭 맨 위 ‘오늘 복습할 낱말’을 누르면 몇 분 안에 뜻 고르기·듣고 고르기로 복습할 수 있어요. 틀린 문제가 먼저 나와요.' },
  { q: '다른 기기로 옮기려면?', a: '설정의 ‘클라우드 동기화’에서 구글이나 법보시 도서관 아이디로 로그인하면 진도와 내 서재가 저절로 이어집니다. 로그인 없이 옮기려면 설정의 ‘학습 데이터 내보내기’로 파일을 저장한 뒤 새 기기에서 ‘학습 데이터 가져오기’로 불러오세요.' },
]
