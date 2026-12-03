export type GeminiVoiceName = "Kore" | "Charon" | "Zephyr" | "Puck" | "Fenrir";

export type EdgeUzbekVoiceName = "uz-UZ-MadinaNeural" | "uz-UZ-SardorNeural";

export type AudiobookToneId = "hikoyachi" | "akademik" | "podkast" | "suxandon";

export type AudiobookEmotionId =
  | "tabiiy"
  | "quvonch"
  | "hayrat"
  | "samimiy"
  | "dramatik"
  | "mulohaza";

export type VoiceGenderFilter = "all" | "female" | "male";

export interface AudiobookVoicePersona {
  id: string;
  voiceName: GeminiVoiceName;
  edgeVoiceName: EdgeUzbekVoiceName;
  rateOffsetPct: number;
  pitchOffsetHz: number;
  name: string;
  roleTitle: string;
  gender: "female" | "male";
  genderLabel: string;
  timbreLabel: string;
  bestFor: string[];
  description: string;
  stylePrompt: string;
  sampleText: string;
  accentColor: string;
}

export interface AudiobookSamplePreset {
  id: string;
  label: string;
  category: string;
  title: string;
  text: string;
}

export interface AudiobookTonePreset {
  id: AudiobookToneId;
  label: string;
  description: string;
  styleInstruction: string;
  rateDeltaPct: number;
  pitchDeltaHz: number;
}

export interface AudiobookEmotionPreset {
  id: AudiobookEmotionId;
  label: string;
  description: string;
  rateDeltaPct: number;
  pitchDeltaHz: number;
  volumeDeltaPct: number;
  pauseBoostMs: number;
}

export interface PreparedAudiobookChapter {
  id: string;
  index: number;
  title: string;
  summary: string;
  cleanedText: string;
  estimatedMinutes: number;
  fixesApplied: string[];
}

export interface PreparedAudiobookResult {
  bookTitle: string;
  detectedLanguage: string;
  totalCharacters: number;
  totalFixesCount: number;
  fixSummary: string[];
  chapters: PreparedAudiobookChapter[];
}

export const AUDIOBOOK_VOICES: readonly AudiobookVoicePersona[] = [
  {
    id: "voice-dilnoza",
    voiceName: "Kore",
    edgeVoiceName: "uz-UZ-MadinaNeural",
    rateOffsetPct: -3,
    pitchOffsetHz: 0,
    name: "Dilnoza · Studiya Boshlovchisi",
    roleTitle: "Iliq, tiniq va mayin adabiy ovoz",
    gender: "female",
    genderLabel: "Ayol ovozi",
    timbreLabel: "Tabiiy alto · Mayin nafas",
    bestFor: ["Adabiyot", "Huquq", "Tillar"],
    description:
      "Badiiy asarlar, huquqiy konspektlar va tillar bo‘yicha darsliklarni ravon, tabiiy urg‘u va iliq ohang bilan o‘qiydi.",
    stylePrompt:
      "Read aloud like an experienced, warm Uzbek human audiobook narrator in a quiet acoustic studio. Use natural breathing pauses at commas and full stops, soft conversational warmth, clear syllable articulation, and expressive intonation with zero robotic cadence.",
    sampleText:
      "Assalomu alaykum! Bugun biz siz bilan yangi bobni tinch, ravon va tushunarli ohangda birgalikda mutolaa qilamiz.",
    accentColor: "#0ea5e9",
  },
  {
    id: "voice-jasur",
    voiceName: "Charon",
    edgeVoiceName: "uz-UZ-SardorNeural",
    rateOffsetPct: -5,
    pitchOffsetHz: 0,
    name: "Jasurbek · Akademik Ustoz",
    roleTitle: "Bosiq, chuqur va ishonchli bariton",
    gender: "male",
    genderLabel: "Erkak ovozi",
    timbreLabel: "Chuqur bariton · Vazmin ritm",
    bestFor: ["Tarix", "Falsafa", "Ilmiy risola"],
    description:
      "Tarix, falsafa, konstitutsiyaviy huquq va ilmiy risolalarni salmoqli, sokin va tinglovchini charchatmaydigan ohangda bayon qiladi.",
    stylePrompt:
      "Speak as a calm, authoritative, empathetic male university professor and professional audiobook reader. Deliver sentences with grounded chest resonance, natural micro-pauses before key ideas, unhurried steady pacing, and authentic human inflection.",
    sampleText:
      "Har bir buyuk bilim tizimli mulohaza va sabr bilan o‘zlashtirilgan aniq tushunchalardan boshlanadi.",
    accentColor: "#2563eb",
  },
  {
    id: "voice-madina",
    voiceName: "Zephyr",
    edgeVoiceName: "uz-UZ-MadinaNeural",
    rateOffsetPct: 3,
    pitchOffsetHz: 1,
    name: "Madina · Zamonaviy Podkast",
    roleTitle: "Yorqin, jonli va samimiy ovoz",
    gender: "female",
    genderLabel: "Ayol ovozi",
    timbreLabel: "Yengil mezzo · Jonli urg‘u",
    bestFor: ["IT va Texnologiya", "Iqtisodiyot", "Psixologiya"],
    description:
      "Zamonaviy texnologiyalar, psixologiya, iqtisodiyot va motivatsion qo‘llanmalarni suhbatdoshdek samimiy tarzda yetkazadi.",
    stylePrompt:
      "Speak naturally like a bright, engaging human podcast host reading an insightful book aloud to a close friend. Maintain organic phrasing, subtle smile in the voice, crisp articulation, and effortless human rhythm.",
    sampleText:
      "Tasavvur qiling, murakkab mavzuni oddiy misollar bilan tinglab, yo‘lda ham oson eslab qolyapsiz!",
    accentColor: "#6366f1",
  },
  {
    id: "voice-azamat",
    voiceName: "Puck",
    edgeVoiceName: "uz-UZ-SardorNeural",
    rateOffsetPct: 2,
    pitchOffsetHz: 1,
    name: "Azamat · Jonli Hikoyachi",
    roleTitle: "Tirik, tabiiy va harakatchan tenor",
    gender: "male",
    genderLabel: "Erkak ovozi",
    timbreLabel: "Issiq tenor · Tezkor fahm",
    bestFor: ["Mantiq", "Fizika", "Qiziqarli fan"],
    description:
      "Qiziqarli hikoyalar, mantiqiy masalalar va zamonaviy ilmiy-ommabop kitoblarni jonli intonatsiya bilan o‘qiydi.",
    stylePrompt:
      "Narrate like an expressive, natural male storyteller with authentic human breath, lively curiosity, smooth sentence transitions, and zero synthetic stiffness.",
    sampleText:
      "Keling, ushbu bobdagi asosiy g‘oyani va hayotiy misolni birga tahlil qilib ko‘ramiz.",
    accentColor: "#0284c7",
  },
  {
    id: "voice-bobur",
    voiceName: "Fenrir",
    edgeVoiceName: "uz-UZ-SardorNeural",
    rateOffsetPct: -4,
    pitchOffsetHz: -1,
    name: "Bobur · Hujjatli Suxandon",
    roleTitle: "Kuchli, tiniq va salobatli ovoz",
    gender: "male",
    genderLabel: "Erkak ovozi",
    timbreLabel: "Salobatli bass-bariton · Tiniq diksiya",
    bestFor: ["Ensiklopediya", "Huquq", "Tahliliy sharh"],
    description:
      "Hujjatli matnlar, ensiklopedik ma’lumotlar va tahliliy sharhlarni radio-teatr darajasidagi tiniq diksiya bilan ijro etadi.",
    stylePrompt:
      "Read with the rich, grounded presence of a seasoned documentary narrator. Keep consonants clean, vowel transitions smooth and natural, and honor every comma and paragraph break like a live studio voice actor.",
    sampleText:
      "Tarixiy manbalarda keltirilgan har bir fakt ilm-fan taraqqiyotining muhim bosqichini ochib beradi.",
    accentColor: "#4f46e5",
  },
  {
    id: "voice-sevara",
    voiceName: "Kore",
    edgeVoiceName: "uz-UZ-MadinaNeural",
    rateOffsetPct: -7,
    pitchOffsetHz: -1,
    name: "Sevara · Tungi Mutolaa",
    roleTitle: "Sokin, yumshoq va dam beruvchi ovoz",
    gender: "female",
    genderLabel: "Ayol ovozi",
    timbreLabel: "Yumshoq intim · Sokin nafas",
    bestFor: ["Kechki mutolaa", "She’riyat", "Konspekt"],
    description:
      "Kechki o‘qish, adabiyot va chuqur diqqat talab qiluvchi konspektlarni tinch va muloyim ohangda o‘qiydi.",
    stylePrompt:
      "Speak softly and gently like a soothing late-evening audiobook narrator. Slightly slower unhurried pace, gentle breath pauses, tender warm tone, completely natural and soothing human voice.",
    sampleText:
      "Sokin muhitda o‘qilgan har bir sahifa xotirada uzoq va ravshan saqlanib qoladi.",
    accentColor: "#0d9488",
  },
];

