// 기초 다지기 '격변화' 추가 과 5 — 격의 쓰임: 도구격, 여격, 탈격, 소유격·처소격 (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
// 예문은 모두 경전 과(VRI 6차 결집본 대조 완료)에 들어 있는 문장에서 가져옴
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_CASE: Record<string, GrammarLessonData> = {
  'case-instrumental': {
    title: '도구격의 쓰임 (-ena: ~로써, ~에 의해)',
    source: 'Khuddakapāṭha 9 (Khp 9)',
    verse: 'Mātā yathā niyaṃ puttamāyusā ekaputtamanurakkhe',
    verseKo: '어머니가 자신의 외아들을 목숨 다해 보호하듯',
    explanation: [
      { title: '도구격의 모양', content: '남성·중성 -a 어간\n단수 -ena: kusalena, dassanena, tathāgatena\n복수 -ehi: kākehi (까마귀들에 의해)\n\n-as·-us 어간: -asā·-usā\nmanasā (마음으로), āyusā (목숨으로)\n\n-ant 어간: -atā\nbhagavatā (세존에 의해)' },
      { title: '① 수단·방법 (~로써)', content: 'puttamāyusā = puttaṃ + āyusā\nāyusā = 목숨으로써 (āyu의 도구격)\n→ 아들을 목숨으로써 (목숨 다해) 보호하듯\n\n무엇을 써서 하는지를 나타내요.' },
      { title: '② 행위자 (~에 의해)', content: '수동의 뜻을 가진 낱말(과거분사·미래수동분사·수동태)과 함께 쓰이면 ‘누가 했는지’를 나타내요.\n\nSvākkhāto bhagavatā dhammo\n= 세존에 의해 잘 설해진 법 (AN 11.12)\n\nKaraṇīyamatthakusalena\n= karaṇīyaṃ + attha-kusalena\n= 이익에 능숙한 이에 의해 해야 할 일 (Khp 9)\n\nkākehi vā khajjamānaṃ\n= 까마귀들에 의해 뜯어 먹히는 (DN 22)' },
      { title: '③ 같음·갖춤', content: 'samaṃ(같은)과 함께: ~와 같은\nNa no samaṃ atthi tathāgatena\n= 여래와 같은 것은 결코 없다 (Khp 6)\n\nsampanna(갖춘)와 함께: ~을 갖춘\nsīlavā dassanena sampanno\n= 계를 지니고 봄(바른 견해)을 갖춘 (Khp 9)' },
    ],
    table: {
      headers: ['낱말', '나누어 보기', '쓰임', '뜻'],
      rows: [
        ['āyusā', 'āyu + -sā', '수단', '목숨으로써'],
        ['bhagavatā', 'bhagavant + -atā', '행위자', '세존에 의해'],
        ['kusalena', 'kusala + -ena', '행위자', '능숙한 이에 의해'],
        ['kākehi', 'kāka + -ehi (복수)', '행위자', '까마귀들에 의해'],
        ['tathāgatena', 'tathāgata + -ena', '같음 (samaṃ과)', '여래와'],
        ['dassanena', 'dassana + -ena', '갖춤 (sampanno와)', '봄을 (갖춘)'],
      ],
      paliCols: [0],
    },
    check: [
      { q: 'puttamāyusā 의 āyusā 는 어떤 뜻으로 쓰였나요?', options: ['목숨에서 (출발점)', '목숨으로써 (수단)', '목숨의 (소유)'], answer: 1,
        explain: 'āyusā는 āyu(목숨)의 도구격. ‘목숨으로써’, 곧 목숨 다해 보호한다는 뜻이에요.' },
      { q: 'Svākkhāto bhagavatā dhammo 에서 bhagavatā 의 뜻은?', options: ['세존께', '세존에 의해', '세존의'], answer: 1,
        explain: '과거분사 svākkhāta(잘 설해진)와 함께 쓰인 도구격이라 ‘누가 설했는지’, 곧 행위자를 나타내요.' },
      { q: '-a 어간 복수 도구격 어미는?', options: ['-ena', '-ehi', '-ānaṃ'], answer: 1,
        explain: 'kāka(까마귀) → kākehi(까마귀들에 의해). -ehi는 탈격 복수와 모양이 같아요.' },
    ],
  },

  'case-dative': {
    title: '여격의 쓰임 (-āya: ~을 위해, ~에게)',
    source: 'Dīgha Nikāya 22 (DN 22)',
    verse: 'Ekāyano ayaṃ, bhikkhave, maggo sattānaṃ visuddhiyā, sokaparidevānaṃ samatikkamāya',
    verseKo: '비구들이여, 중생의 청정을 위해, 슬픔과 비탄을 넘기 위해 — 이 하나의 길이 있으니',
    explanation: [
      { title: '여격의 모양', content: '남성·중성 -a 어간: -āya\nsamatikkama → samatikkamāya (넘기 위해)\n\n여성 -ā 어간: -āya\n(sacchi)kiriyā → sacchikiriyāya (실현을 위해)\n\n여성 -i 어간: -iyā\nvisuddhi → visuddhiyā (청정을 위해)\n\n-ant 어간: -ato\nbhagavant → bhagavato (세존께)' },
      { title: '① 목적 (~을 위해)', content: '대념처경 첫머리에는 ‘~을 위해’가 다섯 번 이어져요.\n\nsattānaṃ visuddhiyā — 중생의 청정을 위해\nsokaparidevānaṃ samatikkamāya — 슬픔과 비탄을 넘기 위해\ndukkhadomanassānaṃ atthaṅgamāya — 괴로움과 근심을 사라지게 하기 위해\nñāyassa adhigamāya — 성스러운 도를 얻기 위해\nnibbānassa sacchikiriyāya — 열반을 실현하기 위해' },
      { title: '② 받는 이 (~에게, ~께)', content: 'Namo tassa bhagavato\n= 그 세존께 예경합니다\n\nte bhikkhū bhagavato paccassosuṃ\n= 그 비구들이 세존께 응답하였다 (SN 45.8)' },
      { title: '소유격과 같은 꼴', content: '-assa, -ato, 복수 -ānaṃ은 여격과 소유격이 모양이 같아요. 문맥으로 구별해요.\n\nsattānaṃ visuddhiyā\nsattānaṃ = 중생들의 (소유격)\nvisuddhiyā = 청정을 위해 (여격)\n\n‘~을 위해’로 옮기면 여격, ‘~의’로 옮기면 소유격이에요.\n\nnāññamaññassa dukkhamiccheyya (Khp 9)\naññamaññassa = 서로의 (소유격)\n= 서로가 서로의 괴로움을 바라지 말기를\n괴로움(dukkhaṃ)이 누구의 것인지를 나타내니 소유격이에요. 우리말 ‘~에게’로 옮겨진다고 다 여격은 아니에요.' },
    ],
    table: {
      headers: ['낱말', '어간', '어미', '뜻'],
      rows: [
        ['visuddhiyā', 'visuddhi (여성 -i)', '-iyā', '청정을 위해'],
        ['samatikkamāya', 'samatikkama (남성 -a)', '-āya', '넘기 위해'],
        ['sacchikiriyāya', 'sacchikiriyā (여성 -ā)', '-āya', '실현을 위해'],
        ['bhagavato', 'bhagavant (-ant)', '-ato', '세존께'],
      ],
      paliCols: [0],
    },
    check: [
      { q: 'nibbānassa sacchikiriyāya 에서 sacchikiriyāya 의 뜻은?', options: ['실현의', '실현을 위해', '실현에서'], answer: 1,
        explain: 'sacchikiriyā(여성 -ā 어간)의 여격 -āya. 목적 ‘~을 위해’를 나타내요.' },
      { q: 'visuddhi(청정)의 여격 단수는?', options: ['visuddhiyā', 'visuddhiṃ', 'visuddhīnaṃ'], answer: 0,
        explain: '여성 -i 어간의 여격 단수는 -iyā예요.' },
      { q: 'Namo tassa bhagavato 의 bhagavato 는?', options: ['세존께 (여격)', '세존에 의해 (도구격)', '세존이 (주격)'], answer: 0,
        explain: 'namo(예경)를 받는 분이라 여격. ‘그 세존께 예경합니다’예요.' },
    ],
  },

  'case-ablative': {
    title: '탈격의 쓰임 (-ā: ~으로부터, ~때문에)',
    source: 'Dīgha Nikāya 22 (DN 22)',
    verse: 'Imameva kāyaṃ uddhaṃ pādatalā adho kesamatthakā tacapariyantaṃ',
    verseKo: '이 몸을 발바닥에서 위로, 머리카락 끝에서 아래로, 피부로 둘러싸인',
    explanation: [
      { title: '탈격의 모양', content: '-a 어간 단수: -ā (또는 -asmā·-amhā)\npādatala → pādatalā (발바닥으로부터)\nkesamatthaka → kesamatthakā (머리카락 끝으로부터)\n\n대명사: -smā·-mhā\nta → tasmā, tamhā (그것으로부터, 그러므로)\n\n복수: -ehi (도구격과 같은 꼴)\nkāmehi, akusalehi dhammehi' },
      { title: '① 출발점 (~으로부터)', content: 'uddhaṃ pādatalā adho kesamatthakā\n= 발바닥에서 위로, 머리카락 끝에서 아래로 (DN 22)\n\ntamhā tamhā sattanikāyā cuti\n= 이런저런 중생의 무리로부터 떠남 (DN 22)' },
      { title: '② 떨어짐 (~으로부터 떠나)', content: 'Āratī viratī pāpā\n= 악에서 멀리하고 삼감 (Snp 2.4)\n\nvivicceva kāmehi vivicca akusalehi dhammehi\n= 감각적 쾌락들에서 떨어지고, 불선한 법들에서 떨어져 (SN 45.8)\n→ kāmehi, dhammehi는 모양은 도구격과 같지만 여기서는 탈격이에요.' },
      { title: '③ 까닭 (~때문에, ~으로)', content: 'Vitakkavicārānaṃ vūpasamā\n= 일으킨 생각과 지속적 고찰이 가라앉음으로 (SN 45.8)\n\nTasmātiha, bhikkhave\n= 그러므로, 비구들이여 (SN 22.59)\ntasmā = 그것 때문에 → 그러므로\n\n참고: ‘~보다’(비교)도 탈격으로 나타내요.' },
    ],
    table: {
      headers: ['낱말', '나누어 보기', '쓰임', '뜻'],
      rows: [
        ['pādatalā', 'pādatala + -ā', '출발점', '발바닥에서'],
        ['sattanikāyā', 'sattanikāya + -ā', '출발점', '중생의 무리로부터'],
        ['pāpā', 'pāpa + -ā', '떨어짐', '악에서'],
        ['kāmehi', 'kāma + -ehi (복수)', '떨어짐', '감각적 쾌락들에서'],
        ['vūpasamā', 'vūpasama + -ā', '까닭', '가라앉음으로'],
        ['tasmā', 'ta + -smā', '까닭', '그러므로'],
      ],
      paliCols: [0],
    },
    check: [
      { q: 'uddhaṃ pādatalā 의 pādatalā 는?', options: ['발바닥을', '발바닥으로부터', '발바닥의'], answer: 1,
        explain: 'pādatala의 단수 탈격 -ā. 출발점 ‘~으로부터’예요.' },
      { q: 'Āratī viratī pāpā 에서 pāpā 의 쓰임은?', options: ['떨어짐 (악으로부터)', '수단 (악으로써)', '받는 이 (악에게)'], answer: 0,
        explain: '삼가고 멀리하는 대상은 탈격으로 나타내요. ‘악으로부터 멀리함’이에요.' },
      { q: 'tasmā 의 뜻은?', options: ['그에게', '그러므로', '그와 함께'], answer: 1,
        explain: 'ta의 탈격 ‘그것 때문에’ → ‘그러므로’. 까닭을 나타내는 탈격이에요.' },
    ],
  },

  'case-gen-loc': {
    title: '소유격·처소격의 쓰임 (-assa ~의, -e ~에서)',
    source: 'Dīgha Nikāya 22 (DN 22)',
    verse: 'Ekaṃ samayaṃ bhagavā kurūsu viharati kammāsadhammaṃ nāma kurūnaṃ nigamo',
    verseKo: '한때 세존께서 꾸루 나라에 머무셨다. 깜마사담마라는 꾸루 사람들의 마을이 있다',
    explanation: [
      { title: '소유격 (~의)', content: '-a 어간 단수 -assa, 복수 -ānaṃ\nAnāthapiṇḍikassa ārāme = 아나타삔디까의 원림에서\nkurūnaṃ nigamo = 꾸루 사람들의 마을\nsattānaṃ = 중생들의\n\n행위를 나타내는 명사 앞에서는 ‘~을’로 옮겨요.\nAsevanā ca bālānaṃ = 어리석은 자들을 가까이하지 않음 (Snp 2.4)\nPūjā ca pūjaneyyānaṃ = 공양받을 만한 분들께 공양함' },
      { title: '처소격의 모양', content: '-a 어간 단수: -e 또는 -smiṃ·-mhi\nJetavane, ārāme, kāye\nimasmiṃ kāye (이 몸에)\n\n여성 -ī 어간 단수: -iyaṃ\nSāvatthī → Sāvatthiyaṃ (사왓티에)\n\n복수: -esu, -ūsu\nsabbabhūtesu, dhammesu, kurūsu' },
      { title: '처소격의 쓰임', content: '① 곳 (~에서, ~에)\nbhagavā kurūsu viharati = 세존께서 꾸루 나라에 머무셨다\n\n② 때 (~에)\npaṭhamasmiṃ gimhe = 첫 여름에 (Khp 6)\n\n③ 대상 (~에 대해)\nsabbabhūtesu … mānasaṃ bhāvaye = 모든 존재에 대해 마음을 닦으라 (Khp 9)\nrūpasmimpi nibbindati = 물질에 대해서도 싫어하여 떠난다 (SN 22.59)\n\n④ 처소격 절대구(evaṃ vutte)는 ‘문장 구조’에서 따로 배워요.' },
    ],
    table: {
      headers: ['낱말', '격', '쓰임', '뜻'],
      rows: [
        ['kurūnaṃ', '복수 소유격', '소유', '꾸루 사람들의'],
        ['bālānaṃ', '복수 소유격', '행위의 대상', '어리석은 자들을 (가까이함)'],
        ['kurūsu', '복수 처소격', '곳', '꾸루 나라에'],
        ['Sāvatthiyaṃ', '단수 처소격', '곳', '사왓티에'],
        ['gimhe', '단수 처소격', '때', '여름에'],
        ['sabbabhūtesu', '복수 처소격', '대상', '모든 존재에 대해'],
      ],
      paliCols: [0],
    },
    check: [
      { q: 'kurūsu viharati 의 kurūsu 는?', options: ['꾸루 사람들의', '꾸루 나라에', '꾸루 사람들에 의해'], answer: 1,
        explain: '-ūsu는 복수 처소격. 머무는 곳을 나타내요.' },
      { q: 'Asevanā ca bālānaṃ 을 옮긴 것으로 알맞은 것은?', options: ['어리석은 자들의 가까이하지 않음', '어리석은 자들을 가까이하지 않음', '어리석은 자들에게서 가까이하지 않음'], answer: 1,
        explain: 'asevanā(가까이하지 않음)라는 행위 앞의 소유격이라 ‘~을’로 옮겨요.' },
      { q: 'sabbabhūtesu … mānasaṃ bhāvaye 에서 sabbabhūtesu 의 쓰임은?', options: ['곳', '때', '대상 (~에 대해)'], answer: 2,
        explain: '마음을 닦는 대상이 ‘모든 존재’라는 뜻의 처소격이에요.' },
    ],
  },
}
