// 기초 다지기 '격변화' 추가 과 7 — -an 어간(attā·brahmā·rājā), 관계·의문대명사의 격변화 (grammar.ts의 GRAMMAR_DATA에 합쳐짐)
// 예문은 모두 VRI 6차 결집본에서 확인: Dhp 157·160·310, SN 22.59, SN 56.11, Khp 5·6, DN 22
import type { GrammarLessonData } from './grammar'

export const GRAMMAR_DECL7: Record<string, GrammarLessonData> = {
  'declension-an': {
    title: '-an 어간 (attā, attano, brahmunā)',
    source: 'Dhammapada 160 (Dhp 160) · Dhp 157 · Dhp 310 · SN 22.59 · SN 56.11',
    verse: 'Attā hi attano nātho, ko hi nātho paro siyā;',
    verseKo: '자기야말로 자기의 의지처이니, 다른 누가 의지처가 되겠는가?',
    explanation: [
      { title: '-an 어간이란', content: 'atta(자기, 자아), brahma(범천), rāja(왕)는 줄기가 본디 -an으로 끝나는 낱말이에요.\n그래서 buddha(-a 어간)와 다르게 변합니다.\n\nbuddho (붓다가) ↔ attā (자기가)\nbuddhassa (붓다의) ↔ attano (자기의)\n\n주격 단수가 -o가 아니라 -ā인 것이 가장 큰 표시예요.' },
      { title: 'atta: attā · attānaṃ · attanā · attano', content: 'Attā hi attano nātho (Dhp 160)\nattā = 자기가 (주격)\nattano = 자기의 (소유격)\n→ 자기야말로 자기의 의지처이다\n\nAttanā hi sudantena, nāthaṃ labhati dullabhaṃ (Dhp 160)\nattanā = 자기에 의해 (도구격) — 잘 길들여진 자기로써 얻기 어려운 의지처를 얻는다\n\nAttānañce piyaṃ jaññā (Dhp 157)\nattānañce = attānaṃ + ce: 만약 자기를 (목적격) 사랑스럽다고 안다면' },
      { title: '무아의 특징경의 attā', content: 'Rūpañca hidaṃ, bhikkhave, attā abhavissa (SN 22.59)\n= 비구들이여, 만약 이 물질이 자아라면\nattā = 자아 (주격)\n\nna meso attā = na me eso attā: 이것은 나의 자아가 아니다\nanattā = an- + attā: 자아가 아님 (부정 접두사)' },
      { title: 'brahmā · rājā', content: 'brahma(범천)는 도구격·소유격에 -u-가 들어가요.\n\nsamaṇena vā brāhmaṇena vā devena vā mārena vā brahmunā vā (SN 56.11)\nbrahmunā = 범천에 의해 (도구격)\n\n복합어 앞자리에서는 brahma- 그대로:\nyāva brahmalokā = 범천의 세계까지 (SN 56.11)\nsabrahmake = 범천이 있는 (세상에서) (SN 56.11)\n\nRājā ca daṇḍaṃ garukaṃ paṇeti (Dhp 310)\nrājā = 왕이 (주격)' },
    ],
    table: {
      headers: ['격 (단수)', 'atta (자기)', 'brahma (범천)', 'rāja (왕)'],
      rows: [
        ['주격', 'attā', 'brahmā', 'rājā'],
        ['목적격', 'attānaṃ', 'brahmānaṃ', 'rājānaṃ'],
        ['도구격', 'attanā', 'brahmunā', 'raññā'],
        ['여격·소유격', 'attano', 'brahmuno', 'rañño'],
        ['탈격', 'attanā', 'brahmunā', 'raññā'],
      ],
      paliCols: [1, 2, 3],
    },
    check: [
      { q: 'Attā hi attano nātho 에서 attano 의 격은?', options: ['소유격 (자기의)', '주격 (자기가)', '처소격 (자기에게서)'], answer: 0,
        explain: '-an 어간 atta의 소유격 단수는 attano: 자기의 의지처.' },
      { q: 'attā 와 같은 자리(주격 단수)에 오는 -a 어간의 꼴은?', options: ['buddhassa', 'buddho', 'buddhena'], answer: 1,
        explain: '-a 어간은 주격 단수가 -o, -an 어간은 -ā예요: buddho ↔ attā.' },
      { q: 'brahmunā vā 의 brahmunā 는?', options: ['범천의 세계', '범천에 의해 (도구격)', '범천들이 (복수)'], answer: 1,
        explain: 'brahma는 도구격에 -u-가 들어가요: brahmunā (SN 56.11).' },
    ],
  },
  'pronoun-ya-ka': {
    title: '관계·의문대명사의 격변화 (yāni, yassa, ko, kenaci)',
    source: 'Khuddakapāṭha 6 보배경 (Khp 6) · Khp 5 · SN 22.59 · SN 56.11 · Dhp 160 · DN 22',
    verse: 'Yānīdha bhūtāni samāgatāni, bhummāni vā yāni va antalikkhe;',
    verseKo: '여기 모여든 존재들은 그 누구든, 땅에 사는 것이든 허공에 사는 것이든',
    explanation: [
      { title: 'ya-(관계)는 성·수에 따라 바뀌어요', content: '‘관계대명사’ 과에서 남성 단수 yo … so를 배웠지요.\n꾸미는 이름씨가 중성 복수면 yāni, 여성이면 yā가 됩니다.\n\nYānīdha bhūtāni (Khp 6)\nyānīdha = yāni + idha\nyāni = ~인 것들은 (중성 복수 주격) — bhūtāni(존재들, 중성 복수)에 맞춤\n\nYā kāci vedanā (SN 22.59)\nyā = ~인 (여성 단수 주격) — vedanā(느낌, 여성)에 맞춤' },
      { title: '다른 격의 ya-', content: 'cittaṃ yassa na kampati (Khp 5)\nyassa = ~의 (소유격 단수): 그 사람의 마음이 흔들리지 않는\n\nYaṃ panāniccaṃ dukkhaṃ vā taṃ sukhaṃ vā (SN 22.59)\nyaṃ … taṃ = 무상한 것, 그것은 (중성 단수 주격)\n\nYasmā ca kho, bhikkhave, rūpaṃ anattā, tasmā … (SN 22.59)\nyasmā … tasmā = ~이기 때문에, 그러므로 (탈격)' },
      { title: 'ka-(의문): 누구·무엇·어떤', content: 'ko hi nātho paro siyā (Dhp 160)\nko = 누가 (남성 단수 주격)\n\nTaṃ kiṃ maññatha (SN 22.59)\nkiṃ = 무엇을, 어떻게 (중성)\n\nKatame dve? (SN 56.11) = 무엇이 둘인가?\nKatamā ca sā, bhikkhave, majjhimā paṭipadā (SN 56.11)\nkatamā = 어떤 (여성) — paṭipadā(길, 여성)에 맞춤\nKatamañca, bhikkhave, dukkhaṃ ariyasaccaṃ? (DN 22)\nkatamaṃ = 어떤 (중성) — saccaṃ(중성)에 맞춤' },
      { title: '-ci · -ci를 붙이면 ‘누구든, 무엇이든’', content: 'ka- 뒤에 ci(또는 cana)를 붙이면 ‘누구든, 어떤 ~이든’이 돼요.\n\nyaṃ kiñci rūpaṃ (SN 22.59) = 어떤 물질이든\nkiñci = kiṃ + ci\n\nbrahmunā vā kenaci vā lokasmiṃ (SN 56.11)\nkenaci = kena + ci: 세상의 그 누구에 의해서도 (도구격)' },
    ],
    table: {
      headers: ['격', 'ya- 남·중·여', 'ka- 남·중·여'],
      rows: [
        ['주격 단수', 'yo · yaṃ · yā', 'ko · kiṃ · kā'],
        ['목적격 단수', 'yaṃ · yaṃ · yaṃ', 'kaṃ · kiṃ · kaṃ'],
        ['도구격 단수', 'yena · yena · yāya', 'kena · kena · kāya'],
        ['여격·소유격 단수', 'yassa · yassa · yassā', 'kassa · kassa · kassā'],
        ['탈격 단수', 'yasmā', 'kasmā (왜)'],
        ['주격 복수', 'ye · yāni · yā', 'ke · kāni · kā'],
      ],
      paliCols: [1, 2],
    },
    check: [
      { q: 'Yānīdha bhūtāni 의 yāni 가 중성 복수인 까닭은?', options: ['bhūtāni(중성 복수)에 맞추어서', 'idha와 이어져서', '여성이어서'], answer: 0,
        explain: '관계대명사는 가리키는 이름씨의 성·수·격을 따라요: bhūtāni → yāni.' },
      { q: 'cittaṃ yassa na kampati 의 yassa 는?', options: ['~하는 자가 (주격)', '~하는 자의 (소유격)', '~하는 곳에서 (처소격)'], answer: 1,
        explain: 'yassa는 소유격 단수: 그 사람의 마음이 흔들리지 않는다 (Khp 5).' },
      { q: 'kenaci 의 뜻은?', options: ['누구에 의해서도 (그 누구든)', '왜', '무엇이 둘인가'], answer: 0,
        explain: 'kena(누구에 의해, 도구격) + ci: 그 누구에 의해서도 (SN 56.11).' },
    ],
  },
}
