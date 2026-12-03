import { WEAPON_TICKETS, type WeaponProfileSpec, type WeaponTicketSpec } from "../data/weapons";
import type { DifficultyLevel, Question } from "../types/quiz";

export type ModuleClass =
  | "physics_laws"
  | "math_models"
  | "computing_ai"
  | "chemistry_bio"
  | "economics_research";

type BroadStemGroup = "physics" | "math" | "computing" | "science" | "research";

const MODULE_CLASS_MAP: Record<string, ModuleClass> = {
  // Physics (Tickets 1-4)
  "nyuton-qonunlari": "physics_laws",
  "erkin-tushish": "physics_laws",
  "aylanma-harakat": "physics_laws",
  "impuls-saqlanish": "physics_laws",
  "arximed-paskal": "physics_laws",
  "ideal-gaz-qonuni": "physics_laws",
  "termodinamika-1": "physics_laws",
  "karno-sikli": "physics_laws",
  "om-va-kirxgof": "physics_laws",
  "kulon-kondensator": "physics_laws",
  "faradey-induksiya": "physics_laws",
  "ozgaruvchan-tok": "physics_laws",
  "sinish-linza": "physics_laws",
  "interferensiya-difraksiya": "physics_laws",
  "fotoeffekt-kvant": "physics_laws",
  "yadro-reaksiya": "physics_laws",

  // Mathematics (Tickets 5-8)
  "kvadrat-viyet": "math_models",
  "logarifm-xossalari": "math_models",
  progressiyalar: "math_models",
  "tengsizliklar-usuli": "math_models",
  "uchburchak-teoremalar": "math_models",
  "aylana-vatar": "math_models",
  "kopburchaklar-yuz": "math_models",
  "vektor-koordinata": "math_models",
  "sinus-kosinus-ayniyat": "math_models",
  "prizma-piramida": "math_models",
  "silindr-konus-shar": "math_models",
  "trigonometrik-tenglama": "math_models",
  "hosila-ekstremum": "math_models",
  "aniq-integral": "math_models",
  "kombinatorika-nyuton": "math_models",
  "bayes-ehtimollik": "math_models",

  // Computing & AI (Tickets 9-11)
  "tartiblash-nlogn": "computing_ai",
  "graf-bfs-dfs": "computing_ai",
  "dinamik-dasturlash": "computing_ai",
  "rekursiya-daraxt": "computing_ai",
  "tcp-ip-osi": "computing_ai",
  "aes-rsa-shifrlash": "computing_ai",
  "sql-axborot-bazasi": "computing_ai",
  "http-rest-arxitektura": "computing_ai",
  "neyron-tarmoq": "computing_ai",
  "transformer-llm": "computing_ai",
  "docker-mikroservis": "computing_ai",
  "git-ci-cd": "computing_ai",

  // Chemistry & Biology (Tickets 12-14)
  "mendeleyev-davriy": "chemistry_bio",
  "kimyoviy-boglanish": "chemistry_bio",
  "oksidlanish-qaytarilish": "chemistry_bio",
  "elektrolit-ph": "chemistry_bio",
  "alkan-alken-alkin": "chemistry_bio",
  "spirt-aldegid-efir": "chemistry_bio",
  "polimerlar-sintez": "chemistry_bio",
  "termokimyo-tezlik": "chemistry_bio",
  "hujayra-atf": "chemistry_bio",
  "dnk-rnk-transkripsiya": "chemistry_bio",
  "mendel-genetika": "chemistry_bio",
  "ekologiya-biosfera": "chemistry_bio",

  // Economics & Research (Ticket 15)
  "talab-taklif-narx": "economics_research",
  "makroiqtisod-yaim": "economics_research",
  "statistika-regressiya": "economics_research",
  "akademik-tahlil": "economics_research",
};

export function getModuleClass(modId: string): ModuleClass {
  return MODULE_CLASS_MAP[modId] ?? "physics_laws";
}

export function getBroadStemGroup(cls: ModuleClass): BroadStemGroup {
  if (cls === "physics_laws") return "physics";
  if (cls === "math_models") return "math";
  if (cls === "computing_ai") return "computing";
  if (cls === "chemistry_bio") return "science";
  return "research";
}

function getMacroFamily(cls: ModuleClass): string {
  return `macro_${cls}`;
}

interface QuestionDimension {
  key: keyof WeaponProfileSpec;
  difficulty: DifficultyLevel;
  stems: Record<BroadStemGroup, (modName: string) => string>;
  buildPrinciple: (mod: WeaponProfileSpec) => string;
  fallbackPoolByGroup: Record<BroadStemGroup, string[]>;
  trapReason: string;
}

