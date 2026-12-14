// 기초 단어 추가 과 — 연기의 열두 고리, 네 부류의 성자, 다섯 갈 곳 (vocab.ts의 VOCAB_DATA에 합쳐짐)
// 예문은 VRI 6차 결집본에서 확인:
//   SN 12.1 Paṭiccasamuppādasutta (M 1.0243, 단락 1) — 고리 풀이는 SN 12.2 Vibhaṅgasutta (M 1.0244, 단락 2)
//   AN 8.59 Paṭhamapuggalasutta (M 3.0115, 단락 59) — 흐름(sota) = 팔정도: SN 55.5 (M 3.0302, 단락 1001)
//   MN 12 Mahāsīhanādasutta 다섯 갈 곳 (M 1.0105, 단락 153) — 낱말 풀이는 MN 주석서 Pañcagativaṇṇanā (M 1.0342)
// 뜻은 경전 과(무아상경·초전법륜경·대념처경·삼귀의) 낱말 카드와 맞춤
import type { VocabLessonData } from './vocab'

export const VOCAB_DATA6: Record<string, VocabLessonData> = {
  paticca: {
    title: '연기의 열두 고리 (avijjā, saṅkhārā, viññāṇa …)',
    source: 'Saṃyutta Nikāya 12.1 연기 경 (SN 12.1)',
    sourceVerse: 'Avijjāpaccayā, bhikkhave, saṅkhārā;\nsaṅkhārapaccayā viññāṇaṃ;\nviññāṇapaccayā nāmarūpaṃ;\nnāmarūpapaccayā saḷāyatanaṃ;\nsaḷāyatanapaccayā phasso;\nphassapaccayā vedanā;\nvedanāpaccayā taṇhā;\ntaṇhāpaccayā upādānaṃ;\nupādānapaccayā bhavo;\nbhavapaccayā jāti;\njātipaccayā jarāmaraṇaṃ sokaparidevadukkhadomanassupāyāsā sambhavanti.',
    sourceKo: '비구들이여, 무명을 조건으로 형성들이,\n형성들을 조건으로 의식이,\n의식을 조건으로 정신·물질이,\n정신·물질을 조건으로 여섯 감각 장소가,\n여섯 감각 장소를 조건으로 접촉이,\n접촉을 조건으로 느낌이,\n느낌을 조건으로 갈애가,\n갈애를 조건으로 취착이,\n취착을 조건으로 존재가,\n존재를 조건으로 태어남이,\n태어남을 조건으로 늙음·죽음과 슬픔·비탄·괴로움·근심·절망이 생겨난다.',
    words: [
      { pali: 'paṭiccasamuppādo', ko: '연기(緣起), 조건 따라 일어남', grammar: '남성명사, 단수 주격 — paṭicca(~에 의지하여, 절대분사) + samuppāda(함께 일어남). Ayaṃ vuccati, bhikkhave, paṭiccasamuppādo 이것을 연기라 한다 (같은 경)', pronKo: '빠띳짜사뭅빠-도-', root: 'paṭi + √i (의지하다) · saṃ + u + √pad (일어나다)' },
      { pali: 'paccayā', ko: '조건으로부터, ~을 조건으로', grammar: 'paccaya(남성명사, 조건)의 단수 탈격 — 앞 낱말과 붙어 avijjāpaccayā 무명을 조건으로. 열두 고리마다 이 꼴이 되풀이됨', pronKo: '빳짜야-', root: 'paṭi + √i (향해 가다)' },
      { pali: 'avijjā', ko: '무명(無明), 모름', grammar: '여성명사, 단수 주격 — a(없음) + vijjā(명지). SN 12.2: 괴로움·괴로움의 일어남·소멸·소멸에 이르는 길을 모르는 것', pronKo: '아윗자-' },
      { pali: 'saṅkhārā', ko: '형성들(行)', grammar: 'saṅkhāra(남성명사)의 복수 주격 — SN 12.2: 몸의 형성·말의 형성·마음의 형성 세 가지', pronKo: '상카-라-', root: 'saṃ + √kar (함께 만들다)' },
      { pali: 'viññāṇaṃ', ko: '의식(識)', grammar: 'viññāṇa(중성명사)의 단수 주격 — SN 12.2: 눈의 의식부터 마노의 의식까지 여섯 가지', pronKo: '윈냐-낭', root: 'vi + √ñā (알다)' },
      { pali: 'nāmarūpaṃ', ko: '정신·물질(名色)', grammar: '병렬 복합어 nāma(정신) + rūpa(물질), 중성 단수 주격 — SN 12.2: 정신은 느낌·인식·의도·접촉·마음기울임, 물질은 네 가지 큰 요소와 그것에서 비롯한 물질', pronKo: '나-마루-빵' },
      { pali: 'saḷāyatanaṃ', ko: '여섯 감각 장소(六入)', grammar: '복합어 cha(여섯) + āyatana(장소), 중성 단수 주격 — 둘 사이에 ḷ이 들어가 saḷāyatana. SN 12.2: 눈·귀·코·혀·몸·마노의 장소', pronKo: '살라-야따낭' },
      { pali: 'phasso', ko: '접촉(觸)', grammar: 'phassa(남성명사)의 단수 주격 — SN 12.2: 눈의 접촉부터 마노의 접촉까지 여섯 가지', pronKo: '팟소-', root: '√phus (닿다)' },
      { pali: 'vedanā', ko: '느낌(受)', grammar: '여성명사 (-ā 어간), 단수 주격 — SN 12.2: 눈의 접촉에서 생긴 느낌부터 여섯 가지', pronKo: '웨-다나-', root: '√vid (느끼다, 알다)' },
      { pali: 'taṇhā', ko: '갈애(愛)', grammar: '여성명사 (-ā 어간), 단수 주격 — SN 12.2: 형색·소리·냄새·맛·감촉·법에 대한 갈애 여섯 가지', pronKo: '딴하-' },
      { pali: 'upādānaṃ', ko: '취착(取)', grammar: 'upādāna(중성명사)의 단수 주격 — SN 12.2: 감각적 욕망·견해·계율과 의례·자아 이론에 대한 취착 네 가지', pronKo: '우빠-다-낭', root: 'upa + ā + √dā (붙잡다)' },
      { pali: 'bhavo', ko: '존재(有)', grammar: 'bhava(남성명사)의 단수 주격 — SN 12.2: 욕계 존재·색계 존재·무색계 존재 세 가지', pronKo: '바오-', root: '√bhū (있다, 되다)' },
      { pali: 'jāti', ko: '태어남(生)', grammar: '여성명사 (-i 어간), 단수 주격 — jātipaccayā 태어남을 조건으로', pronKo: '자-띠', root: '√jan (태어나다)' },
      { pali: 'jarāmaraṇaṃ', ko: '늙음·죽음(老死)', grammar: '병렬 복합어 jarā(늙음) + maraṇa(죽음), 중성 단수 주격 — 뒤에 sokaparidevadukkhadomanassupāyāsā(슬픔·비탄·괴로움·근심·절망)가 이어짐', pronKo: '자라-마라낭' },
      { pali: 'sambhavanti', ko: '생겨난다', grammar: 'sambhavati(생겨나다)의 현재 3인칭 복수 — 주어는 jarāmaraṇaṃ과 soka 등을 함께 받음', pronKo: '삼바완띠', root: 'saṃ + √bhū (함께 생기다)' },
    ],
  },
  'ariya-puggala': {
    title: '네 부류의 성자 (sotāpanna, sakadāgāmī, anāgāmī, arahā)',
    source: 'Aṅguttara Nikāya 8.59 첫째 사람 경 (AN 8.59)',
    sourceVerse: 'Katame aṭṭha? Sotāpanno, sotāpattiphalasacchikiriyāya paṭipanno, sakadāgāmī, sakadāgāmiphalasacchikiriyāya paṭipanno, anāgāmī, anāgāmiphalasacchikiriyāya paṭipanno, arahā, arahattāya paṭipanno.',
    sourceKo: '무엇이 여덟인가? 흐름에 든 이와 흐름에 든 결실을 실현하려고 나아가는 이, 한 번 돌아오는 이와 한 번 돌아오는 결실을 실현하려고 나아가는 이, 돌아오지 않는 이와 돌아오지 않는 결실을 실현하려고 나아가는 이, 아라한과 아라한의 경지를 향해 나아가는 이이다.',
    words: [
      { pali: 'katame', ko: '어떤 것들이', grammar: '의문대명사 katama의 남성 복수 주격 — puggalā를 가리킴', pronKo: '까따메-' },
      { pali: 'aṭṭha', ko: '여덟', grammar: '수사 (8) — aṭṭha puggalā 여덟 사람. 삼귀의·승가의 덕 aṭṭha purisapuggalā와 같은 여덟', pronKo: '앗타' },
      { pali: 'puggalā', ko: '사람들', grammar: 'puggala(남성명사)의 복수 주격', pronKo: '뿍갈라-' },
      { pali: 'sotāpanno', ko: '흐름에 든 이, 예류자(預流者)', grammar: '복합어 sota(흐름) + āpanna(들어간, ā + √pad의 과거분사), 남성 단수 주격 — 흐름은 성스러운 팔정도 (SN 55.5)', pronKo: '소-따-빤노-', root: 'ā + √pad (들어가다)' },
      { pali: 'sotāpattiphalasacchikiriyāya', ko: '흐름에 든 결실을 실현하기 위해', grammar: '복합어 sotāpatti(흐름에 듦) + phala(결실) + sacchikiriyā(실현), 여성 단수 여격 — 목적을 나타내는 여격', pronKo: '소-따-빳띠팔라삿치끼리야-야' },
      { pali: 'paṭipanno', ko: '나아가는 이, 도를 닦는 이', grammar: 'paṭipajjati(나아가다)의 과거분사, 남성 단수 주격 — 자동사라 능동 뜻', pronKo: '빠띠빤노-', root: 'paṭi + √pad (향해 가다)' },
      { pali: 'sakadāgāmī', ko: '한 번 돌아오는, 한 번 돌아오는 이, 일래자(一來者)', grammar: '형용사 sakadāgāmin (sakid 한 번 + āgāmin 돌아오는), -in 어간 남성 단수 주격 — 주석서: 사람의 세상에 한 번만 다시 태어나 돌아오는 이', pronKo: '사까다-가-미-', root: 'ā + √gam (오다)' },
      { pali: 'anāgāmī', ko: '돌아오지 않는, 돌아오지 않는 이, 불환자(不還者)', grammar: '형용사 anāgāmin (an 아님 + āgāmin 돌아오는), -in 어간 남성 단수 주격 — 이 욕계 세상으로 다시 돌아오지 않는 이', pronKo: '아나-가-미-' },
      { pali: 'arahā', ko: '아라한, 공양받아 마땅한 이', grammar: 'arahant(-ant 어간)의 남성 단수 주격 — 붓다의 덕 Arahaṃ과 같은 낱말', pronKo: '아라하-', root: '√arah (마땅하다)' },
      { pali: 'arahattāya', ko: '아라한의 경지를 위해', grammar: 'arahatta(중성 추상명사, arahant + -tta)의 단수 여격 — 목적을 나타내는 여격', pronKo: '아라핫따-야' },
    ],
  },
  gati: {
    title: '다섯 갈 곳 (niraya, tiracchānayoni, pettivisaya, manussa, deva)',
    source: 'Majjhima Nikāya 12 사자후 긴 경 — 다섯 갈 곳 (MN 12)',
    sourceVerse: 'Pañca kho imā, sāriputta, gatiyo. Katamā pañca? Nirayo, tiracchānayoni, pettivisayo, manussā, devā.',
    sourceKo: '사리뿟따여, 갈 곳은 이 다섯이다. 무엇이 다섯인가? 지옥, 축생의 모태, 아귀계, 인간, 천신이다.',
    words: [
      { pali: 'pañca', ko: '다섯', grammar: '수사 (5) — 모든 성에 같은 꼴', pronKo: '빤짜' },
      { pali: 'imā', ko: '이것들은', grammar: '지시대명사 ayaṃ의 여성 복수 주격 — gatiyo에 맞춘 꼴', pronKo: '이마-' },
      { pali: 'gatiyo', ko: '갈 곳들, 태어날 곳들', grammar: 'gati(여성명사, -i 어간)의 복수 주격 — 주석서: 잘 지은 업과 잘못 지은 업에 따라 가야 하는 곳', pronKo: '가띠요-', root: '√gam (가다)' },
      { pali: 'katamā', ko: '어떤 것들이', grammar: '의문대명사 katama의 여성 복수 주격 — gatiyo를 가리킴', pronKo: '까따마-' },
      { pali: 'nirayo', ko: '지옥', grammar: 'niraya(남성명사)의 단수 주격 — 주석서: 즐거움이 없고 맛볼 것이 없는 곳', pronKo: '니라요-' },
      { pali: 'tiracchānayoni', ko: '축생의 모태, 동물로 태어남', grammar: '복합어 tiracchāna(축생) + yoni(모태, 태어나는 곳), 여성 단수 주격 — 주석서: 몸을 옆으로(tiriyaṃ) 하고 다니는 것들의 모태', pronKo: '띠랏차-나요-니' },
      { pali: 'pettivisayo', ko: '아귀계, 아귀의 영역', grammar: '복합어 petti(아귀의) + visaya(영역), 남성 단수 주격 — 주석서: 죽어서 저세상에 간 이들(peta)의 영역', pronKo: '뻿띠위사요-' },
      { pali: 'manussā', ko: '인간들', grammar: 'manussa(남성명사)의 복수 주격 — 주석서: 마음(mano)이 높은 이들', pronKo: '마눗사-' },
      { pali: 'devā', ko: '천신들', grammar: 'deva(남성명사)의 복수 주격 — 주석서: 다섯 감각적 즐거움과 제 위력으로 빛나는 이들', pronKo: '데-와-', root: '√div (빛나다)' },
      { pali: 'apāyaṃ', ko: '악처를', grammar: 'apāya(남성명사)의 단수 목적격 — 같은 단락 apāyaṃ duggatiṃ vinipātaṃ nirayaṃ upapajjati. 주석서: 늘어남·행복(aya)이 떠나간 곳', pronKo: '아빠-양' },
      { pali: 'duggatiṃ', ko: '나쁜 곳을', grammar: 'duggati(여성명사, du 나쁜 + gati)의 단수 목적격 — 반대말 sugati 좋은 곳', pronKo: '둑가띵' },
      { pali: 'vinipātaṃ', ko: '떨어지는 곳을', grammar: 'vinipāta(남성명사)의 단수 목적격 — 주석서: 나쁜 짓을 한 이들이 떨어지는 곳', pronKo: '위니빠-땅' },
      { pali: 'upapajjati', ko: '다시 태어난다', grammar: 'upapajjati의 현재 3인칭 단수 — 장소는 목적격(nirayaṃ upapajjati 지옥에 태어난다)', pronKo: '우빠빳자띠', root: 'upa + √pad (가 닿다)' },
    ],
  },
}
