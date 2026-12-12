// 기초 다지기 '경전 독해' 추가 과 12 — MN 131 지복한 하룻밤 게송 (reading.ts의 READING_DATA에 합쳐짐)
// 원문은 VRI 6차 결집본에서 확인: MN 131 Bhaddekarattasutta (M 3.0225~0226, 단락 272)
// 어려운 낱말 뜻은 VRI 주석서(MA Bhaddekarattasuttavaṇṇanā, M 4.0169~0171)를 따름
import type { ReadingLessonData } from './reading'

export const READING_DATA12: Record<string, ReadingLessonData> = {
  bhaddekaratta: {
    title: 'MN 131 지복한 하룻밤 게송',
    source: 'MN 131 지복한 하룻밤 경 — 요약(uddesa) 게송',
    segments: [
      {
        pali: '‘‘bhaddekarattassa vo, bhikkhave, uddesañca vibhaṅgañca desessāmi.',
        wordByWord: [
          { word: 'bhaddekarattassa', meaning: '지복한 하룻밤의 (bhaddekaratta, 남성 단수 소유격 — 주석서: 위빳사나 수행을 갖추어 훌륭한(bhaddaka) 하룻밤)' },
          { word: 'vo', meaning: '그대들에게 (tumha의 짧은 꼴, 복수 여격)' },
          { word: 'bhikkhave', meaning: '비구들이여 (남성 복수 호격)' },
          { word: 'uddesañca', meaning: '요약과 (uddesa, 남성 단수 목적격 + ca — 주석서: 줄거리, 마띠까)' },
          { word: 'vibhaṅgañca', meaning: '분석을 (vibhaṅga, 남성 단수 목적격 + ca — 주석서: 자세한 풀이)' },
          { word: 'desessāmi', meaning: '설하겠다 (deseti의 미래형 1인칭 단수)' },
        ],
        translation: '“비구들이여, 그대들에게 지복한 하룻밤의 요약과 분석을 설하겠다.',
      },
      {
        pali: '‘‘Atītaṃ nānvāgameyya, nappaṭikaṅkhe anāgataṃ;',
        wordByWord: [
          { word: 'Atītaṃ', meaning: '지나간 것을 (atīta, ati + √i의 과거분사, 중성 단수 목적격 — 주석서: 지나간 다섯 무더기 · 움직임 동사라 능동 (목갈라나 문법 5.59))' },
          { word: 'nānvāgameyya', meaning: '뒤따라가지 말아야 한다 (na + anvāgameyya, anvāgacchati의 원망형 3인칭 단수 — 주석서: 갈애와 견해로 뒤쫓지 않아야)' },
          { word: 'nappaṭikaṅkhe', meaning: '바라지 말아야 한다 (na + paṭikaṅkhe, paṭikaṅkhati의 원망형 3인칭 단수 — 주석서: 갈애와 견해로 바라지 않아야)' },
          { word: 'anāgataṃ', meaning: '오지 않은 것을 (an + āgata, 중성 단수 목적격)' },
        ],
        translation: '“지나간 것을 뒤따라가지 말고, 오지 않은 것을 바라지 말라.',
      },
      {
        pali: 'Yadatītaṃ pahīnaṃ taṃ, appattañca anāgataṃ.',
        wordByWord: [
          { word: 'Yadatītaṃ', meaning: '지나간 것은 (yaṃ + atītaṃ, 연성으로 ṃ이 d로 바뀜, 중성 단수 주격)' },
          { word: 'pahīnaṃ', meaning: '버려졌다 (pajahati의 과거분사, 중성 단수 주격 — 주석서: 이미 소멸하여 사라졌다)' },
          { word: 'taṃ', meaning: '그것은 (ta, 중성 단수 주격 — yad와 짝)' },
          { word: 'appattañca', meaning: '그리고 아직 이르지 않았다 (a + patta, 중성 단수 주격 + ca)' },
          { word: 'anāgataṃ', meaning: '오지 않은 것은 (중성 단수 주격)' },
        ],
        translation: '지나간 것은 이미 버려졌고, 오지 않은 것은 아직 이르지 않았다.',
      },
      {
        pali: '‘‘Paccuppannañca yo dhammaṃ, tattha tattha vipassati;',
        wordByWord: [
          { word: 'Paccuppannañca', meaning: '지금 일어난 (paccuppanna, 남성 단수 목적격 + ca — dhammaṃ을 꾸밈)' },
          { word: 'yo', meaning: '~하는 이는 (관계대명사 ya, 남성 단수 주격)' },
          { word: 'dhammaṃ', meaning: '법을 (dhamma, 남성 단수 목적격)' },
          { word: 'tattha tattha', meaning: '바로 그곳 그곳에서 (주석서: 그 법이 일어난 바로 그 자리에서)' },
          { word: 'vipassati', meaning: '꿰뚫어 본다 (vi + √dis, 현재 3인칭 단수 — 주석서: 무상의 관찰 등 일곱 가지 관찰로)' },
        ],
        translation: '지금 일어난 법을 바로 그 자리에서 꿰뚫어 보는 이,',
      },
      {
        pali: 'Asaṃhīraṃ asaṃkuppaṃ, taṃ vidvā manubrūhaye.',
        wordByWord: [
          { word: 'Asaṃhīraṃ', meaning: '끌려가지 않는 (a + saṃhīra, 중성 단수 목적격 — 주석서: 탐욕 등에 끌려가지 않는 위빳사나)' },
          { word: 'asaṃkuppaṃ', meaning: '흔들리지 않는 (a + saṃkuppa, 중성 단수 목적격 — 주석서: 탐욕 등에 흔들리지 않는)' },
          { word: 'taṃ', meaning: '그것을 (ta, 중성 단수 목적격)' },
          { word: 'vidvā', meaning: '지혜로운 이는 (vidvant, 남성 단수 주격 — 주석서: 현명한 비구)' },
          { word: 'manubrūhaye', meaning: '키워 가야 한다 (m + anubrūhaye, 연성으로 m이 끼어듦. anubrūheti의 원망형 3인칭 단수 — 주석서: vaḍḍheyya 늘려야 한다)' },
        ],
        translation: '끌려가지 않고 흔들리지 않는 그것을 지혜로운 이는 키워 가야 한다.',
      },
      {
        pali: '‘‘Ajjeva kiccamātappaṃ, ko jaññā maraṇaṃ suve;',
        wordByWord: [
          { word: 'Ajjeva', meaning: '바로 오늘 (ajja 오늘 + eva 바로)' },
          { word: 'kiccamātappaṃ', meaning: '열성이 해야 할 일이다 (kiccaṃ 해야 할 일 + ātappaṃ 열성, 연성으로 m이 이어짐. 둘 다 중성 단수 주격 — 주석서: 번뇌를 태우는 정진을 바로 오늘 해야 한다)' },
          { word: 'ko', meaning: '누가 (의문대명사 ka, 남성 단수 주격)' },
          { word: 'jaññā', meaning: '알겠는가 (jānāti의 원망형 3인칭 단수)' },
          { word: 'maraṇaṃ', meaning: '죽음을 (maraṇa, 중성 단수 목적격)' },
          { word: 'suve', meaning: '내일 (부사 — 주석서는 sve)' },
        ],
        translation: '바로 오늘 열성을 다해야 하리. 내일 죽을지 누가 알겠는가?',
      },
      {
        pali: 'Na hi no saṅgaraṃ tena, mahāsenena maccunā.',
        wordByWord: [
          { word: 'Na hi', meaning: '~이 없기 때문이다 (na 아님 + hi 왜냐하면)' },
          { word: 'no', meaning: '우리에게 (amha의 짧은 꼴, 복수 여격)' },
          { word: 'saṅgaraṃ', meaning: '미루자는 약속 (saṅgara, 남성 단수 주격 — 주석서가 saṅgaro natthi로 풀어, atthi가 빠진 문장의 주어로 봄. 친분·뇌물·군대로 죽음을 미루는 약속)' },
          { word: 'tena', meaning: '그 (ta, 남성 단수 도구격 — maccunā를 꾸밈)' },
          { word: 'mahāsenena', meaning: '큰 군대를 거느린 (mahā 큰 + senā 군대, 소유 복합어, 남성 단수 도구격 — 주석서: 불·독·칼 등 많은 죽음의 원인이 그의 군대)' },
          { word: 'maccunā', meaning: '죽음의 신과 (maccu, -u 어간 남성 단수 도구격 — ‘~와 함께’)' },
        ],
        translation: '큰 군대를 거느린 저 죽음의 신과 우리 사이에 미루자는 약속은 없으니.',
      },
      {
        pali: '‘‘Evaṃ vihāriṃ ātāpiṃ, ahorattamatanditaṃ;',
        wordByWord: [
          { word: 'Evaṃ', meaning: '이와 같이' },
          { word: 'vihāriṃ', meaning: '머무는 이를 (vihārin, -in 어간 남성 단수 목적격)' },
          { word: 'ātāpiṃ', meaning: '열성적인 이를 (ātāpin, -in 어간 남성 단수 목적격)' },
          { word: 'ahorattamatanditaṃ', meaning: '밤낮으로 게으르지 않은 이를 (ahorattaṃ 밤낮으로, 때의 목적격 + atanditaṃ 게으르지 않은, 연성으로 m이 이어짐. 남성 단수 목적격 — 주석서: 게으르지 않고 힘써 일어서는)' },
        ],
        translation: '이와 같이 머물며 밤낮으로 게으르지 않고 열성적인 이를',
      },
      {
        pali: 'Taṃ ve bhaddekarattoti, santo ācikkhate muni’’.',
        wordByWord: [
          { word: 'Taṃ', meaning: '그를 (ta, 남성 단수 목적격)' },
          { word: 've', meaning: '참으로 (강조하는 말)' },
          { word: 'bhaddekarattoti', meaning: '‘지복한 하룻밤을 지내는 이’라고 (bhadda 훌륭한 + eka 하나 + ratta 밤, 소유 복합어 남성 단수 주격 + iti 인용 — 주석서: 이렇게 닦으므로 훌륭한 하룻밤이 있는 이)' },
          { word: 'santo', meaning: '고요한 (santa, 남성 단수 주격 — muni를 꾸밈. 주석서: 탐욕 등이 가라앉아 고요한)' },
          { word: 'ācikkhate', meaning: '일컫는다 (ācikkhati의 현재 3인칭 단수, 반조태 어미 -te)' },
          { word: 'muni', meaning: '성자께서 (muni, -i 어간 남성 단수 주격 — 주석서: 붓다 성자)' },
        ],
        translation: '고요한 성자께서는 그를 ‘지복한 하룻밤을 지내는 이’라고 일컬으신다.”',
      },
    ],
  },
}
