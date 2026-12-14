// 기초 다지기 '경전 독해' 추가 과 9 — DN 16 부처님의 마지막 말씀과 삭까의 게송 (reading.ts의 READING_DATA에 합쳐짐)
// 원문은 VRI 6차 결집본에서 확인: DN 16 Mahāparinibbānasutta, 여래의 마지막 말씀 (M 2.0127, 단락 218), 반열반 이야기 (M 2.0129, 단락 221)
import type { ReadingLessonData } from './reading'

export const READING_DATA10: Record<string, ReadingLessonData> = {
  'last-words': {
    title: 'DN 16 부처님의 마지막 말씀',
    source: 'DN 16 대반열반경 — 여래의 마지막 말씀, 반열반 이야기',
    segments: [
      {
        pali: 'Atha kho bhagavā bhikkhū āmantesi – ‘‘handa dāni, bhikkhave, āmantayāmi vo, vayadhammā saṅkhārā appamādena sampādethā’’ti.',
        wordByWord: [
          { word: 'Atha kho', meaning: '그때, 그러자 (이야기를 이어 가는 말)' },
          { word: 'bhagavā', meaning: '세존께서 (남성 단수 주격)' },
          { word: 'bhikkhū', meaning: '비구들을 (bhikkhu, 남성 복수 목적격)' },
          { word: 'āmantesi', meaning: '부르셨다, 말씀하셨다 (āmanteti의 과거형 3인칭 단수)' },
          { word: 'handa', meaning: '자, 이제 (마음을 모으게 하는 말)' },
          { word: 'dāni', meaning: '이제, 지금 (idāni의 줄인 꼴)' },
          { word: 'bhikkhave', meaning: '비구들이여 (남성 복수 호격)' },
          { word: 'āmantayāmi', meaning: '내가 말한다, 일러 준다 (āmanteti의 현재 1인칭 단수)' },
          { word: 'vo', meaning: '그대들에게 (tumha의 짧은 꼴, 복수 여격)' },
          { word: 'vayadhammā', meaning: '사라지기 마련인 (vaya 사라짐 + dhamma 성질, 남성 복수 주격 — saṅkhārā를 꾸밈)' },
          { word: 'saṅkhārā', meaning: '형성된 것들은 (saṅkhāra, 남성 복수 주격)' },
          { word: 'appamādena', meaning: '방일하지 않음으로 (appamāda, 남성 단수 도구격)' },
          { word: 'sampādethā’’ti', meaning: '이루어라 (sampādeti의 명령형 2인칭 복수 sampādetha + iti 인용 — 인용 끝에서 a가 ā로 길어짐)' },
        ],
        translation: '그때 세존께서는 비구들에게 말씀하셨다. “자, 이제 비구들이여, 그대들에게 이르노니, 형성된 것들은 사라지기 마련이다. 방일하지 말고 (해야 할 일을) 이루어라.”',
        cmt: [
          { text: "'방일하지 않음으로 이루어라(appamādena sampādetha)'란 마음챙김을 떠나지 않음으로 해야 할 모든 일을 이루라는 뜻이다. 이렇게 세존께서는 반열반의 자리에 누우시어, 마흔다섯 해 동안 주신 가르침 전부를 '방일하지 않음(appamāda)'이라는 한 낱말에 담아 주셨다. '이것이 여래의 마지막 말씀이다'라는 말은 결집한 이들의 말이다.", src: 'DA 2.185', orig: "Appamādena sampādethāti satiavippavāsena sabbakiccāni sampādeyyātha. Iti bhagavā parinibbānamañce nipanno pañcacattālīsa vassāni dinnaṃ ovādaṃ sabbaṃ ekasmiṃ appamādapadeyeva pakkhipitvā adāsi. Ayaṃ tathāgatassa pacchimā vācāti idaṃ pana saṅgītikārakānaṃ vacanaṃ.", para: '218' },
          { text: "죽음의 자리에 누운 큰 부자 가장이 아들들에게 재산의 알맹이를 일러 주듯이, 세존께서도 반열반의 자리에 누우시어 마흔다섯 해 동안 주신 가르침 전부를 방일하지 않음이라는 한 낱말에 담아 말씀하셨다.\n〔풀이〕 sampādetha는 sampādeti(이루다, 완성하다)의 명령형이다. 그래서 주석서는 '정진하라'가 아니라 '해야 할 일을 이루어라(완성하라)'로 풀이한다. 그 일을 이루는 방법이 appamāda, 곧 마음챙김을 놓지 않음이다. '방일하지 말고 정진하라'라는 번역은 이 두 가지를 하나로 묶어 옮긴 것이다.", src: 'SA 1.204', orig: "Appamādena sampādethāti satiavippavāsena kattabbakiccāni sampādayatha. Iti bhagavā yathā nāma maraṇamañce nipanno mahaddhano kuṭumbiko puttānaṃ dhanasāraṃ ācikkheyya, evamevaṃ parinibbānamañce nipanno pañcacattālīsa vassāni dinnaṃ ovādaṃ sabbaṃ ekasmiṃ appamādapadeyeva pakkhipitvā abhāsi. Ayaṃ tathāgatassa pacchimā vācāti idaṃ pana saṅgītikārānaṃ vacanaṃ.", para: '186' },
        ],
      },
      {
        pali: 'Ayaṃ tathāgatassa pacchimā vācā.',
        wordByWord: [
          { word: 'Ayaṃ', meaning: '이것이 (지시대명사, 여성 단수 주격 — vācā를 가리킴)' },
          { word: 'tathāgatassa', meaning: '여래의 (tathāgata, 남성 단수 소유격)' },
          { word: 'pacchimā', meaning: '마지막의 (pacchima, 여성 단수 주격 — vācā를 꾸밈)' },
          { word: 'vācā', meaning: '말씀 (여성명사, 단수 주격)' },
        ],
        translation: '이것이 여래의 마지막 말씀이다.',
      },
      {
        pali: 'Parinibbute bhagavati saha parinibbānā sakko devānamindo imaṃ gāthaṃ abhāsi –',
        wordByWord: [
          { word: 'Parinibbute', meaning: '반열반하셨을 때 (parinibbuta 과거분사, 남성 단수 처소격 — 처소격 절대구 · 자동사라 능동 (목갈라나 문법 5.59))' },
          { word: 'bhagavati', meaning: '세존께서 (bhagavant, 남성 단수 처소격)' },
          { word: 'saha', meaning: '~와 함께, ~와 동시에' },
          { word: 'parinibbānā', meaning: '반열반과 (parinibbāna, 중성 단수 탈격 — saha와 함께 써서 ‘반열반과 동시에’)' },
          { word: 'sakko', meaning: '삭까는 (sakka, 남성 단수 주격)' },
          { word: 'devānamindo', meaning: '천신들의 왕 (devānaṃ 천신들의 + indo 왕, 연성)' },
          { word: 'imaṃ', meaning: '이 (지시대명사, 여성 단수 목적격 — gāthaṃ를 꾸밈)' },
          { word: 'gāthaṃ', meaning: '게송을 (gāthā, 여성 단수 목적격)' },
          { word: 'abhāsi', meaning: '읊었다 (bhāsati의 과거형 3인칭 단수)' },
        ],
        translation: '세존께서 반열반하시자, 반열반과 동시에 천신들의 왕 삭까가 이 게송을 읊었다.',
      },
      {
        pali: '‘‘Aniccā vata saṅkhārā, uppādavayadhammino;',
        wordByWord: [
          { word: 'Aniccā', meaning: '무상하다 (anicca, 남성 복수 주격 — saṅkhārā의 서술어)' },
          { word: 'vata', meaning: '참으로, 아아 (느낌을 강조하는 말)' },
          { word: 'saṅkhārā', meaning: '형성된 것들은 (남성 복수 주격)' },
          { word: 'uppādavayadhammino', meaning: '일어나고 사라지는 성질을 지닌 (uppāda 일어남 + vaya 사라짐 + dhammin, -in 어간 남성 복수 주격)' },
        ],
        translation: '“형성된 것들은 참으로 무상하여 일어나고 사라지는 성질을 지녔으니,',
      },
      {
        pali: 'Uppajjitvā nirujjhanti, tesaṃ vūpasamo sukho’’ti.',
        wordByWord: [
          { word: 'Uppajjitvā', meaning: '일어나서 (uppajjati의 절대분사)' },
          { word: 'nirujjhanti', meaning: '소멸한다 (nirujjhati의 현재 3인칭 복수)' },
          { word: 'tesaṃ', meaning: '그것들의 (ta, 남성 복수 소유격 — saṅkhārā를 가리킴)' },
          { word: 'vūpasamo', meaning: '가라앉음, 고요해짐 (vūpasama, 남성 단수 주격)' },
          { word: 'sukho’’ti', meaning: '행복이다 (sukha, 남성 단수 주격 — vūpasamo의 서술어 + iti 인용)' },
        ],
        translation: '일어났다가는 소멸한다. 그것들이 가라앉음이 행복이다.”',
      },
    ],
  },
}