const DIMENSIONS: QuestionDimension[] = [
  {
    key: "caliber",
    difficulty: "standard",
    stems: {
      physics: (m) => `«${m}» mavzusi fizikaning qaysi bo‘limiga mansub?`,
      math: (m) => `«${m}» mavzusi matematikaning qaysi asosiy yo‘nalishiga kiradi?`,
      computing: (m) => `«${m}» texnologiyasi informatika fanining qaysi sohasiga oid?`,
      science: (m) => `«${m}» mavzusi kimyo yoki biologiyaning qaysi bo‘limiga kiradi?`,
      research: (m) => `«${m}» yo‘nalishi ijtimoiy-tadqiqot fanlarining qaysi tarmog‘iga kiradi?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Fan bo‘limi`,
    fallbackPoolByGroup: {
      physics: ["Klassik mexanika", "Termodinamika", "Elektrodinamika", "Kvant optika"],
      math: ["Elementar algebra", "Planimetriya", "Stereometriya", "Matematik analiz"],
      computing: ["Algoritmlar nazariyasi", "Kompyuter tarmoqlari", "Sun’iy intellekt", "Bulut muhandisligi"],
      science: ["Anorganik kimyo", "Organik sintez", "Molekulyar biologiya", "Ekologiya"],
      research: ["Mikroiqtisodiyot", "Makroiqtisodiyot", "Statistik modellashtirish", "Ilmiy metodologiya"],
    },
    trapReason: "Bo‘lim chalkashligi: boshqa akademik mavzuga xos tarmoq.",
  },
  {
    key: "cartridgeOrCharge",
    difficulty: "standard",
    stems: {
      physics: (m) => `«${m}» bo‘limida eng asosiy tayanch formula yoki tenglama qaysi?`,
      math: (m) => `«${m}» mavzusida hisoblashning markaziy formulasi qaysi?`,
      computing: (m) => `«${m}» texnologiyasida asosiy protokol, formula yoki mezon qaysi?`,
      science: (m) => `«${m}» jarayonini tavsiflovchi kalit tenglama yoki qoida qaysi?`,
      research: (m) => `«${m}» modelining asosiy hisoblash formulasi qaysi?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Asosiy formula`,
    fallbackPoolByGroup: {
      physics: ["F = m·a", "P·V = n·R·T", "I = U / R", "E = h·ν"],
      math: ["D = b² − 4ac", "S = √(p(p−a)(p−b)(p−c))", "V = (1/3)πr²h", "∫f(x)dx = F(b) − F(a)"],
      computing: ["T(n) = O(n log n)", "AES-256 / RSA-2048", "SELECT / JOIN / INDEX", "Attention(Q,K,V)"],
      science: ["PV = nRT / mol", "CₙH₂ₙ₊₂", "DNK → mRNK → Oqsil", "pH = −log[H⁺]"],
      research: ["Qd = f(P)", "YaIM = C + I + G + NX", "ŷ = a + b·x", "IMRAD tuzilmasi"],
    },
    trapReason: "Formula nomuvofiqligi: boshqa nazariya yoki qonunga oid tenglama.",
  },
  {
    key: "muzzleVelocity",
    difficulty: "advanced",
    stems: {
      physics: (m) => `«${m}» jarayonida xarakterli o‘zgarish qonuniyati yoki tezlik ko‘rsatkichi qanday?`,
      math: (m) => `«${m}» masalalarida yechimning o‘sish yoki o‘zgarish xossasi qanday?`,
      computing: (m) => `«${m}» tizimining hisoblash murakkabligi yoki ishlash sur’ati qanday?`,
      science: (m) => `«${m}» reaksiyasi yoki biologik jarayonining kechish sur’ati qanday?`,
      research: (m) => `«${m}» jarayonida muvozanat va dinamik o‘zgarish qanday sodir bo‘ladi?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Dinamika va sur’at`,
    fallbackPoolByGroup: {
      physics: ["Tezlik vaqtga chiziqli", "Doimiy tezlanish g", "Kvadratik bog‘liqlik", "To‘lqin tezligi c"],
      math: ["Eksponensial o‘sish", "Logarifmik sekinlashuv", "Chiziqli proporsiya", "Asimptotik yaqinlashuv"],
      computing: ["O(n log n) o‘rtacha", "O(V + E) graf aylanish", "O(1) xesh kirish", "Parallel GPU tezlanishi"],
      science: ["Vant-Goff: 2–4 marta", "Ionli tez reaksiya", "Polimer zanjir o‘sishi", "Fermentativ kataliz"],
      research: ["Narx elastikligi", "Yillik real YaIM o‘sishi", "Korrelyatsiya r ∈ [-1; 1]", "Replikatsiya bosqichi"],
    },
    trapReason: "Sur’at yoki dinamika chalkashligi: boshqa model xususiyati.",
  },
  {
    key: "sightRange",
    difficulty: "standard",
    stems: {
      physics: (m) => `«${m}» qonuni qanday fizik chegaralar (qo‘llanish sohasi) da o‘rinli?`,
      math: (m) => `«${m}» tushunchasining aniqlanish sohasi (chegarasi) qanday?`,
      computing: (m) => `«${m}» tizimi qaysi miqyos va arxitektura darajasida qo‘llanadi?`,
      science: (m) => `«${m}» moddalari yoki tizimlari qaysi sharoit oralig‘ida barqaror?`,
      research: (m) => `«${m}» tahlili qaysi ma’lumot yoki bozor ko‘lamini qamrab oladi?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Qo‘llanish sohasi`,
    fallbackPoolByGroup: {
      physics: ["v ≪ c (norelyativistik)", "Siyraklashgan gazlar", "Chiziqli o‘tkazgichlar", "Mikrozarrachalar"],
      math: ["x ∈ ℝ", "x > 0, a > 0, a ≠ 1", "0° < α < 180°", "n ∈ ℕ"],
      computing: ["10⁶+ elementlar", "7 qatlamli tarmoq", "Tarqatilgan klasterlar", "Katta til modellari"],
      science: ["1–118 elementlar", "pH 0–14 shkalasi", "Eukariot hujayra", "Biosfera qatlami"],
      research: ["Alohida bozorlar", "Milliy iqtisodiyot", "Tanlanma n ≥ 30", "Ilmiy jurnallar"],
    },
    trapReason: "Qo‘llanish sohasi xatosi: boshqa bo‘limga xos chegara.",
  },
  {
    key: "directShotRange",
    difficulty: "advanced",
    stems: {
      physics: (m) => `«${m}» mavzusidagi eng muhim bevosita ilmiy xulosa qaysi?`,
      math: (m) => `«${m}» bo‘yicha asosiy teorema yoki to‘g‘ridan-to‘g‘ri natija qaysi?`,
      computing: (m) => `«${m}» ni qo‘llashdan olinadigan asosiy texnik natija nima?`,
      science: (m) => `«${m}» ning asosiy kimyoviy yoki biologik natijasi qanday?`,
      research: (m) => `«${m}» dan kelib chiqadigan bosh amaliy xulosa qaysi?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Asosiy natija`,
    fallbackPoolByGroup: {
      physics: ["Impuls vektor ko‘rinishda saqlanadi", "Foydali ish koeffitsienti η < 1", "Yorug‘lik sinishi", "Massa defekti"],
      math: ["Ildizlar yig‘indisi", "Burchaklar yig‘indisi 180°", "Yuzalar nisbati k²", "Ekstremum sharti f'(x)=0"],
      computing: ["Deterministik tartib", "Eng qisqa yo‘l", "ACID kafolati", "Kontekstli e’tibor"],
      science: ["Elektron qobiq to‘lishi", "Vodord bog‘lanishi", "38 ATF sintezi", "Dominant belgi"],
      research: ["Muvozanat narxi", "Inflyatsiya nazorati", "Eng kichik kvadratlar", "Falsifikatsiya mezoni"],
    },
    trapReason: "Natija chalkashligi: boshqa qonunga xos xulosa.",
  },
  {
    key: "effectiveRangeValue",
    difficulty: "standard",
    stems: {
      physics: (m) => `«${m}» da samarali hisoblash yoki optimal parametr qiymati qanday?`,
      math: (m) => `«${m}» da optimal qiymat yoki samarali yechim sharti qaysi?`,
      computing: (m) => `«${m}» uchun optimal samaradorlik darajasi qanday?`,
      science: (m) => `«${m}» uchun eng qulay (optimal) muvozanat ko‘rsatkichi qaysi?`,
      research: (m) => `«${m}» modelida maqbul samaradorlik mezoni qanday belgilanadi?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Optimal ko‘rsatkich`,
    fallbackPoolByGroup: {
      physics: ["45° optimal burchak", "220 V / 50 Hz", "293 K standart", "3,0×10⁸ m/s"],
      math: ["D ≥ 0 haqiqiy ildiz", "sin α ∈ [-1; 1]", "0 ≤ P(A) ≤ 1", "r > 0 musbat radius"],
      computing: ["99,99% uptime", "128–256 bit kalit", "200 OK holat", "Token kontekst oynasi"],
      science: ["25 °C standart sharoit", "pH 7,35–7,45 qon", "37 °C tana harorati", "6,02×10²³ mol⁻¹"],
      research: ["2% maqsadli inflyatsiya", "R² > 0,85 aniqlik", "p < 0,05 ahamiyatlilik", "Pareto samaradorligi"],
    },
    trapReason: "Parametr xatosi: boshqa modulning optimal qiymati.",
  },
  {
    key: "combatRate",
    difficulty: "standard",
    stems: {
      physics: (m) => `«${m}» mavzusida amaliy tajriba o‘tkazishda qaysi mezon asosiy?`,
      math: (m) => `«${m}» masalasini tez yechishning amaliy usuli qaysi?`,
      computing: (m) => `«${m}» ni ishlab chiqishda amaliy muhandislik qoidasi qaysi?`,
      science: (m) => `«${m}» bo‘yicha laboratoriya amaliyotida asosiy qoida qaysi?`,
      research: (m) => `«${m}» tadqiqotida ma’lumot yig‘ishning amaliy tartibi qanday?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Amaliy mezon`,
    fallbackPoolByGroup: {
      physics: ["Sanoq sistemasini tanlash", "SI birlikka o‘tkazish", "Zanjirni soddalashtirish", "Nur yo‘lini chizish"],
      math: ["Viyet tekshiruvi", "Asosni birxillashtirish", "Yordamchi kesma chizish", "Belgi intervallar usuli"],
      computing: ["Test bilan tekshirish", "Indekslash", "Keshlash", "Konteyner izolyatsiyasi"],
      science: ["Koeffitsient tenglash", "Titrlash indikatori", "Steril sharoit", "Nazorat guruhi"],
      research: ["Tasodifiy tanlanma", "Real vs nominal ajratish", "Outlier tekshiruvi", "Taqriz (Peer review)"],
    },
    trapReason: "Amaliy usul xatosi: boshqa mavzudagi metod.",
  },
  {
    key: "cyclicRate",
    difficulty: "advanced",
    stems: {
      physics: (m) => `«${m}» da nazariy chegara yoki maksimal ko‘rsatkich qanday?`,
      math: (m) => `«${m}» bo‘yicha eng yuqori nazariy chegara yoki ayniyat qaysi?`,
      computing: (m) => `«${m}» tizimining nazariy o‘tkazuvchanligi yoki limiti nima?`,
      science: (m) => `«${m}» jarayonining chegara ko‘rsatkichi qaysi?`,
      research: (m) => `«${m}» ning nazariy chegaraviy holati qanday?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Nazariy chegara`,
    fallbackPoolByGroup: {
      physics: ["Karno FIK < 100%", "Yorug‘lik tezligi c", "Qizil chegara ν₀", "Kritik massa"],
      math: ["Cheksiz limit", "1/1−q (|q|<1)", "Nyuton-Leybnits chegarasi", "To‘liq ehtimollar yig‘indisi 1"],
      computing: ["Taqqoslash pastki limiti Ω(n log n)", "CAP teoremasi", "Shanon sig‘imi", "Amdal qonuni"],
      science: ["Absolyut nol 0 K", "To‘yingan bug‘", "Hayflick limiti", "Energiya piramidasi 10%"],
      research: ["To‘liq bandlik (NAIRU)", "Talab nol elastikligi", "Markaziy limit teoremasi", "Nol gipoteza H₀"],
    },
    trapReason: "Nazariy chegara chalkashligi: boshqa qonun limiti.",
  },
  {
    key: "capacity",
    difficulty: "standard",
    stems: {
      physics: (m) => `«${m}» modelida nechta asosiy tarkibiy kattalik yoki daraja qatnashadi?`,
      math: (m) => `«${m}» tuzilmasida nechta asosiy parametr yoki element mavjud?`,
      computing: (m) => `«${m}» tizimida nechta qatlam, tugun yoki o‘lcham ishlatiladi?`,
      science: (m) => `«${m}» tarkibida nechta asosiy komponent yoki bosqich mavjud?`,
      research: (m) => `«${m}» tizimi nechta asosiy ko‘rsatkich blokidan iborat?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Tarkibiy o‘lcham`,
    fallbackPoolByGroup: {
      physics: ["3 ta asosiy qonun", "2 ta erkinlik darajasi", "4 ta zanjir elementi", "2 ta linza fokusi"],
      math: ["2 ta ildiz", "3 ta tomon va burchak", "n ta had", "k ta tanlanma"],
      computing: ["7 ta OSI qatlami", "4 ta CRUD amali", "3 ta neyron qatlami", "2 kalitli asimmetrik"],
      science: ["7 ta davr, 18 guruh", "4 ta azotli asos (A,T,G,C)", "3 ta glikoliz bosqichi", "4 ta trofik daraja"],
      research: ["4 ta YaIM komponenti", "2 ta gipoteza (H₀/H₁)", "5 ta IMRAD bo‘limi", "2 ta bozor kuchlari"],
    },
    trapReason: "Tarkibiy o‘lcham chalkashligi: boshqa bo‘lim strukturasi.",
  },
  {
    key: "loadedWeight",
    difficulty: "standard",
    stems: {
      physics: (m) => `«${m}» bo‘limidagi bosh fizik kattalikning SI birligi nima?`,
      math: (m) => `«${m}» da natija odatda qanday o‘lchov yoki birlikda beriladi?`,
      computing: (m) => `«${m}» da samaradorlik yoki hajm qaysi birlikda o‘lchanadi?`,
      science: (m) => `«${m}» jarayonida asosiy miqdoriy birlik nima?`,
      research: (m) => `«${m}» tahlilida asosiy ko‘rsatkich qaysi birlikda ifodalanadi?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · O‘lchov birligi`,
    fallbackPoolByGroup: {
      physics: ["Nyuton (N)", "Joul (J)", "Amper (A) / Volt (V)", "Gerts (Hz) / Elektronvolt (eV)"],
      math: ["O‘lchovsiz son", "Radian / Gradus", "Kvadrat birlik", "Kub birlik"],
      computing: ["Amal soni O(...)", "Bit/sekund (bps)", "Bayt / Gigabayt", "Millisekund (ms)"],
      science: ["Mol va g/mol", "kJ/mol", "pH shkalasi", "Xromosoma jufti"],
      research: ["Foiz (%) va indeks", "Pul birligi / yil", "Korrelyatsiya koef.", "Ball / Daraja"],
    },
    trapReason: "O‘lchov birligi chalkashligi: boshqa modulga tegishli birlik.",
  },
  {
    key: "lengthMm",
    difficulty: "standard",
    stems: {
      physics: (m) => `«${m}» bog‘lanishining matematik yoki grafik shakli qanday?`,
      math: (m) => `«${m}» obyektining kanonik yoki standart tenglama shakli qaysi?`,
      computing: (m) => `«${m}» tuzilmasining ma’lumot formati yoki ko‘rinishi qanday?`,
      science: (m) => `«${m}» tuzilmasining fazoviy yoki molekulyar shakli qanday?`,
      research: (m) => `«${m}» egri chizig‘i yoki jadval tuzilishi qanday ko‘rinishda?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Tuzilish shakli`,
    fallbackPoolByGroup: {
      physics: ["Parabola trayektoriya", "Izoterma giperbolasi", "Sinusoida to‘lqini", "Chiziqli volt-amper"],
      math: ["ax² + bx + c = 0", "(x−a)² + (y−b)² = R²", "y = kx + b", "aₙ = a₁ + (n−1)d"],
      computing: ["JSON / HTTP matn", "B-daraxt / Jadval", "Matritsa tensorlari", "YAML konfiguratsiya"],
      science: ["Qo‘sh spiral DNK", "Tetraedr 109,5°", "Benzol oltiburchagi", "Kristall panjara"],
      research: ["Pastga og‘gan talab chizig‘i", "Sikl to‘lqini", "Tarqalish nuqta grafigi", "Mantiqiy daraxt"],
    },
    trapReason: "Shakl xatosi: boshqa mavzuga xos matematik ko‘rinish.",
  },
  {
    key: "barrelLengthMm",
    difficulty: "advanced",
    stems: {
      physics: (m) => `«${m}» da geometrik yoki vektor talqini nimani anglatadi?`,
      math: (m) => `«${m}» tushunchasining geometrik ma’nosi nima?`,
      computing: (m) => `«${m}» arxitekturasida mantiqiy oqim sxemasi qanday?`,
      science: (m) => `«${m}» ning molekulyar yoki hujayraviy mexanizmi qanday?`,
      research: (m) => `«${m}» modelining grafik talqini nimani ko‘rsatadi?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Grafik va mexanizm`,
    fallbackPoolByGroup: {
      physics: ["Vektor proyeksiyasi", "Grafik ostidagi yuz", "Faza farqi Δφ", "Nur qaytish burchagi"],
      math: ["Urinma burchak koeffitsienti", "Egri chiziq ostidagi yuz", "Koordinata uzunligi", "O‘qqa simmetriya"],
      computing: ["So‘rov–Javob sikli", "Kenglik bo‘ylab navbat", "Encoder–Decoder bloki", "Branch–Merge oqimi"],
      science: ["Elektron juft umumlashuvi", "Komplementar juftlik A-T", "Faollashish energiyasi", "Membrana transporti"],
      research: ["Talab-taklif kesishuvi", "Trend chizig‘i qiyaligi", "Lorenz egri chizig‘i", "Dalil-xulosa bog‘i"],
    },
    trapReason: "Geometrik talqin xatosi: boshqa nazariyaga xos tasvir.",
  },
  {
    key: "groovesCount",
    difficulty: "standard",
    stems: {
      physics: (m) => `«${m}» qonunida nechta asosiy shart yoki tur farqlanadi?`,
      math: (m) => `«${m}» da nechta asosiy xossa yoki holat ko‘rib chiqiladi?`,
      computing: (m) => `«${m}» da nechta bazaviy amal yoki bosqich mavjud?`,
      science: (m) => `«${m}» da nechta asosiy sinf yoki bosqich ajratiladi?`,
      research: (m) => `«${m}» metodologiyasida nechta tayanch bosqich mavjud?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Asosiy bosqichlar`,
    fallbackPoolByGroup: {
      physics: ["3 ta Nyuton qonuni", "3 ta izojarayon", "2 ta Kirxgof qoidasi", "3 ta nurlanish turi α,β,γ"],
      math: ["3 ta yechim holati (D>0,=0,<0)", "4 ta uchburchak markazi", "2 ta progressiya turi", "3 ta ekstremum tekshiruvi"],
      computing: ["2 ta rekursiya sharti (baza/qadam)", "4 ta ACID xossasi", "3 ta tarmoq handshake", "2 ta kriptokalit"],
      science: ["4 ta kvant soni", "3 ta gibridlanish turi", "3 ta RNK turi", "3 ta Mendel qonuni"],
      research: ["3 ta YaIM hisoblash usuli", "4 ta statistika shkalasi", "2 ta iqtisodiy agent", "4 ta tahlil mezoni"],
    },
    trapReason: "Soni yoki bosqichlar chalkashligi: boshqa bo‘limga oid.",
  },
  {
    key: "zeroingDistance",
    difficulty: "standard",
    stems: {
      physics: (m) => `«${m}» da standart boshlang‘ich shart yoki 0-nuqta sifatida nima olinadi?`,
      math: (m) => `«${m}» da boshlang‘ich shart yoki asosiy tayanch qiymat qaysi?`,
      computing: (m) => `«${m}» da boshlang‘ich konfiguratsiya (default holat) qanday?`,
      science: (m) => `«${m}» da standart holat (norma) sifatida qaysi qiymat qabul qilingan?`,
      research: (m) => `«${m}» da bazaviy davr yoki taqqoslash nuqtasi qanday olinadi?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Boshlang‘ich shart`,
    fallbackPoolByGroup: {
      physics: ["v₀ = 0 tinch holat", "0 °C (273,15 K), 101,3 kPa", "Cheksizlikda potensial = 0", "Normalga nisbatan burchak"],
      math: ["Koordinata boshi (0; 0)", "Birlik aylana R = 1", "0! = 1 va a⁰ = 1", "Boshlang‘ich had a₁"],
      computing: ["Baza holat n = 0", "Port 443 HTTPS", "main/master shox", "Learning rate η = 0,001"],
      science: ["Vodorod massasi 1", "Standart elektrod 0,00 V", "P avlod (toza liniya)", "Normal sharoit STP"],
      research: ["Bazaviy yil narxlari = 100", "Muvozanat nuqtasi E₀", "Nol korrelyatsiya r = 0", "Aksioma bosqichi"],
    },
    trapReason: "Standart shart chalkashligi: boshqa mavzudagi boshlang‘ich holat.",
  },
  {
    key: "penetrationOrRadius",
    difficulty: "advanced",
    stems: {
      physics: (m) => `«${m}» qonuni zamonaviy texnikada qanday amaliy qo‘llanadi?`,
      math: (m) => `«${m}» usuli real hayotda va muhandislikda qayerda ishlatiladi?`,
      computing: (m) => `«${m}» texnologiyasining amaliy sanoatdagi qo‘llanishi qaysi?`,
      science: (m) => `«${m}» ning sanoat, tibbiyot yoki tabiatdagi amaliy roli nima?`,
      research: (m) => `«${m}» usuli iqtisodiyot yoki fanda qanday amaliy muammoni hal qiladi?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Amaliy qo‘llanilishi`,
    fallbackPoolByGroup: {
      physics: ["Kosmik uchishlar va transport", "Issiqlik elektr stansiyalari", "Elektr ta’minoti va generatorlar", "Lazer va quyosh panellari"],
      math: ["Kredit va murakkab foizlar", "Arxitektura va navigatsiya", "3D grafika va modellashtirish", "Xavf va sug‘urta tahlili"],
      computing: ["Qidiruv tizimlari", "Bank tranzaksiyalari", "Tarjimon va AI yordamchilar", "Bulutli mikroservislar"],
      science: ["Dori vositalari sintezi", "Polimer materiallar", "Gen terapiyasi", "Biologik xilma-xillik"],
      research: ["Narx siyosati", "Byudjet va foiz stavkasi", "Bozor prognozi", "Ilmiy maqola ekspertizasi"],
    },
    trapReason: "Qo‘llanish sohasi chalkashligi: boshqa fanning amaliy misoli.",
  },
  {
    key: "safetyOrFuse",
    difficulty: "advanced",
    stems: {
      physics: (m) => `«${m}» formulasini qo‘llashda qaysi muhim cheklov yoki xavfsizlik sharti bor?`,
      math: (m) => `«${m}» da yechim topishda qaysi majburiy cheklov (shart) unutilmasligi kerak?`,
      computing: (m) => `«${m}» da xavfsizlik va ishonchlilik uchun qaysi himoya sharti zarur?`,
      science: (m) => `«${m}» da qaysi majburiy kimyoviy/biologik cheklov amal qiladi?`,
      research: (m) => `«${m}» tahlilida qaysi metodologik cheklov hisobga olinishi shart?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Cheklov va xavfsizlik`,
    fallbackPoolByGroup: {
      physics: ["Inersial sanoq sistemasi", "Qisqa tutashuvdan himoya", "Dozimetrik nazorat", "Havo qarshiligi yo‘qligi"],
      math: ["Nolga bo‘lish mumkin emas", "Ildiz osti manfiy emas", "Logarifm asosi > 0, ≠ 1", "Chetki ildizlarni tekshirish"],
      computing: ["SQL-inyeksiyadan saqlanish", "Kalitlarni maxfiy saqlash", "Cheksiz rekursiyadan qochish", "CORS va HTTPS shifrlash"],
      science: ["Massa saqlanish balansi", "Kislotani suvga quyish", "Mutatsiya nazorati", "Barqaror yuklama chegarasi"],
      research: ["Ceteris paribus sharti", "Sababiyat vs korrelyatsiya", "Manba ishonchliligi", "Plagiatga yo‘l qo‘ymaslik"],
    },
    trapReason: "Cheklov xatosi: boshqa bo‘limga oid shart.",
  },
  {
    key: "disassemblyParts",
    difficulty: "standard",
    stems: {
      physics: (m) => `«${m}» mavzusining asosiy tarkibiy tushunchalari qatorini ko‘rsating:`,
      math: (m) => `«${m}» bo‘limi qaysi asosiy tushunchalar majmuasidan tashkil topgan?`,
      computing: (m) => `«${m}» texnologiyasining asosiy komponentlari qaysilar?`,
      science: (m) => `«${m}» tizimining asosiy tarkibiy qismlari qatorini ko‘rsating:`,
      research: (m) => `«${m}» tahlilining asosiy tarkibiy elementlari qaysilar?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Tarkibiy tushunchalar`,
    fallbackPoolByGroup: {
      physics: ["Kuch, massa, tezlanish, inersiya", "Bosim, hajm, harorat, ichki energiya", "Tok, kuchlanish, qarshilik, quvvat", "To‘lqin uzunligi, chastota, foton"],
      math: ["Koeffitsient, diskriminant, ildizlar", "Mediana, bissektrisa, balandlik", "Sinus, kosinus, tangens", "Hosila, integral, limit"],
      computing: ["Solishtirish, bo‘lish, birlashtirish", "Tugun, qirra, navbat, stek", "Jadval, ustun, birlamchi kalit", "Qatlam, vazn, faollashtirish funksiyasi"],
      science: ["Proton, neytron, elektron, valentlik", "Uglerod zanjiri, funksional guruh", "Yadro, mitoxondriya, ribosoma", "Protsent, produsent, konsument"],
      research: ["Narx, talab egri, taklif egri", "YaIM, inflyatsiya, ishsizlik", "O‘rtacha, dispersiya, regressiya", "Tezis, dalil, xulosa"],
    },
    trapReason: "Tarkib chalkashligi: boshqa bo‘lim tushunchalari.",
  },
  {
    key: "primaryRole",
    difficulty: "standard",
    stems: {
      physics: (m) => `«${m}» mavzusining fizika kursidagi bosh o‘rni va vazifasi nima?`,
      math: (m) => `«${m}» ning matematika fanidagi asosiy funksional vazifasi qaysi?`,
      computing: (m) => `«${m}» ning dasturiy tizimlardagi asosiy roli nima?`,
      science: (m) => `«${m}» ning tabiiy fanlardagi bosh vazifasi qanday?`,
      research: (m) => `«${m}» ning ilmiy va iqtisodiy tahlildagi bosh roli nima?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Bosh vazifasi`,
    fallbackPoolByGroup: {
      physics: ["Harakat sabablarini izohlash", "Issiqlik mashinalari asosini yaratish", "Elektr energiya uzatishni hisoblash", "Yorug‘lik va atom tabiatini ochish"],
      math: ["Tenglamalar va tengsizliklarni yechish", "Geometrik shakllarni o‘lchash", "O‘zgarish tezligi va yuzani topish", "Tasodifiy hodisalarni baholash"],
      computing: ["Ma’lumotlarni tezkor tartiblash", "Tarmoq va ma’lumot xavfsizligi", "Intellektual matn va tasvir tahlili", "Dasturni barqaror joylashtirish"],
      science: ["Elementlar xossasini bashorat qilish", "Yangi materiallar yaratish", "Irsiyat va hujayra hayotini anglash", "Ekotizim muvozanatini saqlash"],
      research: ["Bozor narxini tushuntirish", "Milliy iqtisodiy o‘sishni o‘lchash", "Ma’lumotdan qonuniyat chiqarish", "Ilmiy dalillarni baholash"],
    },
    trapReason: "Rol chalkashligi: boshqa mavzuning asosiy vazifasi.",
  },
  {
    key: "opticOrSight",
    difficulty: "advanced",
    stems: {
      physics: (m) => `«${m}» da kattaliklar qanday asbob yoki tajriba usuli bilan o‘lchanadi?`,
      math: (m) => `«${m}» da yechimni tasvirlash va tahlil qilish usuli qaysi?`,
      computing: (m) => `«${m}» holatini monitoring va tahlil qilish vositasi qaysi?`,
      science: (m) => `«${m}» ni laboratoriyada aniqlash (indikator/kuzatuv) usuli qanday?`,
      research: (m) => `«${m}» ko‘rsatkichlarini o‘lchash va vizualizatsiya usuli qaysi?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · O‘lchash va tahlil`,
    fallbackPoolByGroup: {
      physics: ["Dinamometr va sekundomer", "Manometr va termometr", "Ampermetr va voltmetr", "Spektrometr va fotoelement"],
      math: ["Dekart koordinata tekisligi", "Son o‘qida intervallar", "Trigonometrik aylana", "Ehtimollar daraxti"],
      computing: ["Profilator va vaqt o‘lchagich", "Paket analizatori", "Query Planner (EXPLAIN)", "Loss egri chizig‘i"],
      science: ["Davriy jadval tahlili", "Lakmus va pH-metr", "Elektron mikroskop", "PCR va elektroforez"],
      research: ["Bozor so‘rovnomasi", "Iste’mol narxlari indeksi", "Gistogramma va box-plot", "Adabiyotlar sintezi"],
    },
    trapReason: "O‘lchov vositasi xatosi: boshqa mavzuga oid usul.",
  },
  {
    key: "coolingOrFeed",
    difficulty: "advanced",
    stems: {
      physics: (m) => `«${m}» jarayonida tizim barqarorligi yoki saqlanish mexanizmi nimaga tayanadi?`,
      math: (m) => `«${m}» da hisoblash aniqligi va ekvivalentlik qanday saqlanadi?`,
      computing: (m) => `«${m}» tizimida yuklama va barqarorlik qanday ta’minlanadi?`,
      science: (m) => `«${m}» tizimida muvozanat va barqarorlik mexanizmi nima?`,
      research: (m) => `«${m}» da tizimli barqarorlik mexanizmi qaysi?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Barqarorlik mexanizmi`,
    fallbackPoolByGroup: {
      physics: ["Impuls va massa markazi", "Issiqlik almashinuvi muvozanati", "Kondensator va induktivlik", "Kogerent to‘lqin manbai"],
      math: ["Ekvivalent almashtirishlar", "O‘zgarmas nisbat", "Uzluksiz differensiallanuvchanlik", "Mustaqil hodisalar ko‘paytmasi"],
      computing: ["Balanslashgan xotira taqsimoti", "Retry va kesh mexanizmi", "Batch normallashtirish", "Avtomatik test quvuri"],
      science: ["Le-Shatelye tamoyili", "Bufer eritma tizimi", "Gomeostaz va fermentlar", "Oziq zanjiri aylanishi"],
      research: ["Bozor o‘zini-o‘zi tartiblashi", "Fiskal va monetar muvozanat", "Kross-validatsiya", "Mantiqiy izchillik"],
    },
    trapReason: "Barqarorlik mexanizmi chalkashligi: boshqa bo‘limga xos.",
  },
  {
    key: "stoppageRemedy",
    difficulty: "professor",
    stems: {
      physics: (m) => `«${m}» masalalarida o‘quvchilar eng ko‘p yo‘l qo‘yadigan xato va tuzatish yo‘li qaysi?`,
      math: (m) => `«${m}» bo‘yicha testlarda eng ko‘p uchraydigan tipik xato nima?`,
      computing: (m) => `«${m}» ni amalga oshirishda eng ko‘p uchraydigan dasturiy xato qaysi?`,
      science: (m) => `«${m}» da eng ko‘p uchraydigan nazariy yoki hisob xatosi nima?`,
      research: (m) => `«${m}» tahlilida eng keng tarqalgan mantiqiy-statistik xato qaysi?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Tipik xato tahlili`,
    fallbackPoolByGroup: {
      physics: ["Skalyar va vektor qo‘shishni adashtirish", "Haroratni Kelvinga o‘tkazmaslik", "Parallel/ketma-ket qarshilik xatosi", "Burchakni normaldan emas sirtdan olish"],
      math: ["Tengsizlikda manfiyga bo‘lganda belgini burmaslik", "Radian va gradusni aralashtirish", "Integralda boshlang‘ich F(x) belgisini adashtirish", "Shartli ehtimollik maxrajini unutish"],
      computing: ["Indeksdan tashqariga chiqish (Off-by-one)", "Cheksiz sikl yoki baza shartini unutish", "JOIN shartisiz Dekart ko‘paytmasi", "Train/test ma’lumotlarini aralashtirish"],
      science: ["Molyar massani koeffitsientga ko‘paytirmaslik", "Izomerlar sonini noto‘g‘ri sanash", "Kodondagi T va U harfini adashtirish", "Oziq darajasida 90% yo‘qotishni unutish"],
      research: ["Talab va talab miqdorini aralashtirish", "Nominal va real ko‘rsatkichni adashtirish", "Korrelyatsiyani sabab deb olish", "Tasdiqlash tarafkashligi (Confirmation bias)"],
    },
    trapReason: "Tipik xato chalkashligi: boshqa bo‘limga xos chalg‘ish.",
  },
  {
    key: "transportRule",
    difficulty: "standard",
    stems: {
      physics: (m) => `«${m}» masalasini yechishni boshlashda to‘g‘ri algoritm qanday?`,
      math: (m) => `«${m}» misollarida yechimni qaysi qadamdan boshlash maqsadga muvofiq?`,
      computing: (m) => `«${m}» muammosini loyihalashda birinchi majburiy qadam qaysi?`,
      science: (m) => `«${m}» bo‘yicha masalani yechishning birinchi bosqichi nima?`,
      research: (m) => `«${m}» tahlilida birinchi bajariladigan tizimli qadam qaysi?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Yechish algoritmi`,
    fallbackPoolByGroup: {
      physics: ["Barcha kuchlarni vektorda tasvirlash", "Parametrlarni SI birligiga keltirish", "Ekvivalent sxema chizish", "Saqlanish qonunini yozish"],
      math: ["Aniqlanish sohasi (ODZ) ni topish", "Chizma chizib ma’lumni belgilash", "Asosiy funksiyani soddalashtirish", "Tajriba fazosi Ω ni aniqlash"],
      computing: ["Chekka holatlarni (edge case) yozish", "Ma’lumot modelini normallashtirish", "API shartnomasini kelishish", "Ma’lumotni tozalash va normallash"],
      science: ["Reaksiya tenglamasini tenglash", "Elektron balans tuzish", "Allellar belgisini kiritish", "Mol sonini hisoblash"],
      research: ["Muammo va gipotezani shakllantirish", "O‘zgaruvchilarni aniqlash", "Statistik tozalash", "Dalillarni guruhlash"],
    },
    trapReason: "Yechish tartibi xatosi: boshqa mavzu algoritmi.",
  },
  {
    key: "cleaningSolvent",
    difficulty: "standard",
    stems: {
      physics: (m) => `«${m}» bo‘yicha olingan javobni tezkor tekshirish (verifikatsiya) usuli qaysi?`,
      math: (m) => `«${m}» da topilgan javob to‘g‘riligini qanday tekshirish mumkin?`,
      computing: (m) => `«${m}» yechimini sinovdan o‘tkazish (testlash) usuli qaysi?`,
      science: (m) => `«${m}» natijasining to‘g‘riligini qaysi balans bilan tekshiriladi?`,
      research: (m) => `«${m}» xulosasining ishonchliligini qaysi usul bilan tekshiriladi?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Tekshirish usuli`,
    fallbackPoolByGroup: {
      physics: ["O‘lchov birliklari tahlili", "Chegaraviy qiymat tekshiruvi", "Energiya balansi nazorati", "Yo‘nalish va ishora testi"],
      math: ["Javobni tenglamaga qayta qo‘yish", "Hosila olib asl funksiyani olish", "Geometrik tengsizlik tekshiruvi", "Ehtimollar yig‘indisi = 1"],
      computing: ["Unit va integratsion testlar", "Asimptotik yuklama testi", "Xesh-summa tekshiruvi", "Validatsiya to‘plamida o‘lchash"],
      science: ["Atomlar soni tengligi", "Zaryadlar muvozanati", "Fenotipik nisbat tekshiruvi", "Nazorat namunasi"],
      research: ["Mustaqil ma’lumotda qayta sinov", "p-qiymat va ishonch oralig‘i", "Qarama-qarshi misol qidirish", "Ekspert taqrizi"],
    },
    trapReason: "Verifikatsiya usuli chalkashligi: boshqa bo‘lim tekshiruvi.",
  },
  {
    key: "nightCapability",
    difficulty: "advanced",
    stems: {
      physics: (m) => `«${m}» da ekstremal yoki chegaraviy holat (nol/cheksiz) qanday natija beradi?`,
      math: (m) => `«${m}» da maxsus yoki chegaraviy qiymatda nima sodir bo‘ladi?`,
      computing: (m) => `«${m}» tizimining eng yomon holatdagi (worst-case) xulqi qanday?`,
      science: (m) => `«${m}» da keskin muhit o‘zgarishi (harorat/pH) qanday ta’sir ko‘rsatadi?`,
      research: (m) => `«${m}» modelining ekstremal ssenariydagi xatti-harakati qanday?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Chegaraviy holat`,
    fallbackPoolByGroup: {
      physics: ["Tezlanish a = 0 bo‘lsa tekis harakat", "Suyuqlik zichligi ortganda Arximed kuchi ortadi", "O‘ta o‘tkazuvchanlikda R → 0", "Chastota < ν₀ da fotoeffekt bo‘lmaydi"],
      math: ["D = 0 bo‘lganda yagona ildiz", "burchak 90° da cos = 0", "q ≥ 1 da progressiya uzoqlashadi", "Bog‘liq bo‘lmagan holatda P(A∩B)=P(A)P(B)"],
      computing: ["Saralangan massivda QuickSort O(n²)", "Xesh to‘qnashuvi bo‘lganda O(n)", "Tarmoq uzilganda timeout xatosi", "Overfittingda test aniqligi tushadi"],
      science: ["Yuqori haroratda oqsil denaturatsiyasi", "pH < 7 kislotali muhit", "Katalizator faollashish energiyasini pasaytiradi", "Resessiv belgi gomozigota holatida namoyon"],
      research: ["Monopoliyada narx ortadi", "Giperinflyatsiyada pul qadrsizlanadi", "Outlier chiziqli regressiyani og‘diradi", "Soxta korrelyatsiya xatosi"],
    },
    trapReason: "Chegaraviy xulq chalkashligi: boshqa tizim holati.",
  },
  {
    key: "bayonetOrMount",
    difficulty: "standard",
    stems: {
      physics: (m) => `«${m}» mavzusi fizika va texnikaning qaysi boshqa bo‘limi bilan bevosita bog‘langan?`,
      math: (m) => `«${m}» mavzusi boshqa qaysi matematik yoki amaliy fan bilan integratsiyalashadi?`,
      computing: (m) => `«${m}» texnologiyasi qaysi qo‘shni dasturiy ekotizim bilan ishlaydi?`,
      science: (m) => `«${m}» bo‘limi qaysi qo‘shni tabiiy fan bilan uzviy bog‘liq?`,
      research: (m) => `«${m}» yo‘nalishi qaysi qo‘shni tahliliy fan bilan kesishadi?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Fanlararo bog‘liqlik`,
    fallbackPoolByGroup: {
      physics: ["Matematik vektor va hosila", "Kimyoviy termodinamika", "Elektrotexnika va energetika", "Lazer fizikasi va kvant kimyosi"],
      math: ["Fizika va iqtisodiy optimizatsiya", "Kompyuter grafikasi (CAD)", "Kriptografiya va sonlar nazariyasi", "Statistika va ma’lumotlar fani"],
      computing: ["Operatsion tizim va xotira", "Kiberxavfsizlik va tarmoqlar", "Chiziqli algebra va GPU", "CI/CD va bulut xizmatlari"],
      science: ["Kvant fizikasi (orbitallar)", "Bioorganik kimyo", "Tibbiy genetika", "Geografiya va iqlimshunoslik"],
      research: ["Ekonometrika va matematika", "Davlat moliya siyosati", "Mashinali o‘qitish", "Akademik mantiq va etika"],
    },
    trapReason: "Fanlararo bog‘liqlik xatosi: boshqa juftlik.",
  },
  {
    key: "maxFlightOrDanger",
    difficulty: "professor",
    stems: {
      physics: (m) => `«${m}» bo‘yicha fundamental doimiy yoki kritik chegara qiymat qaysi?`,
      math: (m) => `«${m}» da fundamental konstanta yoki chegaraviy qiymat qanday?`,
      computing: (m) => `«${m}» da muhim texnik limit yoki chegara qiymati qaysi?`,
      science: (m) => `«${m}» da fundamental konstanta yoki kritik biologik/kimyoviy chegara qaysi?`,
      research: (m) => `«${m}» da kritik chegaraviy ko‘rsatkich qaysi?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Kritik ko‘rsatkich`,
    fallbackPoolByGroup: {
      physics: ["g ≈ 9,81 m/s²", "R = 8,31 J/(mol·K)", "h = 6,626×10⁻³⁴ J·s", "c = 3×10⁸ m/s"],
      math: ["π ≈ 3,14159", "e ≈ 2,71828", "Oltin nisbat φ ≈ 1,618", "To‘liq doira 360° (2π)"],
      computing: ["UTF-8 / 64-bit arxitektura", "1500 bayt MTU", "TLS 1.3 standarti", "100B+ parametrli modellar"],
      science: ["N_A = 6,022×10²³ mol⁻¹", "pH = 7 neytral nuqta", "38 mol ATF / 1 mol glyukoza", "46 ta xromosoma (odam)"],
      research: ["α = 0,05 ishonch chegarasi", "Gini koeffitsienti 0..1", "100% talab qondirilishi", "Zero-plagiat standarti"],
    },
    trapReason: "Konstanta chalkashligi: boshqa bo‘limning doimiysi.",
  },
  {
    key: "tacticalAdvantage",
    difficulty: "advanced",
    stems: {
      physics: (m) => `«${m}» modelining muhandislik va hisob-kitobdagi asosiy ustunligi nimada?`,
      math: (m) => `«${m}» usulining boshqa usullarga nisbatan metodik ustunligi qaysi?`,
      computing: (m) => `«${m}» yondashuvining dasturiy muhandislikdagi bosh afzalligi nima?`,
      science: (m) => `«${m}» jarayoni yoki tizimining asosiy afzalligi nimada?`,
      research: (m) => `«${m}» metodining tahlildagi bosh ustunligi qanday?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Asosiy ustunligi`,
    fallbackPoolByGroup: {
      physics: ["Oraliq kuchni bilmasdan natija beradi", "Murakkab zanjirni bitta ekvivalentga yig‘adi", "Makroskopik kattaliklarni bog‘laydi", "Mikrodunyoni aniq tushuntiradi"],
      math: ["Hisoblash hajmini keskin kamaytiradi", "Vizual chizma orqali yechimni ochadi", "Aniq ekstremumni topadi", "Noaniqlikni sonli baholaydi"],
      computing: ["Katta hajmda ham tezkor ishlaydi", "Ma’lumot yaxlitligini kafolatlaydi", "Global kontekstni parallel ushlaydi", "Moslashuvchan kengaytiriladi"],
      science: ["Reaksiyani yumshoq sharoitda tezlatadi", "Energiyani yuqori FIK bilan saqlaydi", "Irsiy axborotni aniq ko‘chiradi", "Tabiiy barqarorlikni ushlaydi"],
      research: ["O‘lchovli va xolis qaror beradi", "Tendensiyani oldindan ko‘radi", "Bog‘liqlik kuchini aniqlaydi", "Ilmiy asoslangan xulosa chiqaradi"],
    },
    trapReason: "Ustunlik chalkashligi: boshqa metodga tegishli xususiyat.",
  },
  {
    key: "limitingFactor",
    difficulty: "professor",
    stems: {
      physics: (m) => `«${m}» qonunining amaliy aniqligini cheklovchi asosiy omil qaysi?`,
      math: (m) => `«${m}» usulining qo‘llanilishini cheklovchi omil nima?`,
      computing: (m) => `«${m}» texnologiyasining unumdorligi yoki miqyosini cheklovchi omil qaysi?`,
      science: (m) => `«${m}» jarayonini cheklovchi yoki sekinlashtiruvchi asosiy omil nima?`,
      research: (m) => `«${m}» modelining aniqligini cheklovchi asosiy omil qaysi?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Cheklovchi omil`,
    fallbackPoolByGroup: {
      physics: ["Ishqalanish va havo qarshiligi", "Real gazning molekulalar hajmi", "Ichki qarshilik va issiqlik yo‘qotish", "Difraksiya va optik aberratsiya"],
      math: ["Yuqori darajali tenglamalar", "Yopiq shaklda integrallanmaslik", "Hisoblash kombinatorik portlashi", "Geometrik cheklov shartlari"],
      computing: ["Xotira (RAM) sarfi", "Tarmoq kechikishi (latency)", "Bloklash (deadlock) xavfi", "Ma’lumot sifati va kontekst uzunligi"],
      science: ["Konsentratsiya kamayishi", "Sterik (fazoviy) to‘siq", "Mutatsiya va tashqi stress", "Cheklovchi resurs (Libix qonuni)"],
      research: ["Axborot asimmetriyasi", "Yashirin o‘zgaruvchilar ta’siri", "Kichik tanlanma xatosi", "Subyektiv talqin xavfi"],
    },
    trapReason: "Cheklovchi omil chalkashligi: boshqa bo‘limga oid cheklov.",
  },
  {
    key: "manualKeyRule",
    difficulty: "standard",
    stems: {
      physics: (m) => `«${m}» bo‘yicha darslikda qayd etilgan asosiy oltin qoida qaysi?`,
      math: (m) => `«${m}» mavzusidagi eng muhim nazariy qoida qaysi?`,
      computing: (m) => `«${m}» bo‘yicha asosiy muhandislik qoidasi qaysi?`,
      science: (m) => `«${m}» da esda saqlanishi shart bo‘lgan bosh qoida qaysi?`,
      research: (m) => `«${m}» metodologiyasining eng muhim qoidasi qaysi?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Asosiy qoida`,
    fallbackPoolByGroup: {
      physics: ["Kuchlar muvozanati", "Energiya saqlanadi", "Zanjir qonuni", "Dual tabiat"],
      math: ["Ildizlar simmetriyasi", "Shakllar tengligi", "Chiziqli bog‘liqlik", "Ehtimollik normasi"],
      computing: ["Tezkor qidiruv", "Xavfsiz almashuv", "Sifatli ma’lumot", "Modular tuzilma"],
      science: ["Davriylik qonuni", "Struktura–xossa bog‘i", "ATF energiyasi", "Ekologik zanjir"],
      research: ["Muvozanat nuqtasi", "Barqaror o‘sish", "Xolis tahlil", "Dalilli xulosa"],
    },
    trapReason: "Qoida chalkashligi: boshqa mavzuning asosiy ta’rifi.",
  },
  {
    key: "specsSummary",
    difficulty: "professor",
    stems: {
      physics: (m) => `«${m}» modulining umumlashtirilgan asosiy ko‘rsatkichlar pasportini tanlang:`,
      math: (m) => `«${m}» mavzusining umumlashtirilgan tayanch pasporti qaysi?`,
      computing: (m) => `«${m}» texnologiyasining umumlashtirilgan texnik pasportini tanlang:`,
      science: (m) => `«${m}» modulining qisqacha ilmiy pasporti qaysi qatorda berilgan?`,
      research: (m) => `«${m}» yo‘nalishining umumlashtirilgan tahlil pasporti qaysi?`,
    },
    buildPrinciple: (m) => `${m.manualCitation} · Umumiy pasport`,
    fallbackPoolByGroup: {
      physics: ["Mexanika · F=m·a · SI", "Termodinamika · ΔU=Q−A · K", "Elektr · I=U/R · A/V", "Optika · n₁sinα=n₂sinβ"],
      math: ["Algebra · x=(-b±√D)/2a", "Geometriya · S=ah/2", "Analiz · f'(x)=0", "Ehtimollik · P=m/n"],
      computing: ["Algoritm · O(n log n)", "Tarmoq · TCP/IP · TLS", "AI · Transformer · Tensor", "DevOps · Docker · CI/CD"],
      science: ["Kimyo · Z=tartib · mol", "Organika · C–C bog‘i", "Biologiya · ATF · DNK", "Ekologiya · Biosfera"],
      research: ["Iqtisod · Talab=Taklif", "Makro · YaIM · CPI", "Statistika · r · R²", "Metod · IMRAD · Dalil"],
    },
    trapReason: "Pasport nomuvofiqligi: boshqa o‘quv modulining qisqa tavsifi.",
  },
];

function deterministicHash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rotatePick<T>(arr: readonly T[], shift: number): T[] {
  const out = arr.slice();
  const s = ((shift % out.length) + out.length) % out.length;
  return [...out.slice(s), ...out.slice(0, s)];
}

function normalizeCore(text: string): string {
  return text
    .replace(/\([^)]*\)/g, " ")
    .replace(/[«»"'.,:;–—-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

export function getSemanticSignature(text: string, dimKey: keyof WeaponProfileSpec): string | null {
  const s = text.trim().toLowerCase().replace(/[‘’'`]/g, "'");
  if (!s) return null;
  return `${dimKey}:${normalizeCore(s)}`;
}

type UnitBucket = "any";

export function getUnitBucket(
  _text: string,
  _broadGroup: BroadStemGroup,
  _dimKey: keyof WeaponProfileSpec
): UnitBucket {
  return "any";
}

function areSemanticallyEquivalent(
  a: string,
  b: string,
  dimKey: keyof WeaponProfileSpec
): boolean {
  const normA = a.trim().toLowerCase();
  const normB = b.trim().toLowerCase();
  if (normA === normB) return true;

  const sigA = getSemanticSignature(a, dimKey);
  const sigB = getSemanticSignature(b, dimKey);
  if (sigA && sigB && sigA === sigB) return true;

  const coreA = normalizeCore(a);
  const coreB = normalizeCore(b);
  if (!coreA || !coreB) return false;
  if (coreA === coreB) return true;
  if (coreA.length >= 6 && coreB.length >= 6) {
    if (coreA.startsWith(coreB + " ") || coreB.startsWith(coreA + " ")) {
      return true;
    }
  }
  return false;
}

function mentionsModuleName(candidate: string, modName: string): boolean {
  const shortName = modName.split("(")[0].trim().toLowerCase();
  if (shortName.length < 3) return false;
  return candidate.toLowerCase().includes(shortName);
}

interface IndexedModule {
  ticketNumber: number;
  mod: WeaponProfileSpec;
}

let cachedAllModules: IndexedModule[] | null = null;
function getAllWeaponModules(): IndexedModule[] {
  if (!cachedAllModules) {
    cachedAllModules = WEAPON_TICKETS.flatMap((t) =>
      t.modules.map((mod) => ({ ticketNumber: t.number, mod }))
    );
  }
  return cachedAllModules;
}

function scoreDistractorPlausibility(correct: string, candidate: string): number {
  const cleanA = correct.trim().toLowerCase();
  const cleanB = candidate.trim().toLowerCase();
  let score = 0;
  const tokensA = new Set(
    cleanA
      .replace(/[^a-zа-яё0-9‘'’×]+/gi, " ")
      .split(/\s+/)
      .filter((t) => t.length >= 2)
  );
  const tokensB = cleanB
    .replace(/[^a-zа-яё0-9‘'’×]+/gi, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 2);
  for (const tok of tokensB) {
    if (tokensA.has(tok)) score += 10;
  }
  const hasParenA = /\([^)]*\)/.test(cleanA);
  const hasParenB = /\([^)]*\)/.test(cleanB);
  score += hasParenA === hasParenB ? 36 : -54;

  const hasDecA = /\d+[.,]\d+/.test(cleanA);
  const hasDecB = /\d+[.,]\d+/.test(cleanB);
  if (hasDecA || hasDecB) {
    score += hasDecA === hasDecB ? 16 : -22;
  }

  const minLen = Math.max(1, Math.min(cleanA.length, cleanB.length));
  const maxLen = Math.max(cleanA.length, cleanB.length);
  const lenDiff = Math.abs(cleanA.length - cleanB.length);
  if (maxLen / minLen > 1.5 && lenDiff > 16) {
    score -= 52;
  } else if (maxLen / minLen > 1.32 && lenDiff > 12) {
    score -= 24;
  }

  score += Math.max(0, 18 - Math.floor(lenDiff / 3));
  return score;
}

function buildOptionsForModule(
  mod: WeaponProfileSpec,
  ticketNumber: number,
  siblingModules: readonly WeaponProfileSpec[],
  dim: QuestionDimension,
  qIndex: number
): {
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  rationales: [string, string, string, string];
} {
  const correctValue = String(mod[dim.key]).trim();
  const distractors: Array<{ text: string; fromModule: string }> = [];
  const acceptedTexts: string[] = [correctValue];
  const targetClass = getModuleClass(mod.id);
  const targetBroadGroup = getBroadStemGroup(targetClass);
  const targetMacro = getMacroFamily(targetClass);

  const isEligibleCandidate = (candidate: string) => {
    if (!candidate) return false;
    if (mentionsModuleName(candidate, mod.name)) return false;
    return !acceptedTexts.some((existing) =>
      areSemanticallyEquivalent(existing, candidate, dim.key)
    );
  };

  // Priority 1 + 2: Same-class modules (preferring same-ticket siblings via affinity bonus
  // while allowing cross-ticket same-subject replacements if siblings differ in format/length)
  const allModules = getAllWeaponModules();
  const siblingIds = new Set(siblingModules.map((s) => s.id));
  const sameClassPool = rotatePick(
    allModules.filter((x) => x.mod.id !== mod.id && getModuleClass(x.mod.id) === targetClass),
    deterministicHash(mod.id) + qIndex * 5
  ).sort((a, b) => {
    const scoreA =
      scoreDistractorPlausibility(correctValue, String(a.mod[dim.key])) +
      (siblingIds.has(a.mod.id) ? 16 : 0);
    const scoreB =
      scoreDistractorPlausibility(correctValue, String(b.mod[dim.key])) +
      (siblingIds.has(b.mod.id) ? 16 : 0);
    const diff = scoreB - scoreA;
    if (diff !== 0) return diff;
    return Math.abs(a.ticketNumber - ticketNumber) - Math.abs(b.ticketNumber - ticketNumber);
  });

  for (const { mod: other } of sameClassPool) {
    const candidate = String(other[dim.key]).trim();
    if (isEligibleCandidate(candidate)) {
      acceptedTexts.push(candidate);
      distractors.push({ text: candidate, fromModule: other.name });
      if (distractors.length === 3) break;
    }
  }

  // Priority 3: Same macro family
  if (distractors.length < 3) {
    const macroPool = rotatePick(
      allModules.filter(
        (x) =>
          x.mod.id !== mod.id &&
          getMacroFamily(getModuleClass(x.mod.id)) === targetMacro
      ),
      deterministicHash(mod.id) + qIndex * 7
    ).sort(
      (a, b) =>
        scoreDistractorPlausibility(correctValue, String(b.mod[dim.key])) -
        scoreDistractorPlausibility(correctValue, String(a.mod[dim.key]))
    );
    for (const { mod: other } of macroPool) {
      const candidate = String(other[dim.key]).trim();
      if (isEligibleCandidate(candidate)) {
        acceptedTexts.push(candidate);
        distractors.push({ text: candidate, fromModule: other.name });
        if (distractors.length === 3) break;
      }
    }
  }

  // Priority 4: Academic fallback pool for this broad stem group
  if (distractors.length < 3) {
    const groupPool = rotatePick(
      dim.fallbackPoolByGroup[targetBroadGroup],
      qIndex + deterministicHash(mod.id)
    ).sort(
      (a, b) =>
        scoreDistractorPlausibility(correctValue, b) -
        scoreDistractorPlausibility(correctValue, a)
    );
    for (const candidate of groupPool) {
      const clean = candidate.trim();
      if (isEligibleCandidate(clean)) {
        acceptedTexts.push(clean);
        distractors.push({ text: clean, fromModule: "boshqa o‘quv qo‘llanmasi" });
        if (distractors.length === 3) break;
      }
    }
  }

  // Priority 5: Cross-module fallback if still < 3
  if (distractors.length < 3) {
    const crossPool = rotatePick(allModules, qIndex + 3).sort(
      (a, b) =>
        scoreDistractorPlausibility(correctValue, String(b.mod[dim.key])) -
        scoreDistractorPlausibility(correctValue, String(a.mod[dim.key]))
    );
    for (const { mod: other } of crossPool) {
      if (other.id === mod.id) continue;
      const candidate = String(other[dim.key]).trim();
      if (isEligibleCandidate(candidate)) {
        acceptedTexts.push(candidate);
        distractors.push({ text: candidate, fromModule: other.name });
        if (distractors.length === 3) break;
      }
    }
  }

  const correctSlot = ((deterministicHash(`${mod.id}-${dim.key}`) + qIndex) % 4) as 0 | 1 | 2 | 3;
  const optionsArr: string[] = [];
  const rationalesArr: string[] = [];

  let dIdx = 0;
  for (let slot = 0; slot < 4; slot++) {
    if (slot === correctSlot) {
      optionsArr.push(correctValue);
      rationalesArr.push(
        `To‘g‘ri javob: «${mod.name}» qo‘llanmasiga ko‘ra aniq ko‘rsatkich — ${correctValue}.`
      );
    } else {
      const d = distractors[dIdx++];
      optionsArr.push(d.text);
      rationalesArr.push(
        `Chalg‘ituvchi variant: bu ko‘rsatkich «${mod.name}» ga emas, balki «${d.fromModule}» mavzusiga tegishli (${dim.trapReason})`
      );
    }
  }

  return {
    options: optionsArr as [string, string, string, string],
    correctIndex: correctSlot,
    rationales: rationalesArr as [string, string, string, string],
  };
}

export function buildWeaponTicketQuestions(
  ticket: WeaponTicketSpec,
  moduleFilterId?: string
): Question[] {
  const targetModules = moduleFilterId
    ? ticket.modules.filter((m) => m.id === moduleFilterId)
    : ticket.modules;

  const questions: Question[] = [];

  targetModules.forEach((mod) => {
    const count = Math.min(mod.questionCount, DIMENSIONS.length);
    const modClass = getModuleClass(mod.id);
    const broadGroup = getBroadStemGroup(modClass);

    for (let qi = 0; qi < count; qi++) {
      const dim = DIMENSIONS[qi];
      const { options, correctIndex, rationales } = buildOptionsForModule(
        mod,
        ticket.number,
        ticket.modules,
        dim,
        qi
      );
      questions.push({
        id: `${ticket.id}-${mod.id}-q${qi + 1}`,
        cat: "weapons",
        difficulty: dim.difficulty,
        principle: dim.buildPrinciple(mod),
        q: dim.stems[broadGroup](mod.name),
        a: options,
        c: correctIndex,
        explanation: `${mod.name} (${mod.manualCitation}): ${mod.manualKeyRule}`,
        rationales,
        source: "stem-manual",
        weaponTag: mod.name,
      });
    }
  });

  return questions;
}

export function buildWeaponTicketQuestionsByNumber(
  ticketNumber: number,
  moduleFilterId?: string
): Question[] {
  const ticket = WEAPON_TICKETS.find((t) => t.number === ticketNumber);
  if (!ticket) return [];
  return buildWeaponTicketQuestions(ticket, moduleFilterId);
}

let cachedAllWeaponQuestions: Question[] | null = null;

export function getAllWeaponQuestions(): Question[] {
  if (!cachedAllWeaponQuestions) {
    cachedAllWeaponQuestions = WEAPON_TICKETS.flatMap((ticket) =>
      buildWeaponTicketQuestions(ticket)
    );
  }
  return cachedAllWeaponQuestions;
}

export function getWeaponDimensionKey(questionIndexZeroBased: number): keyof WeaponProfileSpec {
  return DIMENSIONS[questionIndexZeroBased].key;
}
