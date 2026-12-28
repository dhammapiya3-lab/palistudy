// 기초 단어 추가 과 — 네 가지 마음챙김의 확립, 네 가지 한량없는 마음, 불선한 뿌리·선한 뿌리 (vocab.ts의 VOCAB_DATA에 합쳐짐)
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
      { pali: 'satipaṭṭhānā', ko: '마음챙김의 확립들', grammar: 'satipaṭṭhāna의 남성 복수 주격(cattāro에 맞춤) — sati(마음챙김) + paṭṭhāna(확립). cattāro satipaṭṭhānā 네 가지 마음챙김의 확립', pronKo: '사띠빳타-나-' },
      { pali: 'kāye', ko: '몸에서', grammar: 'kāya(남성명사)의 단수 처소격', pronKo: '까-예-' },
      { pali: 'kāyānupassī', ko: '몸을 관찰하는, 몸을 관찰하는 자', grammar: '형용사 kāyānupassin (kāya 몸 + anupassin 따라가며 보는), -in 어간 남성 단수 주격', pronKo: '까-야-누빳시-', root: 'anu + √dis (거듭 보다)' },
      { pali: 'vedanāsu', ko: '느낌들에서', grammar: 'vedanā(여성명사)의 복수 처소격 — vedanānupassī 느낌을 관찰하는 자', pronKo: '웨-다나-수' },
      { pali: 'citte', ko: '마음에서', grammar: 'citta(중성명사)의 단수 처소격 — cittānupassī 마음을 관찰하는 자', pronKo: '찟떼-' },
      { pali: 'dhammesu', ko: '법들에서', grammar: 'dhamma(남성명사)의 복수 처소격 — dhammānupassī 법을 관찰하는 자', pronKo: '담메-수' },
      { pali: 'ātāpī', ko: '열성적인, 정진하는', grammar: '형용사 ātāpin, -in 어간 남성 단수 주격 (ātāpa 열기, 번뇌를 태우는 정진)', pronKo: '아-따-삐-' },
      { pali: 'sampajāno', ko: '분명히 아는, 바르게 아는', grammar: '형용사 sampajāna, 남성 단수 주격', pronKo: '삼빠자-노-', root: 'saṃ + pa + √ñā (알다)' },
      { pali: 'satimā', ko: '마음챙기는', grammar: '형용사 satimant(마음챙김을 지닌), -mant 어간 남성 단수 주격', pronKo: '사띠마-' },
      { pali: 'vineyya', ko: '제거하면서, 제거하고서', grammar: 'vineti(제거하다)의 절대분사 (-ya 꼴)', pronKo: '위네이야' },
      { pali: 'abhijjhādomanassaṃ', ko: '탐욕과 근심을', grammar: '병렬 복합어(집합) abhijjhā(탐욕) + domanassa(근심), 중성 단수 목적격 — 둘을 한 덩어리로 묶어 중성 단수 (목갈라나 문법 3.20 Samāhāre napuṃsakaṃ)', pronKo: '아빗자-도-마낫상' },
    ],
  },
  appamanna: {
    title: '네 가지 한량없는 마음 (mettā, karuṇā, muditā, upekkhā)',
    source: 'Dīgha Nikāya 13 삼명경 — 범천 세계로 가는 길 (DN 13)',
    sourceVerse: 'So mettāsahagatena cetasā ekaṃ disaṃ pharitvā viharati.',
    sourceKo: '그는 자애가 함께한 마음으로 한 방향을 가득 채우고 머문다.',
    words: [
      { pali: 'mettā', ko: '자애(慈)', grammar: '여성명사 (-ā 어간) — mitta(친구)에서 나온 말', pronKo: '멧따-' },
      { pali: 'karuṇā', ko: '연민(悲)', grammar: '여성명사 (-ā 어간) — karuṇāsahagatena 연민이 함께한', pronKo: '까루나-' },
      { pali: 'muditā', ko: '함께 기뻐함(喜)', grammar: '여성명사 (-ā 어간) — 남의 좋은 일을 기뻐하는 마음. muditāsahagatena 함께 기뻐함이 함께한', pronKo: '무디따-' },
      { pali: 'upekkhā', ko: '평온(捨)', grammar: '여성명사 (-ā 어간) — upekkhāsahagatena 평온이 함께한', pronKo: '우뻭카-' },
      { pali: 'mettāsahagatena', ko: '자애가 함께한', grammar: '복합어 mettā + sahagata(~이 함께한), 중성 단수 도구격 — cetasā를 꾸밈', pronKo: '멧따-사하가떼-나' },
      { pali: 'cetasā', ko: '마음으로', grammar: 'cetas(남성/중성명사, -as 어간)의 단수 도구격 — manasā와 같은 꼴', pronKo: '쩨-따사-' },
      { pali: 'disaṃ', ko: '방향을', grammar: 'disā(여성명사)의 단수 목적격 — ekaṃ disaṃ 한 방향을', pronKo: '디상' },
      { pali: 'pharitvā', ko: '가득 채우고, 두루 퍼뜨리고', grammar: 'pharati(가득 채우다)의 절대분사', pronKo: '파리뜨와-' },
      { pali: 'appamāṇena', ko: '한량없는', grammar: '형용사 appamāṇa (a 없음 + pamāṇa 한계), 중성 단수 도구격 — cetasā를 꾸밈', pronKo: '압빠마-네-나' },
      { pali: 'averena', ko: '원한 없는', grammar: '형용사 avera (a 없음 + vera 원한), 중성 단수 도구격 — cetasā를 꾸밈', pronKo: '아웨-레-나' },
    ],
  },
  mula: {
    title: '불선한 뿌리·선한 뿌리 (lobha, dosa, moha)',
    source: 'Aṅguttara Nikāya 3.69 불선한 뿌리 경 (AN 3.69)',
    sourceVerse: 'Tīṇimāni, bhikkhave, akusalamūlāni. Katamāni tīṇi? Lobho akusalamūlaṃ, doso akusalamūlaṃ, moho akusalamūlaṃ.',
    sourceKo: '비구들이여, 불선한 뿌리는 이 셋이다. 무엇이 셋인가? 탐욕이 불선한 뿌리이고, 성냄이 불선한 뿌리이고, 어리석음이 불선한 뿌리이다.',
    words: [
      { pali: 'tīṇi', ko: '셋', grammar: '수사 ti(3)의 중성 복수 주격 — 중성명사 mūla에 맞춘 꼴 (남성은 tayo)', pronKo: '띠-니' },
      { pali: 'imāni', ko: '이것들은', grammar: '지시대명사 ayaṃ/idaṃ의 중성 복수 주격 — Tīṇimāni = tīṇi + imāni', pronKo: '이마-니' },
      { pali: 'katamāni', ko: '어떤 것들이', grammar: '의문대명사 katama의 중성 복수 주격', pronKo: '까따마-니' },
      { pali: 'akusalamūlaṃ', ko: '불선한 뿌리', grammar: '복합어 akusala(불선한, 해로운) + mūla(뿌리), 중성 단수 주격 — 복수는 akusalamūlāni', pronKo: '아꾸살라물-랑' },
      { pali: 'lobho', ko: '탐욕', grammar: 'lobha(남성명사)의 단수 주격', pronKo: '로-보-', root: '√lubh (탐내다)' },
      { pali: 'doso', ko: '성냄', grammar: 'dosa(남성명사)의 단수 주격', pronKo: '도-소-', root: '√dus (성내다, 망가지다)' },
      { pali: 'moho', ko: '어리석음', grammar: 'moha(남성명사)의 단수 주격', pronKo: '모-호-', root: '√muh (어리석다, 헷갈리다)' },
      { pali: 'kusalamūlaṃ', ko: '선한 뿌리', grammar: '복합어 kusala(선한, 유익한) + mūla(뿌리), 중성 단수 주격 — Alobho kusalamūlaṃ (같은 경)', pronKo: '꾸살라물-랑' },
      { pali: 'alobho', ko: '탐욕 없음', grammar: 'alobha(남성명사)의 단수 주격 — a(없음) + lobha. adoso 성냄 없음, amoho 어리석음 없음도 같은 짜임', pronKo: '알로-보-' },
    ],
  },
}