export const AUDIOBOOK_SAMPLE_PRESETS: readonly AudiobookSamplePreset[] = [
  {
    id: "preset-history",
    label: "1. Tarix va Ilm-fan",
    category: "Tarix & OCR test",
    title: "O‘zbekiston Ilm-fan Tarixi va Ta’lim Huquqi",
    text: `O'zbekiston tarixi va ta'lim taraqqiyoti — 1-qism.

Qadimgi Movarounnahr ilm-fan markazlari — Samarqand, Buxoro va Xiva nafaqat me'moriy obidalari, balki dunyo tamadduniga qo'shgan ulkan hissasi bilan mashhurdir. IX-XII asrlarda Al-Xorazmiy, Abu Rayhon Beruniy va Ibn Sino kabi allomalar matematika, astronomiya, tibbiyot va mantiq fanlariga asos soldilar.

Zamonaviy ta'limda tizimli mutolaa, tahliliy fikrlash va ilmiy manbalarga tayanish 100% muvaffaqiyat garovidir. Masalan, Konsti-tutsiyaning 50-moddasiga ko'ra har bir fuqaro sifatli va bepul umumiy ta'lim olish huquqiga ega (§ 50 va b.).

Maqsad — murakkab darsliklarni ham jonli, ravon va tushunarli inson ovozida eshitib, vaqtdan unumli foydalanishdir.`,
  },
  {
    id: "preset-law",
    label: "2. Konstitutsiya va Huquq",
    category: "Huquq & Qonunlar",
    title: "Ta’lim Huquqi va Fuqarolik Asoslari",
    text: `Yangi tahrirdagi O'zbekiston Respublikasi Konstitutsiyasida ta'lim va ilm-fan masalalariga alohida e'tibor qaratilgan. Xususan, § 50 va § 51 moddalarga binoan har bir insonning bilim olish va ilmiy ijod bilan shug'ullanish huquqi kafolatlanadi.

Davlat byudjetining muhim qismi maktablar, oliy o'quv yurtlari va zamonaviy laboratoriyalarni rivojlantirishga yo'naltirilmoqda (mln va mlrd so'm hajmidagi grantlar va b.).

Qonunlarni yodlash o'rniga ularni hayotiy misollar va mantiqiy bog'liqlik orqali tinglab tushunish imtihonlarda yuqori natija beradi.`,
  },
  {
    id: "preset-stem",
    label: "3. Fizika va Mantiq",
    category: "STEM & Texnologiya",
    title: "Nyuton Qonunlari va Axborot Tezligi",
    text: `Fizikada mexanik harakat va energiyaning saqlanish qonuni tabiatdagi barcha jarayonlarning poydevori hisoblanadi. Masalan, havoda tovush tezligi taxminan 340 m/s bo'lsa, avtomagistraldagi o'rtacha harakat tezligi 90 km/soat atrofida o'lchanadi.

Mantiqiy tahlilda esa har doim sabab va oqibat zanjirini aniq ajratish lozim: bir hodisaning zaruriy sharti uning yetarli sharti bilan adashtirilmasligi kerak. Shundagina murakkab masalalar ham oydinlashadi.`,
  },
];

