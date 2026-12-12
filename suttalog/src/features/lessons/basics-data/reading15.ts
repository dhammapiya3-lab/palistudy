// 기초 다지기 '경전 독해' 추가 과 15 — Dhp 223, AN 1.51–52 (reading.ts의 READING_DATA에 합쳐짐)
// 원문은 VRI 6차 결집본에서 확인: Dhp 223 Kodhavagga (M 0.0046), AN 1 Accharāsaṅghātavagga 단락 51–52 (M 1.0009)
// 낱말 풀이는 VRI 주석서를 따름: DhpA Uttarāupāsikāvatthu (M 2.0202), AN 1 주석서 단락 49·51·52 (M 1.0045~1.0047)
import type { ReadingLessonData } from './reading'

export const READING_DATA15: Record<string, ReadingLessonData> = {
  'dhp223': {
    title: 'Dhp 223 분노하지 않음으로 분노를 이겨라',
    source: 'Dhammapada 223 — 웃따라 우바이 이야기',
    segments: [
      {
        pali: 'Akkodhena jine kodhaṃ,',
        wordByWord: [
          { word: 'Akkodhena', meaning: '분노하지 않음으로 (akkodha, 남성 단수 도구격 — a + kodha. 주석서: 성내는 사람은 성내지 않는 이가 되어 이겨야 한다)' },
          { word: 'jine', meaning: '이겨야 하리라 (jināti의 원망형 3인칭 단수 — kiyādi 갈래)' },
          { word: 'kodhaṃ', meaning: '분노를 (kodha, 남성 단수 목적격 — 주석서: kodhano puggalo 성내는 사람)' },
        ],
        translation: '분노하지 않음으로 분노를 이겨야 하고,',
      },
      {
        pali: 'asādhuṃ sādhunā jine;',
        wordByWord: [
          { word: 'asādhuṃ', meaning: '착하지 않은 이를 (asādhu, 남성 단수 목적격 — 주석서: abhaddako 나쁜 사람)' },
          { word: 'sādhunā', meaning: '착함으로 (sādhu, 남성 단수 도구격 — 주석서: bhaddakena hutvā 착한 이가 되어)' },
          { word: 'jine', meaning: '이겨야 하리라 (원망형 3인칭 단수)' },
        ],
        translation: '착하지 않은 이를 착함으로 이겨야 하며,',
      },
      {
        pali: 'Jine kadariyaṃ dānena,',
        wordByWord: [
          { word: 'Jine', meaning: '이겨야 하리라 (원망형 3인칭 단수)' },
          { word: 'kadariyaṃ', meaning: '인색한 이를 (kadariya, 남성 단수 목적격 — 주석서: thaddhamaccharī 굳게 인색한 이)' },
          { word: 'dānena', meaning: '베풂으로 (dāna, 중성 단수 도구격 — 주석서: cāgacittena 내어 주는 마음으로)' },
        ],
        translation: '인색한 이를 베풂으로 이겨야 하고,',
      },
      {
        pali: 'saccenālikavādinaṃ.',
        wordByWord: [
          { word: 'saccena', meaning: '진실로 (sacca, 중성 단수 도구격 — 주석서: saccavacanena 진실한 말로)' },
          { word: 'alikavādinaṃ', meaning: '거짓말하는 이를 (alikavādin, 남성 단수 목적격 — alika(거짓) + vādin(말하는 이), -in 어간. saccena + alika → saccenālika 연성)' },
        ],
        translation: '거짓말하는 이를 진실로 이겨야 한다.',
      },
    ],
  },
  'an1-51': {
    title: 'AN 1.51–52 빛나는 마음',
    source: 'Aṅguttara Nikāya 1.51–52 — 손가락 튕기는 동안 품(Accharāsaṅghātavagga) 첫째·둘째 경',
    segments: [
      {
        pali: '‘‘Pabhassaramidaṃ, bhikkhave, cittaṃ.',
        wordByWord: [
          { word: 'Pabhassaraṃ', meaning: '빛나는 (형용사 pabhassara, 중성 단수 주격 — 서술어. 주석서: paṇḍaraṃ parisuddhaṃ 희고 깨끗한. pabhassaraṃ + idaṃ → pabhassaramidaṃ)' },
          { word: 'idaṃ', meaning: '이 (지시대명사, 중성 단수 주격 — cittaṃ을 꾸밈)' },
          { word: 'bhikkhave', meaning: '비구들이여 (bhikkhu, 남성 복수 호격)' },
          { word: 'cittaṃ', meaning: '마음은 (citta, 중성 단수 주격 — 주석서: bhavaṅgacittaṃ 바왕가 마음(존재지속심))' },
        ],
        translation: '“비구들이여, 이 마음은 빛난다.',
      },
      {
        pali: 'Tañca kho āgantukehi upakkilesehi upakkiliṭṭhaṃ.',
        wordByWord: [
          { word: 'Tañca', meaning: '그런데 그것은 (taṃ + ca — taṃ은 중성 단수 주격, ṃ이 c 앞에서 ñ으로)' },
          { word: 'kho', meaning: '참으로 (불변화사)' },
          { word: 'āgantukehi', meaning: '밖에서 온, 손님인 (형용사 āgantuka, 남성 복수 도구격 — upakkilesehi를 꾸밈. 주석서: 함께 일어나지 않고 나중에 자와나 순간에 일어나는)' },
          { word: 'upakkilesehi', meaning: '오염원들에 의해 (upakkilesa, 남성 복수 도구격 — 주석서: rāgādīhi 탐욕 등)' },
          { word: 'upakkiliṭṭhaṃ', meaning: '오염되었다 (과거분사 upakkiliṭṭha, 중성 단수 주격 — 서술어, 수동 ‘오염된’)' },
        ],
        translation: '그런데 그것은 밖에서 온 오염원들에 의해 오염되었다.',
      },
      {
        pali: 'Taṃ assutavā puthujjano yathābhūtaṃ nappajānāti.',
        wordByWord: [
          { word: 'Taṃ', meaning: '그것을 (지시대명사, 중성 단수 목적격)' },
          { word: 'assutavā', meaning: '배우지 못한 (assutavant, 남성 단수 주격 — a + sutavant. 주석서: 배움(āgama)과 증득(adhigama)이 없는)' },
          { word: 'puthujjano', meaning: '범부는 (puthujjana, 남성 단수 주격)' },
          { word: 'yathābhūtaṃ', meaning: '있는 그대로 (불변 복합어 yathā + bhūta, 부사)' },
          { word: 'nappajānāti', meaning: '꿰뚫어 알지 못한다 (na + pajānāti, 현재 3인칭 단수 — 자음 연성으로 p가 겹침)' },
        ],
        translation: '배우지 못한 범부는 그것을 있는 그대로 꿰뚫어 알지 못한다.',
      },
      {
        pali: 'Tasmā ‘assutavato puthujjanassa cittabhāvanā natthī’ti vadāmī’’ti.',
        wordByWord: [
          { word: 'Tasmā', meaning: '그러므로 (불변화사)' },
          { word: 'assutavato', meaning: '배우지 못한 (assutavant, 남성 단수 소유격)' },
          { word: 'puthujjanassa', meaning: '범부에게는 (puthujjana, 남성 단수 소유격)' },
          { word: 'cittabhāvanā', meaning: '마음 닦음이 (여성명사 cittabhāvanā, 단수 주격 — citta + bhāvanā. 주석서: 마음의 머묾, 마음을 붙잡음)' },
          { word: 'natthī’ti', meaning: '없다고 (na + atthi + iti)' },
          { word: 'vadāmī’’ti', meaning: '나는 말한다 (vadati의 현재 1인칭 단수 + iti)' },
        ],
        translation: '그러므로 나는 ‘배우지 못한 범부에게는 마음 닦음이 없다’고 말한다.”',
      },
      {
        pali: '‘‘Pabhassaramidaṃ, bhikkhave, cittaṃ. Tañca kho āgantukehi upakkilesehi vippamuttaṃ.',
        wordByWord: [
          { word: 'vippamuttaṃ', meaning: '벗어났다 (과거분사 vippamutta, 중성 단수 주격 — 서술어. vi + pa + √muc · 자동사라 능동 (목갈라나 문법 5.59))' },
        ],
        translation: '“비구들이여, 이 마음은 빛난다. 그리고 그것은 밖에서 온 오염원들에서 벗어났다.',
      },
      {
        pali: 'Taṃ sutavā ariyasāvako yathābhūtaṃ pajānāti.',
        wordByWord: [
          { word: 'sutavā', meaning: '배운 (sutavant, 남성 단수 주격 — 주석서: sutasampanno 배움을 갖춘)' },
          { word: 'ariyasāvako', meaning: '성스러운 제자는 (ariyasāvaka, 남성 단수 주격 — 주석서: 재가자든 출가자든 배움을 갖춘 이)' },
          { word: 'pajānāti', meaning: '꿰뚫어 안다 (현재 3인칭 단수 — 주석서: 이 마음이 오염되고 벗어나는 것을 본래 모습대로 안다)' },
        ],
        translation: '배운 성스러운 제자는 그것을 있는 그대로 꿰뚫어 안다.',
      },
      {
        pali: 'Tasmā ‘sutavato ariyasāvakassa cittabhāvanā atthī’ti vadāmī’’ti.',
        wordByWord: [
          { word: 'sutavato', meaning: '배운 (sutavant, 남성 단수 소유격)' },
          { word: 'ariyasāvakassa', meaning: '성스러운 제자에게는 (ariyasāvaka, 남성 단수 소유격)' },
          { word: 'atthī’ti', meaning: '있다고 (atthi의 현재 3인칭 단수 + iti)' },
        ],
        translation: '그러므로 나는 ‘배운 성스러운 제자에게는 마음 닦음이 있다’고 말한다.”',
      },
    ],
  },
}
