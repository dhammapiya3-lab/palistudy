// 기초 다지기 '격변화' 추가 과 5 — 형용사 일치 (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
// 예문은 모두 VRI 6차 결집본에서 확인: SN 56.11, Dhp 1, Dhp 277, Khp 5
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_DECL5: Record<string, GrammarLessonData> = {
  agreement: {
    title: '형용사 일치 (ariyo maggo, majjhimā paṭipadā)',
    source: 'Saṃyutta Nikāya 56.11 초전법륜경 (SN 56.11)',
    verse: 'Ayaṃ kho sā, bhikkhave, majjhimā paṭipadā tathāgatena abhisambuddhā',
    verseKo: '비구들이여, 이것이 여래가 완전하게 깨달은 그 중도이다',
    explanation: [
      { title: '꾸미는 말은 이름씨를 따라간다', content: '형용사·지시대명사·분사는 꾸미는 이름씨와\n성(남성·여성·중성)·수(단수·복수)·격을 똑같이 맞춥니다.\n\npaṭipadā (길, 여성 주격 단수)를 꾸미는 말:\nsā = 그 (여성 주격 단수)\nmajjhimā = 가운데인 (여성 주격 단수)\nabhisambuddhā = 완전하게 깨달은 (과거분사, 여성 주격 단수)\n\n네 낱말이 모두 -ā로 끝나 한 덩어리임을 알 수 있어요.' },
      { title: '같은 형용사, 세 가지 성', content: 'majjhima (가운데인)\n남성: majjhimo (남성 이름씨를 꾸밀 때)\n여성: majjhimā (majjhimā paṭipadā 가운데 길, 중도)\n중성: majjhimaṃ (중성 이름씨를 꾸밀 때)\n\nSN 56.11에서 남성의 예:\nAyameva ariyo aṭṭhaṅgiko maggo\n= 바로 이 성스러운 여덟 요소로 된 길\nayaṃ · ariyo · aṭṭhaṅgiko가 모두 maggo(남성 주격 단수)에 맞춰졌어요.' },
      { title: '끝 모양이 달라도 격은 같다', content: '어간이 다르면 끝 모양은 달라도 격은 같습니다.\n\nDhp 1: Manasā ce paduṭṭhena\nmanasā = 마음으로 (-as 어간 mano의 도구격)\npaduṭṭhena = 더럽혀진 (-a 어간 과거분사의 도구격)\n\n복수도 마찬가지예요.\nDhp 277: Sabbe saṅkhārā aniccā\n= 모든 형성된 것들은 무상하다 (모두 남성 주격 복수)' },
    ],
    table: {
      headers: ['성·수', '꾸미는 말 + 이름씨', '뜻'],
      rows: [
        ['남성 단수', 'ariyo aṭṭhaṅgiko maggo', '성스러운 여덟 요소로 된 길 (SN 56.11)'],
        ['여성 단수', 'sā majjhimā paṭipadā', '그 가운데 길 (SN 56.11)'],
        ['중성 단수', 'etaṃ maṅgalaṃ uttamaṃ', '이것이 으뜸가는 축복 (축복경: maṅgalamuttamaṃ)'],
        ['남성 복수', 'sabbe saṅkhārā aniccā', '모든 형성된 것들은 무상하다 (Dhp 277)'],
      ],
      paliCols: [1],
    },
    check: [
      { q: 'majjhimā paṭipadā 에서 majjhimā 가 -ā 로 끝나는 까닭은?', options: ['paṭipadā가 여성 주격 단수라서', '복수라서', '도구격이라서'], answer: 0,
        explain: '꾸미는 말은 이름씨의 성·수·격을 따라가요. paṭipadā가 여성 주격 단수입니다.' },
      { q: 'maggo(남성 주격 단수)를 꾸미는 꼴로 맞는 것은?', options: ['ariyā', 'ariyo', 'ariyaṃ'], answer: 1,
        explain: '남성 -a 어간 주격 단수는 -o: ariyo aṭṭhaṅgiko maggo.' },
      { q: 'manasā paduṭṭhena 는 끝 모양이 다른데 함께 묶이는 까닭은?', options: ['둘 다 도구격 단수라서', '둘 다 주격이라서', '복합어라서'], answer: 0,
        explain: 'mano는 -as 어간이라 도구격이 manasā. 어간이 달라도 격은 같아요.' },
    ],
  },
}