export const AUDIOBOOK_TONE_PRESETS: readonly AudiobookTonePreset[] = [
  {
    id: "hikoyachi",
    label: "Tabiiy hikoyachi",
    description: "Insoniy nafas, iliq pauzalar va jonli badiiy ohang",
    styleInstruction:
      "Deliver like an authentic human narrator telling a compelling story with natural breath breaks, organic pauses after commas and periods, and warm emotional resonance.",
    rateDeltaPct: 0,
    pitchDeltaHz: 0,
  },
  {
    id: "akademik",
    label: "Akademik ma’ruzachi",
    description: "Aniq atamalar, salmoqli tezlik va tushunarli urg‘u",
    styleInstruction:
      "Deliver like an articulate university lecturer explaining concepts clearly and thoughtfully, emphasizing key terms naturally while keeping a warm human cadence.",
    rateDeltaPct: -4,
    pitchDeltaHz: -1,
  },
  {
    id: "podkast",
    label: "Samimiy podkast",
    description: "Erkin suhbat ohangi, yengil ritm va tinglovchi bilan yaqinlik",
    styleInstruction:
      "Deliver in a relaxed, natural conversational podcast voice as if speaking one-on-one with an engaged listener.",
    rateDeltaPct: 4,
    pitchDeltaHz: 1,
  },
  {
    id: "suxandon",
    label: "Studiya suxandoni",
    description: "Radio va adabiy studiya darajasidagi ravon diksiya",
    styleInstruction:
      "Deliver with broadcast-studio human clarity, balanced pacing, and crisp yet gentle natural pronunciation.",
    rateDeltaPct: -2,
    pitchDeltaHz: 0,
  },
];

export const AUDIOBOOK_EMOTIONS: readonly AudiobookEmotionPreset[] = [
  {
    id: "tabiiy",
    label: "Tabiiy muvozanat",
    description: "Haqiqiy insoniy nafas, sokin urg‘u va o‘rinli his-hayajon",
    rateDeltaPct: 0,
    pitchDeltaHz: 0,
    volumeDeltaPct: 0,
    pauseBoostMs: 0,
  },
  {
    id: "quvonch",
    label: "Quvonch va Ilhom",
    description: "Iliq tabassumli ohang, yorqin intonatsiya va ko‘tarinki ruh",
    rateDeltaPct: 2,
    pitchDeltaHz: 1,
    volumeDeltaPct: 2,
    pauseBoostMs: 20,
  },
  {
    id: "hayrat",
    label: "Hayrat va Qiziqish",
    description: "Kutilmagan faktlarda jonli pauza va ta’sirchan savol-javob urg‘usi",
    rateDeltaPct: -1,
    pitchDeltaHz: 1,
    volumeDeltaPct: 2,
    pauseBoostMs: 70,
  },
  {
    id: "samimiy",
    label: "Samimiy suhbat",
    description: "Do‘stona yaqinlik, mayin ovoz va yumshoq nafas almashinuvi",
    rateDeltaPct: -2,
    pitchDeltaHz: 0,
    volumeDeltaPct: -1,
    pauseBoostMs: 40,
  },
  {
    id: "dramatik",
    label: "Dramatik va Ta’sirli",
    description: "Tarixiy va badiiy parchalarda salmoqli to‘xtam va kuchli his-tuyg‘u",
    rateDeltaPct: -4,
    pitchDeltaHz: -1,
    volumeDeltaPct: 1,
    pauseBoostMs: 110,
  },
  {
    id: "mulohaza",
    label: "Chuqur mulohaza",
    description: "Falsafiy va murakkab g‘oyalar oldidan salmoqli nafas va vazmin ritm",
    rateDeltaPct: -5,
    pitchDeltaHz: -1,
    volumeDeltaPct: -2,
    pauseBoostMs: 120,
  },
];

export function getEmotionPresetById(emotionId?: AudiobookEmotionId | string): AudiobookEmotionPreset {
  return AUDIOBOOK_EMOTIONS.find((e) => e.id === emotionId) ?? AUDIOBOOK_EMOTIONS[0];
}

export type SpeechSegmentIntent =
  | "greeting"
  | "question"
  | "emphasis"
  | "aside"
  | "reflective"
  | "reaction"
  | "dialogue"
  | "narrative";

export interface ExpressiveSpeechSegment {
  text: string;
  intent: SpeechSegmentIntent;
  rate: string;
  pitch: string;
  volume: string;
  pauseAfterMs: number;
}

export interface ExpressiveProsodySummary {
  turnsCount: number;
  questionsCount: number;
  emphasisCount: number;
  asidesCount: number;
  pausesCount: number;
  reactionsCount: number;
}

