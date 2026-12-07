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
      { pali: 'maggo', ko: '길, 도(道)', grammar: 'magga(남성명사)의 주격 단수', ipa: '/mɐg.go/' },
      { pali: 'aṭṭhaṅgiko', ko: '여덟 가지로 된', grammar: '형용사 aṭṭhaṅgika (aṭṭha 여덟 + aṅga 부분 + -ika), 남성 주격 단수 — maggo를 꾸밈', ipa: '/ɐʈ.ʈʰɐŋ.gi.ko/' },
      { pali: 'seyyathidaṃ', ko: '곧, 다시 말하면', grammar: '불변화사 — 뒤에 하나하나 늘어놓을 때 씀', ipa: '/sej.jɐ.tʰi.dɐṃ/' },
      { pali: 'sammā', ko: '바르게, 바른', grammar: '불변화사(부사) — 복합어 앞에 붙어 ‘바른 ~’', ipa: '/sɐm.maː/' },
      { pali: 'sammādiṭṭhi', ko: '바른 견해', grammar: '여성명사 (-i 어간), 주격 단수 — 끝이 -i 그대로 (diṭṭhi 견해, √dis 보다)', ipa: '/sɐm.maː.diʈ.ʈʰi/' },
      { pali: 'sammāsaṅkappo', ko: '바른 사유', grammar: 'sammāsaṅkappa(남성명사)의 주격 단수 — 남성이라 -o', ipa: '/sɐm.maː.sɐŋ.kɐp.po/' },
      { pali: 'sammāvācā', ko: '바른 말', grammar: '여성명사 (-ā 어간), 주격 단수 (vācā 말)', ipa: '/sɐm.maː.ʋaː.tɕaː/' },
      { pali: 'sammākammanto', ko: '바른 행위', grammar: 'sammākammanta(남성명사)의 주격 단수 (kammanta 행위, 하는 일)', ipa: '/sɐm.maː.kɐm.mɐn.to/' },
      { pali: 'sammāājīvo', ko: '바른 생계', grammar: 'sammāājīva(남성명사)의 주격 단수 — ā와 ā가 만나도 줄이지 않고 그대로 씀', ipa: '/sɐm.maː.aː.dʑiː.ʋo/' },
      { pali: 'sammāvāyāmo', ko: '바른 정진', grammar: 'sammāvāyāma(남성명사)의 주격 단수 (vāyāma 애씀, 노력)', ipa: '/sɐm.maː.ʋaː.jaː.mo/' },
      { pali: 'sammāsati', ko: '바른 마음챙김', grammar: '여성명사 (-i 어간), 주격 단수 (sati 마음챙김)', ipa: '/sɐm.maː.sɐ.ti/' },
      { pali: 'sammāsamādhi', ko: '바른 삼매', grammar: '남성명사 (-i 어간), 주격 단수 — 남성이지만 -i 어간이라 -o가 붙지 않음', ipa: '/sɐm.maː.sɐ.maː.dʰi/' },
    ],
  },
  nivarana: {
    title: '다섯 장애 (kāmacchanda, byāpāda, thinamiddha …)',
    source: 'Dīgha Nikāya 22 대념처경 — 장애 부분 (DN 22)',
    sourceVerse: 'Idha, bhikkhave, bhikkhu santaṃ vā ajjhattaṃ kāmacchandaṃ ‘atthi me ajjhattaṃ kāmacchando’ti pajānāti',
    sourceKo: '비구들이여, 여기 비구는 안에 감각적 욕망이 있으면 ‘내 안에 감각적 욕망이 있다’고 꿰뚫어 안다.',
    words: [
      { pali: 'nīvaraṇa', ko: '장애, 덮개', grammar: '중성명사 — pañcasu nīvaraṇesu 다섯 장애들에서 (처소격 복수)', ipa: '/niː.ʋɐ.rɐ.ɳɐ/', root: 'ni + √var (덮다, 가리다)' },
      { pali: 'kāmacchando', ko: '감각적 욕망', grammar: 'kāmacchanda(남성명사)의 주격 단수 — 복합어 kāma(감각적 욕망) + chanda(열의, 바람). 목적격은 kāmacchandaṃ', ipa: '/kaː.mɐtɕ.tɕʰɐn.do/' },
      { pali: 'byāpādo', ko: '악의', grammar: 'byāpāda(남성명사)의 주격 단수 — 목적격은 byāpādaṃ', ipa: '/bjaː.paː.do/' },
      { pali: 'thinamiddhaṃ', ko: '해태와 혼침', grammar: '중성명사 thinamiddha의 주격 단수 — thina(해태, 마음의 굼뜸) + middha(혼침, 졸음). 중성이라 주격도 -ṃ', ipa: '/tʰi.nɐ.mid.dʰɐṃ/' },
      { pali: 'uddhaccakukkuccaṃ', ko: '들뜸과 후회', grammar: '중성명사 uddhaccakukkucca의 주격 단수 — uddhacca(들뜸) + kukkucca(후회)', ipa: '/ud.dʰɐtɕ.tɕɐ.kuk.kutɕ.tɕɐṃ/' },
      { pali: 'vicikicchā', ko: '의심', grammar: '여성명사 (-ā 어간), 주격 단수 — 목적격은 vicikicchaṃ', ipa: '/ʋi.tɕi.kitɕ.tɕʰaː/' },
      { pali: 'santaṃ', ko: '있는', grammar: 'atthi(있다)의 현재분사 santa, 목적격 단수 — 장애를 꾸밈', ipa: '/sɐn.tɐṃ/' },
      { pali: 'ajjhattaṃ', ko: '안에, 자기 안에', grammar: '부사 (목적격 꼴) — 반대말 bahiddhā 밖에', ipa: '/ɐdʑ.dʑʰɐt.tɐṃ/' },
    ],
  },
  bojjhanga: {
    title: '일곱 깨달음 요소 (sati, dhammavicaya, vīriya …)',
    source: 'Dīgha Nikāya 22 대념처경 — 깨달음 요소 부분 (DN 22)',
    sourceVerse: 'Idha, bhikkhave, bhikkhu santaṃ vā ajjhattaṃ satisambojjhaṅgaṃ ‘atthi me ajjhattaṃ satisambojjhaṅgo’ti pajānāti',
    sourceKo: '비구들이여, 여기 비구는 안에 마음챙김 각지가 있으면 ‘내 안에 마음챙김 각지가 있다’고 꿰뚫어 안다.',
    words: [
      { pali: 'bojjhaṅga', ko: '깨달음의 요소, 각지(覺支)', grammar: '남성명사 — bodhi(깨달음) + aṅga(부분). sattasu bojjhaṅgesu 일곱 깨달음 요소들에서 (처소격 복수)', ipa: '/bodʑ.dʑʰɐŋ.gɐ/' },
      { pali: 'sambojjhaṅgo', ko: '깨달음의 요소', grammar: 'sambojjhaṅga(남성명사)의 주격 단수 — saṃ(완전한) + bojjhaṅga. 앞에 각 요소 이름이 붙음', ipa: '/sɐm.bodʑ.dʑʰɐŋ.go/' },
      { pali: 'sati', ko: '마음챙김', grammar: '여성명사 (-i 어간) — satisambojjhaṅgo 마음챙김 각지', ipa: '/sɐ.ti/', root: '√sar (기억하다)' },
      { pali: 'dhammavicaya', ko: '법 간택, 법을 살펴 가려냄', grammar: '남성명사 — dhamma(법) + vicaya(살펴 가려냄)', ipa: '/dʰɐm.mɐ.ʋi.tɕɐ.jɐ/' },
      { pali: 'vīriya', ko: '정진, 힘써 애씀', grammar: '중성명사 — vīriyasambojjhaṅgo 정진 각지', ipa: '/ʋiː.ri.jɐ/' },
      { pali: 'pīti', ko: '희열', grammar: '여성명사 (-i 어간) — pītisambojjhaṅgo 희열 각지', ipa: '/piː.ti/' },
      { pali: 'passaddhi', ko: '경안, 몸과 마음의 편안함', grammar: '여성명사 (-i 어간) — passaddhisambojjhaṅgo 경안 각지', ipa: '/pɐs.sɐd.dʰi/' },
      { pali: 'samādhi', ko: '삼매', grammar: '남성명사 (-i 어간) — samādhisambojjhaṅgo 삼매 각지', ipa: '/sɐ.maː.dʰi/' },
      { pali: 'upekkhā', ko: '평온', grammar: '여성명사 (-ā 어간) — upekkhāsambojjhaṅgo 평온 각지', ipa: '/u.pek.kʰaː/' },
      { pali: 'satta', ko: '일곱', grammar: '수사 — sattasu 일곱에서 (처소격)', ipa: '/sɐt.tɐ/' },
    ],
  },
  family: {
    title: '가족 (mātā, pitā, putta, dāra, ñātaka …)',
    source: 'Khuddakapāṭha 5 축복경 (Khp 5) · MN 13 괴로움 무더기의 큰 경',
    sourceVerse: 'Mātāpitu upaṭṭhānaṃ, puttadārassa saṅgaho;\nAnākulā ca kammantā, etaṃ maṅgalamuttamaṃ.',
    sourceKo: '부모 봉양, 처자 돌봄,\n혼란 없는 일 — 이것이 최상의 축복이다.',
    words: [
      { pali: 'mātā', ko: '어머니', grammar: 'mātar(여성명사, -ar 어간)의 주격 단수 — mātarā 어머니와 (도구격). Mātā yathā niyaṃ puttamāyusā 어머니가 자기 아들을 목숨 다해 (Khp 9)', ipa: '/maː.taː/' },
      { pali: 'pitā', ko: '아버지', grammar: 'pitar(남성명사, -ar 어간)의 주격 단수 — pitarā 아버지와 (도구격)', ipa: '/pi.taː/' },
      { pali: 'mātāpitu', ko: '부모', grammar: '복합어 앞부분의 꼴 — mātā + pitu. 문장에서는 mātāpitaro 부모님들 (주격 복수)', ipa: '/maː.taː.pi.tu/' },
      { pali: 'putta', ko: '아들, 자식', grammar: '남성명사 — mātāpi puttena vivadati 어머니도 아들과 다툰다 (MN 13, 도구격)', ipa: '/put.tɐ/' },
      { pali: 'dāra', ko: '아내', grammar: '남성명사 (뜻은 아내지만 문법은 남성) — puttadārassa 처자의 (소유격)', ipa: '/daː.rɐ/' },
      { pali: 'bhātā', ko: '형제', grammar: 'bhātar(남성명사, -ar 어간)의 주격 단수 — bhātarā 형제와 (도구격, MN 13)', ipa: '/bʰaː.taː/' },
      { pali: 'bhaginī', ko: '자매', grammar: '여성명사 (-ī 어간), 주격 단수 — bhaginiyā 자매와 (도구격, MN 13)', ipa: '/bʰɐ.gi.niː/' },
      { pali: 'ñātaka', ko: '친족', grammar: '남성명사 — ñātakānañca saṅgaho 친족 돌봄 (소유격 복수 + ca, Khp 5)', ipa: '/ɲaː.tɐ.kɐ/' },
      { pali: 'sahāyo', ko: '벗, 동무', grammar: 'sahāya(남성명사)의 주격 단수 — sahāyopi sahāyena vivadati 벗도 벗과 다툰다 (MN 13)', ipa: '/sɐ.haː.jo/' },
      { pali: 'upaṭṭhānaṃ', ko: '봉양, 섬김', grammar: 'upaṭṭhāna(중성명사)의 주격 단수', ipa: '/u.pɐʈ.ʈʰaː.nɐṃ/' },
      { pali: 'saṅgaho', ko: '돌봄', grammar: 'saṅgaha(남성명사)의 주격 단수', ipa: '/sɐŋ.gɐ.ho/' },
    ],
  },
}
