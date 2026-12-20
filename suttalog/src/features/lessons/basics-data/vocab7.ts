// 기초 단어 추가 과 — 세 가지 느낌, 여섯 감각 장소와 대상, 몸·말·마음의 행위 (vocab.ts의 VOCAB_DATA에 합쳐짐)
// 예문은 VRI 6차 결집본에서 확인:
//   SN 36.1 Samādhisutta (M 2.0406, 단락 249) — 잠재성향: SN 36.3 Pahānasutta (단락 251), 느낌 관찰: DN 22 (M 2.0236, 단락 380)
//   SN 35.23 Sabbasutta (M 2.0247, 단락 23) — 안팎의 장소: DN 28 (M 3.0084, 단락 146)
//   AN 6.63 Nibbedhikasutta (M 2.0363, 단락 63) — 세 가지 나쁜 행위·좋은 행위: It 64·65 (M 0.0232~0233)
// 뜻은 경전 과(대념처경·무아상경) 낱말 카드와 맞춤
import type { VocabLessonData } from './vocab'

export const VOCAB_DATA7: Record<string, VocabLessonData> = {
  'vedana-three': {
    title: '세 가지 느낌 (sukhā, dukkhā, adukkhamasukhā)',
    source: 'Saṃyutta Nikāya 36.1 삼매 경 (SN 36.1)',
    sourceVerse: 'Tisso imā, bhikkhave, vedanā. Katamā tisso? Sukhā vedanā, dukkhā vedanā, adukkhamasukhā vedanā – imā kho, bhikkhave, tisso vedanāti.',
    sourceKo: '비구들이여, 이 세 가지 느낌이 있다. 무엇이 셋인가? 즐거운 느낌, 괴로운 느낌, 괴롭지도 즐겁지도 않은 느낌이다. 비구들이여, 이것이 세 가지 느낌이다.',
    words: [
      { pali: 'tisso', ko: '세 가지', grammar: '수사 ti(3)의 여성 복수 주격 — vedanā(여성)에 맞춘 꼴 (남성 tayo, 중성 tīṇi)', pronKo: '띳소-' },
      { pali: 'vedanā', ko: '느낌들', grammar: 'vedanā(여성명사, -ā 어간)의 복수 주격 — 단수와 꼴이 같음', pronKo: '웨-다나-', root: '√vid (느끼다)' },
      { pali: 'sukhā', ko: '즐거운', grammar: '형용사 sukha의 여성 단수 주격 — vedanā를 꾸밈. SN 36.3: 즐거운 느낌에서는 탐욕의 잠재성향을 버려야 함', pronKo: '수카-' },
      { pali: 'dukkhā', ko: '괴로운', grammar: '형용사 dukkha의 여성 단수 주격 — SN 36.3: 괴로운 느낌에서는 적의의 잠재성향을 버려야 함', pronKo: '둑카-' },
      { pali: 'adukkhamasukhā', ko: '괴롭지도 즐겁지도 않은', grammar: 'a + dukkha + m + a + sukha — 둘 사이에 연성으로 m이 들어감, 여성 단수 주격. SN 36.3: 이 느낌에서는 무명의 잠재성향을 버려야 함', pronKo: '아둑카마수카-' },
      { pali: 'vedayamāno', ko: '느끼면서', grammar: 'vedayati(느끼다)의 현재분사 (-māna형), 남성 단수 주격 — DN 22 sukhaṃ vā vedanaṃ vedayamāno 즐거운 느낌을 느끼면서', pronKo: '웨-다야마-노-' },
    ],
  },
  ayatana: {
    title: '여섯 감각 장소와 대상 (cakkhu·rūpa … mano·dhamma)',
    source: 'Saṃyutta Nikāya 35.23 모든 것 경 (SN 35.23)',
    sourceVerse: 'Kiñca, bhikkhave, sabbaṃ? Cakkhuñceva rūpā ca, sotañca saddā ca, ghānañca gandhā ca, jivhā ca rasā ca, kāyo ca phoṭṭhabbā ca, mano ca dhammā ca – idaṃ vuccati, bhikkhave, sabbaṃ.',
    sourceKo: '비구들이여, 무엇이 모든 것인가? 눈과 형색들, 귀와 소리들, 코와 냄새들, 혀와 맛들, 몸과 감촉들, 마노와 법들 — 비구들이여, 이것을 모든 것이라 한다.',
    words: [
      { pali: 'kiñca', ko: '무엇이', grammar: 'kiṃ(의문대명사 중성 단수 주격) + ca — 연성으로 ṃ이 ñ으로 바뀜', pronKo: '낀짜' },
      { pali: 'sabbaṃ', ko: '모든 것', grammar: 'sabba(모든)의 중성 단수 주격 — 명사처럼 쓰임', pronKo: '삽방' },
      { pali: 'āyatanāni', ko: '장소들, 감각 장소들', grammar: 'āyatana(중성명사)의 복수 주격 — DN 28: Chayimāni ajjhattikabāhirāni āyatanāni 여섯 쌍의 안팎의 장소', pronKo: '아-야따나-니' },
      { pali: 'cakkhu', ko: '눈', grammar: 'cakkhu(중성명사, -u 어간)의 단수 주격 (cakkhuṃ으로도 씀) — cakkhuñceva = cakkhuṃ + ca + eva', pronKo: '짝쿠' },
      { pali: 'rūpā', ko: '형색들', grammar: 'rūpa(중성명사)의 복수 주격 — 여기서는 남성처럼 -ā로 끝남. 눈의 대상', pronKo: '루-빠-' },
      { pali: 'sotaṃ', ko: '귀', grammar: 'sota(중성명사)의 단수 주격 — sotañca = sotaṃ + ca', pronKo: '소-땅' },
      { pali: 'saddā', ko: '소리들', grammar: 'sadda(남성명사)의 복수 주격 — 귀의 대상', pronKo: '삿다-' },
      { pali: 'ghānaṃ', ko: '코', grammar: 'ghāna(중성명사)의 단수 주격 — ghānañca = ghānaṃ + ca', pronKo: '가-낭' },
      { pali: 'gandhā', ko: '냄새들', grammar: 'gandha(남성명사)의 복수 주격 — 코의 대상', pronKo: '간다-' },
      { pali: 'jivhā', ko: '혀', grammar: 'jivhā(여성명사, -ā 어간)의 단수 주격', pronKo: '지와-' },
      { pali: 'rasā', ko: '맛들', grammar: 'rasa(남성명사)의 복수 주격 — 혀의 대상', pronKo: '라사-' },
      { pali: 'kāyo', ko: '몸', grammar: 'kāya(남성명사)의 단수 주격', pronKo: '까-요-' },
      { pali: 'phoṭṭhabbā', ko: '감촉들', grammar: 'phoṭṭhabba(닿아져야 할 것, √phus의 미래수동분사(의무분사))의 남성 복수 주격 — 몸의 대상', pronKo: '폿탑바-' },
      { pali: 'mano', ko: '마노, 마음', grammar: 'manas(남성/중성명사, -as 어간)의 단수 주격', pronKo: '마노-' },
      { pali: 'dhammā', ko: '법들', grammar: 'dhamma(남성명사)의 복수 주격 — 마노의 대상', pronKo: '담마-' },
      { pali: 'vuccati', ko: '불린다, ~라고 한다', grammar: 'vadati(말하다)의 수동태 현재 3인칭 단수 — idaṃ vuccati 이것을 ~라 한다', pronKo: '웃짜띠', root: '√vac (말하다)' },
    ],
  },
  kamma: {
    title: '몸·말·마음의 행위 (kāya, vācā, mano)',
    source: 'Aṅguttara Nikāya 6.63 꿰뚫음 경 (AN 6.63)',
    sourceVerse: 'Cetanāhaṃ, bhikkhave, kammaṃ vadāmi. Cetayitvā kammaṃ karoti – kāyena vācāya manasā.',
    sourceKo: '비구들이여, 나는 의도를 업이라고 말한다. 의도하고 나서 몸으로, 말로, 마음으로 업을 짓는다.',
    words: [
      { pali: 'Cetanāhaṃ', ko: '의도를 나는', grammar: 'cetanaṃ(의도를) + ahaṃ(나는) — 연성으로 ṃ이 떨어지고 a가 길어짐', pronKo: '쩨-따나-항' },
      { pali: 'cetanā', ko: '의도', grammar: '여성명사 (-ā 어간), 단수 주격 — 목적격은 cetanaṃ', pronKo: '쩨-따나-', root: '√cit (생각하다)' },
      { pali: 'kammaṃ', ko: '업을, 행위를', grammar: 'kamma(중성명사)의 단수 목적격', pronKo: '깜망', root: '√kar (하다)' },
      { pali: 'vadāmi', ko: '나는 말한다', grammar: 'vadati의 현재 1인칭 단수 — 목적격 두 개: cetanaṃ … kammaṃ vadāmi 의도를 업이라고 말한다', pronKo: '와다-미' },
      { pali: 'cetayitvā', ko: '의도하고 나서', grammar: 'ceteti(의도하다)의 절대분사 (-tvā)', pronKo: '쩨-따이뜨와-' },
      { pali: 'karoti', ko: '짓는다, 한다', grammar: 'karoti의 현재 3인칭 단수', pronKo: '까로-띠', root: '√kar (하다)' },
      { pali: 'kāyena', ko: '몸으로', grammar: 'kāya(남성명사)의 단수 도구격 — 수단', pronKo: '까-예-나' },
      { pali: 'vācāya', ko: '말로', grammar: 'vācā(여성명사, -ā 어간)의 단수 도구격 — 복합어 앞에서는 vacī- (vacīduccarita)', pronKo: '와-짜-야' },
      { pali: 'manasā', ko: '마음으로', grammar: 'manas(남성/중성명사, -as 어간)의 단수 도구격 — 복합어 앞에서는 mano- (manoduccarita)', pronKo: '마나사-' },
      { pali: 'kāyaduccaritaṃ', ko: '몸의 나쁜 행위', grammar: '복합어 kāya(몸) + duccarita(나쁜 행위, du 나쁜 + carita 행한 것), 중성 단수 주격 — It 64: Tīṇimāni duccaritāni 세 가지 나쁜 행위', pronKo: '까-야둣짜리땅' },
      { pali: 'vacīduccaritaṃ', ko: '말의 나쁜 행위', grammar: '복합어 vacī(말) + duccarita, 중성 단수 주격 (It 64)', pronKo: '와찌-둣짜리땅' },
      { pali: 'manoduccaritaṃ', ko: '마음의 나쁜 행위', grammar: '복합어 mano(마음) + duccarita, 중성 단수 주격 (It 64)', pronKo: '마노-둣짜리땅' },
      { pali: 'kāyasucaritaṃ', ko: '몸의 좋은 행위', grammar: '복합어 kāya + sucarita(좋은 행위, su 좋은 + carita), 중성 단수 주격 — It 65: Tīṇimāni sucaritāni 세 가지 좋은 행위', pronKo: '까-야수짜리땅' },
      { pali: 'vacīsucaritaṃ', ko: '말의 좋은 행위', grammar: '복합어 vacī + sucarita, 중성 단수 주격 (It 65)', pronKo: '와찌-수짜리땅' },
      { pali: 'manosucaritaṃ', ko: '마음의 좋은 행위', grammar: '복합어 mano + sucarita, 중성 단수 주격 (It 65)', pronKo: '마노-수짜리땅' },
    ],
  },
}