export function computeEdgeProsody(
  persona: AudiobookVoicePersona,
  tone: AudiobookTonePreset,
  customRateDeltaPct = 0,
  customPitchDeltaHz = 0
): { rate: string; pitch: string; rateVal: number; pitchVal: number } {
  const safeRateOffset = Math.max(-14, Math.min(14, Math.round(customRateDeltaPct)));
  const safePitchOffset = Math.max(-6, Math.min(6, Math.round(customPitchDeltaHz)));
  const rateVal = Math.max(
    -20,
    Math.min(20, persona.rateOffsetPct + tone.rateDeltaPct + safeRateOffset)
  );
  // Keep neural pitch near native formant envelope so vocal cords remain 100% organic without vocoder buzz
  const pitchVal = Math.max(
    -4,
    Math.min(4, persona.pitchOffsetHz + tone.pitchDeltaHz + safePitchOffset)
  );
  const rate = `${rateVal >= 0 ? "+" : ""}${rateVal}%`;
  const pitch = `${pitchVal >= 0 ? "+" : ""}${pitchVal}Hz`;
  return { rate, pitch, rateVal, pitchVal };
}

export function getVoicePersonaById(voiceId: string): AudiobookVoicePersona {
  return AUDIOBOOK_VOICES.find((v) => v.id === voiceId) ?? AUDIOBOOK_VOICES[0];
}

export function getTonePresetById(toneId: AudiobookToneId): AudiobookTonePreset {
  return AUDIOBOOK_TONE_PRESETS.find((t) => t.id === toneId) ?? AUDIOBOOK_TONE_PRESETS[0];
}

export function filterVoicesByGender(gender: VoiceGenderFilter): AudiobookVoicePersona[] {
  if (gender === "all") return [...AUDIOBOOK_VOICES];
  return AUDIOBOOK_VOICES.filter((v) => v.gender === gender);
}

const ROMAN_ORDINAL_UZ: Record<string, string> = {
  I: "birinchi",
  II: "ikkinchi",
  III: "uchinchi",
  IV: "to‘rtinchi",
  V: "beshinchi",
  VI: "oltinchi",
  VII: "yettinchi",
  VIII: "sakkizinchi",
  IX: "to‘qqizinchi",
  X: "o‘ninchi",
  XI: "o‘n birinchi",
  XII: "o‘n ikkinchi",
  XIII: "o‘n uchinchi",
  XIV: "o‘n to‘rtinchi",
  XV: "o‘n beshinchi",
  XVI: "o‘n oltinchi",
  XVII: "o‘n yettinchi",
  XVIII: "o‘n sakkizinchi",
  XIX: "o‘n to‘qqizinchi",
  XX: "yigirmanchi",
  XXI: "yigirma birinchi",
};

/**
 * Rich deterministic normalization before AI cleanup or direct TTS so
 * noisy PDF apostrophes, line-break hyphens, Roman centuries, units, and law symbols read like natural Uzbek speech.
 */
