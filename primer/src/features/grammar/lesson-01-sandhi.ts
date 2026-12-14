// 연성법 (빠알리 프라이머 2장) — 경전 실례 포함
import type { StepWithoutId } from './types'

export const LESSON_01_SANDHI: StepWithoutId[] = [
  // ─── 도입 ───
  {
    type: 'intro',
    title: '연성법 (Sandhi)',
    subtitle: '단어 연결 규칙 — 빠알리 프라이머 2장',
    description:
      '빠알리어에서 두 단어가 만날 때\n소리가 변하는 규칙입니다.\n\n' +
      '(1) 모음의 연성법 ①~⑨\n(2) 자음의 연성법 ⑩~⑬\n(3) 억제음(ṃ)의 연성법\n\n' +
      '경전을 읽을 때 단어 경계를 파악하는\n핵심 열쇠입니다.',
    icon: '🔗',
  },

  // ═══════════════════════════════════════
  //  (1) 모음의 연성법
  // ═══════════════════════════════════════

  // ① 앞 모음 탈락 (삭제)
  {
    type: 'teach-grammar',
    icon: '✂️',
    title: '① 앞 모음 탈락 (삭제)',
    example:
      'na + atthi → natthi\neva + idaṃ → evidaṃ\n' +
      'saññā + uppādo → saññuppādo\naṭṭhikāni + eva → aṭṭhikāneva',
    exampleKo:
      '없다 (na + 있다)\n바로 이것 (eva + 이것)\n' +
      '인식의 생겨남\n뼈들만',
    explanation:
      '앞 단어의 끝 모음이 탈락하고\n뒷 단어와 바로 붙습니다.\n\n' +
      '경전에서 가장 흔한 패턴:\n' +
      '• natthi = na(아니다) + atthi(있다) → "없다"\n' +
      '• saññuppādo = saññā + uppādo → ā 탈락',
    detail: "연성 규칙을 빠알리 문법서에서 확인한 근거입니다.\n\n■ 규칙\n• 『깟짜야나 문법』 12 \"Sarā sare lopaṃ\" — 모음 앞의 모음은 떨어진다. 예 Yassindriyāni(yassa + indriyāni), No hetaṃ bhante(no hi etaṃ), sametāyasmā(sametu āyasmā) (M 43쪽).\n• 『빠다루빠싯디』 13은 \"Lopoti adassanaṃ anuccāraṇaṃ\" — 떨어짐(lopa)이란 보이지 않고 소리 내지 않는 것이라 풀고, 일곱째 격(sare)으로 정한 규칙은 늘 앞의 것에 일어난다고 덧붙입니다 (M 7쪽).\n• 『빠다루빠싯디』 14의 예: lokaggapuggalo, paññindriyaṃ(paññā + indriyaṃ), tīṇimāni, nohetaṃ, bhikkhunovādo(bhikkhuno + ovādo), sabbeva(sabbe + eva) (M 8쪽).\n• 『목갈라나 문법』 1.26 \"Saro lopo sare\": tatrime(tatra + ime), saddhindriyaṃ, nohetaṃ, bhikkhunovādo, puttāmatthi, asantettha (M 59쪽).\n\n■ 떨어진 뒤 남는 모음이 바뀌기도 함\n• 앞 a·ā가 떨어진 뒤 뒤의 i·u가 e·o로 바뀌기도 합니다: 『깟짜야나 문법』 14 \"Kvacāsavaṇṇaṃ lutte\" (M 43~44쪽), 『빠다루빠싯디』 16의 예 upekkhati(upa + ikkhati), jineritaṃ, nopeti(na + upeti), candodayo(canda + udayo) (M 10쪽). → ③ 카드\n• 뒤 모음이 길어지기도 합니다 → ② 카드",
  },

  // ② 앞 모음 탈락 + 뒷 모음 장음화
  {
    type: 'teach-grammar',
    icon: '✂️',
    title: '② 앞 모음 탈락 + 뒷 모음 장음화',
    example:
      'idha + upapanno → idhūpapanno\n' +
      'upahato + ayaṃ → upahatāyaṃ\n' +
      'sace + ayaṃ → sacāyaṃ',
    exampleKo:
      '여기에 태어난 (idha + 태어난)\n' +
      '파괴된 이것 (upahato + 이것)\n' +
      '만약 이것이 (sace + 이것)',
    explanation:
      '앞 모음이 탈락한 후, 뒷 모음이\n보상적으로 장음화됩니다.\n\n' +
      '삭제(omission) + 보상(compensation):\n' +
      '• idha + upapanno: a 탈락 → u가 ū로\n' +
      '• sace + ayaṃ: e 탈락 → a가 ā로',
    detail: "연성 규칙을 빠알리 문법서에서 확인한 근거입니다.\n\n■ 규칙\n• 『깟짜야나 문법』 15 \"Dīghaṃ\" — 앞 모음이 떨어진 뒤 뒤 모음이 길어지기도(kvaci) 한다. 예 Saddhīdha vittaṃ(saddhā + idha), anāgārehi cūbhayaṃ(ca + ubhayaṃ). 길어지지 않는 예: Pañcahupāli, Natthaññaṃ (M 44쪽).\n• 『빠다루빠싯디』 17은 이 카드의 예 그대로 sace ayaṃ → sacāyaṃ을 들고, 그 밖에 tatrāyaṃ, buddhānussati, tadāhaṃ, yānīdha, gacchāmīti, bahūpakāraṃ, madhūdakaṃ, tathūpamaṃ(tathā + upamaṃ), kammūpanissayo, vūpasamo(vi + upasamo)를 듭니다. 길어지는 것은 떨어진 앞 모음과 같은 자리의 긴 모음이 아니라 뒤 모음 자신의 긴 꼴(savaṇṇadīgha)입니다 (M 11쪽).\n• 같은 곳의 '길어지지 않는 예': tīṇimāni, pañcaṅgiko, satindriyaṃ, gacchāmahaṃ, natthaññaṃ (M 11쪽).\n\n■ 6차 결집본의 예\n• idhūpapanno는 경전에 자주 나옵니다: '…so tato cuto idhūpapanno'ti (위방가 829단락 등).",
  },

  // ③ 혼유 (결합)
  {
    type: 'teach-grammar',
    icon: '🔗',
    title: '③ 혼유 — 서로 결합 (contamination)',
    example:
      'na + assa → nāssa\nsu + akkhāto → svakkhāto\n' +
      'kaṭṭha + udakaṃ → kaṭṭhodakaṃ\n' +
      'vi + ākaroti → vyākaroti\nanu + āgacchati → anvāgacchati',
    exampleKo:
      '그의 ~않다\n잘 설해진\n' +
      '장작과 물\n설명하다, 답하다\n따라오다',
    explanation:
      '두 모음이 합쳐서 새로운 소리가 됩니다.\n\n' +
      '• a + a → ā: na + assa → nāssa\n' +
      '• u + a → va: su + akkhāto → svakkhāto\n' +
      '• a + u → o: kaṭṭha + udakaṃ → kaṭṭhodakaṃ\n' +
      '• i + ā → yā: vi + ākaroti → vyākaroti\n' +
      '• u + ā → vā: anu + āgacchati → anvāgacchati\n\n' +
      '※ svakkhāto, vyākaroti, anvāgacchati는 구조상\n' +
      '⑦번(i→y, u→v)과 같은 유형의 변화이기도 합니다.',
    detail: "연성 규칙을 빠알리 문법서에서 확인한 근거입니다.\n\n빠알리 문법서는 '두 모음이 섞인다'는 규칙을 따로 두지 않고, 아래 규칙들이 함께 일어난 것으로 풉니다.\n\n■ a + a → ā (nāssa)\n• 앞 a가 떨어지고(『깟짜야나 문법』 12) 뒤 a가 길어진 것(15 \"Dīghaṃ\"). 『빠다루빠싯디』 17의 예 sātthikā(sa + atthikā), paññavāssa(paññavā + assa), tadāhaṃ (M 11쪽). → ② 카드\n\n■ a + u → o, a + i → e (kaṭṭhodakaṃ)\n• 『깟짜야나 문법』 14 \"Kvacāsavaṇṇaṃ lutte\" — 앞 모음이 떨어지면 뒤 모음이 다른 소리(e·o)가 되기도 한다. 예 bandhusseva(bandhussa + iva), Saṅkhyaṃ nopeti(na + upeti) (M 43~44쪽).\n• 『빠다루빠싯디』 16: upekkhati, upeto, avecca, jineritaṃ(jina + īritaṃ), nopeti, candodayo(canda + udayo), yathodake(yathā + udake). 이 일은 앞의 a·ā가 떨어졌을 때만 일어난다고 합니다 (M 10쪽).\n• 『목갈라나 문법』 1.29 \"Yuvaṇṇānameo luttā\": tassedaṃ, vāteritaṃ, nopeti, vodakaṃ (M 59~60쪽).\n\n■ u + a → va, i + ā → yā (svakkhāto, vyākaroti, anvāgacchati)\n• u·o → v: 『깟짜야나 문법』 18 \"Vamodudantānaṃ\" (M 45쪽). 『빠다루빠싯디』 20의 예 svāgataṃ(su + āgataṃ), svākāro, anvaddhamāsaṃ(anu + addhamāsaṃ), anveti(anu + eti), bahvābādho (M 13쪽).\n• i → y: 『깟짜야나 문법』 21 \"Ivaṇṇo yaṃ navā\" (M 47쪽). 『빠다루빠싯디』 21의 예 byañjanaṃ(vi + añjanaṃ), byākato(vi + ākato), nadyāsanno (M 14쪽).\n• 『목갈라나 문법』 1.30 \"Yavā sare\"가 둘을 함께 정합니다: byākato, iccassa, svāgataṃ (M 60쪽).\n• svakkhāto의 a가 길어진 svākkhāto도 있습니다: 『빠다루빠싯디』 37 (M 24쪽).\n\n■ 6차 결집본의 표기\n• 결집본은 vi + ā를 대개 v가 아닌 b로 적습니다: byākaroti(약 120곳), vyākaroti(1곳). 『빠다루빠싯디』 34도 viyākāsi와 byākāsi를 함께 듭니다 (M 19쪽).",
  },

  // ④ 자음 삽입
  {
    type: 'teach-grammar',
    icon: '➕',
    title: '④ 자음 삽입 (insertion)',
    example:
      'na + idaṃ → nayidaṃ\nsammā + aññā → sammadaññā\n' +
      'tasmā + iha → tasmātiha\nāragge + iva → āraggeriva',
    exampleKo:
      '이것이 아닌\n바른 앎\n' +
      '그러므로 여기서\n송곳 끝에 (놓인 겨자씨)처럼',
    explanation:
      '두 모음 사이에 자음이 삽입됩니다.\n\n' +
      '삽입 자음의 종류:\n' +
      '• t, d, n, m\n• y, r, ḷ, v, g\n\n' +
      '예: tasmā + iha → tasmā-t-iha\n' +
      '    na + idaṃ → na-y-idaṃ\n' +
      '    sammā + aññā → samma-d-aññā (d 삽입 + ā 단축)',
    detail: "연성 규칙을 빠알리 문법서에서 확인한 근거입니다.\n\n■ 규칙\n• 『깟짜야나 문법』 35 \"Ya va ma da na ta ra lā cāgamā\" — 모음 앞에서 y·v·m·d·n·t·r·l이 끼어들기도 한다. 예 Nayimassa vijjā, yathayidaṃ, sammadaññā vimuttānaṃ, ito nāyati, yasmātiha bhikkhave·tasmātiha bhikkhave, āraggeriva sāsapo, chaḷabhiññā (M 52~53쪽).\n• 『빠다루빠싯디』 34는 소리마다 붙는 자리를 나눕니다 (M 18~21쪽).\n  - y: nayidaṃ, nayimassa, yathayidaṃ, taṃyeva\n  - v: tivaṅgulaṃ(ti + aṅgulaṃ), bhūvādayo\n  - m: lahumessati(lahu + essati), idhamāhu\n  - d: u 접두사 뒤(udapādi, udayo)와 saki·sammā·yāva·tāva·puna 뒤 — sakideva, sammadattho, sammadaññā vimuttānaṃ, yāvadeva, punadeva\n  - n: ito nāyati, ciraṃ nāyati\n  - t: yasmātiha, tasmātiha, ajjatagge\n  - r: nirantaraṃ(ni + antaraṃ), duratikkamo, punareva, dhiratthu, catur-; iva·eva 앞에서 운율을 지킬 때 nakkhattarājāriva, āraggeriva, sāsaporiva\n  - ḷ: chaḷabhiññā, saḷāyatanaṃ\n  - 'ca'로 g도 더함: puthageva, pageva\n• 『목갈라나 문법』 1.44 \"Mayadā sare\"·1.45 \"Vanataragā cāgamā\": tivaṅgikaṃ, ito nāyati, tasmātiha, nirojaṃ, puthageva, idhamāhu, yathayidaṃ, attadatthaṃ (M 63쪽).\n• 문법서가 드는 끼어드는 소리는 y·v·m·d·n·t·r·ḷ와 g입니다. h는 이 목록에 없습니다.\n\n■ sammadaññā의 ā가 짧아지는 까닭\n• 『빠다루빠싯디』 38 \"Rassaṃ\"이 소리가 끼어든 자리(āgame)에서 앞 모음이 짧아진다고 하며 yathayidaṃ, sammadakkhāto를 듭니다 (M 25쪽).\n\n■ yathariva\n• 결집본에는 yathāriva가 없고 yathariva(짧은 a)만 있습니다. 『깟짜야나 문법』 22 \"Evādissa ri pubbo ca rasso\"와 『빠다루빠싯디』 28은 이것을 yathā + eva로 보아, eva의 e가 ri가 되고 앞 ā가 짧아진 것이라 합니다. 예 Yathariva vasudhātalañca sabbaṃ (M 47쪽; M 16~17쪽). 『목갈라나 문법』 1.32 풀이는 yatharīva·tatharīva를 그 자체로 굳은 불변화사로 봅니다 (M 60쪽).",
  },

  // ⑤ 뒷 모음 탈락
  {
    type: 'teach-grammar',
    icon: '✂️',
    title: '⑤ 뒷 모음 탈락 (삭제)',
    example:
      'ko + asi → kosi\nkilanto + asmi → kilantosmi\n' +
      'te + ahaṃ → tehaṃ\npi + assa → pissa',
    exampleKo:
      '너는 누구인가\n나는 지쳤다\n' +
      '그대에게 나는\n그의 ~도',
    explanation:
      '뒷 단어의 첫 모음이 탈락합니다.\n\n' +
      '①번(앞 모음 탈락)과 반대 방향:\n' +
      '• ko + asi → ko-si (a 탈락)\n' +
      '• te + ahaṃ → te-haṃ (a 탈락)',
    detail: "연성 규칙을 빠알리 문법서에서 확인한 근거입니다.\n\n■ 규칙\n• 『깟짜야나 문법』 13 \"Vā paro asarūpā\" — 앞 모음과 다른 모음이면, 뒤 모음이 떨어지기도 한다. 예 Cattāro'me bhikkhave dhammā(cattāro + ime) (M 43쪽).\n• 『빠다루빠싯디』 15의 예: saññāti(saññā + iti), chāyāva, tepi(te + api), vandehaṃ(vande + ahaṃ), sohaṃ(so + ahaṃ), cattārome, vasaloti, pātova (M 8~9쪽). 이 카드의 tehaṃ·kosi와 같은 모양입니다.\n• 같은 곳에서 이 규칙이 쓰이지 않는(앞 모음이 떨어지는) 예도 듭니다: pañcindriyāni, saddhindriyaṃ, sugatovādo, diṭṭhāsavo (M 9쪽).\n• 『목갈라나 문법』 1.27 \"Paro kvaci\": sopi(so + api), sāva, yatodakaṃ(yato + udakaṃ), tatova (M 59쪽).\n\n■ 6차 결집본의 예\n• Dveme(dve + ime): 초전법륜경 'dveme, bhikkhave, antā pabbajitena na sevitabbā' (상윳따 니까야 제3권 368쪽, 단락 1081).",
  },
  {
    type: 'verse',
    pali: '"Dveme, bhikkhave, antā pabbajitena na sevitabbā."',
    pronKo: '드웨-메- 빅카웨- 안따- 빱바지떼-나 나 세-위땁바-',
    translation:
      '"비구들이여, 출가자가 따르지 말아야 할 두 극단이 있다."',
    highlight: ['Dveme'],
    note:
      'Dveme = dve(둘) + ime(이것들) — 뒷 모음 i 탈락 (⑤번 규칙)\n' +
      '전법륜경(SN 56.11)',
  },

  // ⑥ 뒷 모음 탈락 + 앞 모음 장음화
  {
    type: 'teach-grammar',
    icon: '✂️',
    title: '⑥ 뒷 모음 탈락 + 앞 모음 장음화',
    example: 'vi + atikkamati → vītikkamati',
    exampleKo: '넘어서다, 범하다 (vi + atikkamati)',
    explanation:
      '뒷 모음이 탈락한 후, 앞 모음이\n보상적으로 장음화됩니다.\n\n' +
      '②번의 반대 방향:\n' +
      '• vi + atikkamati: a 탈락 → i가 ī로 장음화\n' +
      '→ vītikkamati (넘어서다, 범하다)\n\n' +
      '※ vīti는 독립된 단어가 아니라 접두사 결합형으로,\nvītikkamati·vītivatta 같은 단어 안에서만 나타납니다.',
    detail: "연성 규칙을 빠알리 문법서에서 확인한 근거입니다.\n\n■ 규칙\n• 『깟짜야나 문법』 16 \"Pubbo ca\" — 뒤 모음이 떨어지면 앞 모음이 길어지기도 한다. 예 Kiṃsūdha vittaṃ(kiṃsu + idha), sādhūti(sādhu + iti). 길어지지 않는 예: Itissa muhuttampi (M 44쪽).\n• 『빠다루빠싯디』 18은 이 카드의 낱말과 같은 vi + ati를 예로 듭니다: vi ati patanti → vītipatanti, vi ati nāmenti → vītināmenti. 그 밖에 lokassāti, devāti, saṅghāṭīpi(saṅghāṭi + api), jīvitahetūpi, vijjūva (M 12쪽).\n• 같은 곳의 '길어지지 않는 예': yassadāni, itissa, idānipi, tesupi (M 12쪽).\n• 『목갈라나 문법』은 뒤 모음 탈락(1.27 \"Paro kvaci\")과 길어짐을 따로 정합니다 (M 59쪽).",
  },

  // ⑦ i/e→y, u/o→v 변화
  {
    type: 'teach-grammar',
    icon: '🔄',
    title: '⑦ i/e → y, u/o → v 변화',
    example:
      'te + ahaṃ → tyāhaṃ\nme + ayaṃ → myāyaṃ\n' +
      'yesu + ahaṃ → yesvāhaṃ\nso + ahaṃ → svāhaṃ\n' +
      'kho + ettha → khvettha\nso + eva → sveva',
    exampleKo:
      '그대에게 나는\n나에게 이것이\n' +
      '그것들에서 나는\n그런 나는\n' +
      '참으로 여기서\n그가 바로',
    explanation:
      '흔히 짧은 대명사·불변화사(te, me, so, kho, yesu…)\n끝의 i/e, u/o가 뒤 모음 앞에서:\n' +
      '• i, e → y로 변하고 뒤 a가 장음화\n' +
      '• u, o → v로 변하고 뒤 a가 장음화\n\n' +
      '주로 짧은 단어 끝의 i/u와 e/o에 일어나며,\nā는 이 변화를 겪지 않습니다.\n\n' +
      '예: te(e→y) + ahaṃ(a→ā) → tyāhaṃ\n' +
      '    so(o→v) + ahaṃ(a→ā) → svāhaṃ',
    detail: "연성 규칙을 빠알리 문법서에서 확인한 근거입니다.\n\n■ e → y\n• 『깟짜야나 문법』 17 \"Yamedantassādeso\" — 낱말 끝 e는 모음 앞에서 y가 되기도 한다. 예 Adhigato kho myāyaṃ dhammo(me + ayaṃ), tyāhaṃ evaṃ vadeyyaṃ(te + ahaṃ), tyāssa pahīnā honti (M 44~45쪽).\n• 『빠다루빠싯디』 19: myāyaṃ, putto tyāhaṃ, tyāssa, pabbatyāhaṃ. 이 규칙은 me·te·ye 같은 짧은 낱말에 일어난다고 합니다(me te ye saddādisseva) (M 12쪽).\n\n■ o·u → v\n• 『깟짜야나 문법』 18 \"Vamodudantānaṃ\" — 낱말 끝 o·u는 모음 앞에서 v가 되기도 한다. 예 Atha khvassa(kho + assa), svassa hoti(so + assa), bahvābādho (M 45쪽).\n• 『빠다루빠싯디』 20: kvattho(ko + attho), atha khvassa, ahaṃ khvajja, yvāyaṃ(yo + ayaṃ), svassa, sveva(so + eva), svāgataṃ, anveti. o는 ko·kho·yo·so 같은 짧은 낱말의 o에 일어난다고 합니다 (M 13쪽).\n• 바뀌지 않는 예: sohaṃ, cattārome, sāgataṃ (같은 곳).\n\n■ 뒤 a가 길어지는 까닭\n• 『빠다루빠싯디』 19는 \"Byañjane\"ti adhikicca \"dīgha\"nti dīgho — 자음 앞 길어짐 규칙(『깟짜야나 문법』 25 \"Dīghaṃ\")으로 길어진다고 합니다. 『빠다루빠싯디』 37의 예 tyassa → tyāssa, svassa → svāssa, 길어지지 않는 예 tyajja, svassa (M 24~25쪽). 그래서 tyāhaṃ·svāhaṃ의 ā는 늘 길어지는 것이 아닙니다.\n\n■ 『목갈라나 문법』\n• 1.31 \"Eonaṃ\" — e·o가 모음 앞에서 y·v가 되기도 한다: tyajja, svāhaṃ (M 60쪽). i·u는 1.30 \"Yavā sare\" (M 60쪽).",
  },

  // ⑧ 모음충돌 그대로
  {
    type: 'teach-grammar',
    icon: '🤝',
    title: '⑧ 모음충돌(Hiatus) 유지',
    example: 'anu + esi → anuesi\nsa + upapāda → saupapāda',
    exampleKo: '따라간다\n태어나는 것이 있는',
    explanation:
      '모음이 충돌해도 아무 변화 없이\n그대로 유지되는 경우입니다.\n\n' +
      '이런 경우를 Hiatus(모음충돌)라 합니다.\n' +
      '모든 모음이 항상 변하는 것은 아닙니다.',
    detail: "연성 규칙을 빠알리 문법서에서 확인한 근거입니다.\n\n■ 규칙\n• 『깟짜야나 문법』 24 \"Sare kvaci\" — 모음 앞의 모음도 본래 꼴 그대로 있기도 하다. 예 Ko imaṃ pathaviṃ vicessati (M 48쪽).\n• 『목갈라나 문법』 1.28 \"Na dvevā\" — 앞뒤 두 모음 모두 떨어지지 않기도 한다. 예 latā iva / lateva / latāva (M 59쪽).\n\n■ 어디서 그대로 두나 — 『빠다루빠싯디』 35 (M 22~24쪽)\n• 소리 내기 어렵거나 운율이 깨지는 자리, 이어 쓸 필요가 없는 자리에서 그대로 둔다고 하며 다음을 듭니다.\n  - 부르는 말 뒤: katamā cānanda aniccasaññā, sāriputta idhekacco, bhikkhave evaṃ vadāmi\n  - 복합어가 아닌 곳의 긴 낱말 끝: āyasmā ānando, bhagavā etadavoca, bhikkhū āmantesi\n  - 불변화사 뒤: atha kho āyasmā, sace imassa kāyassa\n• 복합어 안에서는 대개 이어집니다: jivhāyatanaṃ, itthindriyaṃ (같은 곳).\n\n■ 6차 결집본의 예\n• anuesi는 뻬따왓투 주석서(M 93쪽)에 'anvesi anuesi'로 나와, 같은 낱말을 이은 꼴(anvesi)과 그대로 둔 꼴을 함께 보여 줍니다.",
  },

  // ⑨ 모음 + 자음 결합 (ti/pi 앞 장음화)
  {
    type: 'teach-grammar',
    icon: '🔗',
    title: '⑨ 모음 + 자음 결합 (ti/pi 장음화)',
    example:
      'bhikkhu + ti → bhikkhūti\nasmi + ti → asmīti\n' +
      'tatra + pi → tatrāpi',
    exampleKo:
      '비구가 ~라고 말하다\n나는 ~이다 라고\n' +
      '거기서도',
    explanation:
      '모음과 자음이 결합할 때 기본적으로\n변화가 없지만:\n\n' +
      '• -ti("라고") 앞에서 단모음은 항상 장음화\n' +
      '  bhikkhu → bhikkhū-ti\n' +
      '  asmi → asmī-ti\n\n' +
      '• -pi("~도") 앞에서는 때때로 장음화\n' +
      '  tatra → tatrā-pi\n\n' +
      '※ 엄밀히는 iti의 i가 탈락하고 앞 모음이\n' +
      '장음화되는 모음 연성(⑥과 같은 유형)입니다:\n' +
      '  bhikkhu + iti → bhikkhūti',
    detail: "연성 규칙을 빠알리 문법서에서 확인한 근거입니다.\n\n-ti·-pi는 따로 있는 낱말 iti·api의 첫 모음이 떨어진 꼴이라서, 문법서는 이것을 모음 연성으로 풉니다.\n\n■ iti 앞\n• 『깟짜야나 문법』 16 \"Pubbo ca\" — 뒤 모음 i가 떨어지면 앞 모음이 길어지기도 한다. 예 sādhūti(sādhu + iti) (M 44쪽).\n• 『빠다루빠싯디』 18: lokassāti, devāti, sādhūti (M 12쪽). 『빠다루빠싯디』 17은 앞 모음이 떨어지고 iti의 i가 길어지는 gacchāmi iti → gacchāmīti도 듭니다 (M 11쪽).\n• iti가 붙는 여러 모양은 '인용 표시 iti' 과의 '자세히 알아보기'에 더 자세히 있습니다.\n\n■ api(pi) 앞\n• 『빠다루빠싯디』 18: saṅghāṭi api → saṅghāṭīpi, jīvitahetu api → jīvitahetūpi (M 12쪽).\n• 길어지지 않는 예도 많습니다: idānipi, tesupi (같은 곳). 『목갈라나 문법』 1.27의 예 sopi(so + api) (M 59쪽).\n\n■ 자음 앞의 모음\n• 『깟짜야나 문법』 23 \"Sarā pakati byañjane\" — 자음 앞의 모음은 본래 꼴 그대로다 (M 48쪽). 다만 25 \"Dīghaṃ\"으로 길어지기도, 26 \"Rassaṃ\"으로 짧아지기도 합니다 (M 48~49쪽).",
  },

  // ─── 모음 연성법 퀴즈 ───
  {
    type: 'quiz',
    question: '"na + atthi"가 연성되면? (① 앞 모음 탈락)',
    options: ['naatthi', 'natthi', 'nātthi', 'natthī'],
    answer: 1,
    hint: '앞 모음 a가 탈락 → n + atthi',
  },
  {
    type: 'quiz',
    question: '"idha + upapanno"가 연성되면? (② 탈락+장음화)',
    options: ['idhupapanno', 'idhāpapanno', 'idhūpapanno', 'idhaupapanno'],
    answer: 2,
    hint: 'a 탈락 후 u가 장음 ū로 보상',
  },
  {
    type: 'quiz',
    question: '"su + akkhāto"가 연성되면? (③ 혼유)',
    options: ['sākkhāto', 'svakkhāto', 'suakkhāto', 'sokkhāto'],
    answer: 1,
    hint: 'u + a → va: s-v-akkhāto',
  },
  {
    type: 'quiz',
    question: '"tasmā + iha"가 연성되면? (④ 자음 삽입)',
    options: ['tasmāiha', 'tasmātiha', 'tasmāriha', 'tasmāyiha'],
    answer: 1,
    hint: '두 모음 사이에 t가 삽입',
  },
  {
    type: 'quiz',
    question: '"ko + asi"가 연성되면? (⑤ 뒷 모음 탈락)',
    options: ['koasi', 'kosi', 'kāsi', 'kvāsi'],
    answer: 1,
    hint: '뒷 단어 a가 탈락 → ko + si',
  },
  {
    type: 'quiz',
    question: '"so + ahaṃ"이 ⑦번 규칙으로 연성되면?',
    options: ['sohaṃ', 'svāhaṃ', 'sāhaṃ', 'sovāhaṃ'],
    answer: 1,
    hint: 'o → v, a → ā: sv-āhaṃ',
  },
  {
    type: 'quiz',
    question: '"bhikkhu + ti"가 연성되면? (⑨ ti 앞 장음화)',
    options: ['bhikkhuti', 'bhikkhūti', 'bhikkhutti', 'bhikkhoti'],
    answer: 1,
    hint: 'ti 앞에서 단모음 u가 장음 ū로',
  },

  // ═══════════════════════════════════════
  //  (2) 자음의 연성법
  // ═══════════════════════════════════════

  // ⑩ 장모음 + 이중자음 → 단모음 + 이중자음
  {
    type: 'teach-grammar',
    icon: '🔄',
    title: '⑩ 장모음 + 이중자음 → 단모음 + 이중자음',
    example: 'ā + (k)khāti → akkhāti',
    exampleKo: '말하다, 설하다',
    explanation:
      '장모음 뒤에 이중자음이 오면\n장모음이 단모음으로 줄어듭니다.\n\n' +
      '• ā + kkhāti → a + kkhāti = akkhāti\n\n' +
      '빠알리어에서 장모음 + 이중자음은\n음절 무게가 너무 무거워지므로\n장모음이 단축됩니다.',
    detail: "연성 규칙을 빠알리 문법서에서 확인한 근거입니다.\n\n■ 규칙\n• 『깟짜야나 문법』 26 \"Rassaṃ\" — 자음 앞의 모음이 짧아지기도 한다 (M 49쪽).\n• 『빠다루빠싯디』 38은 짧아지는 자리 셋을 들고, 그 하나가 겹자음 앞(saṃyoge)입니다: parākamo → parakkamo, āsādo → assādo, taṇhakkhayo, thullaccayo (M 25쪽).\n• 『목갈라나 문법』 1.33 \"Byañjane dīgharassā\" — 자음 앞에서 긴 모음·짧은 모음이 바뀌기도 한다 (M 60쪽).\n\n■ 늘 짧아지는 것은 아님\n• 『빠다루빠싯디』 42는 ā 뒤에서 자음이 겹친 ākhāto → ākkhāto, taṇhākkhayo, saññākkhandho, ācchādayati를 들어, 긴 ā가 그대로 남은 꼴도 보여 줍니다 (M 31쪽). 법 공덕의 svākkhāto(bhagavatā dhammo)도 겹자음 앞에 긴 ā가 남은 꼴입니다.",
  },

  // ⑪ r 관련 자음 변화
  {
    type: 'teach-grammar',
    icon: '🔄',
    title: '⑪ r+k→kkh, r+t→tth, d+h→ddh',
    example:
      'ni(r) + (k)kamati → nikkhamati\n' +
      'ni(r) + tarati → nittharati\n' +
      'u(d) + harati → uddharati',
    exampleKo: '떠나다, 나오다\n건너다\n꺼내다, 들어올리다',
    explanation:
      '접두사의 r이나 d가 뒷 자음과\n결합하여 이중자음이 됩니다.\n\n' +
      '• r + k → kkh: nir + kamati → nikkhamati\n' +
      '• r + t → tth: nir + tarati → nittharati\n' +
      '• d + h → ddh: ud + harati → uddharati\n\n' +
      '경전에서 nikkhamati(떠나다)는\n출가 장면에서 자주 등장합니다.\n\n' +
      '※ 역사적으로는 접두사 nis-의 s가 결합한 것입니다\n' +
      '(nis + kamati, nis + tarati). kh, th처럼 기식이\n' +
      '생기는 것도 s 때문입니다. 위 표기는 교재식 단순화입니다.',
    detail: "연성 규칙을 빠알리 문법서에서 확인한 근거입니다.\n\n■ 문법서는 접두사를 ni·u·du로 봄\n• 『빠다루빠싯디』 281은 접두사를 ni·u로 들고 nikkhante nibbāno, niyyāti, nimmakkhikaṃ, uggacchati, ukkhepo 같은 예를 듭니다 (M 127쪽). 그래서 nikkhamati를 nir + kamati로 풀지 않고 ni + kamati로 봅니다.\n\n■ 자음이 겹치는 규칙\n• 『깟짜야나 문법』 28 \"Para dvebhāvo ṭhāne\" — 모음 뒤의 자음은 정해진 자리에서 겹친다 (M 50쪽).\n• 『빠다루빠싯디』 40은 그 자리로 u·du·ni 접두사 뒤를 들고 ukkaṃso, dukkaraṃ, nikkaṅkho, uggataṃ, uttaro, unnati, nimmalo, dubbalo를 예로 듭니다 (M 26~28쪽).\n• 『깟짜야나 문법』 29 \"Vagge ghosāghosānaṃ tatiyapaṭhamā\" — 거센소리(kh·th·dh 등)가 겹칠 때는 앞에 같은 줄의 첫째·셋째 소리가 온다: kh → kkh, dh → ddh. 예 Eseva cajjhānapphalo (M 50쪽).\n\n■ nikkhamati·nittharati\n• 『깟짜야나 문법』 20 \"Do dhassa ca\"의 풀이는 'ca'로 여러 소리 바뀜을 더하며 \"Kho kassa, yathā? Nikkhamati\"라 합니다 (M 46~47쪽).\n• 『빠다루빠싯디』 42는 ni 접두사 뒤 kam·pad·ci·car·tar의 첫 자음이 거센소리로 바뀌고 겹친다고 하며 nikkhamati, nipphatti, nicchayo, niccharati, nittharaṇaṃ을 듭니다 (M 31쪽).\n\n■ uddharati\n• 『빠다루빠싯디』 접두사 풀이는 접두사가 붙은 동사로 nīharati, uddharati를 듭니다 (M 131쪽). 같은 책 42는 u·ni 등 뒤에서 dh가 ddh로 겹친 uddhāro, niddhāro, uddhaṃsito를 듭니다 (M 30쪽).",
  },

  // ⑫ ti/ṭi + 모음 → cc + 모음
  {
    type: 'teach-grammar',
    icon: '🔄',
    title: '⑫ ti/ṭi+모음→cc, dhi+모음→jjh',
    example:
      'iti + alaṃ → iccalaṃ / iccālaṃ\n' +
      'paṭi + assosi → paccassosi\n' +
      'abhi + u(d) + kirati → abbhukkirati',
    exampleKo:
      '~라고 충분하다\n대답하다\n뿌리다, 흩뿌리다',
    explanation:
      '접미/접두의 특정 조합에서:\n\n' +
      '• ti/ṭi + 모음 → cc + 모음\n' +
      '  iti + alaṃ → icc-alaṃ\n' +
      '  paṭi + assosi → pacc-assosi\n\n' +
      '• dhi + 모음 → jjh + 모음\n' +
      '• bhi + 모음 → bbh + 모음\n' +
      '  abhi + ukkirati → abbh-ukkirati',
    detail: "연성 규칙을 빠알리 문법서에서 확인한 근거입니다.\n\n■ ti + 모음 → cc\n• 『깟짜야나 문법』 19 \"Sabbo caṃ ti\" — ti 전체가 모음 앞에서 c가 되기도 한다. 예 Iccetaṃ kusalaṃ, iccassa vacanīyaṃ, paccuttaritvā(pati + uttaritvā), paccāharati. 바뀌지 않는 예: Itissa muhuttampi (M 45~46쪽).\n• 『빠다루빠싯디』 22는 이것을 ati·pati·iti의 ti에 일어나는 일이라 하고, c가 된 뒤 28 \"Para dvebhāvo ṭhāne\"로 겹친다고 합니다: accantaṃ, paccayo, paccāharati, pacceti, iccassa, iccetaṃ, iccādi (M 14쪽).\n• 『깟짜야나 문법』 47 \"Atissa cantassa\" — 뒤가 i이면 ati는 cc로 바뀌지 않는다: atīsigaṇo, atīritaṃ (M 57쪽).\n• 『목갈라나 문법』은 ti가 먼저 ty가 되고(1.30 \"Yavā sare\") ty가 cc가 된다고(1.48 \"Tavaggavaraṇānaṃ ye cavaggabayañā\") 풉니다 (M 60·64쪽).\n• paccassosi(pati + assosi)도 같은 규칙입니다. 『깟짜야나 문법』 48 \"Kvaci paṭi patissa\"는 pati가 paṭi가 되는 꼴(paṭaggi)도 정합니다 (M 57쪽).\n\n■ abhi·adhi + 모음\n• 『깟짜야나 문법』 44 \"Abbho abhi\": abbhudīritaṃ, abbhuggacchati (M 56쪽). 『빠다루빠싯디』 24: abbhakkhānaṃ, abbhuggato, abbhokāso (M 15쪽).\n• 『깟짜야나 문법』 45 \"Ajjho adhi\": ajjhokāse, ajjhāgamā (M 56~57쪽). 『빠다루빠싯디』 25: ajjhagamā, ajjhupagato (M 16쪽).\n• 문법서는 이것을 dhi·bhi 일반 규칙이 아니라 abhi·adhi 두 접두사에 정한 규칙으로 둡니다.\n• 『깟짜야나 문법』 46 \"Te na vā ivaṇṇe\" — 뒤가 i이면 바뀌지 않기도 한다: abhicchitaṃ, adhīritaṃ (바뀐 꼴 abbhīritaṃ, ajjhiṇamutto) (M 57쪽).",
  },

  // ⑬ r+v / v+r → vv → bb
  {
    type: 'teach-grammar',
    icon: '🔄',
    title: '⑬ r+v / v+r → vv → bb',
    example:
      'ni(r) + veṭheti → nibbeṭheti\n' +
      '(p)pa + (v)vajati → pabbajati',
    exampleKo: '풀다, 해석하다\n출가하다',
    explanation:
      '• r + v → vv → bb\n' +
      '  nir + veṭheti → nivveṭheti → nibbeṭheti\n\n' +
      '• v + r (또는 유사 조합) → bb\n' +
      '  pa + vajati → pabbajati\n\n' +
      '경전에서 pabbajati(출가하다)는\n매우 자주 나오는 단어입니다.\n' +
      '전법륜경: "pabbajitena na sevitabbā"',
    detail: "연성 규칙을 빠알리 문법서에서 확인한 근거입니다.\n\n■ v → bb\n• 『깟짜야나 문법』 20 \"Do dhassa ca\"의 풀이는 'ca'로 여러 소리 바뀜을 더하며 \"Bbo vassa, yathā? Kubbato\"라 합니다 (M 46~47쪽).\n• 『빠다루빠싯디』 42는 이것을 더 풀어, 겹친 vv가 bb가 된다고 하며(bo vassa … dvirūpassa) 이 카드의 낱말을 듭니다: pavajati → pabbajati, pabbajanto, nivānaṃ → nibbānaṃ, nibbuto, nibbindati, divati → dibbati, kubbanto (M 31쪽).\n\n■ 접두사\n• 문법서는 nibbeṭheti의 접두사를 nir가 아니라 ni로, pabbajati의 접두사를 pa로 봅니다(『빠다루빠싯디』 281, M 127쪽). 자음이 겹치는 것은 『깟짜야나 문법』 28 \"Para dvebhāvo ṭhāne\"와 『빠다루빠싯디』 40(pa·ni 접두사 뒤, M 26~28쪽)으로 풉니다.\n• 『삿다니띠』 다뚜말라: \"Veṭha veṭhane. Veṭhati, nibbeṭhati\" (M 57쪽).",
  },

  // ─── 자음 연성법 퀴즈 ───
  {
    type: 'quiz',
    question: '"ni(r) + kamati"가 연성되면? (⑪ r+k→kkh)',
    options: ['nirkamati', 'nikamati', 'nikkhamati', 'nikhkamati'],
    answer: 2,
    hint: 'r + k → kkh',
  },
  {
    type: 'quiz',
    question: '"iti + alaṃ"이 연성되면? (⑫ ti+모음→cc)',
    options: ['itialaṃ', 'iccalaṃ', 'itcalaṃ', 'ityalaṃ'],
    answer: 1,
    hint: 'ti + 모음 → cc + 모음',
  },
  {
    type: 'quiz',
    question: '"pa + vajati"가 연성되면? (⑬ v→bb)',
    options: ['pavajati', 'pabbajati', 'pavvajati', 'pajjati'],
    answer: 1,
    hint: 'pa + va → pabba (v→bb)',
  },

  // ═══════════════════════════════════════
  //  (3) 억제음(ṃ)의 연성법
  // ═══════════════════════════════════════

  // 억제음 → 동일계 비음
  {
    type: 'teach-grammar',
    icon: '👃',
    title: '억제음(ṃ) → 동일계 비음으로 변화',
    example:
      'saṃ + kamati → saṅkamati\n' +
      'dhammaṃ + ca → dhammañca\n' +
      'saṃ + nisīdati → sannisīdati',
    exampleKo:
      '건너가다, 옮겨가다 (saṃ + kamati)\n' +
      '법과 (dhammaṃ + ~와)\n' +
      '함께 앉다 (saṃ + 앉다)',
    explanation:
      '끝의 ṃ은 뒤에 오는 자음의 계열에 따라\n같은 계열의 비음으로 변합니다:\n\n' +
      '• ṃ + k/kh/g/gh → ṅ (후음)\n' +
      '  saṃ + kamati → saṅkamati\n\n' +
      '• ṃ + c/ch/j/jh → ñ (구개음)\n' +
      '  dhammaṃ + ca → dhammañca\n\n' +
      '• ṃ + t/th/d/dh/n → n (치음)\n' +
      '  saṃ + nisīdati → sannisīdati\n' +
      '  kusalaṃ + ti → kusalanti\n\n' +
      '• ṃ + p/ph/b/bh/m → m (순음)\n' +
      '  alaṃ + me → alamme\n' +
      '  maraṇaṃ + pi → maraṇampi\n' +
      '  (전법륜경: maraṇampi dukkhaṃ = 죽음도 괴로움이다)',
    detail: "연성 규칙을 빠알리 문법서에서 확인한 근거입니다.\n\n■ 규칙\n• 『깟짜야나 문법』 31 \"Vaggantaṃ vā vagge\" — 다섯 줄(vagga)의 자음 앞에서 ṃ은 그 줄의 끝소리(ṅ·ñ·ṇ·n·m)가 되기도 한다. 예 Tanniccutaṃ, dhammañcare sucaritaṃ, taṅkāruṇikaṃ, evaṅkho bhikkhave sikkhitabbaṃ (M 51쪽).\n• 『빠다루빠싯디』 49는 줄마다 예를 듭니다: taṅkaroti, saṅgaho / dhammañcare, tañjātaṃ / taṇṭhānaṃ / tandhanaṃ, tanniccutaṃ / tampatto, tamphalaṃ, sambhūto (M 35쪽).\n• 'vā'(~하기도)라서 바뀌지 않기도 합니다: na taṃ kammaṃ kataṃ sādhu, saraṇaṃ gacchāmi (같은 곳).\n• 『목갈라나 문법』 1.41 \"Vagge vagganto\"는 낱말 안에서는 늘 바뀌고(niccaṃ padamajjhe) 낱말 사이에서는 바뀌기도 한다고 합니다: taṅkaroti / taṃ karoti (M 62쪽). 그래서 saṅkamati·sannisīdati처럼 sam이 붙은 낱말 안에서는 늘 바뀐 꼴로 씁니다(『빠다루빠싯디』 49: saṇṭhito, sammato 등은 niccaṃ).\n\n■ 그 밖의 바뀜\n• l 앞에서 ṃ이 l이 되기도 함: paṭisallīno(paṭisaṃlīno), sallekho (『빠다루빠싯디』 49, M 35쪽).\n• e·h 앞에서 ñ: 『깟짜야나 문법』 32 \"Ehe ñaṃ\" — taññevettha, evañhi vo (M 51쪽).\n• y 앞에서 ññ: 『깟짜야나 문법』 33 \"Sa ye ca\" — saññogo(saṃyogo) (M 52쪽).\n• ṃ + iti → 'nti: 『빠다루빠싯디』 55 katanti, kinti (M 38쪽).",
  },

  // 억제음 + 모음 → m
  {
    type: 'teach-grammar',
    icon: '👃',
    title: '억제음(ṃ) + 모음 → m으로 변화',
    example:
      'idaṃ + āsanaṃ → idamāsanaṃ\n' +
      'idaṃ + ahaṃ → idāhaṃ\n' +
      'evaṃ + etaṃ → evametaṃ\n' +
      'ekaṃ + eva → ekameva',
    exampleKo:
      '이 자리 (이것 + 자리)\n' +
      '이것을 나는\n그와 같이 이것을\n오직 하나',
    explanation:
      '모음 앞에서 ṃ은 m으로 변합니다.\n' +
      '드물게 탈락하는 경우도 있습니다.\n\n' +
      '• idaṃ + āsanaṃ → idam-āsanaṃ\n' +
      '• evaṃ + etaṃ → evam-etaṃ\n' +
      '• ekaṃ + eva → ekam-eva',
    detail: "연성 규칙을 빠알리 문법서에서 확인한 근거입니다.\n\n■ m·d로 바뀜\n• 『깟짜야나 문법』 34 \"Madā sare\" — 모음 앞에서 ṃ은 m이나 d가 되기도 한다. 예 Tamahaṃ brūmi brāhmaṇaṃ, etadavoca satthā (M 52쪽).\n• 『빠다루빠싯디』 52: tamahaṃ, yamāhu, dhanameva, kimetaṃ, ninditumarahati, yadaniccaṃ, tadanattā, etadavoca, etadeva. d는 ya·ta·eta 대명사 뒤에서만 된다고 합니다. 바뀌지 않는 예: taṃ ahaṃ, etaṃ eva (M 37쪽).\n• 『목갈라나 문법』 1.44 \"Mayadā sare\": tamahaṃ, tayidaṃ, tadalaṃ (M 63쪽).\n\n■ ṃ이 떨어짐 (idāhaṃ)\n• 『깟짜야나 문법』 38 \"Kvaci lopaṃ\" — 모음 앞에서 ṃ이 떨어지기도 한다. 예 Tāsāhaṃ santike(tāsaṃ + ahaṃ), vidūnaggamiti (M 54쪽).\n• 『빠다루빠싯디』 53은 운율을 지키거나 소리 내기 쉬운 자리에서 떨어지고, 이어 앞 모음이 떨어지고 뒤 모음이 길어진다고 합니다: tāsāhaṃ, evāhaṃ, kyāhaṃ. 떨어지지 않는 예: evamassa, kimahaṃ (M 37쪽).\n• 반대로 ṃ 뒤의 모음이 떨어지기도 합니다: 『깟짜야나 문법』 40 \"Paro vā saro\" — idampi, tvaṃsi (『빠다루빠싯디』 55, M 38쪽).",
  },

  // 억제음 + eva → yeva
  {
    type: 'teach-grammar',
    icon: '👃',
    title: '억제음(ṃ) + eva → ṃyeva',
    example: 'ekaṃ + eva → ekaṃ yeva',
    exampleKo: '오직 하나',
    explanation:
      'ṃ + eva는 특별히 ṃ + yeva로 변합니다.\n\n' +
      '• ekaṃ + eva → ekaṃ yeva\n' +
      '  (y가 삽입됨)\n\n' +
      '※ ṃ + eva는 ekameva처럼 m으로도 연결됩니다.\n' +
      '(경전에서는 ekameva 쪽이 더 자주 나옵니다)\n\n' +
      'eva(바로, ~만)는 경전에서 매우\n자주 나오는 불변화사입니다.',
    detail: "연성 규칙을 빠알리 문법서에서 확인한 근거입니다.\n\n■ ṃ + eva의 세 가지 꼴\n• y가 끼어듦: 『깟짜야나 문법』 35 \"Ya va ma da na ta ra lā cāgamā\" (M 52쪽). 『빠다루빠싯디』 34의 예 taṃyidaṃ, taṃyeva, buddhānaṃyeva (M 18쪽).\n• m이 됨: 『깟짜야나 문법』 34 \"Madā sare\" — 『빠다루빠싯디』 52의 예 dhanameva, etadeva (M 37쪽).\n• ññ가 됨: 『깟짜야나 문법』 32 \"Ehe ñaṃ\" — e 앞에서 ṃ이 ñ가 되고 겹친다. 예 Paccattaññeva parinibbāyissāmi, taññevettha paṭipucchissāmi (M 51쪽). 『빠다루빠싯디』 50: paccattaññeva, taññeva. 이 규칙은 eva·hi 앞에서만 일어난다고 합니다 (M 35~36쪽). 『목갈라나 문법』 1.42 \"Yevahisu ño\": yaññadeva, taññeva, tañhi (M 62쪽).\n\n■ 6차 결집본에서\n• ekaṃ의 경우 ekameva와 ekaññeva(약 40곳)가 흔하고, 띄어 쓴 ekaṃ yeva는 드뭅니다(2곳).",
  },

  // ─── 경전 실례: 전법륜경 ───
  {
    type: 'teach-grammar',
    icon: '☸️',
    title: '경전 실례: 전법륜경 사성제',
    example:
      'jātipi dukkhā = jāti + pi\n' +
      'jarāpi dukkhā = jarā + pi\n' +
      'maraṇampi = maraṇaṃ + pi',
    exampleKo:
      '태어남도 괴로움이다\n' +
      '늙음도 괴로움이다\n' +
      '죽음도 괴로움이다',
    explanation:
      '전법륜경(SN 56.11) 사성제 구절:\n\n' +
      '• jātipi = jāti + pi → 변화 없이 연결\n' +
      '  (모음 + 자음이므로 대개 변화 없음;\n' +
      '   ⑨처럼 pi 앞에서 장음화되기도 함)\n\n' +
      '• maraṇampi = maraṇaṃ + pi\n' +
      '  → ṃ + p: 순음 앞에서 ṃ이 m으로\n\n' +
      '• Dveme = dve + ime\n' +
      '  → 뒷 모음 i 탈락 (⑤번 규칙)',
    detail: "연성 규칙을 빠알리 문법서에서 확인한 근거입니다.\n\n■ jātipi·jarāpi — pi 앞의 모음\n• pi는 api의 a가 떨어진 꼴입니다(『깟짜야나 문법』 13 \"Vā paro asarūpā\", 『목갈라나 문법』 1.27 \"Paro kvaci\"의 예 sopi, M 43·59쪽).\n• 앞 모음이 길어지기도 하고(『빠다루빠싯디』 18 saṅghāṭīpi, jīvitahetūpi) 그대로이기도 합니다(idānipi, tesupi) (M 12쪽). jātipi는 그대로인 꼴, jarāpi는 본래 긴 ā입니다.\n\n■ maraṇampi — ṃ이 m이 됨\n• 『깟짜야나 문법』 31 \"Vaggantaṃ vā vagge\" — p 앞의 ṃ은 같은 줄 끝소리 m이 되기도 한다 (M 51쪽). 『빠다루빠싯디』 55도 ṃ 뒤의 a가 떨어지고 ṃ이 그 줄의 끝소리가 된 idampi, uttarimpi, dātumpi를 듭니다 (M 38쪽).\n\n■ Dveme — 뒤 모음 탈락\n• 『깟짜야나 문법』 13 \"Vā paro asarūpā\"의 예 Cattāro'me bhikkhave dhammā와 같은 모양입니다 (M 43쪽). 초전법륜경: 'dveme, bhikkhave, antā pabbajitena na sevitabbā' (상윳따 니까야 제3권 368쪽, 단락 1081).\n\n■ dukkhaṃ ariyasaccaṃ — ṃ이 그대로\n• 『빠다루빠싯디』 52는 모음 앞 ṃ이 m으로 바뀌는 것이 'vā'(~하기도)라서 taṃ ahaṃ, etaṃ eva처럼 그대로 두기도 한다고 합니다 (M 37쪽).",
  },
  {
    type: 'verse',
    pali: 'jātipi dukkhā, jarāpi dukkhā,\nbyādhipi dukkho, maraṇampi dukkhaṃ',
    pronKo: '자-띠삐 둑카-, 자라-삐 둑카-,\n뱌-디삐 둑코-, 마라남삐 둑캉',
    translation:
      '태어남도 괴로움, 늙음도 괴로움,\n병듦도 괴로움, 죽음도 괴로움이다',
    highlight: ['jātipi', 'jarāpi', 'maraṇampi'],
    note:
      'pi(~도)가 반복 — maraṇampi에서 ṃ→m 연성\n' +
      '전법륜경(SN 56.11) 괴로움의 성스러운 진리',
  },
  {
    type: 'verse',
    pali: 'Idaṃ kho pana, bhikkhave,\ndukkhaṃ ariyasaccaṃ—',
    pronKo: '이당 코- 빠나 빅카웨-\n둑캉 아리야삿짱—',
    translation: '비구들이여, 이것이 괴로움의 성스러운 진리이다—',
    highlight: ['dukkhaṃ', 'ariyasaccaṃ'],
    note:
      'dukkhaṃ ariyasaccaṃ: ṃ이 모음 a 앞에서도\n' +
      '유지되는 예 (연성이 일어나지 않는 경우도 있음)',
  },

  // ─── 억제음 연성법 퀴즈 ───
  {
    type: 'quiz',
    question: '"dhammaṃ + ca"가 연성되면?',
    options: ['dhammamca', 'dhammañca', 'dhammaṃca', 'dhammanca'],
    answer: 1,
    hint: 'ṃ + c → ñ (구개음 비음)',
  },
  {
    type: 'quiz',
    question: '"saṃ + kamati"가 연성되면?',
    options: ['samkamati', 'saṅkamati', 'sankamati', 'saṃkamati'],
    answer: 1,
    hint: 'ṃ + k → ṅ (후음 비음)',
  },
  {
    type: 'quiz',
    question: '"maraṇampi"를 분리하면?',
    options: ['maraṇa + mpi', 'maraṇaṃ + pi', 'maraṇam + pi', 'maraṇā + pi'],
    answer: 1,
    hint: 'ṃ + p → m: 억제음이 순음 비음으로',
  },
  {
    type: 'quiz',
    question: '"ekaṃ + eva"가 (y 삽입 규칙으로) 연성되면?',
    options: ['ekāva', 'ekaṃ yeva', 'ekaṃeva', 'ekañeva'],
    answer: 1,
    hint: 'ṃ + eva → ṃ + yeva (특수 규칙)',
  },

  // ─── 종합 복습 ───
  {
    type: 'match-reverse',
    instruction: '연성법의 종류를 맞추세요',
    meaning: 'su + akkhāto → svakkhāto (두 모음이 합침)',
    options: ['① 삭제 (탈락)', '③ 혼유 (결합)', '④ 삽입', '⑪ r+k→kkh'],
    answer: 1,
  },
  {
    type: 'match-reverse',
    instruction: '연성법의 종류를 맞추세요',
    meaning: 'tasmā + iha → tasmātiha (t가 끼어듦)',
    options: ['① 삭제 (탈락)', '③ 혼유 (결합)', '④ 삽입', '⑫ ti→cc'],
    answer: 2,
  },
  {
    type: 'match-reverse',
    instruction: '연성법의 종류를 맞추세요',
    meaning: 'ni(r) + kamati → nikkhamati (r+k)',
    options: ['⑩ 장모음 단축', '⑪ r+k→kkh', '⑫ ti→cc', '⑬ r+v→bb'],
    answer: 1,
  },
  {
    type: 'match-reverse',
    instruction: '연성법의 종류를 맞추세요',
    meaning: 'saṃ + kamati → saṅkamati (ṃ→ṅ)',
    options: ['① 앞 모음 탈락', '④ 자음 삽입', '억제음 비음화', '⑬ v→bb'],
    answer: 2,
  },

  // ─── 마무리 낭송 ───
  {
    type: 'speak',
    pali: 'jātipi dukkhā, jarāpi dukkhā, maraṇampi dukkhaṃ',
    pronKo: '자-띠삐 둑카-, 자라-삐 둑카-, 마라남삐 둑캉', translation: '태어남도 괴로움이고, 늙음도 괴로움이고, 죽음도 괴로움이다.',
  },
  {
    type: 'speak',
    pali: 'Dveme, bhikkhave, antā pabbajitena na sevitabbā',
    pronKo: '드웨-메- 빅카웨- 안따- 빱바지떼-나 나 세-위땁바-', translation: '"비구들이여, 출가자가 따르지 말아야 할 두 극단이 있다."',
  },
]
