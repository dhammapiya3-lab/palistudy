// 교재 PDF — 복습 > 교재 PDF (화면 본체는 두 앱 공용 shared/TextbookScreen.tsx)
import SubHeader from './SubHeader'
import TextbookScreen from '../../shared/TextbookScreen'

export default function Textbook() {
  return <TextbookScreen appName="빠알리 프라이머" header={sub => <SubHeader title="교재 PDF" sub={sub} />} />
}