export function normalizeUzbekForNaturalSpeech(raw: string): string {
  return raw
    .replace(/\r\n/g, "\n")
    .replace(/[\u200b-\u200d\ufeff]/g, "")
    .replace(/-\s*\n\s*/g, "")
    .replace(/\u00a0/g, " ")
    // Always map o'/g' anywhere inside a word (e.g. o'quv, bo'lim, to'g'ri, sog'lom) to Uzbek okina ‘
    .replace(/([oOgG])['’`ʻʼ´ˈ]/g, "$1‘")
    // Remaining apostrophes inside words become tutuq belgisi ’ (e.g. ma'no, ta'lim, san'at)
    .replace(/([A-Za-z])['`ʻʼ´ˈ]([A-Za-z])/g, "$1’$2")
    // Heal common broken syllable hyphenation artifacts (e.g. Konsti-tutsiya -> Konstitutsiya)
    .replace(/\b([Kk])onsti-tutsiy(\w*)/g, "$1onstitutsiy$2")
    .replace(
      /(^|[.!?…]\s+|\n)(XXI|XX|XIX|XVIII|XVII|XVI|XV|XIV|XIII|XII|XI|IX|VIII|VII|VI|IV|III|II|I|V|X)\s*[-–—]\s*(XXI|XX|XIX|XVIII|XVII|XVI|XV|XIV|XIII|XII|XI|IX|VIII|VII|VI|IV|III|II|I|V|X)\s+(asrlar|asrlarda|boblar|qismlar)\b/gi,
      (_m, lead: string, r1: string, r2: string, noun: string) => {
        const w1 = ROMAN_ORDINAL_UZ[r1.toUpperCase()] ?? r1;
        const w2 = ROMAN_ORDINAL_UZ[r2.toUpperCase()] ?? r2;
        const capW1 = w1.charAt(0).toUpperCase() + w1.slice(1);
        return `${lead}${capW1} va ${w2} ${noun.toLowerCase()}`;
      }
    )
    .replace(
      /\b(XXI|XX|XIX|XVIII|XVII|XVI|XV|XIV|XIII|XII|XI|IX|VIII|VII|VI|IV|III|II|I|V|X)\s*[-–—]\s*(XXI|XX|XIX|XVIII|XVII|XVI|XV|XIV|XIII|XII|XI|IX|VIII|VII|VI|IV|III|II|I|V|X)\s+(asrlar|asrlarda|boblar|qismlar)\b/gi,
      (_m, r1: string, r2: string, noun: string) => {
        const w1 = ROMAN_ORDINAL_UZ[r1.toUpperCase()] ?? r1;
        const w2 = ROMAN_ORDINAL_UZ[r2.toUpperCase()] ?? r2;
        return `${w1} va ${w2} ${noun.toLowerCase()}`;
      }
    )
    .replace(
      /(^|[.!?…]\s+|\n)(XXI|XX|XIX|XVIII|XVII|XVI|XV|XIV|XIII|XII|XI|IX|VIII|VII|VI|IV|III|II|I|V|X)\s+(asrda|asr|bobda|bob|qismda|qism|bosqichda|bosqich)\b/gi,
      (_m, lead: string, r1: string, noun: string) => {
        const w1 = ROMAN_ORDINAL_UZ[r1.toUpperCase()] ?? r1;
        const capW1 = w1.charAt(0).toUpperCase() + w1.slice(1);
        return `${lead}${capW1} ${noun.toLowerCase()}`;
      }
    )
    .replace(
      /\b(XXI|XX|XIX|XVIII|XVII|XVI|XV|XIV|XIII|XII|XI|IX|VIII|VII|VI|IV|III|II|I|V|X)\s+(asrda|asr|bobda|bob|qismda|qism|bosqichda|bosqich)\b/gi,
      (_m, r1: string, noun: string) => {
        const w1 = ROMAN_ORDINAL_UZ[r1.toUpperCase()] ?? r1;
        return `${w1} ${noun.toLowerCase()}`;
      }
    )
    .replace(/(\d+)\s*%/g, "$1 foiz")
    .replace(/§\s*(\d+)/g, "$1-modda")
    .replace(/№\s*(\d+)/g, "$1-raqamli")
    .replace(/\bm²/gi, " kvadrat metr")
    .replace(/\bkm²/gi, " kvadrat kilometr")
    .replace(/°\s*C\b/gi, " gradus Selsiy")
    .replace(/\bkm\/soat\b/gi, "kilometr soat")
    .replace(/\bm\/s\b/gi, "metr sekund")
    .replace(/(\d+)\s*sm\b/gi, "$1 santimetr")
    .replace(/(\d+)\s*mm\b/gi, "$1 millimetr")
    .replace(/(\d+)\s*kg\b/gi, "$1 kilogramm")
    .replace(/\bt\.y\./gi, "tug‘ilgan yili")
    .replace(/\bmas\./gi, "masalan,")
    .replace(/\bprof\./gi, "professor")
    .replace(/\bakad\./gi, "akademik")
    .replace(/\bt\.f\.d\./gi, "fan doktori")
    .replace(/\bb\.e\.a\./gi, "miloddan avvalgi")
    .replace(/\bmil\.\s*avv\./gi, "miloddan avvalgi")
    .replace(/\bva\s+h\.k\./gi, "va hokazo")
    .replace(/\bva\s+b\./gi, "va boshqalar")
    .replace(/\bsh\.k\./gi, "shu kabilar")
    .replace(/\bmlrd\b\.?/gi, "milliard")
    .replace(/\bmln\b\.?/gi, "million")
    .replace(/\s+[—–]\s+/g, ", ")
    .replace(/[•▪◦●■◆]/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

/**
 * Inserts subtle comma breath cues before Uzbek logical connectors when no punctuation precedes them,
 * giving neural speech natural human pacing instead of rushed flat delivery.
 */
export function injectNaturalUzbekBreathCues(text: string): string {
  return text
    .replace(
      /([A-Za-z‘’ʻʼoOgG])(\s+)(chunki|negaki|ammo|lekin|biroq|ya’ni|ya'ni|masalan|xususan|shuningdek|binobarin|demak|shu\s+sababli|natijada)\b/gi,
      (_m, lastChar: string, _sp: string, conn: string) => `${lastChar}, ${conn}`
    )
    .replace(/,\s*,+/g, ",");
}

function formatProsodyNumber(val: number, unit: "%" | "Hz"): string {
  const clamped = unit === "%" ? Math.max(-22, Math.min(22, Math.round(val))) : Math.max(-4, Math.min(4, Math.round(val)));
  return `${clamped >= 0 ? "+" : ""}${clamped}${unit}`;
}

const UZBEK_REACTION_CUE_REGEX =
  /\b(voy|oh|eh|ey|ajoyib|qarang|afsus|afsuski|albatta|tasavvur\s+qiling|ana\s+xolos|qoyil|hayhot|nahotki|shoshmang|darhaqiqat|baxtimizga|ajablanarlisi)\b|[?!]{2,}|!\?|(\?!)/i;

const DIALOGUE_QUOTE_REGEX = /[«"“][^»"”]{4,}[»"”]/;

function classifySentenceIntent(
  sentence: string,
  paragraphIdx: number,
  sentenceIdx: number,
  humanReactions = true
): SpeechSegmentIntent {
  const trimmed = sentence.trim();
  if (/^\([^)]{4,}\)[.!?…,;]?$/.test(trimmed)) return "aside";
  if (humanReactions && UZBEK_REACTION_CUE_REGEX.test(trimmed)) return "reaction";
  if (humanReactions && DIALOGUE_QUOTE_REGEX.test(trimmed)) return "dialogue";
  if (trimmed.endsWith("?")) return "question";
  if (trimmed.endsWith("!")) return "emphasis";
  if (
    (paragraphIdx === 0 && sentenceIdx === 0) ||
    /^(assalomu\s+alaykum|xush\s+kelibsiz|\d+-bob|\d+-qism|kirish\b)/i.test(trimmed)
  ) {
    return "greeting";
  }
  if (trimmed.endsWith("…") || trimmed.endsWith("...") || trimmed.length > 155) {
    return "reflective";
  }
  return "narrative";
}

function splitParagraphSentencesWithAsides(paragraph: string): string[] {
  const rawSentences = paragraph
    .split(/(?<=[.!?…])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const out: string[] = [];
  for (const s of rawSentences) {
    // Extract standalone parenthetical aside >= 18 chars so the voice naturally softens around it
    const asideMatch = /^(.+?)\s+(\([^)]{18,}\))([.!?…]?)$/.exec(s);
    if (asideMatch && asideMatch[1].trim().length >= 12) {
      out.push(`${asideMatch[1].trim()},`);
      out.push(`${asideMatch[2].trim()}${asideMatch[3] || "."}`);
    } else {
      out.push(s);
    }
  }
  return out;
}

/**
 * Breaks a chapter/chunk into emotionally modulated human speech segments while keeping
 * consecutive sentences within the same paragraph continuous (up to 560 chars) so the neural
 * voice preserves genuine cross-sentence intonation arcs and authentic human emotion & reaction pauses.
 */
export function buildExpressiveSpeechSegments(params: {
  text: string;
  persona: AudiobookVoicePersona;
  tone: AudiobookTonePreset;
  emotionId?: AudiobookEmotionId;
  humanReactions?: boolean;
  customRateDeltaPct?: number;
  customPitchDeltaHz?: number;
  maxTurns?: number;
}): { segments: ExpressiveSpeechSegment[]; summary: ExpressiveProsodySummary } {
  const cleaned = injectNaturalUzbekBreathCues(normalizeUzbekForNaturalSpeech(params.text));
  const emotion = getEmotionPresetById(params.emotionId);
  const humanReactions = params.humanReactions ?? true;
  const base = computeEdgeProsody(
    params.persona,
    params.tone,
    (params.customRateDeltaPct ?? 0) + emotion.rateDeltaPct,
    (params.customPitchDeltaHz ?? 0) + emotion.pitchDeltaHz
  );
  const maxTurns = Math.max(2, params.maxTurns ?? 12);

  if (!cleaned) {
    return {
      segments: [],
      summary: {
        turnsCount: 0,
        questionsCount: 0,
        emphasisCount: 0,
        asidesCount: 0,
        pausesCount: 0,
        reactionsCount: 0,
      },
    };
  }

  const paragraphs = cleaned
    .split(/\n{2,}/)
    .map((p) => p.replace(/\s*\n\s*/g, " ").trim())
    .filter(Boolean);

  const rawSegments: ExpressiveSpeechSegment[] = [];
  const baseVolumePct = (params.persona.id === "voice-sevara" ? -6 : 0) + emotion.volumeDeltaPct;
  let sentenceCounter = 0;

  paragraphs.forEach((para, pIdx) => {
    const sentences = splitParagraphSentencesWithAsides(para);
    sentences.forEach((sent, sIdx) => {
      const intent = classifySentenceIntent(sent, pIdx, sIdx, humanReactions);
      let dRate = 0;
      let dPitch = 0;
      let dVol = baseVolumePct;
      let reactionPauseMs = 0;

      if (intent === "greeting") {
        dRate = -2;
        dPitch = 1;
        dVol = baseVolumePct + 2;
      } else if (intent === "reaction") {
        const isSoftRegret = /\b(afsus|afsuski|hayhot)\b/i.test(sent);
        dRate = isSoftRegret ? -5 : -2;
        dPitch = isSoftRegret ? -1 : 2;
        dVol = baseVolumePct + (isSoftRegret ? -2 : 4);
        reactionPauseMs = isSoftRegret ? 210 : 150;
      } else if (intent === "dialogue") {
        dRate = 1;
        dPitch = 1;
        dVol = baseVolumePct + 2;
        reactionPauseMs = 120;
      } else if (intent === "question") {
        dRate = 0;
        dPitch = 1;
        dVol = baseVolumePct;
      } else if (intent === "emphasis") {
        dRate = -2;
        dPitch = 1;
        dVol = baseVolumePct + 3;
        if (humanReactions) reactionPauseMs = 110;
      } else if (intent === "aside") {
        dRate = -3;
        dPitch = -1;
        dVol = baseVolumePct - 12;
      } else if (intent === "reflective") {
        dRate = -2;
        dPitch = 0;
        dVol = baseVolumePct - 4;
        if (humanReactions && /(?:…|\.\.\.)$/.test(sent.trim())) {
          reactionPauseMs = 180;
        }
      } else {
        // Gentle subtle pacing drift without synthetic pitch distortion
        dRate = sentenceCounter % 2 === 1 ? -1 : 0;
        dPitch = 0;
      }
      sentenceCounter++;

      const isParagraphEnd = sIdx === sentences.length - 1 && pIdx < paragraphs.length - 1;
      const pauseAfterMs = isParagraphEnd
        ? 280 + emotion.pauseBoostMs
        : intent === "aside"
          ? 90
          : reactionPauseMs > 0
            ? reactionPauseMs + Math.round(emotion.pauseBoostMs * 0.6)
            : 0;

      rawSegments.push({
        text: sent,
        intent,
        rate: formatProsodyNumber(base.rateVal + dRate, "%"),
        pitch: formatProsodyNumber(base.pitchVal + dPitch, "Hz"),
        volume: `${dVol >= 0 ? "+" : ""}${Math.max(-20, Math.min(10, dVol))}%`,
        pauseAfterMs,
      });
    });
  });

  // Merge adjacent non-aside sentences inside the same paragraph (up to 560 chars) for seamless cross-sentence co-articulation
  const fluidSegments: ExpressiveSpeechSegment[] = [];
  for (const seg of rawSegments) {
    const prev = fluidSegments[fluidSegments.length - 1];
    const canCoalesce =
      prev &&
      prev.pauseAfterMs === 0 &&
      prev.intent !== "aside" &&
      prev.intent !== "greeting" &&
      prev.intent !== "reaction" &&
      seg.intent !== "aside" &&
      seg.intent !== "reaction" &&
      prev.text.length + 1 + seg.text.length <= 560;

    if (canCoalesce) {
      prev.text = `${prev.text} ${seg.text}`;
      prev.pauseAfterMs = seg.pauseAfterMs;
      if (seg.intent !== "narrative") prev.intent = seg.intent;
    } else {
      fluidSegments.push({ ...seg });
    }
  }

  // Coalesce remaining segments if needed to stay under maxTurns
  let segments = fluidSegments;
  while (segments.length > maxTurns) {
    let mergedIndex = -1;
    for (let i = 0; i < segments.length - 1; i++) {
      if (segments[i].pauseAfterMs === 0) {
        mergedIndex = i;
        break;
      }
    }
    if (mergedIndex === -1) break;

    const a = segments[mergedIndex];
    const b = segments[mergedIndex + 1];
    const combined: ExpressiveSpeechSegment = {
      text: `${a.text} ${b.text}`,
      intent: b.intent !== "narrative" ? b.intent : a.intent,
      rate: a.rate,
      pitch: a.pitch,
      volume: a.volume,
      pauseAfterMs: b.pauseAfterMs,
    };
    segments = [
      ...segments.slice(0, mergedIndex),
      combined,
      ...segments.slice(mergedIndex + 2),
    ];
  }

  const summary: ExpressiveProsodySummary = {
    turnsCount: segments.length,
    questionsCount: rawSegments.filter((s) => s.intent === "question").length,
    emphasisCount: rawSegments.filter((s) => s.intent === "emphasis" || s.intent === "greeting").length,
    asidesCount: rawSegments.filter((s) => s.intent === "aside").length,
    pausesCount: segments.filter((s) => s.pauseAfterMs > 0).length,
    reactionsCount: rawSegments.filter((s) => s.intent === "reaction" || s.intent === "dialogue").length,
  };

  return { segments, summary };
}

/**
 * Generates compliant silent MPEG-2 Layer III (24kHz Mono) frames matching Edge TTS output
 * so paragraph breathing pauses merge seamlessly without audio clicks.
 */
export function createSilentMp3GapBuffer(durationMs: number, highQuality: boolean): Uint8Array {
  if (durationMs <= 0) return new Uint8Array(0);
  // Each MPEG-2 Layer III 24kHz frame covers 576 samples = 24ms
  const frameCount = Math.max(1, Math.round(durationMs / 24));
  const frameSize = highQuality ? 288 : 144;
  // MPEG-2 Layer III, no CRC, 96kbps (0xA4) or 48kbps (0x64), 24kHz, Mono (0xC4)
  const headerByte2 = highQuality ? 0xa4 : 0x64;
  const out = new Uint8Array(frameCount * frameSize);
  for (let i = 0; i < frameCount; i++) {
    const offset = i * frameSize;
    out[offset] = 0xff;
    out[offset + 1] = 0xf3;
    out[offset + 2] = headerByte2;
    out[offset + 3] = 0xc4;
  }
  return out;
}

/**
 * Splits a long chapter cleanly along paragraph and sentence boundaries so
 * each TTS request stays responsive and retains natural prosody.
 */
export function splitTextIntoTtsChunks(rawText: string, maxChars = 820): string[] {
  const text = rawText.replace(/\r\n/g, "\n").trim();
  if (!text) return [];
  if (text.length <= maxChars) return [text];

  const paragraphs = text
    .split(/\n{2,}/)
    .map((p) => p.replace(/\s*\n\s*/g, " ").trim())
    .filter(Boolean);

  const chunks: string[] = [];
  let current = "";

  const pushCurrent = () => {
    const trimmed = current.trim();
    if (trimmed) chunks.push(trimmed);
    current = "";
  };

  for (const para of paragraphs) {
    if (para.length <= maxChars) {
      if (!current) {
        current = para;
      } else if (current.length + 2 + para.length <= maxChars) {
        current = `${current}\n\n${para}`;
      } else {
        pushCurrent();
        current = para;
      }
      continue;
    }

    // Split oversized paragraph on sentence boundaries
    const sentences = para.split(/(?<=[.!?…])\s+/);
    for (const sentence of sentences) {
      const cleanSentence = sentence.trim();
      if (!cleanSentence) continue;

      if (cleanSentence.length > maxChars) {
        // Hard word-boundary split as last resort
        const words = cleanSentence.split(/\s+/);
        for (const word of words) {
          if (!current) {
            current = word;
          } else if (current.length + 1 + word.length <= maxChars) {
            current = `${current} ${word}`;
          } else {
            pushCurrent();
            current = word;
          }
        }
        continue;
      }

      if (!current) {
        current = cleanSentence;
      } else if (current.length + 1 + cleanSentence.length <= maxChars) {
        current = `${current} ${cleanSentence}`;
      } else {
        pushCurrent();
        current = cleanSentence;
      }
    }
  }

  pushCurrent();
  return chunks;
}

function findWavDataOffset(wav: Uint8Array): number {
  if (wav.length < 44) return 0;
  // Standard RIFF/WAVE header scan for "data" subchunk
  for (let i = 12; i <= wav.length - 8; i++) {
    if (
      wav[i] === 0x64 && // d
      wav[i + 1] === 0x61 && // a
      wav[i + 2] === 0x74 && // t
      wav[i + 3] === 0x61 // a
    ) {
      return i + 8;
    }
  }
  return 44;
}

function writeUint32LE(buf: Uint8Array, offset: number, value: number): void {
  buf[offset] = value & 0xff;
  buf[offset + 1] = (value >>> 8) & 0xff;
  buf[offset + 2] = (value >>> 16) & 0xff;
  buf[offset + 3] = (value >>> 24) & 0xff;
}

/**
 * Safely concatenates one or more complete WAV buffers (returned by Gemini 3.8 TTS unary calls)
 * into a single playable WAV file without adding duplicate RIFF headers.
 */
export function concatenateWavBuffers(clips: readonly Uint8Array[]): Uint8Array {
  const nonEmpty = clips.filter((c) => c.length > 0);
  if (nonEmpty.length === 0) return new Uint8Array(0);
  if (nonEmpty.length === 1) return nonEmpty[0];

  const first = nonEmpty[0];
  const firstDataOffset = findWavDataOffset(first);
  if (firstDataOffset < 44) {
    // Fallback raw concat if unexpectedly headless
    const total = nonEmpty.reduce((sum, c) => sum + c.length, 0);
    const merged = new Uint8Array(total);
    let pos = 0;
    for (const c of nonEmpty) {
      merged.set(c, pos);
      pos += c.length;
    }
    return merged;
  }

  const header = first.slice(0, firstDataOffset);
  const pcmSlices: Uint8Array[] = [first.slice(firstDataOffset)];
  for (let i = 1; i < nonEmpty.length; i++) {
    const off = findWavDataOffset(nonEmpty[i]);
    pcmSlices.push(nonEmpty[i].slice(off));
  }

  const totalPcmLen = pcmSlices.reduce((sum, p) => sum + p.length, 0);
  const out = new Uint8Array(header.length + totalPcmLen);
  out.set(header, 0);

  let writePos = header.length;
  for (const slice of pcmSlices) {
    out.set(slice, writePos);
    writePos += slice.length;
  }

  // Update RIFF ChunkSize (offset 4) and data Subchunk2Size (offset header.length - 4)
  writeUint32LE(out, 4, out.length - 8);
  writeUint32LE(out, header.length - 4, totalPcmLen);
  return out;
}

export function estimateReadingMinutes(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 135));
}

export function buildDeterministicAudiobookResult(
  rawText: string,
  fileName = "Akademik Audio Kitob"
): PreparedAudiobookResult {
  const cleaned = normalizeUzbekForNaturalSpeech(rawText);
  const chunks = splitTextIntoTtsChunks(cleaned, 2400).slice(0, 8);
  const chapterTexts = chunks.length > 0 ? chunks : [cleaned];

  const fixes: string[] = [];
  if (rawText !== cleaned) {
    fixes.push("O‘zbekcha tutuq belgilari (o‘, g‘) va bo‘g‘in uzilishlari tabiiy talaffuzga moslandi.");
  }
  if (rawText.includes("%") || rawText.includes("§") || rawText.includes("№")) {
    fixes.push("Foiz (%), modda (§) va raqam (№) belgilari to‘liq so‘z shakliga o‘tkazildi.");
  }
  if (/\b(va\s+b\.|sh\.k\.|mln|mlrd)\b/i.test(rawText)) {
    fixes.push("Qisqartmalar (va b., sh.k., mln, mlrd) jonli nutq uchun kengaytirildi.");
  }
  if (fixes.length === 0) {
    fixes.push("Tinish belgilari va nafas pauzalari studiya o‘qishi uchun tartiblandi.");
  }

  const chapters: PreparedAudiobookChapter[] = chapterTexts.map((chText, idx) => {
    const firstSentence = chText.split(/(?<=[.!?…])\s+/)[0] || "";
    const summary =
      firstSentence.length > 130 ? `${firstSentence.slice(0, 127)}...` : firstSentence;
    return {
      id: `chapter-${idx + 1}`,
      index: idx + 1,
      title: chapterTexts.length === 1 ? "1-bob · Asosiy matn" : `${idx + 1}-bob`,
      summary,
      cleanedText: chText,
      estimatedMinutes: estimateReadingMinutes(chText),
      fixesApplied: fixes,
    };
  });

  const baseTitle = fileName.replace(/\.pdf$/i, "").trim() || "Akademik Audio Kitob";
  const totalCharacters = chapters.reduce((acc, c) => acc + c.cleanedText.length, 0);

  return {
    bookTitle: baseTitle,
    detectedLanguage: "O‘zbek tili",
    totalCharacters,
    totalFixesCount: fixes.length + chapters.reduce((acc, ch) => acc + ch.fixesApplied.length, 0),
    fixSummary: fixes,
    chapters,
  };
}

export function formatAudiobookApiError(
  err: unknown,
  fallbackMessage = "Xizmat vaqtincha band. Birozdan so‘ng qayta urinib ko‘ring."
): { status: number; message: string } {
  const rawStatus =
    typeof (err as { status?: unknown })?.status === "number"
      ? (err as { status: number }).status
      : 500;
  const rawMsg = err instanceof Error ? err.message : String(err ?? "");
  const lower = rawMsg.toLowerCase();

  if (
    rawStatus === 429 ||
    lower.includes("resource_exhausted") ||
    lower.includes("quota exceeded") ||
    lower.includes("free_tier") ||
    lower.includes("429")
  ) {
    return {
      status: 429,
      message:
        "Gemini Free Tier kundalik audio limiti tugadi. Settings > Secrets bo‘limida billing ulangan API kalitni tanlang yoki birozdan so‘ng qayta urinib ko‘ring.",
    };
  }

  if (
    rawStatus === 503 ||
    lower.includes("unavailable") ||
    lower.includes("high demand") ||
    lower.includes("503")
  ) {
    return {
      status: 503,
      message:
        "AI ovoz studiyasida vaqtinchalik yuklama kuzatilmoqda. Iltimos, 5–10 soniyadan keyin qayta urinib ko‘ring.",
    };
  }

  if (rawMsg.trim().startsWith("{")) {
    return { status: rawStatus >= 400 && rawStatus < 600 ? rawStatus : 500, message: fallbackMessage };
  }

  return {
    status: rawStatus >= 400 && rawStatus < 600 ? rawStatus : 500,
    message: rawMsg.trim() || fallbackMessage,
  };
}
