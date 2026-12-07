// 기초 단어 추가 과 — 네 가지 마음챙김의 확립, 네 가지 한량없는 마음, 해로운 뿌리·유익한 뿌리 (vocab.ts의 VOCAB_DATA에 합쳐짐)
// 예문은 VRI 6차 결집본에서 확인:
//   DN 22 Mahāsatipaṭṭhānasutta 서문 (M 2.0231, 단락 373)
//   DN 13 Tevijjasutta 범천 세계로 가는 길 (M 1.0234, 단락 556)
//   AN 3.69 Akusalamūlasutta (M 1.0201·1.0203, 단락 70)
// 뜻은 경전 과(대념처경·자애경·SN 45.8) 낱말 카드와 맞춤
import type { VocabLessonData } from './vocab'

export const VOCAB_DATA5: Record<string, VocabLessonData> = {
  satipatthana: {
    title: '네 가지 마음챙김의 확립 (kāya, vedanā, citta, dhamma)',
    source: 'Dīgha Nikāya 22 대념처경 — 서문 (DN 22)',
    sourceVerse: 'Idha, bhikkhave, bhikkhu kāye kāyānupassī viharati ātāpī sampajāno satimā vineyya loke abhijjhādomanassaṃ',
    sourceKo: '비구들이여, 여기 비구는 몸에서 몸을 관찰하며 머문다. 열성적이고, 분명히 알아차리고, 마음챙기며, 세상에 대한 탐욕과 근심을 제거하면서.',
    words: [
      { pali: 'satipaṭṭhānā', ko: '마음챙김의 확립들', grammar: 'satipaṭṭhāna의 주격 복수 — sati(마음챙김) + paṭṭhāna(확립). cattāro satipaṭṭhānā 네 가지 마음챙김의 확립', ipa: '/sɐ.ti.pɐʈ.ʈʰaː.naː/' },
      { pali: 'kāye', ko: '몸에서', grammar: 'kāya(남성명사)의 처소격 단수', ipa: '/kaː.je/' },
      { pali: 'kāyānupassī', ko: '몸을 관찰하는 자', grammar: '형용사 kāyānupassin (kāya 몸 + anupassin 따라가며 보는), -in 어간 남성 주격 단수', ipa: '/kaː.jaː.nu.pɐs.siː/', root: 'anu + √dis (거듭 보다)' },
      { pali: 'vedanāsu', ko: '느낌들에서', grammar: 'vedanā(여성명사)의 처소격 복수 — vedanānupassī 느낌을 관찰하는 자', ipa: '/ʋe.dɐ.naː.su/' },
      { pali: 'citte', ko: '마음에서', grammar: 'citta(중성명사)의 처소격 단수 — cittānupassī 마음을 관찰하는 자', ipa: '/tɕit.te/' },
      { pali: 'dhammesu', ko: '법들에서', grammar: 'dhamma(남성명사)의 처소격 복수 — dhammānupassī 법을 관찰하는 자', ipa: '/dʰɐm.me.su/' },
      { pali: 'ātāpī', ko: '열성적인, 정진하는', grammar: '형용사 ātāpin, -in 어간 남성 주격 단수 (ātāpa 열기, 번뇌를 태우는 정진)', ipa: '/aː.taː.piː/' },
      { pali: 'sampajāno', ko: '분명히 알아차리는', grammar: '형용사 sampajāna, 남성 주격 단수', ipa: '/sɐm.pɐ.dʑaː.no/', root: 'saṃ + pa + √ñā (알다)' },
      { pali: 'satimā', ko: '마음챙기는', grammar: '형용사 satimant(마음챙김을 지닌), -mant 어간 남성 주격 단수', ipa: '/sɐ.ti.maː/' },
      { pali: 'vineyya', ko: '제거하면서, 제거하고서', grammar: 'vineti(제거하다)의 절대분사 (-ya 꼴)', ipa: '/ʋi.nej.jɐ/' },
      { pali: 'abhijjhādomanassaṃ', ko: '탐욕과 근심을', grammar: '복합어 abhijjhā(탐욕) + domanassa(근심), 중성 목적격 단수', ipa: '/ɐ.bʰidʑ.dʑʰaː.do.mɐ.nɐs.sɐṃ/' },
    ],
  },
  appamanna: {
    title: '네 가지 한량없는 마음 (mettā, karuṇā, muditā, upekkhā)',
    source: 'Dīgha Nikāya 13 삼명경 — 범천 세계로 가는 길 (DN 13)',
    sourceVerse: 'So mettāsahagatena cetasā ekaṃ disaṃ pharitvā viharati.',
    sourceKo: '그는 자애가 함께한 마음으로 한 방향을 가득 채우고 머문다.',
    words: [
      { pali: 'mettā', ko: '자애(慈)', grammar: '여성명사 (-ā 어간) — mitta(친구)에서 나온 말', ipa: '/met.taː/' },
      { pali: 'karuṇā', ko: '연민(悲)', grammar: '여성명사 (-ā 어간) — karuṇāsahagatena 연민이 함께한', ipa: '/kɐ.ru.ɳaː/' },
      { pali: 'muditā', ko: '함께 기뻐함(喜)', grammar: '여성명사 (-ā 어간) — 남의 좋은 일을 기뻐하는 마음. muditāsahagatena 함께 기뻐함이 함께한', ipa: '/mu.di.taː/' },
      { pali: 'upekkhā', ko: '평온(捨)', grammar: '여성명사 (-ā 어간) — upekkhāsahagatena 평온이 함께한', ipa: '/u.pek.kʰaː/' },
      { pali: 'mettāsahagatena', ko: '자애가 함께한', grammar: '복합어 mettā + sahagata(~이 함께한), 중성 도구격 단수 — cetasā를 꾸밈', ipa: '/met.taː.sɐ.hɐ.gɐ.te.nɐ/' },
      { pali: 'cetasā', ko: '마음으로', grammar: 'cetas(중성명사, -as 어간)의 도구격 단수 — manasā와 같은 꼴', ipa: '/tɕe.tɐ.saː/' },
      { pali: 'disaṃ', ko: '방향을', grammar: 'disā(여성명사)의 목적격 단수 — ekaṃ disaṃ 한 방향을', ipa: '/di.sɐṃ/' },
      { pali: 'pharitvā', ko: '가득 채우고, 두루 퍼뜨리고', grammar: 'pharati(가득 채우다)의 절대분사', ipa: '/pʰɐ.rit.ʋaː/' },
      { pali: 'appamāṇena', ko: '한량없는', grammar: '형용사 appamāṇa (a 없음 + pamāṇa 한계), 중성 도구격 단수 — cetasā를 꾸밈', ipa: '/ɐp.pɐ.maː.ɳe.nɐ/' },
      { pali: 'averena', ko: '원한 없는', grammar: '형용사 avera (a 없음 + vera 원한), 중성 도구격 단수 — cetasā를 꾸밈', ipa: '/ɐ.ʋe.re.nɐ/' },
    ],
  },
  mula: {
    title: '해로운 뿌리·유익한 뿌리 (lobha, dosa, moha)',
    source: 'Aṅguttara Nikāya 3.69 해로운 뿌리 경 (AN 3.69)',
    sourceVerse: 'Tīṇimāni, bhikkhave, akusalamūlāni. Katamāni tīṇi? Lobho akusalamūlaṃ, doso akusalamūlaṃ, moho akusalamūlaṃ.',
    sourceKo: '비구들이여, 해로운 뿌리는 이 셋이다. 무엇이 셋인가? 탐욕이 해로운 뿌리이고, 성냄이 해로운 뿌리이고, 어리석음이 해로운 뿌리이다.',
    words: [
      { pali: 'tīṇi', ko: '셋', grammar: '수사 ti(3)의 중성 주격 — 중성명사 mūla에 맞춘 꼴 (남성은 tayo)', ipa: '/tiː.ɳi/' },
      { pali: 'imāni', ko: '이것들은', grammar: '지시대명사 ayaṃ/idaṃ의 중성 주격 복수 — Tīṇimāni = tīṇi + imāni', ipa: '/i.maː.ni/' },
      { pali: 'katamāni', ko: '어떤 것들이', grammar: '의문대명사 katama의 중성 주격 복수', ipa: '/kɐ.tɐ.maː.ni/' },
      { pali: 'akusalamūlaṃ', ko: '해로운 뿌리', grammar: '복합어 akusala(해로운) + mūla(뿌리), 중성 주격 단수 — 복수는 akusalamūlāni', ipa: '/ɐ.ku.sɐ.lɐ.muː.lɐṃ/' },
      { pali: 'lobho', ko: '탐욕', grammar: 'lobha(남성명사)의 주격 단수', ipa: '/lo.bʰo/', root: '√lubh (탐내다)' },
      { pali: 'doso', ko: '성냄', grammar: 'dosa(남성명사)의 주격 단수', ipa: '/do.so/', root: '√dus (성내다, 망가지다)' },
      { pali: 'moho', ko: '어리석음', grammar: 'moha(남성명사)의 주격 단수', ipa: '/mo.ho/', root: '√muh (어리석다, 헷갈리다)' },
      { pali: 'kusalamūlaṃ', ko: '유익한 뿌리', grammar: '복합어 kusala(유익한) + mūla(뿌리), 중성 주격 단수 — Alobho kusalamūlaṃ (같은 경)', ipa: '/ku.sɐ.lɐ.muː.lɐṃ/' },
      { pali: 'alobho', ko: '탐욕 없음', grammar: 'alobha(남성명사)의 주격 단수 — a(없음) + lobha. adoso 성냄 없음, amoho 어리석음 없음도 같은 짜임', ipa: '/ɐ.lo.bʰo/' },
    ],
  },
}
