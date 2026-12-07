// 기초 다지기 '문장 구조' 추가 과 9 — 부사 만들기 (-ṃ, -ena, -so, -dhā) (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
// 예문은 모두 VRI 6차 결집본에서 확인: DN 2 (M 1.0047·1.0073), DN 6 (M 1.0149), SN 22.5 (M 2.0012), MN 14 (M 1.0131),
// DN 16 (M 2.0121), DN 15 (M 2.0058), AN 1.15 (M 1.0003), DN 18 (M 2.0173)
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_SENTENCE9: Record<string, GrammarLessonData> = {
  adverbs: {
    title: '부사 만들기 (sādhukaṃ, yena … tena, sabbaso, bahudhā)',
    source: 'Dīgha Nikāya 2 사문과경 (DN 2) · DN 6 · DN 15 · SN 22.5 · AN 1.15',
    verse: 'ekopi hutvā bahudhā hoti, bahudhāpi hutvā eko hoti',
    verseKo: '하나였다가 여럿이 되고, 여럿이었다가 하나가 된다.',
    explanation: [
      { title: '부사란?', content: '부사는 동사를 꾸며 ‘어떻게, 어디로, 얼마나’를 알려 주는 말이에요.\n빠알리어에는 따로 외울 부사도 있지만(idha 여기에, evaṃ 이와 같이), 이름씨·형용사에 끝을 붙여 만드는 부사가 아주 많아요.\n\n이번 과에서는 경전에 자주 나오는 네 가지 끝을 봐요: -ṃ · -ena · -so · -dhā' },
      { title: '① -ṃ : 중성 목적격 꼴 그대로', content: '형용사의 중성 목적격 단수(-ṃ)를 그대로 부사로 써요.\n\nsuṇātha sādhukaṃ manasi karotha (DN 6) = 들어라, 잘 마음에 새겨라\nsādhukaṃ = 잘 (sādhuka 좋은)\n\nsamāhito, bhikkhave, bhikkhu yathābhūtaṃ pajānāti (SN 22.5)\n= 비구들이여, 삼매에 든 비구는 있는 그대로 꿰뚫어 안다\nyathābhūtaṃ = 있는 그대로 (yathā ~대로 + bhūta 있는)' },
      { title: '② -ena : 도구격 꼴', content: '도구격 단수 -ena가 ‘~쪽으로, ~하게’라는 부사가 돼요.\n\nyena bhagavā tenupasaṅkami (DN 2) = 세존께서 계신 곳으로 다가갔다\nyena … tena = ‘어느 쪽에 … 그쪽으로’ (tena + upasaṅkami 연성)\n\nuttarena ca dakkhiṇena ca sattayojanāni vitthārena (DN 16)\n= 북쪽과 남쪽으로 너비가 일곱 요자나\n\n‘Na kho, āvuso gotama, sukhena sukhaṃ adhigantabbaṃ, dukkhena kho sukhaṃ adhigantabbaṃ’ (MN 14, 니간타들의 말)\n= 즐겁게 해서는 즐거움을 얻을 수 없고, 괴롭게 해야 즐거움을 얻는다' },
      { title: '③ -so : ~하게, ~대로', content: 'sabbaso rūpasaññānaṃ samatikkamā (DN 15) = 물질에 대한 인식을 완전히 넘어서\nsabbaso = 완전히, 모든 면에서 (sabba 모든 + -so)\n\nyoniso manasi karoti (DN 18) = 이치에 맞게 마음에 잡도리한다\nAyoniso, bhikkhave, manasi karoto … vicikicchā uppajjati (AN 1.15)\n= 비구들이여, 이치에 맞지 않게 마음에 잡도리하는 자에게 … 의심이 생긴다\nayoniso = a- (아님) + yoniso — ‘부정 접두사’ 과에서 본 a-예요' },
      { title: '④ -dhā : ~가지로, ~겹으로', content: '수나 양을 나타내는 말에 -dhā를 붙이면 ‘~가지로’가 돼요.\n\nekopi hutvā bahudhā hoti (DN 2) = 하나였다가 여럿이 된다\nbahudhā = 여럿으로, 여러 가지로 (bahu 많은 + -dhā)\n\nAddhā hi dānaṃ bahudhā pasatthaṃ (Pv 4.1) = 참으로 보시는 여러 가지로 칭찬받았다\n\n참고: hutvā는 hoti의 절대분사(~이었다가), ekopi = eko + pi (하나도) — ‘절대분사’ 과와 ‘강조하는 작은 낱말’ 과에서 봤어요.' },
    ],
    table: {
      headers: ['부사', '만든 법', '뜻', '경전'],
      rows: [
        ['sādhukaṃ', 'sādhuka + -ṃ', '잘', 'DN 6'],
        ['yathābhūtaṃ', 'yathā + bhūta + -ṃ', '있는 그대로', 'SN 22.5'],
        ['yena … tena', 'ya- · ta- + -ena', '어느 쪽에 … 그쪽으로', 'DN 2'],
        ['dakkhiṇena', 'dakkhiṇa + -ena', '남쪽으로', 'DN 16'],
        ['sukhena', 'sukha + -ena', '즐겁게, 쉽게', 'MN 14'],
        ['sabbaso', 'sabba + -so', '완전히, 모든 면에서', 'DN 15'],
        ['yoniso', 'yoni + -so', '이치에 맞게', 'DN 18'],
        ['bahudhā', 'bahu + -dhā', '여럿으로, 여러 가지로', 'DN 2'],
      ],
      paliCols: [0],
    },
    check: [
      { q: 'suṇātha sādhukaṃ manasi karotha 의 sādhukaṃ 은?', options: ['좋은 것을 (목적어)', '잘 (부사)', '좋은 분이여 (호격)'], answer: 1,
        explain: '중성 목적격 꼴 -ṃ이 부사로 쓰였어요: ‘잘 마음에 새겨라’ (DN 6).' },
      { q: 'yena bhagavā tenupasaṅkami 의 뜻은?', options: ['세존에 의해 다가갔다', '세존께서 계신 곳으로 다가갔다', '세존과 함께 다가갔다'], answer: 1,
        explain: 'yena … tena = ‘어느 쪽에 … 그쪽으로’. 도구격 꼴이지만 ‘~에 의해’가 아니라 방향을 나타내는 부사예요 (DN 2).' },
      { q: 'bahudhā 의 -dhā 가 나타내는 것은?', options: ['~가지로, ~겹으로', '~때문에', '~하고서'], answer: 0,
        explain: 'bahu(많은) + -dhā = 여럿으로. ekopi hutvā bahudhā hoti (DN 2).' },
      { q: 'sabbaso rūpasaññānaṃ samatikkamā 의 sabbaso 는?', options: ['모든 것을', '모든 이의', '완전히'], answer: 2,
        explain: 'sabba + -so = 완전히, 모든 면에서 — ‘물질에 대한 인식을 완전히 넘어서’ (DN 15).' },
    ],
  },
}
