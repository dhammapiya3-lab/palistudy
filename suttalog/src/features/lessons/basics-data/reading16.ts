// 기초 다지기 '경전 독해' 추가 과 16 — SN 1.1 거센 물을 건넘 경 (reading.ts의 READING_DATA에 합쳐짐)
// 원문은 VRI 6차 결집본에서 확인: SN 1.1 Oghataraṇasutta (M 1.0001, 단락 1 — VRI 파일의 'nibbuyhāmi .' 앞 빈칸은 뺌)
// 낱말 풀이는 VRI 주석서를 따름: SN 1.1 주석서 Oghataraṇasuttavaṇṇanā (M 1.0017~1.0018), 복주석서 (M 1.0046~1.0048)
import type { ReadingLessonData } from './reading'

export const READING_DATA16: Record<string, ReadingLessonData> = {
  'sn1-1': {
    title: 'SN 1.1 거센 물을 건넘',
    source: 'Saṃyutta Nikāya 1.1 거센 물을 건넘 경 (Oghataraṇasutta) — 상윳따 니까야의 첫 경',
    segments: [
      {
        pali: 'Evaṃ me sutaṃ – ekaṃ samayaṃ bhagavā sāvatthiyaṃ viharati jetavane anāthapiṇḍikassa ārāme.',
        wordByWord: [
          { word: 'Evaṃ', meaning: '이와 같이 (불변화사)' },
          { word: 'me', meaning: '나에 의해 (ahaṃ의 단축형, 단수 도구격)' },
          { word: 'sutaṃ', meaning: '들었다 (과거분사 suta, 중성 단수 주격 — 직역 ‘들려졌다’)' },
          { word: 'ekaṃ', meaning: '한 (eka, 남성 단수 목적격 — samayaṃ을 꾸밈)' },
          { word: 'samayaṃ', meaning: '때에 (samaya, 남성 단수 목적격 — 때를 나타내는 목적격)' },
          { word: 'bhagavā', meaning: '세존께서 (bhagavant, 남성 단수 주격)' },
          { word: 'sāvatthiyaṃ', meaning: '사왓티에 (sāvatthī, 여성 단수 처소격)' },
          { word: 'viharati', meaning: '머무신다 (=> 머무셨다) (viharati의 현재 3인칭 단수 — 과거의 일을 현재형으로 씀)' },
          { word: 'jetavane', meaning: '제따 숲에 (jetavana, 중성 단수 처소격)' },
          { word: 'anāthapiṇḍikassa', meaning: '아나타삔디까의 (anāthapiṇḍika, 남성 단수 소유격)' },
          { word: 'ārāme', meaning: '승원에 (ārāma, 남성 단수 처소격)' },
        ],
        translation: '이와 같이 나는 들었다. 한때 세존께서는 사왓티의 제따 숲, 아나타삔디까의 승원에 머무셨다.',
      },
      {
        pali: 'Atha kho aññatarā devatā abhikkantāya rattiyā abhikkantavaṇṇā kevalakappaṃ jetavanaṃ obhāsetvā yena bhagavā tenupasaṅkami;',
        wordByWord: [
          { word: 'Atha kho', meaning: '그때 (불변화사)' },
          { word: 'aññatarā', meaning: '어떤 (대명사 aññatara, 여성 단수 주격 — devatā를 꾸밈)' },
          { word: 'devatā', meaning: '천신이 (devatā, 여성 단수 주격)' },
          { word: 'abhikkantāya', meaning: '깊어진 (과거분사 abhikkanta, 여성 단수 처소격 — rattiyā를 꾸밈 · 움직임 동사라 능동 (목갈라나 문법 5.59))' },
          { word: 'rattiyā', meaning: '밤에 (ratti, 여성 단수 처소격 — abhikkantāya rattiyā 밤이 깊었을 때)' },
          { word: 'abhikkantavaṇṇā', meaning: '빼어난 모습을 지닌 (소유 복합어 abhikkanta + vaṇṇa, 여성 단수 주격 — devatā를 꾸밈)' },
          { word: 'kevalakappaṃ', meaning: '온 (kevalakappa, 중성 단수 목적격 — jetavanaṃ을 꾸밈)' },
          { word: 'jetavanaṃ', meaning: '제따 숲을 (jetavana, 중성 단수 목적격)' },
          { word: 'obhāsetvā', meaning: '환히 밝히고서 (obhāseti의 절대분사)' },
          { word: 'yena', meaning: '어디에 (관계대명사, 중성 단수 도구격 — yena … tena 어디에 … 그곳으로)' },
          { word: 'bhagavā', meaning: '세존께서 (남성 단수 주격)' },
          { word: 'tenupasaṅkami', meaning: '그곳으로 다가갔다 (tena + upasaṅkami — upasaṅkamati의 과거형 3인칭 단수)' },
        ],
        translation: '그때 어떤 천신이 밤이 깊었을 때 빼어난 모습으로 온 제따 숲을 환히 밝히며 세존께서 계신 곳으로 다가갔다.',
      },
      {
        pali: 'upasaṅkamitvā bhagavantaṃ abhivādetvā ekamantaṃ aṭṭhāsi.',
        wordByWord: [
          { word: 'upasaṅkamitvā', meaning: '다가가서 (upasaṅkamati의 절대분사)' },
          { word: 'bhagavantaṃ', meaning: '세존께 (bhagavant, 남성 단수 목적격)' },
          { word: 'abhivādetvā', meaning: '절하고서 (abhivādeti의 절대분사)' },
          { word: 'ekamantaṃ', meaning: '한쪽에 (부사)' },
          { word: 'aṭṭhāsi', meaning: '섰다 (tiṭṭhati의 과거형 3인칭 단수)' },
        ],
        translation: '다가가서 세존께 절하고 한쪽에 섰다.',
      },
      {
        pali: 'Ekamantaṃ ṭhitā kho sā devatā bhagavantaṃ etadavoca –',
        wordByWord: [
          { word: 'ṭhitā', meaning: '선 (과거분사 ṭhita, 여성 단수 주격 — devatā를 꾸밈. 자동사라 능동 ‘선’)' },
          { word: 'sā', meaning: '그 (지시대명사, 여성 단수 주격 — devatā를 꾸밈)' },
          { word: 'etadavoca', meaning: '이것을 말했다 (etaṃ + avoca — etaṃ은 중성 단수 목적격, avoca는 과거형 3인칭 단수. ṃ이 모음 앞에서 d로)' },
        ],
        translation: '한쪽에 선 그 천신은 세존께 이렇게 말했다.',
      },
      {
        pali: '‘‘‘kathaṃ nu tvaṃ, mārisa, oghamatarī’ti?',
        wordByWord: [
          { word: 'kathaṃ', meaning: '어떻게 (의문 부사)' },
          { word: 'nu', meaning: '도대체 (의문을 강조하는 불변화사)' },
          { word: 'tvaṃ', meaning: '당신은 (2인칭 대명사, 단수 주격)' },
          { word: 'mārisa', meaning: '존귀한 분이여 (mārisa, 남성 단수 호격)' },
          { word: 'oghamatarī’ti', meaning: '거센 물을 건넜습니까 (oghaṃ + atari + iti — ogha는 남성 단수 목적격, atari는 tarati의 과거형 2인칭 단수)' },
        ],
        translation: '“존귀한 분이여, 당신은 어떻게 거센 물을 건넜습니까?”',
      },
      {
        pali: '‘Appatiṭṭhaṃ khvāhaṃ, āvuso, anāyūhaṃ oghamatari’nti.',
        wordByWord: [
          { word: 'Appatiṭṭhaṃ', meaning: '멈추어 서지 않으면서 (현재분사 appatiṭṭhant, 남성 단수 주격 — 주어 ahaṃ(나)에 맞춤. -nt 현재분사의 단수 주격은 -anto 말고 -aṃ 꼴로도 씀. 주석서: appatiṭṭhahanto)' },
          { word: 'khvāhaṃ', meaning: '참으로 나는 (kho + ahaṃ — 모음 연성으로 o가 v로)' },
          { word: 'āvuso', meaning: '벗이여 (호격)' },
          { word: 'anāyūhaṃ', meaning: '애쓰지 않으면서 (현재분사 anāyūhant, 남성 단수 주격 — 주석서: anāyūhanto, avāyamanto 애쓰지 않는. 복주석서: 잘못된 애씀(micchāvāyāma)으로 애쓰지 않는다는 뜻)' },
          { word: 'oghamatari’nti', meaning: '거센 물을 건넜다 (oghaṃ + atariṃ + iti — atariṃ은 과거형 1인칭 단수)' },
        ],
        translation: '“벗이여, 나는 멈추어 서지 않고 애쓰지 않으면서 거센 물을 건넜습니다.”',
        cmt: [
          { text: "'멈추어 서지 않으면서'는 멈추어 서지 않는 채로, '애쓰지 않으면서'는 애쓰지 않는 채로라는 뜻이다. 세존께서는 이 답을 일부러 감추어 말씀하셨다. 바깥의 물을 건너는 이들은 설 곳에서는 서고 헤엄칠 곳에서는 애써서 건너는데, 세존께서는 무간지옥에서 맨 꼭대기 세상까지 퍼진 번뇌의 거센 물을 서지도 애쓰지도 않고 건넜다고 하시니, 천신은 이것이 무슨 말인지 알지 못했다. 자기가 안다고 여기던 천신의 자만을 먼저 꺾고, 낮은 마음으로 다시 묻게 하려는 것이었다.", src: 'SA 1.17–18', orig: "Tattha appatiṭṭhanti appatiṭṭhahanto. Anāyūhanti anāyūhanto, avāyamantoti attho. Iti bhagavā gūḷhaṃ paṭicchannaṃ katvā pañhaṃ kathesi. Devatāpi naṃ sutvā ‘‘bāhirakaṃ tāva oghaṃ tarantā nāma ṭhātabbaṭṭhāne tiṭṭhantā taritabbaṭṭhāne āyūhantā taranti, ayaṃ pana avīcito yāva bhavaggā patthaṭaṃ kilesoghaṃ kilesarāsiṃ appatiṭṭhahanto anāyūhanto atarinti āha. Kiṃ nu kho etaṃ? Kathaṃ nu kho eta’’nti? Vimatiṃ pakkhantā pañhassa atthaṃ na aññāsi. … Atha satthā ‘‘ayaṃ kiliṭṭhavatthaṃ viya raṅgajātaṃ abhabbo imaṃ mānaṃ appahāya desanaṃ sampaṭicchituṃ, mānaniggahaṃ tāvassa katvā puna nīcacittena pucchantassa pakāsessāmī’’ti paṭicchannaṃ katvā pañhaṃ kathesi.", para: '1' },
          { text: "'멈추어 서지 않음'은 오염원 등에 붙들려 머무르지 않음, 곧 가라앉지 않음이고, '애쓰지 않음'은 업 형성(abhisaṅkhāra) 등으로 애쓰다가 중도를 넘어 휩쓸려 가지 않음이다. 주석서의 '애쓰지 않는(avāyamanto)'은 잘못된 애씀으로 애쓰지 않는다는 뜻이다. 또 여기서 부정의 a-는 단지 '아님'이 아니라 '반대되는 것'을 뜻한다(akusala가 선하지 않은 것을 뜻하듯이). 그래서 '멈추어 서지 않고 애쓰지 않음'은 멈춤과 애씀의 반대인 바른 실천, 곧 위빳사나와 함께하는 성스러운 도를 가리키며, 그것으로써만 거센 물을 건넌다.", src: 'SṬ 1.46, 48–49', orig: "Appatiṭṭhahantoti kilesādīnaṃ vasena asantiṭṭhanto, asaṃsīdantoti attho. Anāyūhantoti abhisaṅkhārādivasena na āyūhanto majjhimaṃ paṭipadaṃ vilaṅghitvā nibbuyhanto. Tenāha – ‘‘avāyamanto’’ti, micchāvāyāmavasena avāyamantoti adhippāyo. … Na hesa a-kāro kevalaṃ paṭisedhe, atha kho paṭipakkhe ‘‘akusalā dhammā, ahito, adhammo’’tiādīsu viya, tasmā appatiṭṭhaṃ anāyūhanti patiṭṭhānāyūhanānaṃ paṭipakkhavasena pavattamāno tathāpavattihetūvāti ayamettha attho. Khoti ca avadhāraṇatthe nipāto ‘‘assosi kho’’tiādīsu (pārā. 1) viya. Tena appatiṭṭhānassa ekaṃsikataṃ dasseti. Soyaṃ kho-saddo ‘‘anāyūha’’nti etthāpi ānetvā vattabbo. Anāyūhanampi hi ekaṃsikamevāti tassa paṭipakkho saha vipassanāya ariyamaggo. Tena hi oghataraṇaṃ hoti, na aññathā.", para: '1' },
        ],
      },
      {
        pali: '‘Yathā kathaṃ pana tvaṃ, mārisa, appatiṭṭhaṃ anāyūhaṃ oghamatarī’ti?',
        wordByWord: [
          { word: 'Yathā kathaṃ', meaning: '어떤 식으로 (의문 부사)' },
          { word: 'pana', meaning: '그러면 (불변화사)' },
        ],
        translation: '“존귀한 분이여, 그러면 당신은 어떤 식으로 멈추어 서지 않고 애쓰지 않으면서 거센 물을 건넜습니까?”',
      },
      {
        pali: '‘Yadākhvāhaṃ, āvuso, santiṭṭhāmi tadāssu saṃsīdāmi;',
        wordByWord: [
          { word: 'Yadākhvāhaṃ', meaning: '내가 … 할 때 (yadā + kho + ahaṃ — 주석서: yasmiṃ kāle ahaṃ 내가 어느 때에. 주석서는 이 말을 yadā svāhaṃ(yadā + su + ahaṃ)으로 인용함)' },
          { word: 'santiṭṭhāmi', meaning: '멈추어 서면 (santiṭṭhati의 현재 1인칭 단수 — saṃ + √ṭhā)' },
          { word: 'tadāssu', meaning: '그때에는 (tadā + su — su는 뜻을 더하지 않는 불변화사, 모음 뒤에서 s가 겹쳐 -ssu. 주석서: sukāro nipātamattaṃ, 복주석서: tadāssu 등 세 곳 모두 같음)' },
          { word: 'saṃsīdāmi', meaning: '가라앉습니다 (saṃsīdati의 현재 1인칭 단수 — 주석서: 건너지 못하고 그 자리에서 가라앉는다)' },
        ],
        translation: '“벗이여, 내가 멈추어 서면 그때에는 가라앉습니다.',
      },
      {
        pali: 'yadākhvāhaṃ, āvuso, āyūhāmi tadāssu nibbuyhāmi.',
        wordByWord: [
          { word: 'āyūhāmi', meaning: '애쓰면 (āyūhati의 현재 1인칭 단수)' },
          { word: 'nibbuyhāmi', meaning: '휩쓸려 갑니다 (nibbuyhati의 현재 1인칭 단수 — 수동의 뜻. 주석서: 서 있지 못하고 떠내려간다)' },
        ],
        translation: '내가 애쓰면 그때에는 휩쓸려 갑니다.',
        cmt: [
          { text: "'가라앉습니다'는 건너지 못하고 그 자리에서 가라앉는다는 뜻이고, '휩쓸려 갑니다'는 서 있지 못하고 떠밀려 간다는 뜻이다. 이렇게 머묾과 애씀에서 허물을 보고 머물지 않고 애쓰지 않아 거센 물을 건넜다고 세존께서 답하셨다. 천신은 이 뜻을 꿰뚫었지만 (다른 이들에게는) 뚜렷하지 않으므로, 뚜렷하게 하려고 일곱 짝을 보인다.\n① 오염원으로 머무르면 가라앉고, 업 형성으로 애쓰면 휩쓸려 간다.\n② 갈애와 견해로 머무르면 가라앉고, 나머지 오염원과 업 형성으로 애쓰면 휩쓸려 간다.\n③ 갈애로 머무르면 가라앉고, 견해로 애쓰면 휩쓸려 간다.\n④ 영원하다는 견해로 머무르면 가라앉고, 끊어져 없어진다는 견해로 애쓰면 휩쓸려 간다. 앞의 것은 움츠러드는 집착이고, 뒤의 것은 지나치게 내닫는 집착이다.\n⑤ 해이함으로 머무르면 가라앉고, 들뜸으로 애쓰면 휩쓸려 간다.\n⑥ 감각적 즐거움에 몰두하여 머무르면 가라앉고, 자신을 괴롭히는 고행에 몰두하여 애쓰면 휩쓸려 간다.\n⑦ 모든 불선한 업 형성으로 머무르면 가라앉고, 세간의 모든 선한 업 형성으로 애쓰면 휩쓸려 간다.", src: 'SA 1.18', orig: "Saṃsīdāmīti paṭicchannaṃ katvā ataranto tattheva osīdāmi. Nibbuyhāmīti ṭhātuṃ asakkonto ativattāmi. Iti ṭhāne ca vāyāme ca dosaṃ disvā atiṭṭhanto avāyamanto oghamatarinti evaṃ bhagavatā pañho kathito. Devatāyapi paṭividdho, na pana pākaṭo, tassa pākaṭīkaraṇatthaṃ satta dukā dassitā. Kilesavasena hi santiṭṭhanto saṃsīdati nāma, abhisaṅkhāravasena āyūhanto nibbuyhati nāma. Taṇhādiṭṭhīhi vā santiṭṭhanto saṃsīdati nāma, avasesakilesānañceva abhisaṅkhārānañca vasena āyūhanto nibbuyhati nāma. Taṇhāvasena vā santiṭṭhanto saṃsīdati nāma, diṭṭhivasena āyūhanto nibbuyhati nāma. Sassatadiṭṭhiyā vā santiṭṭhanto saṃsīdati nāma, ucchedadiṭṭhiyā āyūhanto nibbuyhati nāma. Olīyanābhinivesā hi bhavadiṭṭhi, atidhāvanābhinivesā vibhavadiṭṭhi. Līnavasena vā santiṭṭhanto saṃsīdati nāma, uddhaccavasena āyūhanto nibbuyhati nāma. Tathā kāmasukhallikānuyogavasena santiṭṭhanto saṃsīdati nāma, attakilamathānuyogavasena āyūhanto nibbuyhati nāma. Sabbākusalābhisaṅkhāravasena santiṭṭhanto saṃsīdati nāma, sabbalokiyakusalābhisaṅkhāravasena āyūhanto nibbuyhati nāma.", para: '1' },
        ],
      },
      {
        pali: 'Evaṃ khvāhaṃ, āvuso, appatiṭṭhaṃ anāyūhaṃ oghamatari’’’nti.',
        wordByWord: [
          { word: 'Evaṃ', meaning: '이와 같이 (불변화사)' },
        ],
        translation: '벗이여, 이와 같이 나는 멈추어 서지 않고 애쓰지 않으면서 거센 물을 건넜습니다.”',
      },
      {
        pali: '‘‘Cirassaṃ vata passāmi, brāhmaṇaṃ parinibbutaṃ;',
        wordByWord: [
          { word: 'Cirassaṃ', meaning: '오랜만에 (부사)' },
          { word: 'vata', meaning: '참으로 (불변화사)' },
          { word: 'passāmi', meaning: '나는 봅니다 (passati의 현재 1인칭 단수)' },
          { word: 'brāhmaṇaṃ', meaning: '바라문을 (brāhmaṇa, 남성 단수 목적격 — 주석서: 악을 내몬, 번뇌가 다한 바라문)' },
          { word: 'parinibbutaṃ', meaning: '완전히 꺼진 (과거분사 parinibbuta, 남성 단수 목적격 — brāhmaṇaṃ을 꾸밈. 주석서: 오염원이 꺼져 고요해진 · 자동사라 능동 (목갈라나 문법 5.59))' },
        ],
        translation: '“참으로 오랜만에 나는 봅니다, 완전히 꺼진 바라문을.',
      },
      {
        pali: 'Appatiṭṭhaṃ anāyūhaṃ, tiṇṇaṃ loke visattika’’nti.',
        wordByWord: [
          { word: 'Appatiṭṭhaṃ', meaning: '멈추어 서지 않으면서 (현재분사 appatiṭṭhant, 남성 단수 목적격 — brāhmaṇaṃ을 꾸밈. 주석서: appatiṭṭhamānaṃ)' },
          { word: 'anāyūhaṃ', meaning: '애쓰지 않으면서 (현재분사 anāyūhant, 남성 단수 목적격 — brāhmaṇaṃ을 꾸밈. 주석서: anāyūhamānaṃ)' },
          { word: 'tiṇṇaṃ', meaning: '건넌 (과거분사 tiṇṇa, 남성 단수 목적격 — brāhmaṇaṃ을 꾸밈. tarati(건너다)는 gacchati처럼 움직임을 나타내는 동사라 과거분사도 능동 ‘건넌’으로 씀. 여기서도 visattikaṃ(집착을)을 목적어로 받음)' },
          { word: 'loke', meaning: '세상에서 (loka, 남성 단수 처소격 — 주석서: sattaloke 중생 세상)' },
          { word: 'visattika’’nti', meaning: '집착을 (visattikā, 여성 단수 목적격 + iti — 주석서: 대상에 들러붙는 갈애)' },
        ],
        translation: '멈추어 서지 않고 애쓰지 않으면서 세상의 집착을 건넌 이를.”',
        cmt: [
          { text: "이 답을 듣자마자 천신은 예류과에 들어, 기쁘고 맑은 마음을 드러내며 이 게송을 읊었다. 이 천신은 깟사빠 부처님의 반열반 뒤로 다른 부처님을 뵌 적이 없었기에 '참으로 오랜만에'라고 했다. '바라문'은 악을 내몬, 번뇌가 다한 바라문이고, '완전히 꺼진'은 오염원이 꺼져 고요해진 것이다. '집착(visattikā)'은 형색 등의 대상에 들러붙고 퍼져 나가기에 그렇게 부르는 갈애이니, 멈추어 서지 않고 애쓰지 않으면서 그 갈애를 건넌 이를 오랜만에 본다는 뜻이다.", src: 'SA 1.18–19', orig: "Imaṃ pañhavissajjanaṃ sutvāva devatā sotāpattiphale patiṭṭhāya tuṭṭhā pasannā attano tuṭṭhiñca pasādañca pakāsayantī cirassaṃ vatāti gāthamāha. Tattha cirassanti cirassa kālassa accayenāti attho. Ayaṃ kira devatā kassapasammāsambuddhaṃ disvā tassa parinibbānato paṭṭhāya antarā aññaṃ buddhaṃ na diṭṭhapubbā, tasmā ajja bhagavantaṃ disvā evamāha. Kiṃ panimāya devatāya ito pubbe satthā na diṭṭhapubboti. Diṭṭhapubbo vā hotu adiṭṭhapubbo vā, dassanaṃ upādāya evaṃ vattuṃ vaṭṭati. Brāhmaṇanti bāhitapāpaṃ khīṇāsavabrāhmaṇaṃ. Parinibbutanti kilesanibbānena nibbutaṃ. Loketi sattaloke. Visattikanti rūpādīsu ārammaṇesu āsattavisattatādīhi kāraṇehi visattikā vuccati taṇhā, taṃ visattikaṃ appatiṭṭhamānaṃ anāyūhamānaṃ tiṇṇaṃ nittiṇṇaṃ uttiṇṇaṃ cirassaṃ vata khīṇāsavabrāhmaṇaṃ passāmīti attho.", para: '1' },
        ],
      },
      {
        pali: 'Idamavoca sā devatā. Samanuñño satthā ahosi.',
        wordByWord: [
          { word: 'Idamavoca', meaning: '이것을 말했다 (idaṃ + avoca — ṃ이 모음 앞에서 m으로)' },
          { word: 'Samanuñño', meaning: '인정하신 (형용사 samanuñña, 남성 단수 주격 — 서술어)' },
          { word: 'satthā', meaning: '스승께서 (satthar, 남성 단수 주격)' },
          { word: 'ahosi', meaning: '되셨다 (hoti의 과거형 3인칭 단수)' },
        ],
        translation: '그 천신은 이렇게 말했다. 스승께서는 인정하셨다.',
      },
      {
        pali: 'Atha kho sā devatā – ‘‘samanuñño me satthā’’ti bhagavantaṃ abhivādetvā padakkhiṇaṃ katvā tatthevantaradhāyīti.',
        wordByWord: [
          { word: 'me', meaning: '나를 (ahaṃ의 단축형, 단수 소유격 — ‘스승께서 나를 인정하신다’)' },
          { word: 'padakkhiṇaṃ', meaning: '오른쪽으로 도는 예를 (padakkhiṇa, 중성 단수 목적격)' },
          { word: 'katvā', meaning: '하고서 (karoti의 절대분사)' },
          { word: 'tatthevantaradhāyīti', meaning: '바로 그 자리에서 사라졌다 (tattha + eva + antaradhāyi + iti — antaradhāyati의 과거형 3인칭 단수)' },
        ],
        translation: '그러자 그 천신은 ‘스승께서 나를 인정하신다’ 하고 세존께 절하고 오른쪽으로 돌고서 바로 그 자리에서 사라졌다.',
      },
    ],
  },
}
