// 기초 단어 추가 과 — 팔정도, 다섯 장애, 일곱 깨달음 요소, 가족 (vocab.ts의 VOCAB_DATA에 합쳐짐)
// 예문은 VRI 6차 결집본에서 확인:
//   SN 56.11 Dhammacakkappavattanasutta (M 3.0369, 단락 1081), SN 45.8 Vibhaṅgasutta (M 3.0007, 단락 8)
//   DN 22 Mahāsatipaṭṭhānasutta 장애 부분 (M 2.0238, 단락 382), 깨달음 요소 부분 (M 2.0241, 단락 385)
//   Khp 5 Maṅgalasutta (M 0.0004, 단락 6·7), MN 13 Mahādukkhakkhandhasutta (M 1.0120, 단락 168)
import type { VocabLessonData } from './vocab'

export const VOCAB_DATA4: Record<string, VocabLessonData> = {
  eightfold: {
    title: '팔정도 (sammādiṭṭhi … sammāsamādhi)',
    source: 'Saṃyutta Nikāya 56.11 초전법륜경 (SN 56.11) — 하나하나의 뜻은 SN 45.8 분석경',
    sourceVerse: 'Ayameva ariyo aṭṭhaṅgiko maggo, seyyathidaṃ – sammādiṭṭhi sammāsaṅkappo sammāvācā sammākammanto sammāājīvo sammāvāyāmo sammāsati sammāsamādhi.',
    sourceKo: '그것은 바로 성스러운 팔정도이니, 곧 바른 견해, 바른 사유, 바른 말, 바른 행위, 바른 생계, 바른 정진, 바른 마음챙김, 바른 삼매이다.',
    words: [
      { pali: 'maggo', ko: '길, 도(道)', grammar: 'magga(남성명사)의 단수 주격', pronKo: '막고-' },
      { pali: 'aṭṭhaṅgiko', ko: '여덟 가지로 된', grammar: '형용사 aṭṭhaṅgika (aṭṭha 여덟 + aṅga 부분 + -ika), 남성 단수 주격 — maggo를 꾸밈', pronKo: '앗탕기꼬-' },
      { pali: 'seyyathidaṃ', ko: '곧, 다시 말하면', grammar: '불변화사 — 뒤에 하나하나 늘어놓을 때 씀', pronKo: '세이야티당' },
      { pali: 'sammā', ko: '바르게, 바른', grammar: '불변화사(부사) — 복합어 앞에 붙어 ‘바른 ~’', pronKo: '삼마-' },
      { pali: 'sammādiṭṭhi', ko: '바른 견해', grammar: '여성명사 (-i 어간), 단수 주격 — 끝이 -i 그대로 (diṭṭhi 견해, √dis 보다)', pronKo: '삼마-딧티' },
      { pali: 'sammāsaṅkappo', ko: '바른 사유', grammar: 'sammāsaṅkappa(남성명사)의 단수 주격 — 남성이라 -o', pronKo: '삼마-상깝뽀-' },
      { pali: 'sammāvācā', ko: '바른 말', grammar: '여성명사 (-ā 어간), 단수 주격 (vācā 말)', pronKo: '삼마-와-짜-' },
      { pali: 'sammākammanto', ko: '바른 행위', grammar: 'sammākammanta(남성명사)의 단수 주격 (kammanta 행위, 하는 일)', pronKo: '삼마-깜만또-' },
      { pali: 'sammāājīvo', ko: '바른 생계', grammar: 'sammāājīva(남성명사)의 단수 주격 — ā와 ā가 만나도 줄이지 않고 그대로 씀', pronKo: '삼마-아-지-오-' },
      { pali: 'sammāvāyāmo', ko: '바른 정진', grammar: 'sammāvāyāma(남성명사)의 단수 주격 (vāyāma 애씀, 노력)', pronKo: '삼마-와-야-모-' },
      { pali: 'sammāsati', ko: '바른 마음챙김', grammar: '여성명사 (-i 어간), 단수 주격 (sati 마음챙김)', pronKo: '삼마-사띠' },
      { pali: 'sammāsamādhi', ko: '바른 삼매', grammar: '남성명사 (-i 어간), 단수 주격 — 남성이지만 -i 어간이라 -o가 붙지 않음', pronKo: '삼마-사마-디' },
    ],
  },
  nivarana: {
    title: '다섯 장애 (kāmacchanda, byāpāda, thinamiddha …)',
    source: 'Dīgha Nikāya 22 대념처경 — 장애 부분 (DN 22)',
    sourceVerse: 'Idha, bhikkhave, bhikkhu santaṃ vā ajjhattaṃ kāmacchandaṃ ‘atthi me ajjhattaṃ kāmacchando’ti pajānāti',
    sourceKo: '비구들이여, 여기 비구는 안에 감각적 욕망이 있으면 ‘내 안에 감각적 욕망이 있다’고 꿰뚫어 안다.',
    words: [
      { pali: 'nīvaraṇa', ko: '장애, 덮개', grammar: '중성명사 — pañcasu nīvaraṇesu 다섯 장애들에서 (복수 처소격)', pronKo: '니-와라나', root: 'ni + √var (덮다, 가리다)' },
      { pali: 'kāmacchando', ko: '감각적 욕망', grammar: 'kāmacchanda(남성명사)의 단수 주격 — 복합어 kāma(감각적 욕망) + chanda(열의, 바람). 목적격은 kāmacchandaṃ', pronKo: '까-맛찬도-' },
      { pali: 'byāpādo', ko: '악의', grammar: 'byāpāda(남성명사)의 단수 주격 — 목적격은 byāpādaṃ', pronKo: '뱌-빠-도-' },
      { pali: 'thinamiddhaṃ', ko: '해태와 혼침', grammar: '병렬 복합어(집합) thinamiddha, 중성 단수 주격 — thina(해태, 마음의 굼뜸) + middha(혼침, 졸음). 둘을 한 덩어리로 묶어 중성 단수 (목갈라나 문법 3.20 Samāhāre napuṃsakaṃ), 중성이라 주격도 -ṃ', pronKo: '티나밋당' },
      { pali: 'uddhaccakukkuccaṃ', ko: '들뜸과 후회', grammar: '병렬 복합어(집합) uddhaccakukkucca, 중성 단수 주격 — uddhacca(들뜸) + kukkucca(후회). 둘을 한 덩어리로 묶어 중성 단수 (목갈라나 문법 3.20 Samāhāre napuṃsakaṃ)', pronKo: '웃닷짜꾹꿋짱' },
      { pali: 'vicikicchā', ko: '의심', grammar: '여성명사 (-ā 어간), 단수 주격 — 목적격은 vicikicchaṃ', pronKo: '위찌낏차-' },
      { pali: 'santaṃ', ko: '있는', grammar: 'atthi(있다)의 현재분사 santa, 남성 단수 목적격 — 장애를 꾸밈', pronKo: '산땅' },
      { pali: 'ajjhattaṃ', ko: '안에, 자기 안에', grammar: '부사 (목적격 꼴) — 반대말 bahiddhā 밖에', pronKo: '앗잣땅' },
    ],
  },
  bojjhanga: {
    title: '일곱 깨달음 요소 (sati, dhammavicaya, vīriya …)',
    source: 'Dīgha Nikāya 22 대념처경 — 깨달음 요소 부분 (DN 22)',
    sourceVerse: 'Idha, bhikkhave, bhikkhu santaṃ vā ajjhattaṃ satisambojjhaṅgaṃ ‘atthi me ajjhattaṃ satisambojjhaṅgo’ti pajānāti',
    sourceKo: '비구들이여, 여기 비구는 안에 마음챙김이라는 깨달음의 요소가 있으면 ‘내 안에 마음챙김이라는 깨달음의 요소가 있다’고 꿰뚫어 안다.',
    words: [
      { pali: 'bojjhaṅga', ko: '깨달음의 요소, 각지(覺支)', grammar: '남성명사 — bodhi(깨달음) + aṅga(부분). sattasu bojjhaṅgesu 일곱 깨달음 요소들에서 (복수 처소격)', pronKo: '봇장가' },
      { pali: 'sambojjhaṅgo', ko: '깨달음의 요소', grammar: 'sambojjhaṅga(남성명사)의 단수 주격 — saṃ(완전한) + bojjhaṅga. 앞에 각 요소 이름이 붙음', pronKo: '삼봇장고-' },
      { pali: 'sati', ko: '마음챙김, 새김, 알아차림', grammar: '여성명사 (-i 어간) — satisambojjhaṅgo 마음챙김이라는 깨달음의 요소', pronKo: '사띠', root: '√sar (기억하다)' },
      { pali: 'dhammavicaya', ko: '법 간택, 법을 살펴 가려냄', grammar: '남성명사 — dhamma(법) + vicaya(살펴 가려냄)', pronKo: '담마위짜야' },
      { pali: 'vīriya', ko: '정진, 힘써 애씀', grammar: '중성명사 — vīriyasambojjhaṅgo 정진이라는 깨달음의 요소', pronKo: '위-리야' },
      { pali: 'pīti', ko: '희열', grammar: '여성명사 (-i 어간) — pītisambojjhaṅgo 희열이라는 깨달음의 요소', pronKo: '삐-띠' },
      { pali: 'passaddhi', ko: '경안, 몸과 마음의 편안함', grammar: '여성명사 (-i 어간) — passaddhisambojjhaṅgo 경안이라는 깨달음의 요소', pronKo: '빳삿디' },
      { pali: 'samādhi', ko: '삼매', grammar: '남성명사 (-i 어간) — samādhisambojjhaṅgo 삼매라는 깨달음의 요소', pronKo: '사마-디' },
      { pali: 'upekkhā', ko: '평온', grammar: '여성명사 (-ā 어간) — upekkhāsambojjhaṅgo 평온이라는 깨달음의 요소', pronKo: '우뻭카-' },
      { pali: 'satta', ko: '일곱', grammar: '수사 — sattasu 일곱에서 (남성 복수 처소격, bojjhaṅgesu를 꾸밈)', pronKo: '삿따' },
    ],
  },
  family: {
    title: '가족 (mātā, pitā, putta, dāra, ñātaka …)',
    source: 'Khuddakapāṭha 5 축복경 (Khp 5) · MN 13 괴로움 무더기의 큰 경',
    sourceVerse: 'Mātāpitu upaṭṭhānaṃ, puttadārassa saṅgaho;\nAnākulā ca kammantā, etaṃ maṅgalamuttamaṃ.',
    sourceKo: '부모님을 봉양하고, 아내와 자식을 돌보며,\n혼란 없이 일함 — 이것이 최상의 축복이다.',
    words: [
      { pali: 'mātā', ko: '어머니', grammar: 'mātar(여성명사, -ar 어간)의 단수 주격 — mātarā 어머니와 (도구격). Mātā yathā niyaṃ puttamāyusā 어머니가 자기 아들을 목숨 다해 (Khp 9)', pronKo: '마-따-' },
      { pali: 'pitā', ko: '아버지', grammar: 'pitar(남성명사, -ar 어간)의 단수 주격 — pitarā 아버지와 (도구격)', pronKo: '삐따-' },
      { pali: 'mātāpitu', ko: '부모', grammar: '복합어 앞부분의 꼴 — mātā + pitu. 문장에서는 mātāpitaro 부모님들 (남성 복수 주격)', pronKo: '마-따-삐뚜' },
      { pali: 'putta', ko: '아들, 자식', grammar: '남성명사 — mātāpi puttena vivadati 어머니도 아들과 다툰다 (MN 13, 단수 도구격)', pronKo: '뿟따' },
      { pali: 'dāra', ko: '아내', grammar: '남성명사 (뜻은 아내지만 문법은 남성) — puttadārassa 처자의 (집합 복합어라 중성 단수 소유격)', pronKo: '다-라' },
      { pali: 'bhātā', ko: '형제', grammar: 'bhātar(남성명사, -ar 어간)의 단수 주격 — bhātarā 형제와 (도구격, MN 13)', pronKo: '바-따-' },
      { pali: 'bhaginī', ko: '자매', grammar: '여성명사 (-ī 어간), 단수 주격 — bhaginiyā 자매와 (도구격, MN 13)', pronKo: '바기니-' },
      { pali: 'ñātaka', ko: '친족', grammar: '남성명사 — ñātakānañca saṅgaho 친족들을 돌봄 (복수 소유격 + ca, Khp 5)', pronKo: '냐-따까' },
      { pali: 'sahāyo', ko: '벗, 동무', grammar: 'sahāya(남성명사)의 단수 주격 — sahāyopi sahāyena vivadati 벗도 벗과 다툰다 (MN 13)', pronKo: '사하-요-' },
      { pali: 'upaṭṭhānaṃ', ko: '봉양, 섬김', grammar: 'upaṭṭhāna(중성명사)의 단수 주격', pronKo: '우빳타-낭' },
      { pali: 'saṅgaho', ko: '돌봄', grammar: 'saṅgaha(남성명사)의 단수 주격', pronKo: '상가호-' },
    ],
  },
}
