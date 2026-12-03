import type { CombatBranchId, DifficultyLevel, Question } from "../types/quiz";

interface CombatSeed {
  id: string;
  combatBranch: CombatBranchId;
  difficulty: DifficultyLevel;
  principle: string;
  q: string;
  options: [string, string, string, string];
  rationales: [string, string, string, string];
  explanation: string;
}

function detSlot(seed: string, index: number): 0 | 1 | 2 | 3 {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((Math.abs(h) + index) % 4) as 0 | 1 | 2 | 3;
}

function buildCombatQuestions(seeds: CombatSeed[]): Question[] {
  return seeds.map((s, idx) => {
    const c = detSlot(s.id, idx);
    const opts: [string, string, string, string] = [...s.options] as [
      string,
      string,
      string,
      string,
    ];
    const rats: [string, string, string, string] = [...s.rationales] as [
      string,
      string,
      string,
      string,
    ];
    if (c !== 0) {
      [opts[0], opts[c]] = [opts[c], opts[0]];
      [rats[0], rats[c]] = [rats[c], rats[0]];
    }
    return {
      id: s.id,
      cat: "combat",
      combatBranch: s.combatBranch,
      difficulty: s.difficulty,
      principle: s.principle,
      q: s.q,
      a: opts,
      c,
      explanation: s.explanation,
      rationales: rats,
      source: "bank",
    };
  });
}

const COMBAT_SEEDS: CombatSeed[] = [
  // ===================== 1. OTISH TAYYORGARLIGI (25 ta) =====================
  {
    id: "combat-otish-1",
    combatBranch: "otish",
    difficulty: "advanced",
    principle: "Otish · Minglik formulasi (Masofani aniqlash)",
    q: "Optik nishonlagich to‘rida balandligi 1,8 m bo‘lgan harakatlanmayotgan figura 3 minglik (0-03) burchakni egalladi. Nishongacha bo‘lgan masofa qancha?",
    options: ["600 metr", "300 metr", "540 metr", "900 metr"],
    rationales: [
      "Minglik formulasi D = (B · 1000) / M bo‘yicha D = (1,8 · 1000) / 3 = 600 m.",
      "300 m masofada 1,8 m li nishon 6 minglik (0-06) burchakni egallaydi.",
      "1,8 × 300 ko‘paytma xatosi: minglik formulada bo‘lish amali bajariladi.",
      "900 m masofada 1,8 m li figura 2 minglik (0-02) bo‘lib ko‘rinadi.",
    ],
    explanation:
      "D = (V · 1000) / U formulasi bilan optik shkalada burchak kattaligi ma’lum obyektdan masofa aniqlanadi.",
  },
  {
    id: "combat-otish-2",
    combatBranch: "otish",
    difficulty: "standard",
    principle: "Otish · To‘g‘ri o‘q otish (Pryamoy vystrel) masofasi",
    q: "5,45 mm AK-74 avtomatidan balandligi 0,5 m bo‘lgan ko‘krak nishoniga to‘g‘ri o‘q otish (pryamoy vystrel) masofasi nechaga teng?",
    options: ["440 metr", "310 metr", "580 metr", "625 metr"],
    rationales: [
      "Ko‘krak nishoni (0,5 m) uchun AK-74 ning yassi trayektoriyasi 440 m gacha nishondan yuqori ko‘tarilmaydi.",
      "310 m ko‘rsatkichi 7,62 mm AKM avtomatining bosh figurasi (0,3 m) ga yaqinroq.",
      "580 m — 5,45 mm avtomat uchun emas, oraliq mashg‘ulot masofasi.",
      "625 m esa balandligi 1,5 m bo‘lgan yuguruvchi figura uchun to‘g‘ri o‘q otish masofasidir.",
    ],
    explanation:
      "To‘g‘ri o‘q otish masofasi ichida o‘q trayektoriyasi butun yo‘l davomida nishon balandligidan oshmaydi.",
  },
  {
    id: "combat-otish-3",
    combatBranch: "otish",
    difficulty: "standard",
    principle: "Otish · «P» (doimiy) nishonlagich holati",
    q: "AK-74 avtomatida nishonlagich plankasi «P» (doimiy) holatiga qo‘yilganda, u qaysi raqamli masofa o‘rnatmasiga mos keladi?",
    options: [
      "«4» holatiga (400 metr masofa o‘rnatmasiga)",
      "«3» holatiga (300 metr masofa o‘rnatmasiga)",
      "«5» holatiga (500 metr masofa o‘rnatmasiga)",
      "«2» holatiga (200 metr masofa o‘rnatmasiga)",
    ],
    rationales: [
      "AK-74 da «P» holati «4» (400 m) ga teng bo‘lib, ko‘krak nishoni pastki qirrasiga olganda 440 m gacha nishonni uradi.",
      "«3» (300 m) holati 7,62 mm AKM avtomatining doimiy «P» nishonlagichiga xosdir.",
      "«5» (500 m) da o‘q 250 m da ko‘krak nishonidan yuqoriga o‘tib ketadi.",
      "«2» (200 m) da 350–400 m dagi nishonlar pastga tushib qoladi.",
    ],
    explanation:
      "Yassi trayektoriyali 5,45 mm o‘q «P» («4») holatida 0–440 m oraliqda nishonlagichni o‘zgartirmay otish imkonini beradi.",
  },
  {
    id: "combat-otish-4",
    combatBranch: "otish",
    difficulty: "advanced",
    principle: "Otish · Harakatlanuvchi nishonga oldinga chiqarish",
    q: "400 m masofada front bo‘ylab 3 m/s tezlikda yugurib ketayotgan askarga AK-74 dan otishda nishon nuqtasi qancha oldinga olinadi?",
    options: [
      "3 ta tana kengligiga (~1,5 m) harakat yo‘nalishida oldinga",
      "1 ta tana kengligiga (~0,5 m) harakat yo‘nalishida oldinga",
      "6 ta tana kengligiga (~3,0 m) harakat yo‘nalishida oldinga",
      "2 ta tana kengligiga (~1,0 m) harakat chizig‘idan ortiga",
    ],
    rationales: [
      "400 m ga 5,45 mm o‘q ~0,5 s da yetib boradi; 3 m/s × 0,5 s = 1,5 m (taxminan 3 ta tana kengligi) oldinga olinadi.",
      "1 ta figura (0,5 m) tuzatishi 150–200 m masofada yugurayotgan nishonga mos keladi.",
      "6 ta figura (3,0 m) 700–800 m masofadagi avtomobil tezligi uchun qo‘llanadi.",
      "Oldinga chiqarish (uprejdeniye) doimo nishon harakatlanayotgan tomonga olinadi, ortga emas.",
    ],
    explanation:
      "Uprejdeniye o‘qning uchish vaqti davomida nishon bosib o‘tadigan masofaga teng.",
  },
  {
    id: "combat-otish-5",
    combatBranch: "otish",
    difficulty: "professor",
    principle: "Otish · Tashqi ballistika va derivatsiya",
    q: "AK-74 va SVD kabi stvol o‘yma ariqchalari o‘ngga burilgan qurollardan uzoq masofaga otilganda, derivatsiya tufayli o‘q qaysi tomonga og‘adi?",
    options: [
      "O‘ng tomonga og‘adi — 600 m masofada ~5–10 sm atrofida",
      "Chap tomonga og‘adi — 600 m masofada ~5–10 sm atrofida",
      "Vertikal tekislikda qo‘shimcha ~12–18 sm pastroq tushadi",
      "Dastlab chapga, 400 m dan keyin esa o‘ngga og‘adi",
    ],
    rationales: [
      "O‘q soat strelkasi bo‘ylab o‘ngga aylanganda giroskopik pretsessiya va havo qarshiligi o‘q uchishini o‘ngga og‘diradi.",
      "Chapga og‘ish o‘yma ariqchalari chapga burilgan maxsus qurollarda kuzatiladi.",
      "Derivatsiya aynan yon tomonga (aylanish yo‘nalishi bo‘yicha) og‘ish beradi.",
      "Derivatsiya belgisi uchish davomida o‘zgarmaydi va masofa ortishi bilan kuchayadi.",
    ],
    explanation:
      "700–1000 m masofalarda merganlar jadval asosida derivatsiyani chapga tuzatish kiritib qoplaydilar.",
  },
  {
    id: "combat-otish-6",
    combatBranch: "otish",
    difficulty: "standard",
    principle: "Otish · Nafas va tepki texnikasi",
    q: "Aniq yakka o‘q uzishda nishonga olish va tepkini bosish vaqtida nafas olishni qaysi bosqichda ushlab turish to‘g‘ri?",
    options: [
      "Odatiy nafas chiqarishning ikkinchi yarmidagi tabiiy tinch pauzada",
      "Chuqur nafas olib, o‘pkani to‘la havo bilan ushlab turgan holatda",
      "Chuqur nafasni oxirigacha majburlab siqib chiqarib bo‘lgan holatda",
      "Tez nafas olib-chiqarish siklining eng yuqori cho‘qqi nuqtasida",
    ],
    rationales: [
      "Yarim nafas chiqarilgandan keyingi tabiiy pauzada ko‘krak qafasi mushaklari bo‘shashib, qurol tebranishi minimal bo‘ladi.",
      "To‘la o‘pkada ko‘krak mushaklari taranglashib, yurak urishi qurolga kuchliroq uzatiladi.",
      "To‘liq bo‘shatilgan o‘pkada kislorod tanqisligi tez paydo bo‘lib qo‘l qaltiraydi.",
      "Nafas harakati paytida stvol vertikal tekislikda doimiy siljib turadi.",
    ],
    explanation:
      "Tabiiy nafas pauzasi 5–7 soniya davomida barqaror nishon chizig‘ini ushlash imkonini beradi.",
  },
  {
    id: "combat-otish-7",
    combatBranch: "otish",
    difficulty: "standard",
    principle: "Otish · Tepki (Spusk) bosish mexanikasi",
    q: "O‘q uzish lahzasi o‘qchi uchun nima sababdan «kutilmagan» bo‘lishi kerak va ko‘rsatkich barmoq tepkini qanday bosadi?",
    options: [
      "Barmoq uchi tepkini stvol o‘qi bo‘ylab ravon orqaga tortadi, yelka zarbani kutib itarmaydi",
      "Barmoq tepkini keskin siltab bosadi va o‘qchi yelkasini qurolga qarshi oldinga uradi",
      "Barmoqning ikkinchi bo‘g‘imi bilan tepki yon tomonga tortilib tezroq bo‘shatiladi",
      "Nafasni keskin chiqarish bilan bir vaqtda barmoq tepkiga kuchli qisqa zarba beradi",
    ],
    rationales: [
      "Ravon bosishda mushaklar zarbani oldindan «kutib» qaltiramaydi (flinching) va nishon chizig‘i buzilmaydi.",
      "Siltab bosish va yelkani oldinga urish o‘qni nishondan pastga va o‘ngga/chapga og‘diradi.",
      "Yon tomonga tortish stvolni nishon nuqtasidan chetga buradi.",
      "Keskin harakat miltiq uchini tushirib yuboradi.",
    ],
    explanation:
      "Ravon, to‘g‘ri chiziqli bosim — aniqlikning 70 foizini belgilovchi asosiy texnikadir.",
  },
  {
    id: "combat-otish-8",
    combatBranch: "otish",
    difficulty: "standard",
    principle: "Otish · AK-74 da kechikish (Osechka) bartaraf etish",
    q: "AK-74 dan otish vaqtida patron chaqnamay qolsa («Osechka» — tepki bosilganda quruq chiqillash), askarning birinchi harakati nima?",
    options: [
      "Magazin o‘rnashuvini tekshirib, zatvorni orqaga tortib qayta o‘qlash va otishni davom ettirish",
      "Zatvorga tegmasdan darhol saqlagichni ko‘tarib, magazinni chiqarish va ichini ko‘zdan kechirish",
      "Zatvorga tegmasdan 30 soniya kutib, keyin magazinni ajratib patronlarni sanab chiqish",
      "Kechikishda zatvorni ochmasdan, tepkini yana ikki marta bosib qayta urinib ko‘rish",
    ],
    rationales: [
      "Ko‘pchilik kechikishlar chala qadalgan magazin yoki nuqsonli kapsul tufayli bo‘ladi; qayta o‘qlash muammoni 1–2 soniyada hal qiladi.",
      "Zatvorni qayta tortmasdan magazinni chiqarish patronxonadagi nosoz patronni chiqarib yubormaydi.",
      "30 soniya kutish portlamagan o‘q (zatyajnoy vystrel) ehtimolida o‘quv mashqida ko‘zda tutilsa-da, jangda darhol qayta o‘qlanadi.",
      "Tepkini qayta bosish bilan kapsul chaqnamaydi, chunki zarbdor mexanizm qayta qo‘yilmagan bo‘ladi.",
    ],
    explanation:
      "Tezkor algoritm: Tap-Rack (Magazinga urish — Zatvorni tortish) jangovar tayyorgarlikda avtomatizmga yetkaziladi.",
  },
  {
    id: "combat-otish-9",
    combatBranch: "otish",
    difficulty: "advanced",
    principle: "Otish · Qo‘shaloq o‘qlanish (Double feed) bartaraf etish",
    q: "Zatvor patronxona oldida ikkita patron o‘rtasida qisilib qolsa («Utknutiy patron» / qo‘shaloq uzatish), qanday harakat qilinadi?",
    options: [
      "Zatvorni orqada ushlab magazinni ajratish, zatvorni 2–3 marta tortib bo‘shatish va yangi magazin ulash",
      "Magazinni yechmasdan zatvor dastagini kuch bilan oldinga urib patronni patronxonaga kiritish",
      "Magazinni chiqarmasdan zatvorni yana 2–3 marta orqaga tortib, patronlarning chiqishini kutish",
      "Qurolni saqlagichga qo‘yib, stvol qutisi qopqog‘ini yechib patronni barmoq bilan chiqarishga urinish",
    ],
    rationales: [
      "Magazin bosimi olinmaguncha yangi patron pastdan itarib turaveradi; magazinni chiqarish tiqilgan patronni bo‘shatadi.",
      "Kuch bilan oldinga urish patron kapsulini ezib yuborishi yoki gilzani yanada chuqurroq qisib qo‘yishi mumkin.",
      "Magazin ulangan holda zatvorni qayta tortish har safar navbatdagi yangi patronni ham tiqilishga olib keladi.",
      "Jangovar kechikishda qutini ochish ko‘p vaqt oladi va magazin bosimi tufayli muammoni hal qilmaydi.",
    ],
    explanation:
      "Qo‘shaloq o‘qlanishda avval ta’minot manbai (magazin) uziladi, so‘ng patronxona tozalanadi.",
  },
  {
    id: "combat-otish-10",
    combatBranch: "otish",
    difficulty: "professor",
    principle: "Otish · Havo harorati va zichligi ta’siri",
    q: "Yozgi +30°C haroratdan qishki −15°C sovuq ob-havoga o‘tilganda (masofa 500 m), o‘qning uchish trayektoriyasi qanday o‘zgaradi?",
    options: [
      "Porox sekinroq yonishi va sovuq havo zichligi ortishi sababli o‘q nishondan pastroq tushadi",
      "Sovuqda metall stvol torayishi tufayli boshlang‘ich tezlik ortib, o‘q nishondan yuqori ketadi",
      "Havo zichligi kamayishi hisobiga o‘qning gorizontal uchish masofasi sezilarli kengayadi",
      "500 m gacha bo‘lgan masofada harorat farqi o‘q balandligiga deyarli o‘zgarish bermaydi",
    ],
    rationales: [
      "Sovuqda porox zaryadi boshlang‘ich tezlikni biroz pasaytiradi va zich sovuq havo aerodinamik qarshilikni oshirib, trayektoriyani pasaytiradi.",
      "Boshlang‘ich tezlik sovuqda pasayadi, oshmaydi.",
      "Sovuq havoning zichligi iliq havonikidan yuqori bo‘ladi.",
      "45°C harorat farqi 500–600 m da bir necha o‘n santimetr vertikal og‘ish beradi.",
    ],
    explanation:
      "Qishki otishlarda merganlar va pulemyotchilar nishon nuqtasini biroz yuqoriga yoki nishonlagichni kattaroq qiymatga tuzatadilar.",
  },
  {
    id: "combat-otish-11",
    combatBranch: "otish",
    difficulty: "standard",
    principle: "Otish · AK-74 ballistik imkoniyatlari",
    q: "5,45 mm AK-74 avtomati o‘qining o‘ldirish kuchini saqlab qolish uzoqligi va maksimal uchish masofasi nechaga teng?",
    options: [
      "O‘ldirish kuchi — 1350 m gacha, maksimal uchish uzoqligi — 3150 m gacha",
      "O‘ldirish kuchi — 600 m gacha, maksimal uchish uzoqligi — 1500 m gacha",
      "O‘ldirish kuchi — 2000 m gacha, maksimal uchish uzoqligi — 4500 m gacha",
      "O‘ldirish kuchi — 1000 m gacha, maksimal uchish uzoqligi — 2200 m gacha",
    ],
    rationales: [
      "AK-74 ning jadval ko‘rsatkichlariga ko‘ra mo‘ljalli masofa 1000 m, o‘ldirish kuchi 1350 m va maksimal uchish masofasi 3150 m.",
      "600 m ko‘plab pistolet-pulemyotlar va yaqin jang qurollarining o‘q uchish chegarasidir.",
      "4500 m masofa 7,62×54R yoki 12,7 mm yirik kalibrli pulemyotlarga xos.",
      "1000 m — AK-74 ning nishonlagich shkalasidagi mo‘ljalli otish chegarasi, o‘ldirish kuchi undan uzoqroq.",
    ],
    explanation:
      "Poligon xavfsizlik zonalari o‘qning maksimal uchish uzoqligi (3150 m) hisobga olingan holda belgilanadi.",
  },
  {
    id: "combat-otish-12",
    combatBranch: "otish",
    difficulty: "advanced",
    principle: "Otish · Qurolni normal jangga keltirish",
    q: "AK-74 avtomatini 100 m masofadagi tekshiruv nishonida («3» nishonlagichi bilan) normal jangga keltirganda, o‘rtacha tushish nuqtasi (STP) qayerda bo‘lishi kerak?",
    options: [
      "Nishonga olish nuqtasidan 13 sm yuqorida — nazorat nuqtasi bo‘yicha",
      "To‘g‘ridan-to‘g‘ri qora nishonning pastki qirrasidagi olish nuqtasining o‘zida",
      "Nishonga olish nuqtasidan 25 sm yuqorida — AKM me’yori bo‘yicha",
      "Qora nishon markazidan 10 sm pastda va 5 sm chapda bo‘lishi kerak",
    ],
    rationales: [
      "AK-74 uchun 100 m da «3» nishonlagichi bilan tekshirganda STP pastki qirradan 13 sm yuqorida (nazorat nuqtasi — KT) bo‘lishi standart hisoblanadi.",
      "Pastki qirrada bo‘lsa, 300 m ga mo‘ljallangan nishon pasayib ketadi.",
      "25 sm balandlik AKM («3» da) ga xos, AK-74 trayektoriyasi esa yassiroq (13 sm).",
      "STP markaz chizig‘idan og‘ishsiz (radiusi <= 5 sm ichida) bo‘lishi talab etiladi.",
    ],
    explanation:
      "100 m da aniq nishonga keltirilgan qurol barcha keyingi masofalarda jadvalga mos tushadi.",
  },
  {
    id: "combat-otish-13",
    combatBranch: "otish",
    difficulty: "standard",
    principle: "Otish · PKM pulemyotining jangovar tavsifi",
    q: "7,62×54R mm Kalashnikov modernizatsiyalangan pulemyotining (PKM) mo‘ljalli otish masofasi va jangovar o‘t ochish tezligi qanday?",
    options: [
      "Mo‘ljalli masofa 1500 m, jangovar tezligi daqiqasiga ~250 tagacha o‘q",
      "Mo‘ljalli masofa 800 m, jangovar tezligi daqiqasiga ~100 tagacha o‘q",
      "Mo‘ljalli masofa 2500 m, jangovar tezligi daqiqasiga ~600 tagacha o‘q",
      "Mo‘ljalli masofa 1000 m, jangovar tezligi daqiqasiga ~120 tagacha o‘q",
    ],
    rationales: [
      "PKM 1500 m gacha mo‘ljalli otadi, texnik tezligi ~650 o‘q/daq, nishon olib qisqa navbatlarda jangovar tezligi ~250 o‘q/daq.",
      "800 m va 100 o‘q/daq RPK-74 qo‘l pulemyoti ko‘rsatkichlariga yaqinroq.",
      "2500 m PKM ning nishonlagich chegarasidan tashqarida; 600–650 esa texnik (tanaffussiz) tezlik.",
      "1000 m AK-74 mo‘ljalli masofasidir.",
    ],
    explanation:
      "PKM bo‘linmaning asosiy o‘t tayanchi bo‘lib, stvol qizib ketmasligi uchun har 400–500 o‘qdan keyin almashtiriladi.",
  },
  {
    id: "combat-otish-14",
    combatBranch: "otish",
    difficulty: "advanced",
    principle: "Otish · Optik nishonlagichda ko‘z masofasi (Eye relief)",
    q: "SVD mergan miltig‘ida otishdan oldin ko‘z bilan PSO-1 okulyari orasida ~68 mm masofa saqlash va rezina ko‘zlikka («namordnik») yengil tegib turish nimani ta’minlaydi?",
    options: [
      "Chekka qora yarim oy soyasi yo‘qolishini va qaytish zarbasida qosh jarohatlanmasligini",
      "Optik kattalashtirish darajasini 4 karradan 8 karraga qadar silliq oshirish imkoniyatini",
      "Tungi sharoitda to‘r chirog‘ini akkumulyator quvvatisiz ham ravshan yoritib berishni",
      "O‘qning stvoldan chiqish tezligini va o‘rta masofadagi tekislik barqarorligini oshirishni",
    ],
    rationales: [
      "To‘g‘ri ko‘z masofasi okulyar maydonini to‘liq tiniq ko‘rishni va 7,62×54R zarbasidan ko‘z atrofini himoyalashni ta’minlaydi.",
      "PSO-1 doimiy 4x kattalashtirishga ega, ko‘z masofasi bilan o‘zgarmaydi.",
      "To‘r yoritgichi akkumulyator/batareyadan ishlaydi.",
      "Optika o‘q tezligini o‘zgartirmaydi.",
    ],
    explanation:
      "Okulyar chetida qora yarim oy ko‘rinsa, ko‘z optik o‘qdan siljigan bo‘ladi va o‘q xato ketadi.",
  },
  {
    id: "combat-otish-15",
    combatBranch: "otish",
    difficulty: "standard",
    principle: "Otish · Qurol bilan muomala qilish xavfsizligi",
    q: "O‘q-dorilar va qurol bilan ishlashning to‘rtta universal xavfsizlik qoidasiga ko‘ra, o‘t ochish buyrug‘i berilmaguncha ko‘rsatkich barmoq qayerda turishi shart?",
    options: [
      "Tepki himoya qavsidan tashqarida, stvol qutisi bo‘ylab to‘g‘ri cho‘zilgan holda",
      "Tepki ustida yengil tekkizilib, tezkor otishga tayyor holatda",
      "Tepki himoya qavsi ichida, tepkining oldingi yuzasiga tayangan holda",
      "Saqlagich pastga tushirilgan holda tepki ostida qisilgan holda",
    ],
    rationales: [
      "Stress yoki qoqilish vaqtida barmoq beixtiyor siqilib tasodifiy o‘q uzilmasligi uchun barmoq qavs tashqarisida turadi.",
      "Tepkiga barmoq qo‘yish nishon aniq identifikatsiya qilinib, otish qarori qabul qilingan lahzada ruxsat etiladi.",
      "Qavs ichidagi barmoq har qanday silkinishda tepkini bosib yuborishi mumkin.",
      "Saqlagich ochiq holatda barmoqni qavs ichida tutish o‘ta xavflidir.",
    ],
    explanation:
      "«Nishon ko‘rinmaguncha barmoq tepkidan tashqarida» qoidasi tasodifiy talafotlarning oldini oladi.",
  },
  {
    id: "combat-otish-16",
    combatBranch: "otish",
    difficulty: "professor",
    principle: "Otish · Tog‘li hududda burchak ostida otish",
    q: "35° tik tepalikka (yoki pastdagi daraga) 400 m masofadan otishda gravitatsiya ta’siri tufayli o‘q qayerga og‘adi va nishon qayerga olinadi?",
    options: [
      "Har ikkala holatda ham o‘q nishondan YUQORI ketadi, shuning uchun nishondan biroz pastroq olinadi",
      "Yuqoriga otganda o‘q pastga tushadi, pastga otganda esa yuqoriga ko‘tariladi",
      "Pastga otganda o‘q tezroq qulaydi va nishonning yuqori chetiga olish kerak bo‘ladi",
      "35° burchak ostida gorizontal masofa va qiya masofa bir xil natija beradi",
    ],
    rationales: [
      "Og‘irlik kuchi nishon chizig‘iga tik emas, qiya cos(θ) koeffitsiyent bilan ta’sir qilgani uchun har ikki holatda ham o‘q gorizontaldan yuqori uriladi.",
      "Og‘ish yo‘nalishi ko‘tarilish va tushish burchaklarida bir xil — ikkisida ham o‘q ko‘tariladi.",
      "Gorizontal proeksiya qisqargani sababli pastga otishda ham o‘q yuqori ketadi.",
      "400 m qiya masofa 35° da 400·cos(35°) ≈ 328 m gorizontal masofaga teng.",
    ],
    explanation:
      "Tog‘da otish qoidasi («Rifleman's rule»): ham tepaga, ham pastga katta burchakda otganda pastroq mo‘ljallanadi.",
  },
  {
    id: "combat-otish-17",
    combatBranch: "otish",
    difficulty: "standard",
    principle: "Otish · Qo‘l granatalari (RGD-5 va F-1)",
    q: "Hujumkor RGD-5 va mudofaa F-1 qo‘l parcha granatalarining xavfsiz panadan uloqtirish talabi jihatidan asosiy farqi nimada?",
    options: [
      "RGD-5 parchalari ~25 m radiusda tarqaladi; F-1 parchalari esa ~200 m gacha uchadi va panadan otiladi",
      "RGD-5 kumulyativ tankka qarshi qo‘llanadi; F-1 esa uzoq tutun pardasi qo‘yish uchun xizmat qiladi",
      "F-1 granatasi ~15 m radiusda ta’sir qiladi; RGD-5 parchalari esa ~150 m gacha uzoqqa tarqaladi",
      "Ikkala granata bir xil cho‘yan korpusli bo‘lib, parchalari ~50 m radiusda bir xil xavf tug‘diradi",
    ],
    rationales: [
      "RGD-5 yupqa po‘lat korpusli va kichik radiusli hujum granatasi; F-1 cho‘yan korpusli bo‘lib, og‘ir parchalari 200 m gacha xavfli.",
      "Tankka qarshi granata — RKG-3; RGD-5 va F-1 piyodaga qarshi parcha granatalardir.",
      "RGD-5 va F-1 ko‘rsatkichlari teskari almashtirilgan.",
      "F-1 va RGD-5 vazni (600 g vs 310 g) hamda parcha tarqalish xavfi tubdan farq qiladi.",
    ],
    explanation:
      "F-1 granatasini uloqtirgandan so‘ng askar zudlik bilan okop yoki mustahkam pana ortiga yashirinishi shart.",
  },
  {
    id: "combat-otish-18",
    combatBranch: "otish",
    difficulty: "standard",
    principle: "Otish · Granata chekasini tortish tartibi",
    q: "Qo‘l granatasining xavfsizlik halqasi (cheka) tortib olingandan keyin richagni bosib turish qanday xavfsizlik qoidasini belgilaydi?",
    options: [
      "Richag kaft bilan bosilib tursa portlamaydi; qo‘yib yuborilsa 3,2–4,2 soniyada portlaydi",
      "Cheka chiqarilgan zahoti granata 3,2 soniyadan keyin richag bosilgan holda ham portlaydi",
      "Uloqtirish bekor qilinsa, chekani shoshmasdan qaytarib richagni darhol bo‘shatish mumkin",
      "Richag qo‘yib yuborilgandan so‘ng portlagichning sekin yonishi 10–12 soniyagacha davom etadi",
    ],
    rationales: [
      "UZRGM portlagichida zarbdor prujina richag qo‘yib yuborilmaguncha ishga tushmaydi; qo‘ldan chiqishi bilan 3,2–4,2 s kechikish boshlanadi.",
      "Richag bosilib tursa zarbdor kapsulga urilmaydi (bu halqani qayta qo‘yish uchun xavfsizlik mexanizmidir).",
      "Jangovar holatda bukilgan chekani qaytarib richagni bo‘shatish xavfli; granata xavfsiz yo‘nalishga uloqtiriladi.",
      "10–12 soniya dushmanga granatani qaytarib otish imkonini berardi; standart vaqt 3,2–4,2 soniya.",
    ],
    explanation:
      "Granata uloqtirilayotgan qo‘ldan uzilgan lahzada richag ochilib, portlagich ishga tushadi.",
  },
  {
    id: "combat-otish-19",
    combatBranch: "otish",
    difficulty: "advanced",
    principle: "Otish · 5,45 mm o‘q turlari (PS va T)",
    q: "5,45×39 mm patron o‘qining uchi yashil rangga bo‘yalgan bo‘lsa (7T3), bu o‘q qaysi maxsus vazifani bajaradi?",
    options: [
      "Iz qoldiruvchi o‘q — nishon ko‘rsatish va otishni to‘g‘rilash uchun yorug‘ iz qoldiradi",
      "Zirh teshuvchi-yondiruvchi o‘q — yengil zirhli texnikalarni teshib yonilg‘ini yoqishga xizmat qiladi",
      "Kuchaytirilgan zaryadli o‘q — qurol stvolining zavoddagi bosim sinovlarini o‘tkazishga mo‘ljallangan",
      "Ovozsiz o‘q — tovush pasaytirgich bilan tovush tezligidan past rejimda otish uchun chiqarilgan",
    ],
    rationales: [
      "Yashil uchli 5,45 mm (yoki 7,62 mm) patron trassir o‘q bo‘lib, o‘t ochish yo‘nalishini boshqarishga xizmat qiladi.",
      "Zirh teshuvchi o‘qlar qora (yoki qora-qizil) uchi bilan belgilanadi.",
      "Sinov patronlari butunlay qoraytirilgan yoki maxsus zavod markirovkasiga ega bo‘ladi.",
      "Tovushdan past tezlikdagi o‘qlar qora-yashil belgili (US) bo‘ladi.",
    ],
    explanation:
      "Pulemyot va avtomat magazinlariga har 3–4 oddiy o‘qdan keyin bitta trassir qo‘yish otish aniqligini kuzatishda yordam beradi.",
  },
  {
    id: "combat-otish-20",
    combatBranch: "otish",
    difficulty: "advanced",
    principle: "Otish · Tungi nishonlash xususiyati",
    q: "Oddiy yorituvchisiz o‘q-yoyli nishonlagich bilan tunda dushmanni ko‘rib otishda ko‘rish xususiyati tufayli nishon qayerga qaratiladi?",
    options: [
      "Markazga qattiq tikilmasdan, biroz chetga qarab periferik ko‘rish bilan siluetni tutib mo‘ljalga olinadi",
      "Nishon markaziy nuqtasiga qimirlamay uzoq tikilib, ko‘z qorachig‘ining moslashuvini kuchaytirib olinadi",
      "Tungi sovuq havoda o‘q yuqoriga ko‘tarilgani sababli siluetning bosh qismidan 1 metr balandga olinadi",
      "Mushkani prorezdan yuqoriga chiqarib, stvolning ustki qismigagina qarab taxminiy o‘t ochib boriladi",
    ],
    rationales: [
      "Inson ko‘zidagi yorug‘likka sezgir «tayoqchalar» markazda emas, to‘r pardaning chetida joylashgani uchun yon ko‘rish tunda aniqroq.",
      "Tunda bir nuqtaga qattiq tikilish 3–5 soniyadan keyin siluetni butunlay ko‘rinmas qilib qo‘yadi.",
      "O‘q trayektoriyasi tunda kechagi fizik qonunlardan chetga chiqmaydi.",
      "Mushkani ko‘tarish o‘qni nishondan oshirib yuboradi.",
    ],
    explanation:
      "Tungi ko‘rish fiziologiyasi nishonni bir oz chetdan kuzatib, stvolni siluet markaziga yo‘naltirishni talab qiladi.",
  },
  {
    id: "combat-otish-21",
    combatBranch: "otish",
    difficulty: "advanced",
    principle: "Otish · Tayanchdan (Upor) foydalanish qoidasi",
    q: "Qum qopi yoki yog‘och to‘siqqa qurolni tirab aniq otishda avtomat/miltiqning qaysi qismini tayanchga qo‘yish to‘g‘ri?",
    options: [
      "Tsevyo — ya’ni old dastak qismini, stvolning o‘zini qattiq jismga tekkizmasdan",
      "Bevosita stvol uchidagi kompensatorni qattiq tosh yoki metall ustiga bosib",
      "Magazinning pastki qismini yerga yoki qopga tirab, stvolni bo‘sh qoldirish orqali",
      "Stvolning o‘rta metall qismini to‘g‘ridan-to‘g‘ri g‘isht devorga siqib qo‘yib",
    ],
    rationales: [
      "Qattiq jismga bevosita tekkan stvol otish paytida tebranib («otboy») o‘qni qarama-qarshi tomonga irg‘itib yuboradi.",
      "Stvol uchini qattiq yuzaga bosish aniqlikni keskin buzadi va kompensator ishini izdan chiqaradi.",
      "Magazinga qattiq tayanish uni qiyshaytirib, patron uzatilishini to‘xtatib qo‘yishi mumkin (zaruriyatda yengil tayaniladi).",
      "Metall g‘ishtga tegishi o‘qning yuqoriga sakrab ketishiga olib keladi.",
    ],
    explanation:
      "«Erkin tebranuvchi stvol» tamoyili bo‘yicha tayanch tsevyo yoki qo‘l kafti ostida bo‘lishi kerak.",
  },
  {
    id: "combat-otish-22",
    combatBranch: "otish",
    difficulty: "standard",
    principle: "Otish · Qurolni tozalash va otishga tayyorlash",
    q: "Avtomatni saqlashdan keyin otishga tayyorlashda stvol kanali va patronxonani quruq artib tashlash nima uchun majburiy?",
    options: [
      "Ortiqcha moy yonib tutun beradi va stvoldagi moy birinchi o‘qning bosimi hamda aniqligini buzadi",
      "Quruq stvol ichida o‘q ishqalanish kuchi oshib, boshlang‘ich tezlik 15 foizga ko‘tariladi",
      "Moy qoldig‘i gaz porshenini harakatdan to‘liq to‘xtatib, zatvor ramkasini qisib qo‘yadi",
      "Stvol ichida moy bo‘lmasa porox gazlari metallni zangdan avtomatik himoyalash qatlami yaratadi",
    ],
    rationales: [
      "Stvol va patronxonadagi moy otilganda tutun parda hosil qiladi, shuningdek birinchi «moyli o‘q» («cold bore») kuchli chetga og‘adi.",
      "Aksincha, moylanmagan toza stvol standart jadval tezligini beradi.",
      "Moy qisib qo‘ymaydi, balki kuyindi bilan aralashib tez ifloslanishga sabab bo‘ladi.",
      "Porox gazlari korroziya chaqiradi, shuning uchun otishdan keyin albatta tozalanib qayta moylanadi.",
    ],
    explanation:
      "Otishdan oldin stvol va patronxona quruq bo‘ladi; otishdan keyin esa darhol tozalanib, himoya moyi surtiladi.",
  },
  {
    id: "combat-otish-23",
    combatBranch: "otish",
    difficulty: "standard",
    principle: "Otish · Taktik va shoshilinch magazin almashtirish",
    q: "«Taktik» (pauzadagi) magazin almashtirish bilan «Shoshilinch» (jangdagi) magazin almashtirish o‘rtasidagi asosiy farq nimada?",
    options: [
      "Taktik almashtirishda yarim bo‘sh magazin saqlab qolinadi; shoshilinchda esa bo‘sh magazin tashlanib tez ulanadi",
      "Taktik almashtirish tikka turgan holatda, shoshilinch esa yotib otish okopida tana burilganda bajariladi",
      "Shoshilinch almashtirishda patronxonadagi oxirgi o‘q qo‘l bilan chiqarilib, yangi patron qayta yuboriladi",
      "Taktik almashtirishda qurol saqlagichga qo‘yilib, keyin ikkala qo‘l yordamida eski magazin yechiladi",
    ],
    rationales: [
      "Jangdagi tanaffusda yarim to‘la magazin kelgusida kerak bo‘lishi uchun sumkaga («sbros») solinadi; o‘q tugab qolganda esa vaqt hal qiluvchi bo‘ladi.",
      "Har ikki usul ham yotib, tizzada yoki pana ortida bajariladi.",
      "Taktik almashtirishning afzalligi — patronxonada doim bitta o‘q tayyor qolishidadir.",
      "Saqlagichga qo‘yish emas, sektor nazoratini uzmasdan almashtirish muhim.",
    ],
    explanation:
      "Bo‘linmada har bir jangchi yarim bo‘sh va bo‘sh magazinlarni sumkada alohida joylashtirishi kerak.",
  },
  {
    id: "combat-otish-24",
    combatBranch: "otish",
    difficulty: "standard",
    principle: "Otish · Tungi otish sektorini cheklagichlar",
    q: "Tungi mudofaa pozitsiyasida pulemyot va avtomatlar uchun qoziqlar bilan otish sektorini mexanik cheklashdan asosiy maqsad nima?",
    options: [
      "Qorong‘ilikda asosiy yo‘nalishni aniq ushlab turish va qo‘shni pozitsiyalarga o‘q ochib qo‘ymaslik",
      "Uzoq navbatlar uzilganda qurol stvolining qizishini pasaytirib, rikoshet tebranishini so‘ndirish",
      "O‘q-dori sarfini oshirib, dushman razvedkasini asosiy bo‘linma kuchidan chalg‘itib turish",
      "Zaxira pozitsiyaga ko‘chishni kechiktirib, bitta nuqtadan uzluksiz aylana o‘t ochishni saqlash",
    ],
    rationales: [
      "Cheklagich qoziqlar yoki xoda tunda ko‘rish bo‘lmaganda ham stvolni belgilangan yo‘nalish va balandlikda tutib turadi.",
      "Cheklagichlar stvolni sovitmaydi.",
      "Maqsad — xavfsizlik va aniq yo‘naltirilgan o‘t ochish.",
      "Zaxira pozitsiya har doim saqlab qolinadi.",
    ],
    explanation:
      "Kunduzi belgilab qo‘yilgan cheklagichlar tunda va tutun ichida ko‘r-ko‘rona emas, aniq sektor bo‘ylab otishni ta’minlaydi.",
  },
  {
    id: "combat-otish-25",
    combatBranch: "otish",
    difficulty: "standard",
    principle: "Otish · RPK-74 va AK-74 konstruktiv farqi",
    q: "5,45 mm Kalashnikov qo‘l pulemyoti (RPK-74) oddiy AK-74 avtomatidan qaysi konstruktiv xususiyati bilan ko‘proq ajralib turadi?",
    options: [
      "Uzaytirilgan qalin stvoli, buklanadigan soshkalari va 45 patronli kattalashtirilgan magazini bilan",
      "Tez yechiladigan suv sovutish g‘ilofi va 250 patronli metall lentali oziqlanish qutisi bilan",
      "7,62×54R kalibrli kuchaytirilgan patroni va kunduzgi-tungi PSO-1 optik nishonlagichi bilan",
      "Avtomatik otish rejimi olib tashlanib, yakka aniq o‘q uzish mexanizmiga moslashganligi bilan",
    ],
    rationales: [
      "Uzun va og‘ir stvol o‘qning boshlang‘ich tezligini (960 m/s) va uzoq masofada guruhlanish aniqligini oshiradi.",
      "RPK-74 havo bilan soviydi va quti magazinlardan oziqlanadi (lenta PKM ga xos).",
      "RPK-74 AK-74 bilan bir xil 5,45×39 mm patrondan foydalanadi.",
      "RPK-74 uzluksiz avtomatik qo‘llab-quvvatlash o‘ti uchun yaratilgan.",
    ],
    explanation:
      "Bir xil 5,45 mm patron tufayli AK-74 va RPK-74 o‘zaro magazin almasha oladi.",
  },

  // ===================== 2. TAKTIK TAYYORGARLIK (25 ta) =====================
  {
    id: "combat-taktik-1",
    combatBranch: "taktik",
    difficulty: "standard",
    principle: "Taktik · Zamonaviy umumqo‘shin jangi asosi",
    q: "Zamonaviy umumqo‘shin jangida muvaffaqiyatga erishishning uchta uzviy asosiy elementi qaysilar?",
    options: [
      "O‘t zarbasi, tezkor manyovr va bo‘linmalarning uzluksiz hamkorligi",
      "Mudofaa xandaqlari chuqurligi, tikanli sim to‘siq va zirh qalinligi",
      "Kuchli radioshovqin pardasi, baland buyruq va zich saf kolonnalari",
      "Tashqi ob-havo prognozi, uzoq kutish pozitsiyasi va yakka harakat",
    ],
    rationales: [
      "Dushmanni o‘t bilan bostirib, manyovr orqali qanot/ortiga chiqish hamda barcha turdagi kuchlar uyg‘unligi g‘alaba keltiradi.",
      "Himoya vositalari o‘z-o‘zidan manyovrsiz g‘alaba bermaydi.",
      "Zich saf va shovqin zamonaviy razvedka va artilleriya uchun oson nishon yaratadi.",
      "Uzoq kutish va yakka harakat tashabbusni dushmanga berib qo‘yadi.",
    ],
    explanation:
      "O‘t bilan qo‘llab-quvvatlanmagan manyovr — xavfli; manyovrsiz o‘t esa — natijasiz.",
  },
  {
    id: "combat-taktik-2",
    combatBranch: "taktik",
    difficulty: "standard",
    principle: "Taktik · Motoo‘qchi bo‘limi mudofaa fronti",
    q: "Standart motoo‘qchi bo‘limi (otdeleniye) mudofaa tayanch nuqtasi front bo‘yicha odatda qanday kenglikda jihozlanadi?",
    options: [
      "100 metrgacha (qo‘shni bo‘limlar oralig‘idagi masofa 50 m gacha)",
      "400–500 metrgacha (qo‘shnilar oralig‘i 200 m gacha)",
      "15–20 metrgacha (hamma bir xandaqda yelka-yelka)",
      "800–1000 metrgacha (bir vzvod o‘rniga bitta bo‘lim)",
    ],
    rationales: [
      "100 m kenglikda bo‘lim askarlari va BMP/BTR o‘z qurollari bilan oldindagi barcha yaqinlashuv yo‘llarini zich o‘t bilan qoplay oladi.",
      "400–500 m kenglik bitta motoo‘qchi vzvodi (3 ta bo‘lim) ning mudofaa tayanch nuqtasidir.",
      "15–20 m da butun bo‘lim bitta snaryad yoki minomyot zarbasidan safdan chiqadi.",
      "1000 m kenglikda bo‘lim dushman piyodalarining yashirin kirib kelishini to‘sa olmaydi.",
    ],
    explanation:
      "Bo‘lim 100 m, vzvod 400 m gacha frontni zich va kesishma o‘t bilan mustahkam ushlab turadi.",
  },
  {
    id: "combat-taktik-3",
    combatBranch: "taktik",
    difficulty: "standard",
    principle: "Taktik · Asosiy, zaxira va soxta pozitsiyalar",
    q: "Mudofaada bo‘lim yoki pulemyot hisobi uchun asosiy pozitsiyadan tashqari nima uchun zaxira pozitsiya tayyorlanadi?",
    options: [
      "Asosiy pozitsiya fosh bo‘lganda yashirincha o‘tib, o‘t ochishni uzluksiz davom ettirish uchun",
      "Kun tartibidagi dam olish soatlarida shaxsiy qurollarni xavfsiz tozalab joylashtirish uchun",
      "Bo‘linma tarkibidagi zirhli texnikalarni ta’mirlash va moy almashtirish uchun",
      "Yaradorlarni birlamchi yig‘ib, evakuatsiya transportini kutish maydonchasi sifatida",
    ],
    rationales: [
      "Dushman aniqlangan o‘t ochish nuqtasiga darhol minomyot yoki FPV-dron yo‘naltiradi; zaxira pozitsiyaga ko‘chish hayotni saqlaydi.",
      "Dam olish blindajlarda, o‘t ochish pozitsiyasi esa jangovar vazifa uchun jihozlanadi.",
      "Ta’mirlash orqa echelon ta’minot hududida bajariladi.",
      "Yaradorlar uchun alohida tibbiy yig‘uv panasi ajratiladi.",
    ],
    explanation:
      "«Bir nuqtadan 2–3 qisqa seriya otish, so‘ng zaxiraga siljish» zamonaviy jang qoidasidir.",
  },
  {
    id: "combat-taktik-4",
    combatBranch: "taktik",
    difficulty: "advanced",
    principle: "Taktik · Pistirma (Zasada) guruhining tarkibi",
    q: "Taktik pistirma (zasada) tashkil etilganda jangovar guruh odatda qaysi uchta asosiy kichik guruhchaga taqsimlanadi?",
    options: [
      "Hujum guruhi, qanotlarni to‘suvchi ta’minot guruhi va kuzatuv guruhi",
      "Muhandis-sapyorlar guruhi, ta’minot-yuk tashish guruhi va fotokuzatuv guruhi",
      "Yakka mergan guruhi, radioshovqin qo‘yish guruhi va marsh kolonnasi guruhi",
      "Markaziy artilleriya hisobi, tibbiy evakuatsiya zvenosi va kuzatuv-qorovul zvenosi",
    ],
    rationales: [
      "Kuzatuv dushmanni aniqlaydi, hujum guruhi zarba beradi, to‘sish (ta’minlash) guruhi esa dushman zaxirasi kelishini yoki qochishini to‘sadi.",
      "Pistirmada yuk tashish va fotokuzatuv alohida jangovar bo‘linma hisoblanmaydi.",
      "Radioshovqin guruhi bo‘linma darajasidagi standart pistirma tarkibiga kirmaydi.",
      "Qanot va orqa qo‘riqlovisiz pistirma o‘zi qurshovga tushib qolishi mumkin.",
    ],
    explanation:
      "«Kill zone» (o‘t qopchig‘i) to‘liq yopilishi uchun zarba va to‘suv guruhlarining aniq muvofiqligi zarur.",
  },
  {
    id: "combat-taktik-5",
    combatBranch: "taktik",
    difficulty: "standard",
    principle: "Taktik · Marshdagi bosh qo‘riqlov (GPZ)",
    q: "Bo‘linma marsh (yurish) tartibida harakatlanayotganda oldinga chiqariladigan Bosh yurish qo‘riqlovi (GPZ) ning vazifasi nima?",
    options: [
      "Kutilmagan pistirma oldini olish, yo‘lni razvedka qilish va dushman qo‘riqlovini surish",
      "Asosiy kolonna ortidan kelib, texnik nosozlik tufayli to‘xtagan mashinalarni tortish",
      "Marsh davomida kolonna tezligini o‘lchab, chorraha va yo‘l belgilarini tartibga solish",
      "To‘xtash hududida dam olish chodirlarini tikish va dalada oziq-ovqat tayyorlash",
    ],
    rationales: [
      "GPZ asosiy kuchlardan bir necha kilometr oldinda yurib, ko‘priklar, dovonlar va xavfli hududlarni tekshiradi.",
      "Orqadagi texnikalar bilan texnik yordam va orqa qo‘riqlov (TPZ) shug‘ullanadi.",
      "Yo‘l harakati nazorati komendantlik xizmati vazifasidir.",
      "GPZ sof jangovar razvedka va qo‘riqlov elementidir.",
    ],
    explanation:
      "Qo‘riqlovchi element asosiy kolonnaga jangovar safga yoyilish uchun vaqt va joy yutib beradi.",
  },
  {
    id: "combat-taktik-6",
    combatBranch: "taktik",
    difficulty: "advanced",
    principle: "Taktik · Shahar jangida burchak tekshirish («Slicing the pie»)",
    q: "Bino tashqarisida yoki yo‘lakda yopiq burchak ortini tekshirishda «Pirog kesish» («Slicing the pie») usulining mohiyati nima?",
    options: [
      "Burchakdan uzoqroqda yarim doira bo‘ylab qadamlab siljib xona sektorini tor bo‘laklarda tekshirish",
      "Boshni devor chetidan keskin chiqarib, bir soniyada xonani ko‘rib darhol orqaga qaytarib olish",
      "Burchak devoriga yopishib turib, avtomat stvolini oldinga chiqarib ko‘r-ko‘rona o‘t ochib qo‘yish",
      "Eshik ostonasida to‘xtab, barcha guruh a’zolari birga yig‘ilib ichkariga sekin kirishini kutish",
    ],
    rationales: [
      "Burchakdan uzoqroqda sektor bo‘ylab sekin ochilish askarga dushmanning ma’lum bir burchagini ko‘rish va o‘z tanasini minimal ochish imkonini beradi.",
      "Boshni bir xil balandlikdan keskin chiqarish ichkaridagi kutib turgan o‘qchi uchun qulay nishondir.",
      "Stvolni chiqarish o‘z joylashuvini fosh qiladi va nishonsiz otish samarasiz.",
      "Eshik og‘zida to‘planish («Fatal funnel» da turib qolish) katta talafot keltiradi.",
    ],
    explanation:
      "Burchakdan qancha uzoqroq tursangiz, dushmandan oldinroq uni ko‘rish geometrik ustunligiga ega bo‘lasiz.",
  },
  {
    id: "combat-taktik-7",
    combatBranch: "taktik",
    difficulty: "advanced",
    principle: "Taktik · «Fatal funnel» (Xavfli ostonadan chiqish)",
    q: "Xonaga eshik yoki devor teshigidan kirishda «Fatal funnel» (halokatli voronka) tushunchasi nimani bildiradi?",
    options: [
      "Eshik/teshik ostonasi — ichkaridagi o‘t ochish chizig‘i jamlangan xavfli tor hudud",
      "Xona markazidagi asosiy tayanch ustun — ikkala guruh panalanib turadigan joy",
      "Deraza romining pastki qismi — bino tashqarisidan ichkarini kuzatish nuqtasi",
      "Bino tomiga chiqadigan zinapoyaning birinchi va oxirgi keng maydonchasi",
    ],
    rationales: [
      "Eshik ochilishi bilan xonaning ichkarisidagi himoyachi aynan shu tor o‘tish chizig‘iga o‘t ochadi; kiruvchi askarlar tezda burchaklarga tarqalishi shart.",
      "Xona markazida ustun bo‘lmasligi mumkin, asosiy xavf aynan kirish eshigi chizig‘idir.",
      "Deraza ham tashqi «funnel», lekin eshik CQB kirishining bosh xavf nuqtasidir.",
      "Zina maydonchasi alohida vertikal o‘tish nuqtasidir.",
    ],
    explanation:
      "Eshik ostonasida to‘xtab qolgan ikkinchi va uchinchi askarlar o‘q chizig‘ida qolib ketadilar — zudlik bilan ichkariga o‘tish zarur.",
  },
  {
    id: "combat-taktik-8",
    combatBranch: "taktik",
    difficulty: "standard",
    principle: "Taktik · Juftlikda «Perekat» (Bostirish va siljish)",
    q: "Ochiq hududni o‘t ostida kesib o‘tishda juftlik yoki guruhning «Perekat» (Fire and Movement) taktikasi qanday ishlaydi?",
    options: [
      "Biri aniq o‘t bilan dushmanni bosib turganda, ikkinchisi 3–5 s yugurib keyingi panaga o‘tadi",
      "Ikkala askar ham qurolni yelkaga osib, bir vaqtning o‘zida 100 m masofaga tez yuguradi",
      "Juftlik o‘t ochmasdan bir xil chiziqda qadamlab, qo‘shni guruh yaqinlashishini kutadi",
      "O‘q-dori tugaguncha bir joyda yotib, pauzada ikkalasi birgalikda o‘rnidan turib siljiydi",
    ],
    rationales: [
      "Bostiruvchi o‘t dushmanning bosh ko‘tarib mo‘ljalga olishiga yo‘l qo‘ymaydi, 3–5 soniyalik sakrash esa uning reaktsiya vaqtidan qisqa.",
      "O‘t qo‘llab-quvvatlovisiz yugurish ochiq nishonga aylanish demakdir.",
      "Dushman o‘ti ostida sekin qadamlab yurish o‘ta xavflidir.",
      "Bir joyda uzoq qolish dushmanning aylanib chiqishiga va minomyot/dron chaqirishiga sharoit yaratadi.",
    ],
    explanation:
      "«Men siljiyman — sen bosib tur!» printsipi jang maydonida harakatlanishning universal qoidasidir.",
  },
  {
    id: "combat-taktik-9",
    combatBranch: "taktik",
    difficulty: "standard",
    principle: "Taktik · Artilleriya/minomyot zarbasida harakat",
    q: "Marsh yoki ochiq maydonda to‘satdan dushman artilleriyasi yoki minomyot o‘ti boshlanganda, eng xavfsiz birinchi reaksiya qaysi?",
    options: [
      "Zudlik bilan yerga yopishib yotish, boshni himoyalash va pauzada eng yaqin chuqurga siljish",
      "Tik turgan holda yig‘ilib, eng yaqin bino tomon kamida 200 metr masofaga tez yugurish",
      "Zirhsiz mashina kuzovidan tushmasdan, bir joyda bitta qatorda zich yig‘ilib o‘tirish",
      "Daraxt shoxlari tagida tik turib, snaryad qayerdan kelayotganini durbinda izlab ko‘rish",
    ],
    rationales: [
      "Snaryad parchalari yerdan yuqoriga konussimon burchak ostida uchadi; yerga yopishib yotish tananing zararlanish maydonini 5–6 barobar kamaytiradi.",
      "Tik holatda parchalarga duchor bo‘lish ehtimoli eng yuqori.",
      "Zirhsiz yuk mashinasida qolish xavfli; piyoda esa tarqalib panalanadi.",
      "Daraxt tepasiga tekkan snaryad yuqoridan yomg‘irdek parcha sochadi.",
    ],
    explanation:
      "Yotish → quloqlarni va bo‘yinni himoyalash → portlash pauzasida chuqurroq panaga o‘tish hayotni saqlaydi.",
  },
  {
    id: "combat-taktik-10",
    combatBranch: "taktik",
    difficulty: "advanced",
    principle: "Taktik · «Kontakt!» signali va 3 soniya qoidasi",
    q: "Patrul harakatida to‘satdan o‘ng tomondan dushman o‘t ochsa («Kontakt o‘ngda!»), askarlarning dastlabki 3 soniyadagi harakati qanday bo‘ladi?",
    options: [
      "Darhol javob o‘ti ochish, eng yaqin panaga tushish va qisqa baland ovozda yo‘nalishni aytish",
      "Javob o‘ti ochmasdan orqaga burilib 150 m yugurish va eski to‘planish nuqtasini izlash",
      "O‘t ochmasdan bir joyda qotib turib, komandirning yozma jangovar buyrug‘ini kutib o‘tirish",
      "Qurolni yelka kamariga osib, radiostansiya orqali shtabga uzun vaziyat hisoboti berish",
    ],
    rationales: [
      "Javob o‘ti o‘t tashabbusini («Fire superiority») qo‘lga olish uchun zarur; shu bilan birga jangchi panalanib masofa/yo‘nalishni ma’lum qiladi.",
      "Javob o‘tisiz orqa o‘girib yugurish pistirmadagi dushmanga erkin nishon yaratadi.",
      "Ochiq joyda kutib turish bir zumda talafotga olib keladi.",
      "Avval o‘t bilan dushmanni bosib, panaga o‘tgandan keyin qisqa aloqa beriladi.",
    ],
    explanation:
      "RTR (Return fire — Take cover — Report) refleksi pistirmadan omon chiqishning jahon standartidir.",
  },
  {
    id: "combat-taktik-11",
    combatBranch: "taktik",
    difficulty: "standard",
    principle: "Taktik · Texnikadan piyodalanish (Speshivaniye)",
    q: "Hujumda zirhli transportyor (BMP/BTR) dan piyoda bo‘limining tushish (speshivaniye) chizig‘i qayerda tanlanadi?",
    options: [
      "Tankka qarshi yaqin o‘tdan pana joyda — oldingi chiziqdan 200–400 m uzoqdagi relyef burmasida",
      "To‘g‘ridan-to‘g‘ri dushmanning birinchi xandaqi ustiga chiqib texnika to‘liq to‘xtagan nuqtada",
      "Hujum boshlanish chizig‘idan 800–1000 m orqadagi boshlang‘ich yig‘ilish punktida",
      "Dushman pozitsiyasidan 50–70 m naridagi ochiq maydon bo‘ylab harakat chizig‘ida",
    ],
    rationales: [
      "Relyef burmasi ortida tushish texnikani granatomyot zarbasidan va askarlarni tushish lahzadagi zich o‘qdan asraydi.",
      "Zirhli texnika piyodalar himoyasisiz xandaqqa yaqinlashsa granatomyot nishoniga aylanadi.",
      "800–1000 m masofadan piyoda yurish hujum sur’atini pasaytiradi va askarlarni qo‘shimcha charchatadi.",
      "50–70 m masofada ochiq maydonda tushayotgan bo‘linma darhol o‘qqa tutiladi.",
    ],
    explanation:
      "Piyodalanishdan keyin askarlar zudlik bilan jangovar chiziqqa yoyilib, texnika bilan birgalikda hujumga o‘tadi.",
  },
  {
    id: "combat-taktik-12",
    combatBranch: "taktik",
    difficulty: "standard",
    principle: "Taktik · Yashirin kuzatuv posti (Sekret)",
    q: "Tungi yoki tuman sharoitida mudofaa oldiga qo‘yiladigan maxfiy kuzatuv posti («Sekret») odatda nima uchun bo‘lim/vzvod pozitsiyasidan oldinda joylashadi?",
    options: [
      "Dushman yaqinlashishini erta aniqlab, shovqinsiz ogohlantirish va bo‘linmani tayyorlash uchun",
      "Yakka o‘zi dushmanning asosiy zirhli kolonnasi bilan uzoq muddatli ochiq jang olib borish uchun",
      "Bo‘limning orqa ta’minot yo‘llarini tartibga solish va qo‘shimcha o‘q-dori tarqatish uchun",
      "Tungi vaqtda yorug‘lik signali yoqib asosiy kuchni chalg‘ituvchi soxta mayoq bo‘lish uchun",
    ],
    rationales: [
      "2–3 kishilik sekret dushman yaqinlashishi ehtimoli yuqori bo‘lgan ko‘rinmas yo‘laklarni eshitib-kuzatib boradi.",
      "Sekret ochiq jangga kirmaydi, u signal berib asosiy mudofaaga chekinadi.",
      "Orqa ta’minot nazorati ichki postlar vazifasidir.",
      "Sekret mutlaq maxfiylik va jimjitlikda ishlaydi.",
    ],
    explanation:
      "Sekret tarkibi parol, qaytish yo‘lagi va sokin aloqa (shnur, radiochaqiruv) bilan aniq ta’minlanadi.",
  },
  {
    id: "combat-taktik-13",
    combatBranch: "taktik",
    difficulty: "advanced",
    principle: "Taktik · «O‘lik hudud» (Mertvoye prostranstvo) tahlili",
    q: "Relyefdagi «o‘lik hudud» (ko‘rinmas va o‘q yetmaydigan zona) hujumchi va mudofaachi uchun qanday taktik ma’noga ega?",
    options: [
      "Hujumchi unda yashirin to‘planadi, mudofaachi esa uni minomyot, granata va mina bilan yopadi",
      "Mudofaachi o‘lik hududni xavfsiz zona deb bilib, u tomonga qo‘shimcha kuzatuvchi qo‘ymaydi",
      "Hujumchi o‘lik hududga kirmaslik uchun baland tepalik qirrasidagi ochiq yo‘ldan yurib boradi",
      "O‘lik hudud ichida kompas ignasi og‘ib ketadi va VHF radioaloqa signali to‘liq uziladi",
    ],
    rationales: [
      "To‘g‘ri trayektoriyali avtomat/pulemyot o‘qi chuqurlik tubiga tegmaydi; shuning uchun hujumchi u yerga kiradi, mudofaachi esa minomyot va to‘siq bilan yopadi.",
      "Kuzatuvsiz qoldirilgan o‘lik hudud dushmanning kutilmagan yorib kirish yo‘liga aylanadi.",
      "Tepalik qirrasi osmon fonida askar siluetini aniq ko‘rsatib qo‘yadi.",
      "O‘lik hudud — yassi o‘q ochish chizig‘iga nisbatan balistik-vizual tushuncha.",
    ],
    explanation:
      "Mudofaaning mustahkamligi aynan o‘lik hududlarni qanday yopish (AGS-17, minomyot, mina) bilan o‘lchanadi.",
  },
  {
    id: "combat-taktik-14",
    combatBranch: "taktik",
    difficulty: "advanced",
    principle: "Taktik · Shaharda zirhli texnika va piyoda hamkorligi",
    q: "Shahar jangida tank va BMP lar nima uchun piyodalar hamrohligisiz tor ko‘chalarga yakka holda kiritilmaydi?",
    options: [
      "Texnika yuqori qavat va yerto‘lalarni ko‘ra olmaydi; piyodalar uni granatomyot va dronlardan qoplaydi",
      "Shahar asfalt qoplamasi og‘ir zirhli mashinalar og‘irligini ko‘tara olmay cho‘kib ketgani uchun",
      "Tor ko‘cha ichida texnikaning asosiy to‘pi burilib harakatlanishiga mexanik kuch yetmagani uchun",
      "Piyoda askarlar texnikaga yo‘l ko‘rsatuvchi svetofor chirog‘i o‘rnida oldinda yurishi shartligi uchun",
    ],
    rationales: [
      "Tank minorasining ko‘tarilish burchagi cheklangan va yaqin «ko‘r» zonalari katta; ko‘p qavatli uylardan zaif tom qismi oson nishonga olinadi.",
      "Ko‘cha qoplamasi asosiy to‘siq emas, asosiy xavf yaqin masofadagi RPG hujumidir.",
      "To‘p va pulemyotlar ishlaydi, biroq kuzatuv burchagi tor.",
      "Piyodalar dushman o‘t ochuvchilarini yo‘q qilish vazifasini bajaradi.",
    ],
    explanation:
      "Tank piyodalarning og‘ir qalqoni va «devor teshuvchi»si, piyodalar esa tankning «ko‘zi va himoyachisi»dir.",
  },
  {
    id: "combat-taktik-15",
    combatBranch: "taktik",
    difficulty: "professor",
    principle: "Taktik · Teskari nishablik (Obratniy skat) mudofaasi",
    q: "Tog‘li yoki tepalikli joyda mudofaani cho‘qqining dushmanga qaragan tomonida emas, balki teskari nishabligida (orqa yonbag‘rida) qurish qanday ustunlik beradi?",
    options: [
      "To‘g‘ri nishon o‘tidan panalanib, cho‘qqidan oshib tushayotgan dushmanni yaqindan kutib olish",
      "Dushman qo‘shinlarini 5 kilometr uzoqdan ko‘rib, uzoq masofadan birinchi bo‘lib o‘t ochish",
      "Kuzatuv punktlarini cho‘qqi ortiga tushirib, oldingi hudud nazoratini butunlay qisqartirish",
      "Teskari yonbag‘irda okop qazishga hojat qolmagani sababli mudofaa chizig‘ini tez tashlash",
    ],
    rationales: [
      "Tepalik tizmasi dushman kuzatuvchilari va tank to‘plarining to‘g‘ri zarbasini to‘sadi; cho‘qqida yengil kuzatuvchi qoladi.",
      "Uzoq masofali kuzatuv oldingi yonbag‘ir xususiyati, ammo u artilleriya ostida zaifdir.",
      "Kuzatuvchilar doimo tepalik qirrasidan oldinga joylashtiriladi.",
      "Okop va tayanch pozitsiyalar teskari nishablikda ham albatta qaziladi.",
    ],
    explanation:
      "Teskari nishablik mudofaasi dushmanning uzoq o‘t ustunligini yo‘qqa chiqarib, yaqin jangda kutilmagan zarba beradi.",
  },
  {
    id: "combat-taktik-16",
    combatBranch: "taktik",
    difficulty: "advanced",
    principle: "Taktik · Tartibli chekinish (Otxod) qoidasi",
    q: "Dushman bilan jangovar aloqani uzib tartibli chekinayotganda («Break contact»), bo‘linma xavfsizligi qanday ta’minlanadi?",
    options: [
      "Qisqa intensiv o‘t va tutun pardasi ostida guruhlar navbatma-navbat bir-birini qoplab chekinadi",
      "Barcha shaxsiy tarkib bir vaqtda o‘t ochishni to‘xtatib, eng tez yo‘l bilan ortga yuguradi",
      "Eng og‘ir qurol va radiostansiyalar harakatni tezlashtirish uchun pozitsiyada qoldiriladi",
      "Oldingi qator chekinayotganda orqa guruh qurollarini saqlagichga qo‘yib kutib turadi",
    ],
    rationales: [
      "«Avstraliyacha chekinish» yoki qadam-baqadam qoplanish dushmanning quvib kelishiga va orqadan o‘qqa tutishiga yo‘l qo‘ymaydi.",
      "Bir vaqtda o‘t to‘xtasa, dushman darhol ta’qibga o‘tadi.",
      "Qurol, pulemyot va aloqa vositalari birinchi navbatda olib chiqiladi.",
      "Orqa/qoplovchi guruh eng yuqori o‘t tayyorgarligida turadi.",
    ],
    explanation:
      "Tutun pardasi + qoplovchi guruh o‘ti + qisqa sakrash — xavfsiz kontakt uzish formulasidir.",
  },
  {
    id: "combat-taktik-17",
    combatBranch: "taktik",
    difficulty: "standard",
    principle: "Taktik · Tintuv va qo‘lga olish xavfsizligi",
    q: "Jang maydonida qurolini tashlagan yoki gumonlanuvchi shaxsni tekshirish vaqtida juftlik vazifalari qanday taqsimlanadi?",
    options: [
      "Bir askar masofadan qurol bilan qo‘riqlaydi, ikkinchisi o‘t chizig‘ini to‘smay tintuv o‘tkazadi",
      "Ikkala askar avtomatni yerga qo‘yib, tez bo‘lish uchun ikki tomondan baravar tintuv qiladi",
      "Tintuv qiluvchi askar qurolini gumonlanuvchining ko‘kragiga tirab bir qo‘l bilan tekshiradi",
      "Gumonlanuvchi tik turgan holatda orqa qaramasdan o‘z cho‘ntaklarini o‘zi bo‘shatib ko‘rsatadi",
    ],
    rationales: [
      "Nazoratchi («Guardian») va tintuvchi («Searcher») rollarini ajratish tintuvchining qurolidan ayrilish xavfini bartaraf etadi.",
      "Qurolni qo‘yish yoki o‘t chizig‘ini to‘sish qat’iyan taqiqlanadi.",
      "Qurolni qo‘l yetadigan masofaga yaqinlashtirish dushmanga uni tortib olish imkonini beradi.",
      "Gumonlanuvchiga o‘z cho‘ntagidan narsa chiqarishga ruxsat berish — yashirin granata yoki qurol xavfini tug‘diradi.",
    ],
    explanation:
      "Nazoratchi o‘t chizig‘ida qoladi, tintuvchi esa gumonlanuvchini qo‘l yetmas burchakda tekshiradi.",
  },
  {
    id: "combat-taktik-18",
    combatBranch: "taktik",
    difficulty: "advanced",
    principle: "Taktik · 5-bandli jangovar buyruq (OPORD)",
    q: "Komandir bo‘linmasiga vazifa qo‘yayotganda standart 5-bandli jangovar buyruqning mantiqiy ketma-ketligi qaysi?",
    options: [
      "1) Vaziyat, 2) Vazifa, 3) Ijro etish, 4) Ta’minot va tibbiyot, 5) Boshqaruv va aloqa",
      "1) Aloqa signallari, 2) Ta’minot, 3) Dam olish jadvali, 4) Dushman kuchi, 5) Saf ko‘rigi",
      "1) Shaxsiy tarkib, 2) Hujum vaqti, 3) Texnika soni, 4) Ob-havo, 5) Yakuniy hisobot",
      "1) Mudofaa chuqurligi, 2) Qurol tozalash, 3) Guvohnoma, 4) Saf tayyorgarligi, 5) O‘q hisobi",
    ],
    rationales: [
      "SMEAC (Situation, Mission, Execution, Administration/Logistics, Command/Signal) tizimi hech bir muhim detal tushib qolmasligini kafolatlaydi.",
      "Vaziyat va topshiriq tushuntirilmasdan aloqa va oziq-ovqatdan boshlash mantiqsiz.",
      "Buyruq dushman va vazifadan boshlanib, ijro va boshqaruv bilan yakunlanadi.",
      "Kundalik xizmat ishlari jangovar buyruq tuzilishiga kirmaydi.",
    ],
    explanation:
      "Tizimli 5-bandli buyruq har bir jangchiga «Nimaga, qayerga, kim bilan va qanday?» savollariga aniq javob beradi.",
  },
  {
    id: "combat-taktik-19",
    combatBranch: "taktik",
    difficulty: "standard",
    principle: "Taktik · «Friendly fire» oldini olish",
    q: "Tungi jangda yoki binolarni tozalashda o‘z bo‘linmalarining bir-birini adashib otib qo‘yishini («Friendly fire») oldini olishning asosiy chorasi qaysi?",
    options: [
      "Cheklash chiziqlari, tungi tanish belgilari va sektor siljishini darhol radio orqali aytish",
      "Qo‘shni guruhlarga o‘q otishni cheklab, oldingi markaziy zvenogagina otish ruxsatini berish",
      "Barcha guruhlarga bir xil asosiy sektor bo‘ylab parallel o‘t ochish chizig‘ini belgilab qo‘yish",
      "Radioefirni yuklamaslik uchun xonalarga kirishda qo‘shnilarga oldindan xabar bermay harakatlanish",
    ],
    rationales: [
      "Koordinatsiya chiziqlari, vizual tanish belgilari va har bir harakatni qo‘shnilarga e’lon qilish o‘zaro to‘qnashuvni bartaraf etadi.",
      "Qo‘shni guruhlarga o‘t ochishni cheklash ularni himoyasiz qoldiradi.",
      "Bir xil yo‘nalishdagi kesishuvchi o‘t cheklanmasa, harakatlanayotgan guruhlar o‘zaro o‘q chizig‘iga tushib qoladi.",
      "Aloqa va koordinatsiyasizlik o‘zaro otishmalarning bosh sababidir.",
    ],
    explanation:
      "Pozitsiya o‘zgarganda yoki bino ichiga kirganda qo‘shni guruhga «Kirayapmiz!» deb ogohlantirish qonundir.",
  },
  {
    id: "combat-taktik-20",
    combatBranch: "taktik",
    difficulty: "standard",
    principle: "Taktik · O‘rmonda otish pozitsiyasini tanlash",
    q: "O‘rmon sharoitida otish pozitsiyasini tanlaganda daraxt panasidan foydalanishning qaysi qoidasi to‘g‘ri?",
    options: [
      "Yo‘g‘on daraxtning pastki ildiz qismidan o‘ng tomondan chiqib, past siluet bilan otish",
      "Daraxtning yuqori shoxlari orasiga ko‘tarilib, yerdagi guruhlardan ajralgan holda otish",
      "Avtomat stvolini daraxt po‘stlog‘iga mahkam tirab, chap qo‘l bilan tanani quchoqlab otish",
      "Ingichka yosh daraxt orqasida tikka turib, avtomatni shoxlar tepasidan chiqarib otish",
    ],
    rationales: [
      "Yer sathida ildiz atrofida yotib yoki tizzalab turish parchalardan va o‘qlardan eng yaxshi pana beradi, o‘ng tomon esa o‘ngaqay o‘qchiga tanani kamroq ochishga imkon beradi.",
      "Daraxt tepasi panaga ega emas va tushish imkonsiz.",
      "Stvolni qattiq yog‘ochga tirash o‘qni chetga buradi.",
      "Ingichka daraxtni avtomat o‘qi bemalol teshib o‘tadi.",
    ],
    explanation:
      "O‘rmonda daraxt poyasining pastki qismi va tabiiy chuqurliklar ishonchli qalqondir.",
  },
  {
    id: "combat-taktik-21",
    combatBranch: "taktik",
    difficulty: "advanced",
    principle: "Taktik · Aholi punktidan kolonna o‘tishi",
    q: "Avtomobil va zirhli texnika kolonnasi xavfli hududdagi yo‘ldan harakatlanayotganda mashinalar orasidagi masofa nega 25–50 metr qilib belgilanadi?",
    options: [
      "Bitta pistirma yoki FPV-dron zarbasida bir necha mashina shikastlanmasligi va manyovr joyi uchun",
      "Oldindagi mashina changi orqadagi haydovchining ko‘rish burchagini yopib qo‘ymasligi uchun",
      "Yo‘l ko‘priklarining yuk ko‘tarish chegarasi oraliq masofa kamida 25 m bo‘lishini talab qilgani uchun",
      "Kolonna uzunligini kengaytirib, havo razvedkasida texnika sonini ko‘proq qilib ko‘rsatish uchun",
    ],
    rationales: [
      "Optimal oraliq har bir mashinaga mustaqil manyovr qilish, orqaga qaytish yoki o‘t zonasidan chiqish imkonini beradi.",
      "Chang omili bor, biroq asosiy sabab — o‘t va mina zarbasining tarqalishini cheklash.",
      "Ko‘prikdan o‘tishda oraliq alohida belgilanadi, marshdagi 25–50 m esa taktik tarqalishdir.",
      "Razvedkada kolonna uzunligi ko‘payishi emas, tirik kuch va texnikani saqlash muhim.",
    ],
    explanation:
      "«Qisilib qolgan kolonna — oson nishon» qoidasi marsh intizomining asosidir.",
  },
  {
    id: "combat-taktik-22",
    combatBranch: "taktik",
    difficulty: "advanced",
    principle: "Taktik · Dron (FPV / Razvedka UAV) tahdidida harakat",
    q: "Osmonda dushman razvedka yoki zarba droni (UAV) ovozi/ko‘rinishi aniqlanganda piyoda bo‘linmasining eng to‘g‘ri tezkor harakati qaysi?",
    options: [
      "«Havo!» signali bilan 10–15 m ga tarqalib, daraxt soyasi/panaga kirib harakatsiz qotish",
      "Barcha askarlar bir joyga yig‘ilib, ustiga umumiy plash-palatka yopib jim o‘tirish",
      "Ochiq yo‘l bo‘ylab qurollarni yelkalab, drondan uzoqlashish uchun tez yugurib ketish",
      "Radiostansiya orqali uzun muhokama olib borib, komandir kelishini kutib joyida qolish",
    ],
    rationales: [
      "Tarqalish bitta o‘q-doridan ko‘p talafot bo‘lishini to‘sadi, zich soyali pana ostida qotish esa dron kamerasi harakatni payqamasligini ta’minlaydi.",
      "Bir joyga yig‘ilish FPV-dron uchun ideal nishon yaratadi.",
      "FPV-dron soatiga 100+ km tezlikda uchadi — ochiqda undan yugurib qochib bo‘lmaydi.",
      "Soniyalar ichida pana topish va tarqalish hal qiluvchi ahamiyatga ega.",
    ],
    explanation:
      "Tarqalish + tepadan yopiq pana + harakatsizlik (yoki tayinlangan o‘qchilar bilan urish) — dronlarga qarshi bosh himoya.",
  },
  {
    id: "combat-taktik-23",
    combatBranch: "taktik",
    difficulty: "standard",
    principle: "Taktik · Radiosukunat va vizual ishoralar",
    q: "Dushmanga yaqinlashishda to‘liq radiosukunat rejimi e’lon qilinganda bo‘linma boshqaruvi qaysi vositalarga o‘tkaziladi?",
    options: [
      "Kelishilgan qo‘l ishoralari, qurol harakati, yengil taqillatish va sokin vizual signallarga",
      "Ovoz kuchaytirgich rupor, hushtak va qisqa masofali ochiq baland ovozli komandalarga",
      "Ochiq mobil telefon qo‘ng‘iroqlari va internet messenjer guruhlaridagi matn xabarlarga",
      "Boshqaruvni vaqtincha to‘xtatib, har bir jangchi o‘z rejasiga ko‘ra mustaqil yurishiga",
    ],
    rationales: [
      "Qo‘l ishoralari («To‘xta», «Dushman», «Tizil», «Tarqal») dushman radioelektron razvedkasi (RER) va qulog‘iga sezdirmay boshqarish imkonini beradi.",
      "Hushtak va baland ovoz guruhni yuzlab metrdan fosh qiladi.",
      "Oddiy uyali aloqa baza stansiyalari orqali darhol aniqlanadi va radioelektron nishonga aylanadi.",
      "Boshqaruvisiz guruh jangovar yaxlitligini yo‘qotadi.",
    ],
    explanation:
      "Har bir jangchi va komandir 15 dan ortiq standart taktik qo‘l ishoralarini so‘zsiz tushunishi shart.",
  },
  {
    id: "combat-taktik-24",
    combatBranch: "taktik",
    difficulty: "advanced",
    principle: "Taktik · Tankka qarshi mudofaa uyg‘unligi",
    q: "Zirhli texnikaga qarshi RPG-7 yoki ATGM hisobi ishlayotganda avtomatchilar va pulemyotchilarning asosiy vazifasi nima?",
    options: [
      "Dushman piyodalarini texnikadan uzib bosib turish va granatomyotchi qanotlarini himoyalash",
      "Avtomat o‘qi bilan tankning oldingi qalin zirhini nishonga olib teshib o‘tishga urinish",
      "O‘t ochishni to‘xtatib, granatomyotchi ortida yig‘ilib nishon natijasini kuzatib turish",
      "Granatomyotchi o‘q uzayotgan paytda uning orqa reaktiv sektori ichida himoya devori bo‘lish",
    ],
    rationales: [
      "Tank har doim piyoda himoyasi bilan yuradi; pulemyotchilar dushman piyodalarini bosmasa, ular granatomyotchini nishonga oladi.",
      "5,45 mm o‘q tank zirhini teshmaydi — u optika, antenna va piyodaga qarshi samarali.",
      "Piyoda ko‘magisiz granatomyotchi tezda aniqlanadi.",
      "RPG orqasidagi 20–30 m sektor o‘ta xavfli bo‘lib, u yerda turish o‘limga olib keladi.",
    ],
    explanation:
      "Tankka qarshi kurashda pulemyotchi piyodani to‘xtatadi, granatomyotchi esa zirhli texnikani ishdan chiqaradi.",
  },
  {
    id: "combat-taktik-25",
    combatBranch: "taktik",
    difficulty: "standard",
    principle: "Taktik · Tayanch obyektini (ko‘prik/chorraha) egallash",
    q: "Hujum guruhi strategik chorraha yoki kichik ko‘prikni egallagandan keyingi birinchi navbatdagi harakati nima bo‘lishi kerak?",
    options: [
      "360° aylana mudofaa sektorlarini bo‘lish, qarshi hujum yo‘llariga pulemyot va to‘siq qo‘yish",
      "Chorraha markazida to‘planib, o‘q-dorini sanash va uzoq muddatli dam olishga o‘tish",
      "Ko‘prikning o‘zini egallab, qarshi qirg‘oqqa kuzatuvchi va qo‘riqlov chiqarmasdan qolish",
      "Aloqa o‘rnatmasdan va sektor belgilamasdan barcha bo‘linmani zudlik bilan ortga qaytarish",
    ],
    rationales: [
      "«Consolidation and Reorganization» bosqichida egallangan obyektni qarshi hujumdan ushlab qolish birinchi vazifadir.",
      "Egallangan nuqtada bo‘shashish qarshi zarba vaqtida uni qaytarib berishga olib keladi.",
      "Ko‘prikning narigi qirg‘og‘ida tayanch nuqta (platsdarm) yaratilmasa, ko‘prik o‘q ostida qoladi.",
      "Avval sektorlar yopiladi, keyin o‘q-dori va yaradorlar holati komandirga ma’lum qilinadi.",
    ],
    explanation:
      "Obyektni egallash — yarim ish; uni qayta tashkil etilib mahkam ushlab qolish g‘alabani mustahkamlaydi.",
  },

  // ===================== 3. MUHANDIS TAYYORGARLIGI (25 ta) =====================
  {
    id: "combat-muhandis-1",
    combatBranch: "muhandis",
    difficulty: "standard",
    principle: "Muhandis · Brustver (Okop old ko‘tarmasi) o‘lchami",
    q: "Tik turib otish okopini jihozlashda qazilgan tuproqdan hosil qilinadigan brustverning optimal balandligi va vazifasi qanday?",
    options: [
      "Balandligi 30–50 sm va qalinligi kamida 1 m bo‘lib, o‘q va parchalardan himoya hamda niqob beradi",
      "Balandligi 120–150 sm bo‘lib, chuqur okop qazimasdan tik himoya devori vazifasini bajaradi",
      "Tuproq tepaga uyulmasdan, qazilgan joydan 15–20 m orqaga olib tashlab tarqatiladi",
      "Balandligi 10 sm dan oshmasligi kerak, aks holda avtomat stvoli nishonga chiqmay qoladi",
    ],
    rationales: [
      "30–50 sm brustver bosh va yelkalar himoyasini kuchaytiradi, qalinligi esa 5,45/7,62 mm o‘qlarni ishonchli to‘xtatadi.",
      "120–150 sm lik baland tuproq uyumi uzoqdan juda yaqqol ko‘rinuvchi nishonga aylanadi.",
      "Tuproqdan foydalanmaslik himoya qalinligini kamaytiradi va okop qazish mehnatini oshiradi.",
      "10 sm brustver askar boshini yetarlicha himoya qila olmaydi.",
    ],
    explanation:
      "Brustver chetlari silliq yoyilib, usti chim yoki mahalliy o‘t-o‘lan bilan maskirovka qilinadi.",
  },
  {
    id: "combat-muhandis-2",
    combatBranch: "muhandis",
    difficulty: "advanced",
    principle: "Muhandis · Transheya (Aloqa xandaqi) siniq shakli",
    q: "Mudofaa chizig‘idagi transheya va aloqa yo‘llari nima uchun to‘g‘ri chiziq bo‘ylab emas, balki «zig-zag» (siniq chiziq / faslar) shaklida qaziladi?",
    options: [
      "Bo‘ylama o‘t va portlash to‘lqini o‘tib ketmasligi hamda parcha tarqalishini cheklash uchun",
      "Qazish paytida askarlar yo‘nalishni o‘zgartirib, navbat bilan dam olib ishlashlari uchun",
      "Yomg‘ir va erigan qor suvlari xandaq ichida to‘planmay, yerga tezroq shimilib ketishi uchun",
      "Dushman havo razvedkasida xandaqning umumiy uzunligi qisqaroq bo‘lib ko‘rinishi uchun",
    ],
    rationales: [
      "Har 10–15 metrda yo‘nalish o‘zgarishi transheyaga tushgan bitta snaryad yoki kirgan dushman o‘qining barcha himoyachilarni zararlamasligini ta’minlaydi.",
      "Siniq shakl qazish hajmini kamaytirmaydi, balki himoya samaradorligini oshiradi.",
      "Suv chiqarish uchun tubiga qiyalik va suv yig‘uvchi chuqurchalar (vodostok) qilinadi.",
      "Siniq chiziq uzunligi aslida to‘g‘ri chiziqdan uzunroq bo‘ladi.",
    ],
    explanation:
      "Transheyadagi har bir burilish — portlash zarbasi va rikoshetni to‘xtatuvchi tabiiy tuproq to‘sig‘idir.",
  },
  {
    id: "combat-muhandis-3",
    combatBranch: "muhandis",
    difficulty: "advanced",
    principle: "Muhandis · Blindaj tom qoplamasi qalinligi",
    q: "Bo‘linma shaxsiy tarkibi uchun quriladigan oddiy dala blindaji (yopiq panagoh) tomining tuproq himoya qatlami parchalardan saqlash uchun kamida necha sm bo‘lishi kerak?",
    options: [
      "Kamida 60–80 sm zichlangan tuproq (yog‘och to‘sinlar va gidroizolyatsiya qatlami bilan)",
      "Kamida 10–15 sm yumshoq tuproq (ustiga yupqa niqoblovchi plyonka yopilgan holda)",
      "Kamida 20–25 sm quruq qum (yog‘och to‘sinsiz, zich shox-shabbalar ustiga sepilgan)",
      "Kamida 300 sm qalinlikdagi temir-beton plita qoplamasi (barcha dala blindajlarida)",
    ],
    rationales: [
      "2 qator yog‘och to‘sin (nakat) ustidan 60–80 sm tuproq qatlami 82–120 mm minomyot parchalari va kichik dron zaryadlaridan ishonchli himoya beradi.",
      "10–15 sm tuproqni hatto oddiy granata parchasi ham teshib o‘tadi.",
      "20–25 sm qum va shoxlar og‘ir minomyot zarbasiga bardosh bera olmaydi.",
      "3 metrli temir-beton dala sharoitida oddiy blindaj uchun emas, chuqur bunkerlar uchundir.",
    ],
    explanation:
      "To‘sinlar orasiga gidroizolyatsiya (polietilen/ruberoid) qo‘yish blindajni yomg‘irdan quruq saqlaydi.",
  },
  {
    id: "combat-muhandis-4",
    combatBranch: "muhandis",
    difficulty: "standard",
    principle: "Muhandis · Tankka qarshi TM-62 minasi xususiyati",
    q: "Tankka qarshi fugasli TM-62M minasi qanday bosim ostida ishga tushadi va piyoda askarga nisbatan qanday xususiyatga ega?",
    options: [
      "150–550 kg bosimda ishlaydi; oddiy piyoda askar vazni ostida qo‘shimcha tuzoq bo‘lmasa portlamaydi",
      "5–10 kg bosimda ishlaydi; oddiy piyoda askar oyog‘ini bosishi bilan darhol portlab ketadi",
      "Metall korpusni 2 metr uzoqlikdan sezib, magnit maydon orqali masofadan ishga tushadi",
      "1500 kg dan ortiq og‘irlikdagina ishlaydi va yengil zirhli BTR ostida ishga tushmaydi",
    ],
    rationales: [
      "Bosim sensori faqat og‘ir texnika g‘ildiragi yoki gusenitsasi (150–550 kg) bosgandagina zanjirni ulaydi.",
      "5–10 kg piyodaga qarshi PMN kabi minalarning ishga tushish bosimidir.",
      "TM-62M bosim bilan ishlaydi (magnit ta’sirli variantlari — TM-62P/MVN bo‘lsa-da, standart MVCh-62 bosimlidir).",
      "BTR va zirhli avtomobillar g‘ildirak bosimi 1500–2500 kg atrofida bo‘lib, minani bemalol ishga tushiradi.",
    ],
    explanation:
      "Biroq dushman tankka qarshi mina ostiga qo‘shimcha «surpriz» (chiqarishga qarshi tuzoq) qo‘yishi mumkinligi sababli unga qo‘l tegizish taqiqlanadi.",
  },
  {
    id: "combat-muhandis-5",
    combatBranch: "muhandis",
    difficulty: "advanced",
    principle: "Muhandis · PMN vs OZM-72 piyodaga qarshi minalari",
    q: "Piyodaga qarshi OZM-72 minasi oddiy fugasli PMN minasidan qaysi harakat tamoyili bilan keskin farq qiladi?",
    options: [
      "OZM-72 yerdan ~0,6–0,9 m ga sakrab chiqib havoda portlaydi va yuzlab parchalarni sochadi",
      "OZM-72 asosan suv ostida ishlatilib, kemalarga qarshi qirg‘oq zonasiga o‘rnatib qo‘yiladi",
      "PMN minasi 1,5–2,0 m balandlikka sakraydi, OZM-72 esa yerda kuchli tovush va tutun chiqaradi",
      "OZM-72 plastik korpusli bo‘lib, metall parchalarisiz kimyoviy kapsul yordamida portlaydi",
    ],
    rationales: [
      "OZM-72 «sakrovchi mina» bo‘lib, tortish simiga tegilganda chiqaruvchi zaryad uni bel balandligiga otib, ~25–30 m radiusda o‘q parchalarini sochadi.",
      "Bu quruqlikdagi piyodalarga qarshi aylana zarar beruvchi minadir.",
      "PMN fugasli mina bo‘lib, bevosita bosilgan joyda pastdan ta’sir qiladi.",
      "OZM-72 po‘lat korpusli va tayyor o‘q elementli metall minadir.",
    ],
    explanation:
      "Sakrovchi minalar o‘t-o‘lan va butazor ichida simli cho‘zilma («rastyajka») orqali o‘rnatiladi.",
  },
  {
    id: "combat-muhandis-6",
    combatBranch: "muhandis",
    difficulty: "standard",
    principle: "Muhandis · Cho‘zilma simni (Rastyajka) ko‘rganda harakat",
    q: "Marsh yoki bino tekshiruvida yo‘l bo‘ylab tortilgan shubhali ingichka sim («Rastyajka») ko‘rinib qolsa, askar nima qilishi SHART?",
    options: [
      "To‘xtash, guruhni ogohlantirish, simga tegmasdan va kesmasdan belgilab sapyorlarni chaqirish",
      "Sim ostidan ehtiyotlab o‘tib, uning ikki uchi qayerga ulanganini qo‘l bilan paypaslab ko‘rish",
      "Sim ustidan ehtiyotlab sakrab o‘tib, orqadan kelayotganlarga ham sakrashni buyurish",
      "Simni qo‘l bilan yengil tortib ko‘rib, u qanchalik tarang bog‘langanini sinab tekshirish",
    ],
    rationales: [
      "Ko‘plab zamonaviy portlatgichlar («razgruzochniy» datchik) sim kesilganda ham, tortilganda ham portlaydi; shuning uchun tegmaslik qoidasi asosiy talabdir.",
      "Sim yo‘lini paypaslash vaqtidagi eng kichik tebranish ham portlatgichni ishga tushirib yuborishi mumkin.",
      "Sakrash paytida ikkinchi yashirin sim yoki bosimli mina ustiga tushish ehtimoli juda katta.",
      "Simni tortish bevosita portlash mexanizmini ishga tushiradi.",
    ],
    explanation:
      "«Ko‘rdingmi — tegma, belgi qo‘y, chetlab o‘t va xabar ber!» — minalarga qarshi kurashning birinchi qoidasi.",
  },
  {
    id: "combat-muhandis-7",
    combatBranch: "muhandis",
    difficulty: "standard",
    principle: "Muhandis · «Koshka» (Tashlama ilmoq) bilan ishlash",
    q: "Shubhali buyum, eshik yoki cho‘zilma simli tuzoqni «Koshka» (ilmoqli arqon) yordamida tortib tekshirishda operator qayerda va qancha masofada turishi kerak?",
    options: [
      "Kamida 30–50 m masofada, o‘q va parchalarni to‘sadigan mustahkam devor/relyef pana ortida",
      "5–8 m masofada, to‘g‘ri ko‘rinadigan ochiq yo‘lak o‘rtasida tik turgan holda",
      "Buyumdan 2 metr uzoqlikda, yerga o‘tirib tez tortish holatida",
      "100 metr uzoqlikdan avtomat bilan buyumni otib ko‘rish kifoya",
    ],
    rationales: [
      "F-1 yoki OZM-72 kabi granata/mina tuzoqlari ulangan bo‘lsa, parchalardan 30–50 m masofa va mustahkam pana himoya qiladi.",
      "5–8 m masofada ochiq turish o‘limga olib keladigan xatodir.",
      "2 m masofa eng kichik granata portlashida ham halokatli.",
      "O‘q bilan otish hamma portlatgichni ham zararsizlantirmaydi va rikoshet beradi.",
    ],
    explanation:
      "Tortib ko‘rilgandan keyin ham yana kamida 1–2 daqiqa panada kutib turish (sekin yonuvchi tuzoqlar uchun) zarur.",
  },
  {
    id: "combat-muhandis-8",
    combatBranch: "muhandis",
    difficulty: "advanced",
    principle: "Muhandis · Sapyorlik shupi (Shchup) bilan tekshirish",
    q: "Sapyorlik shupi (tekshiruv tayoqchasi) yordamida tuproq ostidagi minani qidirishda shup yerga qanday burchak ostida sanchiladi?",
    options: [
      "20–30° burchak ostida yengil bosim bilan minaning yon devorini paypaslash uchun",
      "90° tik burchak ostida kuchli zarba bilan qidiruv tezligini oshirish uchun",
      "5° burchak ostida ustki o‘t qatlamini 1 sm chuqurlikda yengil tarab o‘tish uchun",
      "75–85° tik holatda qattiq tuproqli joylarda kuchli bosim bilan chuqur kiritish uchun",
    ],
    rationales: [
      "20–30° qiya kirish shup uchining minaning yuqori bosim qopqog‘iga urilishini kamaytiradi va yon korpusini sezish imkonini beradi.",
      "90° tik urish to‘g‘ridan-to‘g‘ri mina bosim datchigini bosib portlatishi mumkin.",
      "1 sm chuqurlik ostiga ko‘milgan minalarni o‘tkazib yuboradi (mina ~5–15 sm da ko‘miladi).",
      "Tik burchakdagi kuchli bosim mina portlatgichini ishga tushirib yuboradi.",
    ],
    explanation:
      "Shup har 5 sm da tekshirib boriladi va biror qattiq jism sezilganda ehtiyotkorlik bilan qirg‘og‘i ochiladi.",
  },
  {
    id: "combat-muhandis-9",
    combatBranch: "muhandis",
    difficulty: "standard",
    principle: "Muhandis · Tikanli sim to‘siqlari (Spiral Bruno)",
    q: "Mudofaa chizig‘i oldida o‘rnatiladigan «Egoza» / Bruno spirali ko‘rinishidagi muhandislik sim to‘siqlari piyodalar hujumini qanday sekinlashtiradi?",
    options: [
      "O‘tkir prujinali halqalar kiyim va oyoqqa o‘ralib, hujum sur’atini keskin sekinlashtiradi",
      "Sim ichidan o‘tkazilgan yuqori kuchlanish toki orqali piyodalarni 5 metrdan to‘xtatadi",
      "Tank va og‘ir zanjirli texnikaning gusenitsasini bosilishi bilan darhol uzib yuboradi",
      "Dushmanning barcha dronlari va VHF radioaloqa signallarini ekranlab to‘sib qo‘yadi",
    ],
    rationales: [
      "O‘tkir tig‘li prujina spirallari oddiy tikanli simdan farqli kesilganda ham shaklini yo‘qotmaydi va to‘siq ichida odamni qamab qo‘yadi.",
      "Standart Bruno spirali elektrlashtirilmagan mexanik to‘siqdir.",
      "Tank simni bosib o‘tib ketadi (ba’zan g‘ildirak o‘qiga o‘ralishi mumkin), lekin asosiy maqsad piyodalardir.",
      "Radiochastotalarni to‘sish xususiyati cheklangan.",
    ],
    explanation:
      "Har qanday sim to‘siq minalangan chiziq bilan uyg‘unlashtirilib, pulemyot o‘ti ostida joylashtiriladi.",
  },
  {
    id: "combat-muhandis-10",
    combatBranch: "muhandis",
    difficulty: "advanced",
    principle: "Muhandis · Olovli shnur (OS) yonish tezligi",
    q: "Portlatish ishlarida qo‘llaniladigan standart olov o‘tkazuvchi shnurning (Ognoprovodniy shnur) havodagi o‘rtacha yonish tezligi qancha?",
    options: [
      "Taxminan 1 sm/soniya (60 sm lik shnur ~60 soniyada yonib kapsulga yetadi)",
      "Taxminan 10 sm/soniya (60 sm lik shnur ~6 soniyada yonib tugaydi)",
      "Taxminan 6500 m/soniya (detonatsiya tezligi bilan bir zumda o‘tadi)",
      "Taxminan 1 metr/daqiqa (60 sm lik shnur 36 soniyada yonadi — sekin tutaydi)",
    ],
    rationales: [
      "Olovli shnur ~1 sm/s tezlikda yonadi; muhandis xavfsiz panaga chekinishi uchun har doim nazorat bo‘lagi yoqib tekshiriladi.",
      "10 sm/s shnurni 6 soniyada tugatib, sapyorga chekinish uchun vaqt qoldirmaydi.",
      "6500–7000 m/s — bu detonasional shnur (DSh) tezligi, olovli shnurniki emas!",
      "1 m/daq = 1,66 sm/s bo‘lib, standart ~1 sm/s (60 sm = ~60 s) qoidasidan farq qiladi.",
    ],
    explanation:
      "Olovli (qora/kulrang, ~1 sm/s) va detonatsion (qizil/yorqin, ~7000 m/s) shnurlarni adashtirish o‘ta halokatli xatodir!",
  },
  {
    id: "combat-muhandis-11",
    combatBranch: "muhandis",
    difficulty: "standard",
    principle: "Muhandis · Kapsul-detonator (KDP-8) xavfsizligi",
    q: "Kapsul-detonatorlar (KDP-8 / ED-8) tarkibida o‘ta sezgir boshlang‘ich portlovchi modda bo‘lgani uchun ularni saqlashning bosh talabi nima?",
    options: [
      "Asosiy trotil/plastid zaryadlaridan ALOHIDA idishda saqlash, qizdirmaslik, tushirmaslik va siqmaslik",
      "Vaqt tejash uchun barcha zaryadlarga oldindan tiqib, umumiy qutida zich qilib tashish",
      "Kapsul tashqi yuzasiga himoya moyi surtib, namlik va mexanik korroziyadan saqlash",
      "Elektr detonator uchini radiostansiya antennasi yonida ochiq holda ushlab turish",
    ],
    rationales: [
      "Detonator bir necha gramm bo‘lsa-da, qo‘l barmoqlarini olib ketadigan va asosiy zaryadni portlatib yuboradigan kuchga ega; oxirgi lahzada o‘rnatiladi.",
      "Zaryad bilan birga tashilgan detonator tasodifiy zarbadan butun qutini portlatishi mumkin.",
      "Kapsulga moy surtish chang yopishishiga va ishga tushish ishonchliligining buzilishiga olib keladi.",
      "Kuchli radioto‘lqin elektr detonator simlarida induksiya tokini hosil qilib portlatishi mumkin (simlar uchi qisqa tutashtirilgan bo‘ladi).",
    ],
    explanation:
      "Elektr detonator simlarining uchi ulanish paytigacha doim bir-biriga o‘rab (shuntlab) qo‘yiladi.",
  },
  {
    id: "combat-muhandis-12",
    combatBranch: "muhandis",
    difficulty: "standard",
    principle: "Muhandis · To‘siqlar tizimining asosiy qoidasi",
    q: "Nima uchun muhandislik to‘siqlari (mina maydoni, tankka qarshi ariq, tikanli sim) o‘z o‘t ochish vositalarining kuzatuvidan tashqarida qoldirilmaydi?",
    options: [
      "O‘t nazoratisiz qolgan to‘siqni dushman sapyorlari bemalol tozalab, xavfsiz o‘tish yo‘lagi ochib oladilar",
      "Kuzatuvsiz qolgan to‘siqlar joylashuvi dushmanga qulay zaxira tayanch chizig‘iga aylanib qoladi",
      "O‘t nazorati dushman texnikasining sonini aniq hisoblab kundalik jang hisobotiga tushirish uchun kerak",
      "Minaga tegib portlagan tovush uzoq masofadan eshitilmasligi sababli vizual tasdiq olish talab etiladi",
    ],
    rationales: [
      "To‘siqning vazifasi dushmanni to‘xtatib, ushlab qolish; shu ushlanish lahzada esa pulemyot va artilleriya uni yo‘q qiladi.",
      "Asosiy xavf to‘siqning dushman tayanchiga aylanishi emas, balki uni sapyorlar qarshiliksiz ochib o‘tishidadir.",
      "Maqsad hisobot emas, dushmanning to‘siqni yorib o‘tish urinishini o‘t bilan barbod qilish.",
      "Mina portlashi uzoqdan eshitiladi, lekin to‘siq oldidagi sapyorlarni o‘t bilan to‘sish hal qiluvchi.",
    ],
    explanation:
      "«Kuzatuv va o‘t bilan qoplanmagan to‘siq — dushmanga sovg‘a qilingan material» deyiladi.",
  },
  {
    id: "combat-muhandis-13",
    combatBranch: "muhandis",
    difficulty: "standard",
    principle: "Muhandis · Piyoda kechuvi (Brod) chegaralari",
    q: "Tez oqar tog‘ daryosidan shaxsiy tarkib qurol-aslaha bilan piyoda (brod orqali) xavfsiz o‘tishi uchun ruxsat etiladigan maksimal chuqurlik va oqim tezligi qanday?",
    options: [
      "Oqim tezligi 1,0–1,5 m/s bo‘lganda chuqurlik ko‘pi bilan 0,8–1,0 m, tezroq oqimda esa qutqaruv arqoni tortiladi",
      "Oqim tezligi 3,0 m/s bo‘lganda chuqurlik 1,5 m gacha piyoda o‘tish uchun xavfsiz hisoblanadi",
      "Chuqurlik 1,6 m gacha bo‘lsa, tez oqimda ham qurolni bosh ustida tutib o‘tish mumkin",
      "Oqim tezligi muhim ko‘rsatkich emas, asosiy mezon suv haroratining +10°C dan yuqori bo‘lishi",
    ],
    rationales: [
      "1 m dan chuqur va 1,5 m/s dan tez oqim to‘liq jihozlangan (25–30 kg yukli) askarni oyoqdan ag‘darib ketadi.",
      "3 m/s oqim hatto tizzagacha suvda ham insonni yiqitish kuchiga ega.",
      "1,6 m chuqurlikda askar tubga tayana olmay oqib ketadi.",
      "Suvning dinamik bosimi oqim tezligining kvadratiga proporsional oshadi.",
    ],
    explanation:
      "Kuchli oqimda qirg‘oqlar orasiga ko‘ndalang qutqaruv arqoni tortilib, askarlar karabin bilan ulanib o‘tadilar.",
  },
  {
    id: "combat-muhandis-14",
    combatBranch: "muhandis",
    difficulty: "standard",
    principle: "Muhandis · Texnika okopi (Kaponir)",
    q: "Tank yoki BMP uchun qazilgan mudofaa okopi (kaponir) da nima uchun chiqish yo‘li (aprel) 15–25° qiyalikda tayyorlanadi?",
    options: [
      "Texnika zarur lahzada qarshi hujum yoki zaxira pozitsiyaga tez va siljib chiqib keta olishi uchun",
      "Okop tubiga yig‘ilgan yomg‘ir va qor suvlarini nasossiz tashqariga oqizib haydash uchun",
      "Zirhli mashinaning og‘irligini kamaytirish va dvigatelini doimiy qizdirib turish uchun",
      "Dushman snaryadlari kaponir ichiga kirganda devordan teskari sakrab chiqib ketishi uchun",
    ],
    rationales: [
      "Kaponir texnika korpusini zirhdan tashqari himoya qiladi, qiya aprel esa 5–10 soniyada pozitsiyadan chiqish yoki orqaga chekinish imkonini beradi.",
      "Suv uchun alohida kichik drenaj ariqchasi qaziladi.",
      "Qiyalik texnika vazniga xizmat qilmaydi.",
      "Tik devorlar va tom qoplamasi himoya beradi, aprel harakatlanish uchundir.",
    ],
    explanation:
      "Har bir texnika kaponirida o‘q ochish sektori tekshiriladi — minora brustver ustidan bemalol aylanishi kerak.",
  },
  {
    id: "combat-muhandis-15",
    combatBranch: "muhandis",
    difficulty: "advanced",
    principle: "Muhandis · Muz kechuvi xavfsizligi",
    q: "Qishda daryo yoki ko‘l muzi ustidan bo‘linma xavfsiz o‘tishi uchun tiniq kristall muz qalinligi kamida qancha bo‘lishi talab etiladi?",
    options: [
      "Yakka piyodalar 5–6 m oraliqda kamida 7–10 sm, yengil avtomobil uchun 20–25 sm",
      "Piyoda guruh uchun 2–3 sm, og‘ir zirhli transportyor uchun 12 sm",
      "Piyoda bo‘limi zich safda yurishi uchun 5 sm, 40 tonnali tank uchun 25 sm",
      "Muz rangi xira oq va g‘ovak bo‘lsa ham 8 sm qalinlik yuk mashinasini ko‘taradi",
    ],
    rationales: [
      "7–10 sm tiniq muz piyoda vaznini, 20–25 sm yengil avtomobilni, 50–70 sm esa tankni ko‘taradi (g‘ovak oq muz ikki barobar kuchsiz!).",
      "2–3 sm muz odam og‘irligi ostida darhol sinadi.",
      "40 tonnali tank uchun kamida 60–70 sm mustahkam muz talab qilinadi.",
      "Oq g‘ovak muzning mustahkamligi tiniq muznikidan 50% kam.",
    ],
    explanation:
      "Muz ustidan o‘tishda askarlar oraliqni kengaytirib, ryukzakning bitta tasmasini bo‘shatib yuradilar.",
  },
  {
    id: "combat-muhandis-16",
    combatBranch: "muhandis",
    difficulty: "professor",
    principle: "Muhandis · Termovizordan niqoblanish (Termal maskirovka)",
    q: "Yashirin o‘t ochish pozitsiyasi yoki blindajning issiqlik izini (termal portretini) tungi dron-termovizordan yashirishning eng samarali usuli qaysi?",
    options: [
      "Havo bo‘shlig‘i qoldirilgan ko‘p qatlamli maskirovka to‘ri va tutunni yerga tarqatuvchi truba qurish",
      "Askarlar va isitish pechkasi ustini qora rangli qalin metall tunuka bilan bevosita yopib qo‘yish",
      "Blindaj atrofidagi tuproqni quyosh botishi bilan suv sepib sovitish va silliqlab tekislash",
      "Pozitsiyaning ichki devorlarini yorqin oq ohak qatlami bilan bo‘yab issiqlikni qaytarish",
    ],
    rationales: [
      "Havo qatlami issiqlikning to‘g‘ridan-to‘g‘ri tashqi matoga o‘tishini uzadi; tutun quvurini uzun yer ariqchasidan chiqarish issiq gazni sovitadi.",
      "Bevosita tekkan metall tunuka tez qizib, termovizorda yanada yorqin kvadrat bo‘lib ko‘rinadi.",
      "Ho‘l yer atrofdagi quruq tuproqdan harorat farqi (kontrast) hosil qilib fosh etadi.",
      "Oq bo‘yoq optik yorug‘likni qaytaradi, issiqlik nurlanishini esa berkitmaydi.",
    ],
    explanation:
      "Termal maskirovka siri — issiqlik manbai bilan tashqi ekran o‘rtasida shamollatiladigan havo qatlamini saqlashdir.",
  },
  {
    id: "combat-muhandis-17",
    combatBranch: "muhandis",
    difficulty: "standard",
    principle: "Muhandis · Texnika va piyoda izlarini (Koleya) maskirovka qilish",
    q: "Havo razvedkasida okop yoki texnika panagohini ko‘pincha g‘ildirak va oyoq izlari fosh etib qo‘yadi. Buning oldini olish qoidasi qaysi?",
    options: [
      "Izlarni pozitsiyada uzmasdan pana ortidan davom ettirish va kirish izlarini supurib yopish",
      "Pozitsiya atrofidagi barcha ochiq dalalarga yuzlab chalkash soxta texnika izlari chiqarish",
      "Texnikani tunda harakatlantirib, kunduzi ochiq maydonda to‘rsiz qoldirib ketish",
      "Asosiy ta’minot yo‘llarini maxsus yo‘l belgilari bilan ajratib, yon so‘qmoqlardangina izni supurish",
    ],
    rationales: [
      "Agar iz panada to‘xtab qolsa, dron operatori darhol u yerda nishon yashiringanini tushunadi; «o‘tib ketuvchi» iz shubhani tarqatadi.",
      "Haddan tashqari ko‘p yangi izlar aynan katta bo‘linma to‘planganini ko‘rsatadi.",
      "Dronlar kunduzgi aerofotosuratda izlardagi tuproq izini darhol aniqlaydi.",
      "Yo‘l belgilari ham, tozalanmagan asosiy iz ham havo kuzatuvchisining e’tiborini pozitsiyaga tortadi.",
    ],
    explanation:
      "Bitta umumiy so‘qmoqdan yurish va pozitsiya oldida izlarni tabiiy xashak bilan yopish maxfiylikni saqlaydi.",
  },
  {
    id: "combat-muhandis-18",
    combatBranch: "muhandis",
    difficulty: "advanced",
    principle: "Muhandis · Soxta pozitsiyalar (Lojniye pozitsii) qurish",
    q: "Soxta mudofaa pozitsiyasi yoki texnika maketi dushman razvedkasini haqiqatdan chalg‘itishi uchun qaysi talabga javob berishi shart?",
    options: [
      "Haqiqiy izlar, issiqlik/radio imitatsiyasi va tabiiy «yarim maskirovka» belgilariga ega bo‘lishi",
      "Butunlay ochiq maydonda niqoblash to‘risiz va tabiiy soyasiz alohida ko‘rinib turishi",
      "Haqiqiy asosiy komanda punktidan atigi 20 metr masofada yonma-yon qurilib turishi",
      "Atrofida kirish-chiqish so‘qmog‘i qoldirilmasdan bitta tekis yog‘och taxtadan yasalgan bo‘lishi",
    ],
    rationales: [
      "Tajribali razvedkachi ochiq va izsiz turgan maketni darhol soxta deb biladi; haqiqiy hayot imitatsiyasi zarur.",
      "Ochiq va shubhali darajada mukammal ko‘rinadigan maket ishonchsiz ko‘rinadi.",
      "Haqiqiy pozitsiyaga 20 m yaqin qo‘yilgan soxta pozitsiya dushman snaryadlarini o‘z boshiga chaqiradi (kamida 300–500 m chetda bo‘ladi).",
      "Izsiz maket fototahlilda tez fosh bo‘ladi.",
    ],
    explanation:
      "Soxta pozitsiya dushmanning qimmatli raketalari va dronlarini behuda sarflash uchun xizmat qiladi.",
  },
  {
    id: "combat-muhandis-19",
    combatBranch: "muhandis",
    difficulty: "standard",
    principle: "Muhandis · Dala sharoitida suv manbai va filtrlash",
    q: "Dala qarorgohi uchun ochiq havza yoki quduqdan ichimlik suvi tayyorlashda eng sodda muhandislik filtri qanday qatlamlardan tuziladi?",
    options: [
      "Mayda shag‘al → toza qum → yog‘och ko‘miri → mato qatlami, so‘ngra qaynatish/xlorlash",
      "Qalin loyqa tuproq → quruq barglar → metall to‘r qatlami orqali qaynatishsiz suzib olish",
      "Ustma-ust qo‘yilgan zich polietilen paketlar va spirtli erituvchi qatlam orqali suzish",
      "Suvni 10 daqiqa ochiq quyoshda tindirish orqali barcha bakteriyalarni zararsizlantirish",
    ],
    rationales: [
      "Qum va shag‘al mexanik loyqani ushlaydi, ko‘mir kimyoviy hid-ta’mni yutadi, qaynatish yoki akvatabs esa biologik xavfsizlikni ta’minlaydi.",
      "Mexanik filtr virus va bakteriyalarni o‘ldirmaydi — zararsizlantirish shart.",
      "Kimyoviy moddalar suvni zaharlaydi.",
      "10 daqiqalik quyosh nuri bakteriyalarni o‘ldira olmaydi (SODIS usuli kamida 6 soat talab qiladi).",
    ],
    explanation:
      "Muhandislik filtri suvni tiniqlashtiradi, qaynatish yoki dezinfeksiya tabletkasi esa uni ichishga yaroqli qiladi.",
  },
  {
    id: "combat-muhandis-20",
    combatBranch: "muhandis",
    difficulty: "standard",
    principle: "Muhandis · Portlamagan o‘q-dori (UXO / NRB) topilganda",
    q: "Jang maydoni yoki o‘quv poligonida yerga kirib qolgan portlamagan snaryad yoki dron qoldig‘i topilganda, sapyorlar yetib kelguncha qanday harakat qilinadi?",
    options: [
      "Tegmasdan 100–200 m dan belgi/lenta bilan to‘sish va komandirga aniq koordinatani berish",
      "Snaryad kalibrini aniqlash uchun ustidagi loyni qo‘l bilan tozalab markirovkasini o‘qishga urinish",
      "Xavfsiz joyga olib chiqish uchun 2 askar bo‘lib ehtiyotkorlik bilan ariq chetiga surish",
      "Ustiga qum qoplari va toshlar uyib, zudlik bilan uning ustidan texnikada o‘tib ketaverish",
    ],
    rationales: [
      "Portlamagan snaryad portlatgichi shikastlangan va beqaror holatda bo‘ladi — hatto qadam tebranishi ham uni portlatishi mumkin.",
      "Mexanik ta’sir (qirish, burash, siljitish) halokatli portlashni keltirib chiqaradi.",
      "Faqat maxsus himoyalangan sapyorlar portlatib yo‘q qilish yoki evakuatsiya bilan shug‘ullanadi.",
      "Qum qoplari ostidagi detonator ham bosimdan ishga tushib ketishi mumkin.",
    ],
    explanation:
      "NRB qoidasi: «O‘zing qoldirmagan narsaga tegma, siljitma va yaqiniga odam yo‘latma».",
  },
  {
    id: "combat-muhandis-21",
    combatBranch: "muhandis",
    difficulty: "advanced",
    principle: "Muhandis · To‘siq sifatida daraxtlarni qulatish (Zaval)",
    q: "O‘rmon yo‘lida dushman texnikasini to‘xtatish uchun daraxtlarni qulatib «o‘rmon to‘sig‘i» (Lesnoy zaval) qurishda daraxtlar qay tartibda kesiladi?",
    options: [
      "Yo‘l o‘qiga 30–45° burchakda uchlarini dushman tomon qaratib, poyadan uzmasdan qulatiladi",
      "Daraxtlar butunlay ildizidan arralanib, bir-biridan 10 metr alohida masofaga qo‘yiladi",
      "Ingichka butalar kesilib, yo‘l ustiga 1 metr kenglikda zich chiziq qilib yoyib chiqiladi",
      "Daraxt uchlarini o‘zimiz tomonga qaratib qulatiladi, texnikamiz oson tortib olishi uchun",
    ],
    rationales: [
      "Uchlari dushman tomonga 30–45° qaratilgan va to‘ngagiga osilib qolgan daraxtlarni tank bilan ham itarib surish juda qiyin; shoxlar orasini minalash ham oson.",
      "Alohida yotgan daraxtlarni tank zanjir yoki tros bilan tezda chetga tortib oladi.",
      "Ingichka butalar zirhli texnika uchun yetarli to‘siq emas.",
      "Uchlari dushmanga qaragan daraxt o‘tib ketayotgan texnikaga qarshilik ko‘rsatib tirilib qoladi.",
    ],
    explanation:
      "Poyasi to‘liq kesilmagan va bir-biriga chirmashgan daraxt zavali eng mustahkam tezkor muhandislik to‘sig‘idir.",
  },
  {
    id: "combat-muhandis-22",
    combatBranch: "muhandis",
    difficulty: "advanced",
    principle: "Muhandis · Qishda muzlagan tuproqda okop qazish",
    q: "Qishki qattiq sovuqda yer 40–60 sm chuqurlikda toshdek muzlab qolganda bo‘linma tezkor himoya pozitsiyasini qanday yaratadi?",
    options: [
      "Zichlangan qordan 1,5–2 m li brustver qurib, kichik zaryad yoki lom bilan muz qobig‘ini yorish",
      "Yumshoq qor o‘qni ushlamagani uchun brustversiz ochiq relyefda yotgancha pozitsiya olish",
      "Muzlagan yer eriguncha pozitsiya yaqinida kichik ko‘chma isitkichlar yoqib tuproqni yumshatib olish",
      "Oddiy kichik sapyor belkuragi bilan ketma-ket zarba berib muz qatlamini yorib kirish",
    ],
    rationales: [
      "Zichlangan qor qalinligi 1,5–2 m ga yetganda avtomat o‘qini to‘xtata oladi; yupqa muzlagan qobiq esa peshin yoki kichik zaryad bilan yorilib, ostidagi yumshoq yer qaziladi.",
      "Zichlangan va muz sepilgan qor ajoyib vaqtinchalik himoya materialidir.",
      "Isitkich tutuni va issiqligi termovizor orqali bo‘linmani tez fosh etadi.",
      "Kichik belkurak qattiq muzlagan yerda sinadi, lom va kirka ishlatiladi.",
    ],
    explanation:
      "Qishda muzlagan qatlam ostidagi yumshoq tuproqqa yetib olish va zich qor brustveri kombinatsiyasi qo‘llaniladi.",
  },
  {
    id: "combat-muhandis-23",
    combatBranch: "muhandis",
    difficulty: "professor",
    principle: "Muhandis · Yog‘och ko‘prik yuk ko‘tarishini tekshirish",
    q: "Razvedka guruhi daryo ustidagi kichik yog‘och ko‘prikdan og‘ir texnika o‘tishi mumkinligini tekshirganda qaysi konstruktiv qismlarni birinchi navbatda o‘lchaydi?",
    options: [
      "Tayanch ustunlari holati, asosiy ko‘ndalang to‘sinlar diametri va oraliq masofasini",
      "Ko‘prik yon panjaralarining balandligi va himoya bo‘yog‘i qalinligini",
      "Ko‘prik sirtidagi qoplama taxtalarining yog‘och navi va rang tusini",
      "Ko‘prik qirg‘og‘idagi o‘tish belgilari ustuni va yo‘l cheti bordyurini",
    ],
    rationales: [
      "Yuk ko‘tarish qobiliyati egilishga ishlaydigan asosiy bo‘ylama to‘sinlar (balok) qalinligi va ustunlar orasidagi masofaga bog‘liq.",
      "Yon panjaralar va bo‘yoq konstruktiv yuk ko‘tarishni belgilamaydi.",
      "Yuza taxtasi ostidagi asosiy to‘sin va svaya mustahkamligi hal qiluvchi.",
      "Yo‘l belgilari ko‘prik tonnajini o‘zgartirmaydi.",
    ],
    explanation:
      "Muhandislik razvedkasida ko‘prik formulasi bilan ruxsat etilgan maksimal tonnaj (Q) hisoblab chiqiladi.",
  },
  {
    id: "combat-muhandis-24",
    combatBranch: "muhandis",
    difficulty: "standard",
    principle: "Muhandis · Okop va blindajda drenaj (suvdan saqlash)",
    q: "Yomg‘irli mavsumda okop va blindaj tubini loyqalanish hamda suv bosishidan himoyalash uchun qanday muhandislik chorasi ko‘riladi?",
    options: [
      "Tashqi aylanma ariq qazish va ichki tubni qiya qilib burchakda suv yig‘uvchi chuqur kovlash",
      "Okop tubiga qalin polietilen plyonka yozib, chetlarini yuqoriga ko‘tarib bog‘lab qo‘yish",
      "Brustver atrofini tekislab, okop devorlari bo‘ylab drenaj qiyaliklarisiz tabiiy shimilishga qo‘yib berish",
      "Okop devorlarini suv o‘tkazmaydigan qilib yog‘li loy qatlami bilan qalin suvab qo‘yish",
    ],
    rationales: [
      "Tashqi aylanma ariq tepalikdan oqib keluvchi suvni burib yuboradi, ichki chuqurcha esa tushgan suvni bir nuqtaga yig‘ib olib tashlashni osonlashtiradi.",
      "Tubdagi plyonka okopni kichik basseynga aylantirib, suv chiqishiga to‘sqinlik qiladi.",
      "Suvni okop ichiga yo‘naltirish xandaq devorlarini qulatadi.",
      "Suvalgan loy suv bosimida shishib ko‘chib ketadi.",
    ],
    explanation:
      "Quruq okop — askarning shamollamasligi va qurolining ishonchli ishlashi garovidir.",
  },
  {
    id: "combat-muhandis-25",
    combatBranch: "muhandis",
    difficulty: "advanced",
    principle: "Muhandis · DZOT (Yog‘och-tuproqli o‘t nuqtasi) ambrazurasi",
    q: "Pulemyot uchun qurilgan yopiq yog‘och-tuproqli o‘t ochish nuqtasining (DZOT) ambrazura tuynugi tashqaridan ichkariga qarab qanday shaklda yasaladi?",
    options: [
      "Ichkaridan tor, tashqariga kengayuvchi va pog‘onali rikoshet to‘suvchi qiya qanotli shaklda",
      "Sektor burilmasligi uchun to‘g‘ri burchakli, tekis devorli tor kvadrat teshik shaklida",
      "Tashqaridan o‘ta tor, ichkariga qarab kengayib ketadigan silliq konussimon teshik shaklida",
      "Yer sathidan 2 metr balandlikda, oldinga brustver qoplamasi qo‘yilmasdan ochilgan shaklda",
    ],
    rationales: [
      "Tashqariga kengayish keng sektor (~60°) da o‘t ochish imkonini beradi; qiya pog‘onalar («ustup») esa tashqi o‘qlarning rikoshet bilan ichkariga kirishini to‘sadi.",
      "Tekis tor teshik pulemyot burilishini 5–10° bilan cheklab qo‘yadi.",
      "Silliq devorlar kirgan o‘qni to‘g‘ri ichkaridagi o‘qchiga yo‘naltiradi (rikoshet).",
      "2 m baland inshoot birinchi tank zarbasi bilan vayron qilinadi.",
    ],
    explanation:
      "Ambrazura atrofi qorong‘i niqob matosi va ochilib-yopiladigan qalqon bilan yashiriladi.",
  },

  // ===================== 4. TAKTIK TIBBIY TAYYORGARLIK (25 ta) =====================
  {
    id: "combat-tibbiy-1",
    combatBranch: "tibbiy",
    difficulty: "standard",
    principle: "Taktik tibbiy · MARCH algoritmi tartibi",
    q: "Zamonaviy taktik tibbiyotdagi (TCCC) «MARCH» algoritmining har bir harfi qaysi ustuvor ketma-ketlikni bildiradi?",
    options: [
      "Massive bleeding (Qon ketish) → Airway (Nafas yo‘li) → Respiration (Ko‘krak) → Circulation (Qon) → Hypothermia (Sovish)",
      "Medicine (Dori) → Ambulance (Evakuatsiya) → Rest (Tinchlik) → Clean (Tozalash) → Hospital (Shifoxona)",
      "Mental check (Ong) → Arm splint (Shina) → Radiography (Rentgen) → Compression (Bog‘lam) → Heat (Issiqlik)",
      "Airway (Nafas yo‘li) → Massive bleeding (Qon ketish) → Hypothermia (Sovish) → Circulation (Qon) → Transport (Tashish)",
    ],
    rationales: [
      "Jang maydonida odam eng tez kuchli arterial qon ketishidan (2–3 daqiqada) halok bo‘ladi, shuning uchun «M» doimo birinchi o‘rinda turadi.",
      "Bu fuqarolik maishiy so‘zlar yig‘indisi bo‘lib, TCCC protokoli emas.",
      "Rentgen va shina qon to‘xtatishdan keyingi bosqichlardir.",
      "Massive bleeding har doim Airway dan ham oldinda turadi (ABCD emas, cABC / MARCH).",
    ],
    explanation:
      "Eng tez o‘ldiruvchi tahdidni birinchi bartaraf etish (Treat first what kills first) — MARCH ning bosh falsafasidir.",
  },
  {
    id: "combat-tibbiy-2",
    combatBranch: "tibbiy",
    difficulty: "standard",
    principle: "Taktik tibbiy · TCCC yordam bosqichlari",
    q: "TCCC standartiga ko‘ra taktik tibbiy yordam ko‘rsatish sharoitga qarab qaysi uchta ketma-ket bosqichga bo‘linadi?",
    options: [
      "O‘t ostida yordam, Taktik dala yordami va Taktik evakuatsiya bosqichlari",
      "Qabulxona tekshiruvi, Jarrohlik bo‘limi va Reabilitatsiya sanatoriysi bosqichlari",
      "Birinchi yordam posti, Tez tibbiy yordam brigadasi va Statsionar nazorat bosqichlari",
      "Jangoldi profilaktika ko‘rigi, Dala sanitar posti va Reabilitatsiya bo‘limi bosqichlari",
    ],
    rationales: [
      "Har bir zonada xavf darajasi turlicha: o‘t ostida qon to‘xtatilib panaga chiqiladi, panada esa to‘liq MARCH bajariladi.",
      "Bular kasalxona ichidagi statsionar bosqichlardir.",
      "Fuqarolik tez yordam tizimi jangovar o‘t ostidagi xavflarni qamrab olmaydi.",
      "Profilaktika va komissiya tinchlik davri tibbiy xizmatidir.",
    ],
    explanation:
      "Noto‘g‘ri zonada murakkab tibbiy manipulyatsiya qilish (masalan, o‘q ostida bint o‘rash) ham yaradorni, ham sanikni halok qiladi.",
  },
  {
    id: "combat-tibbiy-3",
    combatBranch: "tibbiy",
    difficulty: "standard",
    principle: "Taktik tibbiy · «O‘t ostida» (Care Under Fire) harakati",
    q: "Dushmanning bevosita o‘qi ostida («Care Under Fire» zonasida) yaralangan safdoshga ko‘rsatishga ruxsat etiladigan yagona shoshilinch tibbiy chora qaysi?",
    options: [
      "Javob o‘ti bilan xavfsizlik yaratib, qon ketishiga tezkor turniket qo‘yish va panaga olish",
      "Yaradorning kiyimini yechib, barcha tirnalishlarni antiseptik bilan tozalash va bintlash",
      "Suyak singan joyga ehtiyotlab taxta shina bog‘lab, yurak-o‘pka reanimatsiyasini boshlash",
      "Ko‘krak qafasiga igna dekompressiyasi o‘tkazib, vena ichiga tomchi ukol tizimini o‘rnatish",
    ],
    rationales: [
      "O‘t ostida eng yaxshi «tibbiyot» — dushmanni bostirish! Hayotga xavfli qonashga turniket qo‘yilib tezda panaga tortiladi.",
      "Kiyim yechish va kichik yaralarni yuvish qimmatli soniyalarni yo‘qotadi.",
      "O‘t ostida shina va CPR bajarish ikkinchi qurbonni keltirib chiqaradi.",
      "Tomchi ukol va ko‘krak manipulyatsiyalari xavfsiz panada (TFC) amalga oshiriladi.",
    ],
    explanation:
      "O‘t ostida iloji bo‘lsa yaradorga o‘ziga-o‘zi turniket qo‘yish va otishni davom ettirish buyuriladi.",
  },
  {
    id: "combat-tibbiy-4",
    combatBranch: "tibbiy",
    difficulty: "standard",
    principle: "Taktik tibbiy · Turniketni to‘g‘ri joylashtirish",
    q: "O‘t ostida qo‘l yoki oyoqdan kuchli arterial qon ketishini to‘xtatish uchun turniket (CAT/jgut) qayerda bog‘lanadi?",
    options: [
      "Iloji boricha yuqoriga, bo‘g‘im ustiga qo‘ymasdan kiyim ustidan mahkamlash",
      "Bevosita jarohatning qoq ustidan, terini yuvib tozalagandan keyingina teriga",
      "Bilak yoki to‘piq bo‘g‘imining o‘ziga, ikkita suyak birikkan tor halqa ustiga",
      "Yaradan 5–8 sm pastga — periferik qismga qarab tomir oqimini sekinlashtirish uchun",
    ],
    rationales: [
      "O‘t ostida yara aniq ko‘rinmasligi mumkin — eng yuqoriga («High and tight») mahkamlash butun a’zoda arterial oqimni bir zumda to‘xtatadi.",
      "Jarohat ustiga qo‘yilgan turniket tomirni qismaydi va to‘qimani ezadi.",
      "Bo‘g‘im (tirsak, tizza) da ikkita suyak orasidan tomir o‘tgani uchun turniket uni qisa olmaydi.",
      "Arteriya yurakdan pastga oqadi; turniket doimo yaradan YUQORIDA (yurakka yaqinroq) qo‘yiladi.",
    ],
    explanation:
      "To‘g‘ri qo‘yilgan turniketdan keyin qon ketishi to‘xtashi va pastki tomirda puls yo‘qolishi shart.",
  },
  {
    id: "combat-tibbiy-5",
    combatBranch: "tibbiy",
    difficulty: "standard",
    principle: "Taktik tibbiy · Turniket vaqtini yozib qo‘yish",
    q: "Turniket (jgut) qo‘yilgandan so‘ng nima uchun darhol uning tasmasiga yoki yaradorning peshonasiga aniq vaqt («T 14:20») yozib qo‘yiladi?",
    options: [
      "Keyingi shifokor nekroz oldini olish va 2 soatgacha bo‘lgan xavfsiz konversiya muddatini bilishi uchun",
      "Evakuatsiya vertolyotining uchish davomiyligi va navbat tartibini jurnallarda belgilash uchun",
      "Yaradorning shaxsiy tibbiy kartochkasi va bo‘linmadagi xizmat vaqtini aniq hisoblash uchun",
      "Turniketning qaysi partiya zavodidan chiqqani va rezina xizmat muddatini nazorat qilish uchun",
    ],
    rationales: [
      "2 soatgacha bo‘lgan muddatda turniketni konversiya qilish (oddiy bog‘lamga o‘tkazish) oyoq-qo‘lni saqlab qolish imkonini beradi.",
      "Vaqt hisobot uchun emas, shifokorning jarrohlik va konversiya qarori uchun hayotiy muhim.",
      "Shaxsiy ma’lumotlar «9-line» yoki TCCC kartochkasida qayd etiladi.",
      "Vaqt belgilash xalqaro tibbiy protokol talabidir.",
    ],
    explanation:
      "Harbiy-tibbiy amaliyotda turniket ustiga vaqt yozilmagan bo‘lsa, tibbiyot xodimi uning qancha turganini bilmay xatoga yo‘l qo‘yishi mumkin.",
  },
  {
    id: "combat-tibbiy-6",
    combatBranch: "tibbiy",
    difficulty: "professor",
    principle: "Taktik tibbiy · Turniket konversiyasi (Conversion)",
    q: "Panadagi Taktik dala yordamida (TFC) qachon turniketni bo‘shatib, gemostatik bint va bosuvchi bog‘lamga almashtirish («Konversiya») mumkin?",
    options: [
      "Yarador shokda bo‘lmasa, 2 soatdan oshmagan bo‘lsa va yara bosuvchi bog‘lamga bo‘ysunsa",
      "Har 15 daqiqada qon ketishi qanchalik kuchli bo‘lishidan qat’i nazar jgutni 5 daqiqa bo‘shatib",
      "Oyoq-qo‘l to‘liq uzilgan holatlarda ham 30 daqiqa o‘tishi bilan yechib ko‘rib",
      "Qon ketishi kamaysa, turniket qo‘yilganidan 2 soat o‘tgandan keyin ham darhol yechib ko‘rib",
    ],
    rationales: [
      "2 soat ichida va stabil holatda to‘g‘ri konversiya oyoq-qo‘lni saqlab qoladi (avval tamponada + bosuvchi bog‘lam qo‘yilib, keyin turniket sekin bo‘shatiladi).",
      "Har 15 daqiqada jgutni bo‘shatish har safar katta qon yo‘qotish va o‘limga olib keladi («rebleeding») — eski xato usul!",
      "To‘liq amputatsiyada turniket dala sharoitida konversiya qilinmaydi.",
      "2 soatdan oshgan turniketni dalada bo‘shatish halokatli toksik shokka olib keladi.",
    ],
    explanation:
      "«Har 20 daqiqada bo‘shatish» qoidasi zamonaviy TCCC da bekor qilingan — uning o‘rniga 2 soat ichidagi xavfsiz konversiya ishlatiladi.",
  },
  {
    id: "combat-tibbiy-7",
    combatBranch: "tibbiy",
    difficulty: "professor",
    principle: "Taktik tibbiy · Uzoq muddatli turniket xavfi",
    q: "Oyoq-qo‘lga turniket qo‘yilganiga 3 soatdan ko‘p vaqt o‘tgan bo‘lsa, uni dala sharoitida to‘satdan yechib yuborish qanday xavf tug‘diradi?",
    options: [
      "To‘qimalarda yig‘ilgan kaliy va toksinlar qonga otilib, reperfuzion shok va yurak to‘xtashi beradi",
      "Arterial qon bosimi keskin ko‘tarilib, bosh miya qon aylanishi vaqtincha ikki barobar tezlashadi",
      "Tomir devorlari kengayib, kislorod almashinuvi tibbiy asoratsiz darhol qayta tiklana boshlaydi",
      "Barmoq uchlarida o‘tkinchi yengil uvishish paydo bo‘lib, bir necha daqiqada o‘z-o‘zidan pasayadi",
    ],
    rationales: [
      "Uzoq ishemiyadan keyin metabolik zaharlarning umumiy qon oqimiga tushishi o‘tkir buyrak yetishmovchiligi va yurak aritmiyasini chaqiradi.",
      "Aksincha, bosim tushib ketadi va yurak faoliyati izdan chiqadi.",
      "2–6 soatlik ishemiyadan keyin to‘qima tiklanishi statsionar jarrohlik nazorati ostida kechadi.",
      "Bu kichik noqulaylik emas, hayot uchun o‘ta xavfli toksik sindromdir.",
    ],
    explanation:
      "2 soatdan oshgan turniket shifokor va reanimatsiya imkoniyati bor joyda yechiladi.",
  },
  {
    id: "combat-tibbiy-8",
    combatBranch: "tibbiy",
    difficulty: "standard",
    principle: "Taktik tibbiy · Arterial va venoz qon ketish farqi",
    q: "Yaradorda arterial qon ketishini venoz qon ketishidan bir qarashda qaysi klinik belgilar ajratib turadi?",
    options: [
      "Arterial qon och qizil — alvon rangda bo‘lib, yurak urishiga mos kuchli favvoradek otiladi",
      "Arterial qon to‘q olcha rangida bo‘lib, jarohatdan sekin va uzluksiz tomchilab oqib chiqadi",
      "Venoz qon och qizil rangda bo‘lib, yurak qisqarishi bilan kuchli bosim ostida otilib chiqadi",
      "Har ikki qon ketish bir xil rang va bosimga ega bo‘lib, laboratoriya tahlili orqaligina farqlanadi",
    ],
    rationales: [
      "Kislorodga to‘yingan arterial qon yuqori bosim ostida pulsatsiyalanib otiladi va bir necha daqiqada hayot uchun xavfli qon yo‘qotish beradi.",
      "To‘q rangli tekis oqim — venoz qon ketish belgisi (bosuvchi bog‘lam bilan yaxshi to‘xtaydi).",
      "Venoz tizimda bosim past va pulsatsiya yo‘q.",
      "Klinik farq jang maydonida bir soniyada ko‘z bilan aniqlanadi.",
    ],
    explanation:
      "Arterial qon ketishida soniya yo‘qotmasdan turniket yoki tamponada qo‘llaniladi.",
  },
  {
    id: "combat-tibbiy-9",
    combatBranch: "tibbiy",
    difficulty: "advanced",
    principle: "Taktik tibbiy · Nafas yo‘lini ochish (Bo‘yin shikasti gumonida)",
    q: "Balandlikdan yiqilgan yoki portlash to‘lqinidan bo‘yin umurtqasi shikastlangan bo‘lishi mumkin bo‘lgan hushsiz yaradorda nafas yo‘li qaysi usul bilan ochiladi?",
    options: [
      "Boshni orqaga egmasdan, pastki jag‘ni oldinga va yuqoriga chiqarish usulini qo‘llash",
      "Boshni maksimal darajada orqaga tashlab, iyagini ko‘kragidan uzoqlashtirish",
      "Yaradorni qo‘ltig‘idan tortib o‘tirgan holatga keltirib, bo‘ynini oldinga egish",
      "Bo‘yin ostiga baland yostiq qo‘yib, tilini qo‘l bilan tortib ushlab turish",
    ],
    rationales: [
      "Jaw thrust (Esmarx usuli) bo‘yin umurtqasini qimirlatmasdan orqaga tushgan til ildizini ko‘tarib nafas yo‘lini ochadi.",
      "Boshni keskin orqaga egish shikastlangan bo‘yin umurtqasidagi orqa miyani ezib falajlikka olib kelishi mumkin.",
      "O‘tirg‘izish va oldinga egish nafas yo‘lini ham yopadi, umurtqani ham shikastlaydi.",
      "Baland yostiq umurtqa o‘qini bukadi.",
    ],
    explanation:
      "Bo‘yin shikastlanishiga shubha bo‘lmasa, oddiy «boshni egish — iyakni ko‘tarish» (Head tilt–chin lift) usuli qo‘llanadi.",
  },
  {
    id: "combat-tibbiy-10",
    combatBranch: "tibbiy",
    difficulty: "professor",
    principle: "Taktik tibbiy · Nazofaringeal naycha (NPA) qo‘llash",
    q: "Hushsiz yaradorning nafas yo‘lini ochiq saqlash uchun burun-halqum havo o‘tkazgichi (NPA) qo‘yishdan oldin qaysi jarohat yo‘qligini tekshirish kerak?",
    options: [
      "Bosh suyagi asosi sinish belgilari — quloq yoki burundan tiniq suyuqlik va ko‘z atrofi ko‘karishini",
      "Chap qo‘l bilak suyaklarining yopiq sinishi va barmoq tirnoqlari osti ko‘karishlari",
      "Oyoq boldir yumshoq to‘qimalarining yuzaki tirnalishi va kichik termik kuyish izi",
      "Yaradorning bel-dumg‘aza sohasidagi mushaklar cho‘zilishi va yuzaki lat yeyishi",
    ],
    rationales: [
      "Bosh suyagi asosi singanda naycha sinish tirqishi orqali to‘g‘ridan-to‘g‘ri miya bo‘shlig‘iga kirib ketishi xavfi mavjud (bunday holda NPA qo‘yilmaydi).",
      "Qo‘l sinishi nafas yo‘li naychasiga qarshi ko‘rsatma emas.",
      "Oyoq jarohati NPA qo‘llashga xalaqit bermaydi.",
      "Bel mushaklari shikastlanishi burun-halqum anatomiyasiga aloqador emas.",
    ],
    explanation:
      "Qonayotgan yoki singan bosh jarohatlarida yarador yonbosh holatda (Recovery position) nafas yo‘li ochiq holda ushlanadi.",
  },
  {
    id: "combat-tibbiy-11",
    combatBranch: "tibbiy",
    difficulty: "advanced",
    principle: "Taktik tibbiy · Ochiq pnevmotoraks va okklyuzion plastir",
    q: "Ko‘krak qafasining teshib o‘tgan jarohatida (so‘ruvchi yara / ochiq pnevmotoraks) havo o‘tkazmaydigan okklyuzion plastir (Chest seal) qaysi nafas fazasida yopishtiriladi?",
    options: [
      "Yara atrofidagi qon va terini artgach, yarador nafasni to‘liq CHIQARIB bo‘lgan lahzada",
      "Yarador eng chuqur nafas OLIB, ko‘krakni shishirib ushlab turgan cho‘qqi fazasida",
      "Nafas olish o‘rtasida, yara ustiga oddiy quruq g‘ovak bint qo‘yib bog‘lagan holda",
      "Kirish va chiqish teshiklaridan bittasini yopib, ikkinchisini drenaj uchun ochiq qoldirib",
    ],
    rationales: [
      "Nafas chiqarish oxirida plevra bo‘shlig‘idagi ortiqcha havo tashqariga chiqib ketgan bo‘ladi va shunda yopish o‘pka siqilishini kamaytiradi.",
      "Chuqur nafas olish paytida plevra bo‘shlig‘i havo bilan to‘lib qoladi.",
      "Oddiy quruq bint havo o‘tkazadi — germetik (okklyuzion) klapanli yoki 3 tomoni yopilgan plastir zarur.",
      "Kirish va chiqish teshiklarining IKKALASI HAM (orqa tomon tekshirilib) germetik yopilishi shart!",
    ],
    explanation:
      "Ko‘krak jarohatida doimo yaradorning orqasini ham aylantirib chiqish teshigi bor-yo‘qligini tekshirish majburiydir.",
  },
  {
    id: "combat-tibbiy-12",
    combatBranch: "tibbiy",
    difficulty: "standard",
    principle: "Taktik tibbiy · Gemorragik shok belgilari",
    q: "Ko‘p qon yo‘qotgan yaradorda gemorragik shok rivojlanayotganining eng ishonchli dastlabki klinik belgilari qaysilar?",
    options: [
      "Ong chalkashishi, daqiqasiga 120 dan tez va zaif puls, sovuq nam ter hamda bilak pulsi yo‘qolishi",
      "Yuzning qizarishi, quruq issiq ter va yurak pulsining daqiqasiga 45 tagacha sekinlashuvi",
      "Kuchli chanqoqlik bilan birga arterial qon bosimining 200/120 mm gacha keskin ko‘tarilishi",
      "Barmoq uchlarining qizarishi va nafas olish ritmining sekinlashib barqarorlashib qolishi",
    ],
    rationales: [
      "Tana muhim a’zolarni (miya, yurak) saqlash uchun periferik tomirlarni toraytiradi: teri soviydi, bilak pulsi yo‘qoladi va miya kislorodsizlanib ong buziladi.",
      "Issiq ter va sekin puls gemorragik shok belgisi emas (sekin puls neyrogen shok yoki sportchilarga xos).",
      "Qon ketganda arterial bosim tushadi, oshmaydi (dastlab kompensatsiya bo‘lsa-da, keyin keskin pasayadi).",
      "Shokda nafas tezlashadi (taxipnoe) va organizm umumiy reaksiya beradi.",
    ],
    explanation:
      "Bilak arteriyasida puls sezilmasligi va ong chalkashishi shoshilinch evakuatsiya (Qizil toifa) belgisidir.",
  },
  {
    id: "combat-tibbiy-13",
    combatBranch: "tibbiy",
    difficulty: "standard",
    principle: "Taktik tibbiy · Barqaror yonbosh holat (Recovery position)",
    q: "Nafas olayotgan, ammo hushsiz (koma holatidagi) yaradorni xavfsiz joyda nima uchun barqaror yonbosh holatga yotqizish zarur?",
    options: [
      "Til orqaga tushib nafas yo‘lini to‘smasligi va qon yoki qusuq o‘pkaga ketmasligi uchun",
      "Yaradorning yurak urish chastotasini tinchlantirib, bosimni ikki barobar kamaytirish uchun",
      "Oyoq va qo‘l suyaklaridagi yopiq sinishlarni tabiiy vazn ostida o‘z joyiga tushirish uchun",
      "Tananing qon bosimini ko‘tarib, bemorning hushiga kelishini 30 soniya ichida tezlashtirish uchun",
    ],
    rationales: [
      "Chalqancha yotgan hushsiz odamda til bo‘shashib halqumni yopadi; yonbosh holat tabiiy drenaj va ochiq nafas yo‘lini saqlaydi.",
      "Yonbosh holat yurak urishini sun’iy sekinlashtirmaydi.",
      "Suyak sinishlari shina bilan mahkamlanadi.",
      "Qon bosimi tushganda oyoqlarni biroz ko‘tarish yordam bersa-da, hushsiz bemorda nafas yo‘li ustuvordir.",
    ],
    explanation:
      "Hushsiz yaradorni nazoratsiz chalqancha holatda qoldirish nafas yo‘li tiqilishiga olib keladi!",
  },
  {
    id: "combat-tibbiy-14",
    combatBranch: "tibbiy",
    difficulty: "advanced",
    principle: "Taktik tibbiy · Qorin jarohati (Evisteratsiya) da yordam",
    q: "Qorin bo‘shlig‘i katta jarohatlanib, ichki a’zolar (ichak halqalari) tashqariga chiqib qolganda (Evisteratsiya) to‘g‘ri birinchi yordam qanday?",
    options: [
      "A’zolarni ITARMASDAN nam steril mato bilan yopib, tizzalarni bukib chalqancha yotqizish",
      "Mikrob tushmasligi uchun chiqib qolgan ichaklarni qo‘l bilan bosib qorin bo‘shlig‘iga qaytarish",
      "Jarohat ustiga spirt va yod eritmasini quyib, quruq paxta bilan mahkam bog‘lab qo‘yish",
      "Yaradorga chanqog‘ini qondirish uchun kamida 1 litr sovuq suv ichirib yuborish",
    ],
    rationales: [
      "Tashqaridagi ifloslangan a’zolarni ichkariga qaytarish og‘ir peritonitga olib keladi; nam yopish qurish va nekrozni to‘xtatadi, bukilgan tizzalar qorin mushagini bo‘shatadi.",
      "Ichkariga tiqish ichak teshilishini kengaytiradi va o‘tkir infeksiya tarqatadi.",
      "Spirt va quruq paxta nozik ichak pardasini kuydirib yopishib qoladi.",
      "Qorin jarohatida suv ichirish va ovqatlantirish qat’iyan taqiqlanadi!",
    ],
    explanation:
      "Fiziologik eritma (yoki toza suv) bilan namlangan mato va issiq termo-adyol evakuatsiyagacha a’zolarni saqlaydi.",
  },
  {
    id: "combat-tibbiy-15",
    combatBranch: "tibbiy",
    difficulty: "advanced",
    principle: "Taktik tibbiy · Ko‘z jarohati protokoli",
    q: "Parcha yoki tosh tegib jarohatlangan ko‘z sohasiga taktika dala yordamida qanday bog‘lam qo‘yiladi?",
    options: [
      "Ko‘z olmasiga bosim bermaydigan qattiq ko‘z qalqoni qo‘yiladi; parcha sug‘urilmaydi",
      "Qon ketishini to‘xtatish uchun ko‘z olmasiga doka rulon bilan bosuvchi bog‘lam o‘raladi",
      "Ko‘zga kirib qolgan metall parchasini pinset bilan tortib olib, ko‘zni siqib artiladi",
      "Ko‘zni yuvish uchun spirtli nam salfetka bilan ko‘z qovoqlarini ichkarisidan artiladi",
    ],
    rationales: [
      "Qattiq qalqon (yoki plastmassa stakan/tugma qopqoq) tashqi tegishdan himoyalaydi, lekin ko‘z olmasini siqib ichki suyuqlik oqishiga sabab bo‘lmaydi.",
      "Ko‘zga bosim berish ko‘z olmasining yorilishiga va butunlay ko‘r bo‘lishga olib keladi!",
      "Qadalgan parchani tortish ko‘z ichi bosimini tushirib tiklanmas zarar yetkazadi.",
      "Spirt ko‘z shox pardasini kuydirib yuboradi.",
    ],
    explanation:
      "Ko‘z jarohatida «Ko‘zga bosma, yot jismni sug‘urma, qattiq qalqon bilan yop!» qoidasi amal qiladi.",
  },
  {
    id: "combat-tibbiy-16",
    combatBranch: "tibbiy",
    difficulty: "standard",
    principle: "Taktik tibbiy · Suyak sinishida shina qo‘yish qoidasi",
    q: "Oyoq yoki qo‘l suyaklari singanda transport shinasi (immobilizatsiya) qanday bo‘g‘imlarni qamrab olishi shart?",
    options: [
      "Sinish joyidan yuqoridagi va pastdagi kamida IKKITA qo‘shni bo‘g‘imni mahkamlash",
      "Sinish chizig‘ining o‘zini qisqa 10 sm li taxtacha bilan bo‘g‘imlarga tegmay o‘rash",
      "Suyakni joyiga tushirish uchun avval tortib to‘g‘rilab, keyin bitta bo‘g‘imsiz bog‘lash",
      "Ochiq sinishda chiqib turgan suyak uchini qo‘l bilan bosib mushak ichkarisiga kiritish",
    ],
    rationales: [
      "Agar qo‘shni bo‘g‘imlar qimirlasalar, singan suyak parchalari mushak va tomirlarni ichkaridan kesib og‘ir shok chaqiradi (son suyagida — uchta bo‘g‘im).",
      "Bo‘g‘imlarni fikslamasdan qo‘yilgan shina suyak harakatini to‘xtata olmaydi.",
      "Suyakni qo‘pol tortib to‘g‘rilash tomir va nervlarni uzib yuborishi mumkin (puls yo‘q bo‘lgandagina ehtiyotlab tortiladi).",
      "Ochiq suyak uchini ichkariga tiqish suyak infeksiyasiga (osteomiyelit) olib keladi.",
    ],
    explanation:
      "Shina qo‘yishdan avval ham, keyin ham barmoqlardagi puls va sezuvchanlik tekshiriladi.",
  },
  {
    id: "combat-tibbiy-17",
    combatBranch: "tibbiy",
    difficulty: "standard",
    principle: "Taktik tibbiy · Kuyish jarohatida birinchi yordam",
    q: "Termik kuyish olgan jangchiga dala sharoitida birinchi yordam ko‘rsatishda qaysi harakat MUTLAQO noto‘g‘ri va xavfli?",
    options: [
      "Kuygan teriga yog‘, krem, tish pastasi surtish, pufaklarni yorish va kiyimni yulib olish",
      "Olovni o‘chirib, erimagan bo‘sh kiyim va taqinchoqlarni ehtiyotkorlik bilan kesib olish",
      "Kuygan joyni toza salqin suv bilan 15–20 daqiqa sovitib, toza mato yopish",
      "Keng kuyishlarda yaradorni gipotermiyadan saqlash uchun ustini issiq adyol bilan o‘rash",
    ],
    rationales: [
      "Yog‘ va kremlar issiqlikni teri ichida qamab kuyish chuqurligini oshiradi; yopishgan matoni yulish terini ko‘chirib infeksiya kiritadi.",
      "Taqinchoq va uzuklar shish paydo bo‘lishidan oldin yechiladi (shishganda tomirni bo‘g‘adi).",
      "Salqin suv issiqlik tarqalishini to‘xtatadi, toza mato esa infektsiyadan asraydi.",
      "Kuygan teri issiqlikni tez yo‘qotgani uchun tanani issiq saqlash juda muhim.",
    ],
    explanation:
      "Kuyishda muz bo‘lagi ham qo‘yilmaydi (qo‘shimcha sovuq urishini keltirib chiqaradi) — salqin suv va quruq toza bog‘lam ishlatiladi.",
  },
  {
    id: "combat-tibbiy-18",
    combatBranch: "tibbiy",
    difficulty: "standard",
    principle: "Taktik tibbiy · Issiqlik urishi (Teplovoy udar)",
    q: "Issiq yoz kunlarida og‘ir zirhli kiyimda marsh paytida askarda issiqlik urishi (hush chalkashishi, +40°C harorat) boshlanganda tez sovitish uchun muz/ho‘l sochiq qayerga qo‘yiladi?",
    options: [
      "Zirhli himoyani yechib, yirik tomirlar o‘tgan bo‘yin yonlari, qo‘ltiq osti va chov sohalariga",
      "Oyoq kiyim ustidan tovon qismiga, jangovar zirh va kiyimlarni yechmasdan qoldirib",
      "Boshning tepa qismiga suv sepib, jangchini quyosh ostida tez yurgizib shamollatib turish",
      "Tana haroratini me’yorlash uchun qalin jun adyolga o‘rab, issiq shirin choy ichirish",
    ],
    rationales: [
      "Bo‘yin (uyqu arteriyasi), qo‘ltiq va chovda yirik qon tomirlar teri yuzasiga yaqin o‘tgani uchun butun qon oqimini tez sovitadi.",
      "Zirh va kiyim issiqlik chiqishiga to‘sqinlik qiladi — darhol yechilishi shart.",
      "Harakat issiqlik ishlab chiqarishni yanada oshiradi.",
      "Issiq choy va jun adyol issiqlik urishini yanada og‘irlashtiradi.",
    ],
    explanation:
      "Issiqlik urishi miya va ichki a’zolarni tez shikastlaydi — «Avval sovit, keyin tashib ket!» qoidasi ishlaydi.",
  },
  {
    id: "combat-tibbiy-19",
    combatBranch: "tibbiy",
    difficulty: "standard",
    principle: "Taktik tibbiy · Sovuq urishida (Otmorojeniye) birinchi yordam",
    q: "Qishki mashqlarda qo‘l yoki yuzning sovuq urgan (oqargan, sezgisiz) qismini qizdirishda qaysi usul qat’iyan TAQIQLANADI?",
    options: [
      "Qor bilan ishqalash, qo‘pol massaj qilish yoki olov/qaynoq suvga yaqinlashtirib tez qizdirish",
      "Iliq xonaga olib kirib, quruq ko‘p qavatli issiq paxta-doka bog‘lam bilan o‘rash",
      "Hushida bo‘lsa iliq shirin choy berib, tananing umumiy haroratini asta-sekin tiklash",
      "Ho‘l bo‘lgan qo‘lqop va paypoqlarni yechib, quruq issiq kiyim bilan almashtirish",
    ],
    rationales: [
      "Sovuq urgan to‘qimada mayda muz kristallari hosil bo‘ladi; qor bilan ishqalash terini tirnaydi va kapillyarlarni yirtib gangrenaga olib keladi.",
      "Issiqlik izolyatsiyalovchi quruq bog‘lam to‘qimani ichkaridan qon oqimi bilan bir tekis isitish imkonini beradi.",
      "Iliq shirin ichimlik energiya va ichki issiqlikni oshiradi.",
      "Ho‘l kiyim issiqlikni havodan 25 barobar tezroq tortib oladi.",
    ],
    explanation:
      "Sovuq urishda qoida: «Ichkaridan tashqariga asta isitish, ishqalamaslik va qayta muzlashga yo‘l qo‘ymaslik!».",
  },
  {
    id: "combat-tibbiy-20",
    combatBranch: "tibbiy",
    difficulty: "advanced",
    principle: "Taktik tibbiy · Tibbiy saralash — Triaj (Triage)",
    q: "Ko‘plab yaradorlar bo‘lganda o‘tkaziladigan tibbiy saralashda (Triaj) «Qizil» (Urgent/Immediate) guruhiga kimlar kiritiladi?",
    options: [
      "Hayotiga xavfli, ammo shoshilinch yordam va evakuatsiya bilan tirik qolish ehtimoli yuqori yarador",
      "Mustaqil yura oladigan, yengil yuzaki tirnalish yoki kichik barmoq jarohati olgan yaradorlar",
      "Hayot bilan mos kelmaydigan og‘ir jarohatli, tirik qolish ehtimoli qolmagan terminal bemorlar",
      "Bo‘g‘imlari yengil cho‘zilgan, shoshilinch jarrohlik aralashuviga muhtoj bo‘lmagan barqaror bemorlar",
    ],
    rationales: [
      "Qizil toifa (masalan, qon yo‘qotayotgan, nafas yo‘li buzilgan, ko‘krak jarohati olgan) 1-navbatda qutqariladi.",
      "Yura oladigan yengil yaradorlar — Yashil («Minimal») toifadir.",
      "Umidsiz og‘ir bemorlar — Qora/Kulrang («Expectant») toifasida tinchlantiruvchi yordam oladi.",
      "Barqaror, kechiktirish mumkin bo‘lgan sinishlar — Sariq («Delayed») toifasidir.",
    ],
    explanation:
      "Triajning maqsadi — cheklangan resurs bilan eng ko‘p sonli inson hayotini saqlab qolishdir.",
  },
  {
    id: "combat-tibbiy-21",
    combatBranch: "tibbiy",
    difficulty: "standard",
    principle: "Taktik tibbiy · Tanaga qadalgan yot jism (Parcha/Pichoq)",
    q: "Yaradorning ko‘kragi, qorni yoki soniga katta metall parcha yoki pichoq qadalib turgan bo‘lsa, dala sharoitida nima qilish kerak?",
    options: [
      "Yot jismni tortib olmasdan, atrofiga valik qo‘yib qimirlamaydigan qilib fiksatsiyalash",
      "Infeksiya tushmasligi uchun parchani sug‘urib olib, yarani spirtli eritma bilan yuvish",
      "Parchaning uchi kiyimga tegmasligi uchun uni yarmidan qayirib ichkariga bosib qo‘yish",
      "Yaradorni yot jism ustiga ag‘darib yotqizish orqali qon oqishini bosib to‘xtatish",
    ],
    rationales: [
      "Qadalgan jismning o‘zi ko‘pincha kesilgan yirik tomirni tiqin kabi berkitib turadi; uni tortib olish bir necha soniyada o‘limli qon ketishiga sabab bo‘ladi.",
      "Sug‘urish operatsiya xonasida jarroh qo‘li bilan qilinadi.",
      "Qayirish va sindirish ichki to‘qimalarni qo‘shimcha yirtadi.",
      "Yot jism ustiga yotqizish uni chuqurroq kirgizib yuboradi.",
    ],
    explanation:
      "Bunga yonoqdan nafas yo‘lini to‘sib qo‘ygan yoki ko‘krak reanimatsiyasiga bevosita xalaqit beruvchi juda kam holat istisno bo‘ladi.",
  },
  {
    id: "combat-tibbiy-22",
    combatBranch: "tibbiy",
    difficulty: "advanced",
    principle: "Taktik tibbiy · Amputatsiya bo‘lgan qismni saqlash",
    q: "Barmoq yoki qo‘l qismi to‘liq uzilganda (amputatsiya) uni mikrojarrohlik yo‘li bilan tiklash imkonini saqlab qolish uchun qay tartibda tashish kerak?",
    options: [
      "Nam toza dokaga o‘rab germetik paketga solish va o‘sha paketni muzli suv idishiga joylash",
      "Uzilgan qismni to‘g‘ridan-to‘g‘ri quruq muz bo‘laklari ichiga ko‘mib sovitib tashish",
      "Spirt yoki vodorod peroksid to‘ldirilgan germetik idish ichida suzdirib gospitalga olib borish",
      "Sovitishsiz quruq mato ichida issiq cho‘ntakda saqlagan holda evakuatsiyaga olib chiqish",
    ],
    rationales: [
      "Paket ichidagi namlik to‘qimani quritmaydi, tashqaridagi muzli suv esa +4°C da hujayra hayotiyligini uzaytiradi (bevosita muzga tegsa to‘qima muzlab o‘ladi).",
      "To‘g‘ridan-to‘g‘ri muzga tegish hujayralarni sovuq urishi bilan nobud qiladi.",
      "Spirt va peroksid to‘qimalarni kimyoviy kuydirib tiklashga yaroqsiz qiladi.",
      "Issiq joyda to‘qima bir necha o‘n daqiqada chiriy boshlaydi.",
    ],
    explanation:
      "«Quruq sovuq paket» (to‘qima nam dokada, muz paket tashqarisida) — replantatsiya shansini saqlovchi yagona usuldir.",
  },
  {
    id: "combat-tibbiy-23",
    combatBranch: "tibbiy",
    difficulty: "standard",
    principle: "Taktik tibbiy · Yurak-o‘pka reanimatsiyasi (CPR)",
    q: "Katta yoshli jabrlanuvchida nafas va yurak urishi to‘xtaganda ko‘krak qafasini bilvosita massaj qilish (CPR) chuqurligi va chastotasi qanday?",
    options: [
      "Chuqurligi 5–6 sm, chastotasi daqiqasiga 100–120 marta (30 bosish : 2 nafas nisbatda)",
      "Chuqurligi 1–2 sm, chastotasi daqiqasiga 50–60 marta (15 bosish : 5 nafas nisbatda)",
      "Chuqurligi 10–12 sm, chastotasi daqiqasiga 160–180 marta (yuqori qorin sohasiga bosib)",
      "Chuqurligi 3 sm, chastotasi daqiqasiga 40 marta (sun’iy nafas berishsiz pauzalar bilan)",
    ],
    rationales: [
      "5–6 sm chuqurlik va 100–120/daq ritm yurakni yetarlicha siqib, miyaga minimal qon aylanishini ta’minlaydi; har bosishdan keyin ko‘krak to‘liq qaytishi kerak.",
      "1–2 sm bosim yurakka yetib bormaydi va qon haydamaydi.",
      "10–12 sm chuqurlik ko‘krak qafasi a’zolarini ezib yuboradi.",
      "40/daq chastota miya kislorod ta’minoti uchun yetarli emas.",
    ],
    explanation:
      "Eslatma: jang maydonida ko‘p qon ketishi tufayli yuragi to‘xtagan bemorga emas, tok/cho‘kish/portlash travmasiz to‘xtashda CPR eng samarali.",
  },
  {
    id: "combat-tibbiy-24",
    combatBranch: "tibbiy",
    difficulty: "standard",
    principle: "Taktik tibbiy · O‘t ostida yaradorni tashish (Rautek/Sudrash)",
    q: "Dushman o‘ti ostida yotgan yarador askarni yakka o‘zi panaga olib chiqishning eng tez va profilni past saqlovchi usuli qaysi?",
    options: [
      "Past holatda zirhli jilet orqa evakuatsiya tutqichi yoki bel kamaridan ushlab sudrab olib chiqish",
      "Yaradorni yelkalarga ko‘tarib, tikka turgan holda eng tez yo‘l bilan yugurib olib chiqish",
      "Yaradorni qo‘llaridan tik ko‘tarib, ikki askar bo‘lib boshini baland tutib sekin yurish",
      "O‘sha joyda zambil yig‘ib, yaradorni unga bog‘lab keyin xavfsiz panaga ko‘tarib olish",
    ],
    rationales: [
      "Sudrash (Drag) ikkala jangchini ham yer sathida past tutib, o‘qqa duchor bo‘lish ehtimolini kamaytiradi; zambil esa panada (TFC) ishlatiladi.",
      "Tik turib ko‘tarish ikki odamni bir zumda snayper va pulemyot nishoniga aylantiradi.",
      "O‘t ostida tik yurish taqiqlanadi.",
      "Zambil yig‘ish ochiq o‘q ostida ko‘p vaqt oladi.",
    ],
    explanation:
      "Zamonaviy jangovar jiletlar orqasida maxsus mustahkam evakuatsiya tutqichi («Drag handle») aynan shu maqsad uchun tikiladi.",
  },
  {
    id: "combat-tibbiy-25",
    combatBranch: "tibbiy",
    difficulty: "standard",
    principle: "Taktik tibbiy · Shaxsiy aptechka (IFAK) joylashuvi",
    q: "Bo‘linmadagi barcha jangchilar o‘z shaxsiy taktik aptechkasini (IFAK) ekipirovkada nima uchun BIR XIL kelishilgan joyda olib yurishlari shart?",
    options: [
      "Yordam beruvchi safdosh ko‘zi yumilgan holda ham yaradorning o‘z jihozini darhol topishi uchun",
      "Saf tekshiruvida barcha askarlarning kiyimi bir xil ko‘rinishi va reglamentga mos chiqishi uchun",
      "Aptechka og‘irligi avtomat og‘irligini muvozanatlab, uzoq marshda bel yuklamasini tenglash uchun",
      "Yordam ko‘rsatuvchi askar yaradorning aptechkasini emas, o‘z aptechkasini tez almashtirishi uchun",
    ],
    rationales: [
      "Oltin qoida: yordamchi o‘z aptechkasini sarflamaydi (o‘zi ham bir daqiqadan keyin yaralanishi mumkin) — u yaradorning standart joydagi IFAK ini ishlatadi!",
      "Asosiy sabab estetika emas, tunda va tutunda ham soniyalar ichida topishdir.",
      "IFAK og‘irligi ~0,5–0,8 kg bo‘lib, muvozanat uchun emas.",
      "Aksincha, doimo yaradorning o‘z aptechkasidagi turniket va bint ishlatiladi.",
    ],
    explanation:
      "Turniket esa aptechka ichida emas, har ikki qo‘l yetadigan tashqi g‘ilofda ochiq turishi shart.",
  },

  // ===================== 5. MUTAXASIS TAYYORGARLIGI (25 ta) =====================
  {
    id: "combat-mutaxasis-1",
    combatBranch: "mutaxasis",
    difficulty: "standard",
    principle: "Mutaxasis · Topografiya: To‘g‘ri va teskari azimut",
    q: "Bo‘linma mo‘ljalga qarab 75° magnit azimut bo‘yicha harakatlandi. Xuddi shu yo‘l bilan orqaga qaytish uchun teskari azimut qanchaga teng bo‘ladi?",
    options: ["255°", "155°", "105°", "285°"],
    rationales: [
      "Teskari azimut = To‘g‘ri azimut ± 180° (75° < 180° bo‘lgani uchun 75° + 180° = 255°).",
      "155° (80° qo‘shilgan xato qiymat — qarama-qarshi yo‘nalish emas).",
      "180° − 75° = 105° deb noto‘g‘ri ayirilgan.",
      "360° − 75° = 285° deb simmetrik burchak olingan.",
    ],
    explanation:
      "Agar azimut 180° dan kichik bo‘lsa 180° qo‘shiladi; 180° dan katta bo‘lsa 180° ayiriladi.",
  },
  {
    id: "combat-mutaxasis-2",
    combatBranch: "mutaxasis",
    difficulty: "professor",
    principle: "Mutaxasis · Magnit og‘ish va direksion burchak",
    q: "Xarita bo‘yicha o‘lchangan direksion burchak (α) dan kompas uchun magnit azimutga (Am) o‘tishda qaysi tuzatishlar hisobga olinadi?",
    options: [
      "Shimoliy yo‘nalishlar o‘rtasidagi burchaklar — magnit og‘ish va meridian yaqinlashuvi",
      "Xarita masshtabi bo‘yicha santimetrlarni joydagi kilometrlarga o‘tkazish koeffitsienti",
      "Joyning dengiz sathidan balandligi hamda joriy atmosfera bosimi o‘zgarishi qiymati",
      "Gorizontallar oralig‘i balandligi va nishablik qiyalik burchagining o‘rtacha kattaligi",
    ],
    rationales: [
      "Xaritadagi vertikal to‘r chizig‘i (direksion), haqiqiy qutb (geografik) va magnit qutb bir nuqtada yotmaydi; ular orasidagi δ va γ burchaklar tuzatiladi.",
      "Masshtab masofa uchun ishlatiladi, burchakka aloqador emas.",
      "Balandlik va bosim burchak o‘qishini o‘zgartirmaydi.",
      "Gorizontal qiyalik magnit ignasi og‘ishini belgilamaydi.",
    ],
    explanation:
      "Uzoq masofali marshlarda (10+ km) va artilleriya o‘tini boshqarishda 2–5° lik tuzatish yuzlab metr xatoni oldini oladi.",
  },
  {
    id: "combat-mutaxasis-3",
    combatBranch: "mutaxasis",
    difficulty: "standard",
    principle: "Mutaxasis · Topografik xarita masshtabi",
    q: "1:25 000 masshtabli topografik xaritada ikki nuqta orasidagi masofa chizg‘ichda 4 sm chiqdi. Joydagi haqiqiy masofa necha metrga teng?",
    options: ["1000 metr", "400 metr", "2000 metr", "100 metr"],
    rationales: [
      "1:25 000 masshtabda 1 sm = 25 000 sm = 250 m. Demak, 4 sm × 250 m = 1000 m.",
      "400 m — 1:10 000 masshtabdagi 4 sm ga teng (1 sm = 100 m).",
      "2000 m — 1:50 000 masshtabdagi 4 sm ga teng (1 sm = 500 m).",
      "100 m — 1:25 000 xaritada bor-yo‘g‘i 4 millimetrni tashkil etadi.",
    ],
    explanation:
      "Xarita sonli masshtabidan oxirgi ikkita nolni olib tashlasak, 1 sm dagi metrlar soni chiqadi.",
  },
  {
    id: "combat-mutaxasis-4",
    combatBranch: "mutaxasis",
    difficulty: "advanced",
    principle: "Mutaxasis · Bergshtrix va relyef shakli",
    q: "Topografik xaritadagi berk halqasimon gorizontal chizig‘ida qisqa chiziqchalar (bergshtrixlar) halqa tashqarisiga qarab yo‘nalgan bo‘lsa, bu qanday relyef shakli?",
    options: [
      "Tepalik yoki tog‘ cho‘qqisi — tashqariga qarab pasayib boruvchi balandlik",
      "Chuqurlik yoki botiqlik — markazga qarab pasayib boruvchi chuqur pastlik",
      "Tik vertikal jarlik chizig‘i — qiyaliksiz keskin uzilish chegarasi",
      "Daryo oqimining shimoldan janubga burilish qismidagi o‘zan o‘zgarishi nuqtasi",
    ],
    rationales: [
      "Bergshtrix doimo nishablik tushish (pasayish) tomonini ko‘rsatadi: tashqariga qaragan bo‘lsa markaz baland (tepalik), ichkariga qaragan bo‘lsa markaz past (chuqurlik).",
      "Chuqurlikda bergshtrix halqaning ichki tomoniga qaratib chiziladi.",
      "Jarlik tishli qalin chiziq bilan belgilanadi.",
      "Daryo oqimi strelka bilan ko‘rsatiladi.",
    ],
    explanation:
      "Bergshtrixlar «suv qaysi tomonga oqib tushishini» ko‘rsatuvchi ishoradir.",
  },
  {
    id: "combat-mutaxasis-5",
    combatBranch: "mutaxasis",
    difficulty: "standard",
    principle: "Mutaxasis · Xaritada gorizontallar balandlik kesimi",
    q: "1:50 000 masshtabli standart tekis/tepalik hudud xaritasida qo‘shni asosiy gorizontallar orasidagi balandlik farqi («Vysota secheniya») odatda qancha olinadi?",
    options: ["10 metr", "1 metr", "50 metr", "100 metr"],
    rationales: [
      "1:50 000 xaritada asosiy kesim 10 m, 1:25 000 da 5 m, 1:100 000 da esa 20 m qilib belgilangan (masshtabning o‘n mingdan bir ulushining ikki barobari).",
      "1 m kesim o‘ta yirik 1:5 000 qurilish planlarida ishlatiladi.",
      "50 m kesim kichik masshtabli 1:200 000 yoki baland tog‘li xaritalarda uchraydi.",
      "100 m kesim 1:500 000 / 1:1 000 000 xaritalarga xos.",
    ],
    explanation:
      "Har bir xarita ramkasi ostida aniq kesim balandligi («Sploshniye gorizontali provedeni cherez 10 m») yozilgan bo‘ladi.",
  },
  {
    id: "combat-mutaxasis-6",
    combatBranch: "mutaxasis",
    difficulty: "advanced",
    principle: "Mutaxasis · «Ulitka» usuli bilan koordinata uzatish",
    q: "Xarita kvadratini (1×1 km) ichidan yana 9 ta kichik katakka bo‘luvchi «Ulitka» (Snail / MGRS) tizimining asosiy maqsadi nima?",
    options: [
      "Asboblarsiz 5–10 soniyada radioefirda nishon o‘rnini ~300 m yoki 100 m aniqlikda uzatish",
      "Xaritadagi daryo chuqurligi va oqim tezligini kompas burchagi yordamida hisoblash",
      "Kechasi xaritani chiroqsiz o‘qish uchun lyuminessent fosforli to‘r naqshini belgilash",
      "Magnit og‘ish burchagini har 10 kilometr marshrutda kompensatsiya qilib nolga tushirish",
    ],
    rationales: [
      "Kvadrat raqami + ulitka raqami (1 dan 9 gacha soat strelkasi bo‘yicha, markaz 9) tezkor artilleriya va guruhlar o‘zaro nishon almashishini ta’minlaydi.",
      "Ulitka gidrologik chuqurlikni o‘lchamaydi.",
      "Ulitka — koordinata to‘ri shifri, yoritgich emas.",
      "Magnit og‘ish joyning geografik maydoniga bog‘liq.",
    ],
    explanation:
      "Shuningdek standart SK-42 tizimida avval X (shimolga, gorizontal chiziq), keyin Y (sharqqa, vertikal chiziq) o‘qiladi.",
  },
  {
    id: "combat-mutaxasis-7",
    combatBranch: "mutaxasis",
    difficulty: "professor",
    principle: "Mutaxasis · Tungi ko‘rish asbobi (PND/NVG) vs Termovizor",
    q: "Elektron-optik kuchaytirgichli tungi ko‘rish asbobi (NVG) va issiqlik tasvirli termovizor (Teplovizor) ning ishlash prinsipi bo‘yicha bosh farqi nimada?",
    options: [
      "NVG qoldiq yorug‘likni kuchaytiradi; termovizor obyektlarning issiqlik nurlanishini o‘qiydi",
      "Termovizor to‘liq zulmatda ishlamaydi; NVG esa qalin beton devor ortini ko‘rib chiqadi",
      "NVG tana issiqligini qizil rangda, termovizor esa yashil fosforli yorug‘lik tasvirida beradi",
      "Har ikki asbob ham infraqizil projektor fonarini yoqmasdan tungi relyefni ajrata olmaydi",
    ],
    rationales: [
      "Termovizor zulmatda va yupqa tutun/chang ichida ham issiq obyektni ajratadi; NVG esa relyef detallarini (o‘qish, simlar, yuzlar) aniqroq ko‘rsatadi.",
      "Hech biri qalin beton devor ortini ko‘rmaydi; aksincha termovizor mutlaq qorong‘ida ishlaydi.",
      "Issiqlik xaritasini termovizor beradi, yashil/oq fosfor esa NVG tasviridir.",
      "Termovizor passiv bo‘lib, nur tarqatmaydi (IK-fonar unga kerak emas).",
    ],
    explanation:
      "Muhim detal: faol IK-fonar yoqilgan NVG dushmanning NVG si orqali bir necha kilometrdan yorqin proyektor bo‘lib ko‘rinadi!",
  },
  {
    id: "combat-mutaxasis-8",
    combatBranch: "mutaxasis",
    difficulty: "advanced",
    principle: "Mutaxasis · Lazerli masofa o‘lchagich (Dalnomer) xatoliklari",
    q: "Lazerli masofa o‘lchagich bilan tuman, yomg‘ir yoki deraza oynasi orqali masofani o‘lchashda qanday xato yuzaga keladi?",
    options: [
      "Nur deraza yoki tumandan qaytib, uzoq nishon o‘rniga yaqin to‘siq masofasini ko‘rsatadi",
      "Lazer nuri oynadan o‘tganda tezligi ortib, haqiqiy masofani ikki barobar kamaytiradi",
      "Lazer nuri yomg‘ir tomchilarida kuchayib, 10 km gacha bo‘lgan masofani aniqroq beradi",
      "O‘lchagich akkumulyatori nam havoda kuchlanishni yo‘qotib, noto‘g‘ri magnit azimut beradi",
    ],
    rationales: [
      "Asbob birinchi qaytgan kuchli impulsni («First target») hisobga olishi sababli shox, sim yoki shishadan qaytgan signal xato beradi (yoki «Last target» rejimi yoqiladi).",
      "Yorug‘lik tezligi oynada biroz sekinlashadi, lekin xatolik qaytish signali sabablidir.",
      "Yomg‘ir va tuman lazer nurini sochib, masofa chegarasini keskin qisqartiradi.",
      "Masofa o‘lchagichning asosiy xatosi optik qaytish bilan bog‘liq.",
    ],
    explanation:
      "Shuningdek, zamonaviy dushman lazer detektorlari sizning lazer nuringiz yo‘nalishini aniqlashi mumkin — keraksiz nishonga lazer tutmaslik lozim.",
  },
  {
    id: "combat-mutaxasis-9",
    combatBranch: "mutaxasis",
    difficulty: "standard",
    principle: "Mutaxasis · Harbiy durbin (B8×30 / B6×30) belgilari",
    q: "Harbiy kuzatuv durbinining korpusidagi «B 8×30» yozuvi qaysi ikkita texnik parametrni anglatadi?",
    options: [
      "8 karra optik kattalashtirish va obyektiv oldingi linzasi diametrining 30 mm ekanligini",
      "800 metr minimal va 3000 metr maksimal aniq ko‘rish masofasi chegaralarini",
      "8 minglik burchak to‘ri shkalasi va 30 gradus umumiy gorizontal ko‘rish maydonini",
      "8 ta ichki shisha prizma soni va 30 millimetrli okulyar fokus uzunligini",
    ],
    rationales: [
      "Birinchi son — kattalashtirish darajasi (8x), ikkinchisi — yorug‘lik yig‘uvchi obyektiv diametri (30 mm).",
      "Durbin cheksiz uzoqlikni ham kattalashtiradi, bular masofa raqami emas.",
      "Burchak shkalasi 0-05/0-10 minglikdan iborat.",
      "Prizmalar soni belgilashga kiritilmaydi.",
    ],
    explanation:
      "«8×30» — kunduzgi taktik kuzatuv uchun ideal: qo‘l titrashi hali kam, yorug‘lik esa yetarli.",
  },
  {
    id: "combat-mutaxasis-10",
    combatBranch: "mutaxasis",
    difficulty: "standard",
    principle: "Mutaxasis · Radiostansiyada «Squelch» (Shovqin so‘ndirgich)",
    q: "Portativ radiostansiyadagi «Squelch» (ShP — shumopodavitel) sozlamasi haddan tashqari yuqoriga ko‘tarilsa nima sodir bo‘ladi?",
    options: [
      "Efirdagi fon shovqini o‘chadi, ammo uzoqdan kelayotgan kuchsiz, muhim signallar ham eshitilmay qoladi",
      "Radiostansiyaning uzatish quvvati avtomatik ravishda 10 Vt dan 50 Vt gacha ortadi",
      "Boshqa barcha kanallardagi shifrlangan signallar avtomatik dekodlanib eshitila boshlaydi",
      "Akkumulyator quvvati 30 daqiqa ichida to‘liq tugab, antenna qizib ketadi",
    ],
    rationales: [
      "Squelch zaif kirish signallarini kesuvchi chegara bo‘lib, juda yuqori qo‘yilsa uzoq korrespondent ovozini ham o‘chirib yuboradi.",
      "Squelch qabul qiluvchi (priyomnik) eshitish qismini sozlaydi.",
      "Shifrlashni Squelch ochmaydi.",
      "Uzatkich quvvat sarfini oshirmaydi.",
    ],
    explanation:
      "Optimal sozlamada shovqin hozirgina o‘chgan chegara ushlanadi; juda zaif xabarni eshitish uchun «Monitor» (ShP o‘chirish) tugmasi bosiladi.",
  },
  {
    id: "combat-mutaxasis-11",
    combatBranch: "mutaxasis",
    difficulty: "advanced",
    principle: "Mutaxasis · KV (HF) va UKV (VHF) radioaloqa farqi",
    q: "Qisqa to‘lqinli (KV / HF) radiostansiyalar ultra qisqa to‘lqinli (UKV / VHF) stansiyalardan uzoqlik va tarqalish jihatidan qanday farqlanadi?",
    options: [
      "KV to‘lqinlari ionosferadan qaytib yuzlab km ga boradi; UKV to‘g‘ri ko‘rinishda 5–30 km da ishlaydi",
      "UKV to‘lqinlari yer shari bo‘ylab minglab km tarqaladi; KV esa to‘g‘ri ko‘rinishda 2 km gacha ishlaydi",
      "KV aloqa stansiyalari kaftdek qisqa antennaga ega; UKV uchun esa 20 metrlik mast antenna kerak",
      "Har ikki diapazon sun’iy yo‘ldosh retranslyatori orqali ishlab, yer sathidagi to‘siqlarga bog‘liq emas",
    ],
    rationales: [
      "KV (3–30 MHz) ionosfera qatlamidan qaytish («skywave») orqali tog‘lar ortiga uzoq aloqa beradi; UKV (30–300 MHz) yengil ixcham antennalar bilan bo‘linma ichida qo‘llanadi.",
      "Tarqalish xususiyatlari teskari ko‘rsatilgan.",
      "To‘lqin uzunligi katta bo‘lgani uchun uzun antenna aynan KV ga kerak.",
      "KV va UKV yer usti/ionosfera to‘lqinlari bilan ishlaydi (SATCOM dan farqli).",
    ],
    explanation:
      "Guruh/vzvod ichida UKV portativ stansiya, shtab bilan uzoq masofada esa KV yoki sun’iy yo‘ldosh aloqasi qo‘llanadi.",
  },
  {
    id: "combat-mutaxasis-12",
    combatBranch: "mutaxasis",
    difficulty: "standard",
    principle: "Mutaxasis · Radioaloqa intizomi va shifrlash",
    q: "Ochiq (shifrlanmagan) taktik radioefirda muloqot olib borishda qaysi ma’lumotlarni to‘g‘ridan-to‘g‘ri aytish qat’iyan TAQIQLANADI?",
    options: [
      "Haqiqiy ism/unvonlar, aniq koordinata, o‘q-dori qoldig‘i va yarador shaxsiy ma’lumotlari",
      "Oldindan tasdiqlangan shartli chaqiruv belgilari va «Qabul qildim» javobi",
      "Amaldagi kod jadvalidagi shartli so‘zlar va jadval bo‘yicha shifrlangan raqam guruhlari",
      "Aloqa sifatini tekshirishda «Eshitilish 5 dan 5» kabi qisqa standart signal tekshiruvi",
    ],
    rationales: [
      "Dushman radioelektron razvedkasi (RER) barcha ochiq kanallarni tinglaydi; ochiq ism, koordinata va talafot ma’lumoti zudlik bilan zarba chaqiradi.",
      "Pozivnoy va standart prosedura so‘zlari aynan shaxsni yashirish uchun ishlatiladi.",
      "Kod jadvallari (peregovornaya tablitsa) ruxsat etilgan himoya vositasidir.",
      "Signal sifatini tekshirish qoidaga mos.",
    ],
    explanation:
      "Shuningdek, uzatish («PTT») seansi 3–5 soniyadan oshmasligi dushman pelengatoriga koordinatani ushlash imkonini bermaydi.",
  },
  {
    id: "combat-mutaxasis-13",
    combatBranch: "mutaxasis",
    difficulty: "advanced",
    principle: "Mutaxasis · Antenna qutblanishi (Polyarizatsiya)",
    q: "Taktik radiostansiyadan yerda yotib aloqaga chiqqanda stansiya antennasi yerga parallel (gorizontal) yotib qolsa, tik turgan sherik bilan aloqa nega yomonlashadi?",
    options: [
      "To‘lqin qutblanishi mos kelmasligi va yer sirti signalni yutishi sababli",
      "Antenna gorizontal bo‘lganda batareya kuchlanishi pasayib, uzatkich chiqish quvvati tushib ketadi",
      "Gorizontal antennada to‘lqinlar fazasi siljib, chastota modulyatsiyasi kengayib ketishi sababli",
      "Radioto‘lqinlar gorizontal antennadan ufq bo‘ylab emas, to‘g‘ri yuqoriga tik ko‘tarilgani uchun",
    ],
    rationales: [
      "Yotgan holatda ham antennani vertikal tutish (yoki yelka bo‘ylab tik antenna uzaytirgichi qo‘yish) bir xil qutblanish va masofani saqlaydi.",
      "Zamonaviy litiy batareyalar holatga bog‘liq emas.",
      "Faza siljishi antenna burchagidan kelib chiqmaydi.",
      "Dipol antennada maksimal nurlanish antenna o‘qiga tik yo‘nalishda bo‘ladi — tik tursa ufq bo‘ylab tarqaladi.",
    ],
    explanation:
      "Aloqa o‘rnatilayotgan ikkala radiostansiya antennasi ham imkon qadar vertikal va yer/metall to‘siqdan uzoqroq bo‘lishi kerak.",
  },
  {
    id: "combat-mutaxasis-14",
    combatBranch: "mutaxasis",
    difficulty: "advanced",
    principle: "Mutaxasis · UAV (Dron) da GPS/GNSS bo‘g‘ilgan holat",
    q: "Razvedka droni dushman radioelektron kurash (REB) zonasiga kirib sun’iy yo‘ldosh signali (GPS) uzilganda, dron qaysi rejimga o‘tadi va operator nima qiladi?",
    options: [
      "ATTI rejimiga o‘tib shamolda suriladi; operator vizual oriyentir bilan shamolga qarshi qaytaradi",
      "Dron GPS uzilishi bilan oxirgi qayd etilgan nuqtada shamolga qarshi harakatsiz qotib turadi",
      "Operator pultda avtomatik qaytish tugmasini bosib, dronning uy nuqtasiga qaytishini kutadi",
      "Dronning uchish balandligi avtomatik 5000 metrga ko‘tarilib yangi yo‘ldosh signalini qidiradi",
    ],
    rationales: [
      "GPS siz dron bir nuqtada «osilib» tura olmaydi (shamol oqimida ketadi); tajribali operator kamera/xarita bo‘yicha qo‘lda qaytaradi.",
      "Sun’iy yo‘ldosh qulflanmasdan dron shamol ta’siridagi siljishni ushlab tura olmaydi.",
      "GPS siz avtomatik «RTH» (Return to Home) ishlamaydi yoki noto‘g‘ri tomonga uchirib ketadi!",
      "5000 metrda kuchli shamol va REB ta’siri yanada yuqori.",
    ],
    explanation:
      "Shuning uchun har bir UAV operatori ATTI rejimida GPS siz uchishni oldindan mashq qilishi shart.",
  },
  {
    id: "combat-mutaxasis-15",
    combatBranch: "mutaxasis",
    difficulty: "professor",
    principle: "Mutaxasis · REB (Radioelektron kurash) sharoitida boshqaruv",
    q: "Dushmanning radioelektron bostirish (REB) vositalari dron boshqaruv kanalini uzishga uringanda operator masofadan qaysi chora bilan chidamlilikni oshiradi?",
    options: [
      "Chastota sakrash rejimi, yo‘naltirilgan patch-antenna va panadan uzaytirilgan antenna qo‘llash",
      "Dronni yer sathidan 0,5 m pastga tushirib, tepalik ortida to‘g‘ri radio ko‘rinishni yo‘qotish",
      "Dronning barcha parvoz chiroqlarini yoqib, bortdagi optik va barometr sensorlarini o‘chirish",
      "Bitta standart zavod chastotasini qat’iy qulflab qo‘yib, telemetriya uzatish tezligini pasaytirish",
    ],
    rationales: [
      "Yo‘naltirilgan antenna va boshqa chastota diapazonlari shovqin fonidan o‘tib barqaror linkni saqlaydi; tashqi antenna operatorni xavfsiz panada tutadi.",
      "Tepalik orqasida radio to‘g‘ri ko‘rinishi uzilib dron butunlay boshqaruvdan chiqadi.",
      "Parvoz chiroqlari operatorga va dron joyiga dushmanni chaqiradi.",
      "Yagona qulflangan chastotani dushman 10 soniyada aniqlab bo‘g‘ib qo‘yadi.",
    ],
    explanation:
      "Radioelektron chidamlilik antenna geometriyasi, chastota moslashuvchanligi va relefdan to‘g‘ri foydalanishga tayanadi.",
  },
  {
    id: "combat-mutaxasis-16",
    combatBranch: "mutaxasis",
    difficulty: "standard",
    principle: "Mutaxasis · RKBM razvedkasi (VPKHR va Dozimetr)",
    q: "Qo‘shin kimyoviy razvedka asbobi (VPKHR) bilan shaxsiy dozimetr (DKP-50 / ID-11) ning vazifasi qanday farq qiladi?",
    options: [
      "VPKHR zaharli kimyoviy moddalarni aniqlaydi; dozimetr esa olingan radiatsiya dozasini o‘lchaydi",
      "VPKHR havodagi radiatsiya fonini o‘lchaydi; dozimetr esa suv tarkibidagi zaharni tekshiradi",
      "Dozimetr zaharli gazlarni neytrallaydi; VPKHR esa radiatsiyadan himoya kostyumi hisoblanadi",
      "Ikkala asbob ham shamol tezligi, havo namligi va atmosferadagi bosim darajasini qayd etadi",
    ],
    rationales: [
      "VPKHR indikator trubkalari orqali zarin, zoman, iprit, fosgen kabi moddalarni aniqlaydi; dozimetr esa ionlashtiruvchi nurlanish (rentgen/rad) dozasini jamlaydi.",
      "Harorat va sho‘rlik bu asboblarning vazifasiga kirmaydi.",
      "VPKHR himoya kostyumi emas, razvedka priboridir.",
      "Shamol va bosim meteorologik asboblar bilan o‘lchanadi.",
    ],
    explanation:
      "Kimyoviy va radiatsion nazorat asboblari komandirga himoya rejimini belgilash va evakuatsiya vaqtini hisoblash uchun asos beradi.",
  },
  {
    id: "combat-mutaxasis-17",
    combatBranch: "mutaxasis",
    difficulty: "standard",
    principle: "Mutaxasis · Umumqo‘shin himoya komplekti (OZK)",
    q: "Umumqo‘shin himoya komplekti (OZK — himoya plashi, paypoqlari va qo‘lqoplari) qanday ikkita asosiy holatda kiyiladi?",
    options: [
      "«Plash shaklida» (tez yopinish) va «Kombinezon shaklida» (zaharlangan hududda uzoq ishlash)",
      "«Qisqa nimcha shaklida» (razvedka uchun) va «Bosh kiyimsiz yengil yopinchiq» shaklida",
      "«Suvda suzish shaklida» (kechuv uchun) va «Qishki issiq palto» (sovuqdan himoya) shaklida",
      "«Yopiq xalta» shaklida (yuk tashish) va «Gazniqobsiz yomg‘irpo‘sh» shaklida marsh paytida",
    ],
    rationales: [
      "To‘satdan kimyoviy hujumda («Zaharli bulut!») darhol plash shaklida yopiniladi; zaharlangan hududdan o‘tish yoki degazatsiyada esa kombinezon qilib taqiladi.",
      "Bunday holatlar nizomda mavjud emas.",
      "OZK suvda suzish vositasi emas (aksariyatda suvda xavfli).",
      "Kombinezon holatida OZK albatta gazniqob bilan birga germetik taqiladi.",
    ],
    explanation:
      "«Zaharlangan hududda himoya vositasida uzoq turish issiqlik urishi xavfini oshiradi» — kombinezon kiyish muddati jadval bilan cheklanadi.",
  },
  {
    id: "combat-mutaxasis-18",
    combatBranch: "mutaxasis",
    difficulty: "advanced",
    principle: "Mutaxasis · Qisman sanitariya ishlovi (Chastichnaya sanobrabotka)",
    q: "Zaharlangan yoki radioaktiv chang hududidan chiqqandan so‘ng shaxsiy tarkib «Qisman sanitariya ishlovi» ni qanday tartibda bajaradi?",
    options: [
      "Gazniqobni yechmasdan changni qoqish, teri/qurolni artish va toza zonada gazniqobni yechish",
      "Avval gazniqobni yechib yuzni yuvish, keyin kiyim va qo‘lqoplarni silkitib changdan tozalash",
      "Ustki kiyimni silkitib tozalagandan so‘ng gazniqobni yechib, qurol va jihozlarni alohida artish",
      "Etik tagini loydan tozalab, qo‘l va kiyimni tekshirmasdan zudlik bilan boshqa bo‘linmaga o‘tish",
    ],
    rationales: [
      "Agar avval gazniqob yechilsa, kiyim va qo‘ldan ko‘tarilgan radioaktiv/zaharli chang o‘pkaga tushadi; shuning uchun gazniqob eng oxirida yechiladi.",
      "Gazniqobni birinchi yechish nafas yo‘llarini bevosita zaharlaydi.",
      "Qurol va teri tozalanmasidan oldin gazniqob yechilsa, qoldiq zararli zarralar nafasga tushadi.",
      "Tozalanmasdan yurish ichki nurlanish va zaharlanishga olib keladi.",
    ],
    explanation:
      "IPP (individual kimyoga qarshi paket) qo‘l, bo‘yin va gazniqob tashqi yuzasini zararsizlantirish uchun qo‘llaniladi.",
  },
  {
    id: "combat-mutaxasis-19",
    combatBranch: "mutaxasis",
    difficulty: "professor",
    principle: "Mutaxasis · Burchak o‘lchashda «Minglik» (60-00 / 64-00) tizimi",
    q: "Artilleriya va topografiyada burchakni gradus o‘rniga «minglik» (aylana = 60-00 minglik) tizimida o‘lchashning amaliy hisob-kitobdagi bosh afzalligi nima?",
    options: [
      "1 minglik burchak har 1000 m masofada aniq 1 m yon siljishga teng bo‘lib, og‘zaki hisobni osonlashtiradi",
      "Minglik tizimi bitta shkala orqali burchak bilan birga shamol bosimini ham o‘lchab beradi",
      "60-00 bo‘linmasi gradusdan 10 barobar yirik bo‘lgani uchun durbin to‘ri kamroq joy oladi",
      "Minglik burchaklari tungi kuzatuv asboblari uchun kompassiz azimut olishda qo‘llaniladi",
    ],
    rationales: [
      "Radius R = 1000 m bo‘lgan aylananing uzunligi 2π·1000 ≈ 6283 m (~6000 ga yaxlitlangan); shu bois tg(1 minglik) ≈ 1/1000 — kalkulyatorsiz hisob oson.",
      "Harorat va bosimga aloqasi yo‘q.",
      "1 gradus ≈ 16,7 minglik, ya’ni minglik gradusdan ancha kichik (aniqroq) birlikdir.",
      "Kunduzi ham, tunda ham barcha nishonlagich va durbin shkalalari minglikda berilgan.",
    ],
    explanation:
      "Misol: 2000 m da snaryad nishondan 40 m o‘ngga tushsa, tuzatish 40 / 2 = 20 minglik (0-20) chapga bo‘ladi!",
  },
  {
    id: "combat-mutaxasis-20",
    combatBranch: "mutaxasis",
    difficulty: "professor",
    principle: "Mutaxasis · Termovizor va oddiy deraza oynasi",
    q: "Dron yoki snayper termovizoridan foydalanayotganda oddiy silikat deraza oynasi ortida turgan inson tanasi qanday ko‘rinadi?",
    options: [
      "Oddiy oyna uzun IQ nurini o‘tkazmaydi — termovizor odamni emas, oynaning sirtini ko‘radi",
      "Oyna orqali odam issiqligi ikki barobar yorqinroq ko‘rinib, siluet konturi aniqroq ajraladi",
      "Termovizor oyna ortini oddiy kunduzgi raqamli kamera kabi tiniq detal bilan ko‘rsatib turadi",
      "Oyna qishki sovuqda issiqlik nurini to‘sadi, yozgi iliq havoda esa nurni to‘liq o‘tkazib yuboradi",
    ],
    rationales: [
      "LWIR (8–14 mkm) issiqlik nurlanishi uchun shisha shaffof emas (ko‘zguga o‘xshab aks ettiradi); shuning uchun shisha ortidan termovizor ko‘rmaydi.",
      "Shisha issiqlik to‘lqinini o‘tkazmaydi, shuning uchun maxsus termovizor linzalari germaniy kristalidan yasaladi.",
      "Oddiy shisha oddiy kamera va NVG uchun shaffof, termovizor uchun esa to‘siqdir.",
      "Shishaning optik yutish xususiyati faslga bog‘liq emas.",
    ],
    explanation:
      "Bu ikki tomonlama qoida: ham bino ichidan oynani yopib termal niqoblanish mumkin, ham oynadan termovizor bilan qarab bo‘lmaydi!",
  },
  {
    id: "combat-mutaxasis-21",
    combatBranch: "mutaxasis",
    difficulty: "standard",
    principle: "Mutaxasis · Kompasdan foydalanishda magnit xatoligi",
    q: "Adrianov kompasi bilan azimut olayotganda askar nima uchun avtomat, shlem va yuqori kuchlanishli elektr simlaridan kamida 1–10 m uzoqlashishi kerak?",
    options: [
      "Temir buyum va elektr toki kompasning magnit ignasini haqiqiy shimoldan og‘dirib yuboradi",
      "Metall qismlar kompas shishasini tirnab, fosforli gradus sonlarining ko‘rinishini buzadi",
      "Elektr liniyasi maydoni ostida kompas ignasi aylanib, o‘qidan chiqib sinib ketishi mumkin",
      "Avtomat po‘lati yaqinida kompas shkalasi gradus o‘rniga minglik bo‘linmasini ko‘rsata boshlaydi",
    ],
    rationales: [
      "Po‘lat korpusli qurol yoki zirhli mashina yonida magnit maydon buziladi (deviatsiya) va natijada guruh marshrutdan adashib ketadi.",
      "Muammo mexanik tirnalish emas, elektromagnit og‘ishdir.",
      "Igna sinmaydi, balki noto‘g‘ri yo‘nalishni ko‘rsatadi.",
      "Shkala o‘zgarmaydi.",
    ],
    explanation:
      "Zirhli texnika yonida kompasdan foydalanish uchun kamida 40–50 metr chetga chiqish talab etiladi.",
  },
  {
    id: "combat-mutaxasis-22",
    combatBranch: "mutaxasis",
    difficulty: "standard",
    principle: "Mutaxasis · Qutb yulduzi va Quyosh-soat oriyentiri",
    q: "Kompas yo‘q paytda tungi tiniq osmonda Qutb yulduzini (Polaris) topib turganingizda, orqangizdagi tomon qaysi ufq yo‘nalishi bo‘ladi?",
    options: [
      "Janub tomoni",
      "Sharq tomoni",
      "G‘arb tomoni",
      "Shimol tomoni",
    ],
    rationales: [
      "Katta Ayiq chelakchasining oxirgi ikki yulduzidan 5 barobar davom ettirib topilgan Qutb yulduzi Shimolni ko‘rsatadi; demak orqa tomon Janubdir.",
      "Sharq sizning o‘ng tomoningizda qoladi.",
      "G‘arb sizning chap tomoningizda qoladi.",
      "Shimol oldingizda bo‘ladi, orqangizda emas.",
    ],
    explanation:
      "Shimoliy yarim sharda Qutb yulduzi yilning barcha fasllarida deyarli o‘zgarmas shimoliy nuqtada (<1° xato) turadi.",
  },
  {
    id: "combat-mutaxasis-23",
    combatBranch: "mutaxasis",
    difficulty: "advanced",
    principle: "Mutaxasis · Meteorologiya va tutun/gaz tarqalishi",
    q: "Tutun shashkasini yoqish yoki zaharli modda tarqalishini prognoz qilishda yer sirtidagi shamol yo‘nalishini (masalan, «Shimoli-g‘arbiy shamol») qanday talqin qilish to‘g‘ri?",
    options: [
      "Shamol shimoli-g‘arbdan esib kelmoqda — tutun va bulut janubi-sharqqa tarqaladi",
      "Shamol shimoli-g‘arb tomonga esmoqda — demak tutun shimoli-g‘arbga qarab uchadi",
      "Shamol yer yuzasidagi tutunga emas, baland qatlamlardagi bulut harakatiga ta’sir qiladi",
      "Shamol yo‘nalishi har 10 daqiqada soat strelkasi bo‘ylab 90° ga almashinib turadi",
    ],
    rationales: [
      "Meteorologiyada shamol nomi u QAYERDAN esayotganini bildiradi; masalan, g‘arbiy shamol havo va tutunni sharqqa haydaydi.",
      "Bu eng ko‘p uchraydigan xato: shamol nomi u borayotgan tomonni emas, kelayotgan tomonni bildiradi.",
      "Yer yuzasidagi 1–2 m qatlamdagi shamol tutun pardasi va gaz bulutining asosiy yo‘nalishini belgilaydi.",
      "Shamol yo‘nalishi bunday qat’iy siklik burilishga ega emas.",
    ],
    explanation:
      "Shamol yo‘nalishini tekshirish uchun quruq o‘t/chang tashlab ko‘rib, tutun dushman tomonga ketishini ta’minlash lozim.",
  },
  {
    id: "combat-mutaxasis-24",
    combatBranch: "mutaxasis",
    difficulty: "standard",
    principle: "Mutaxasis · Kollimator va optik nishonlagichni «nolga keltirish»",
    q: "Avtomat ustiga yangi kollimator nishonlagich o‘rnatilgandan keyin uni «nolga keltirish» (Zeroing / Pristrelka) jarayonining amaliy mohiyati nima?",
    options: [
      "Belgilangan 100 m masofada qizil nuqtani o‘qlarning haqiqiy o‘rtacha tushish markaziga keltirish",
      "Kollimator batareyasini 0% gacha tushirib, keyin to‘liq quvvatlab yorug‘lik sinovini o‘tkazish",
      "Qurolning gaz regulyatorini yopib, stvol ichidagi boshlang‘ich bosimni nolga tushirib sozlash",
      "Optik shisha yorqinligini eng past darajaga qo‘yib, tungi NVG moslashuv rejimini yoqib olish",
    ],
    rationales: [
      "Kollimator mexanik o‘rnatilganda stvol o‘qi bilan darhol bir chiziqda turmaydi; barabanlarni («UP/R») burab nuqta o‘q tushgan joyga keltiriladi.",
      "Zeroing batareya zaryadiga aloqador emas.",
      "Gaz regulyatori pristrelka atamasi emas.",
      "Yorqinlik sozlash — foydalanish qulayligi, nolga keltirish esa ballistik moslashtirishdir.",
    ],
    explanation:
      "Muhim qoida: kollimator o‘z joyidan yechilib qayta qo‘yilsa, uning «noli» siljishi mumkin — har doim qayta tekshiriladi.",
  },
  {
    id: "combat-mutaxasis-25",
    combatBranch: "mutaxasis",
    difficulty: "advanced",
    principle: "Mutaxasis · Elektromagnit sukunat (EMCON) va smartfon/GPS",
    q: "Zamonaviy jangovar zonada oflayn elektron xarita (AlpineQuest/ATAK) dan foydalanayotgan guruh elektron razvedkadan yashirinishi uchun qurilmani qanday rejimda tutishi shart?",
    options: [
      "Parvoz rejimi yoqilib, Wi-Fi, Bluetooth va SIM-karta o‘chirilgan holda passiv GPS ishlatiladi",
      "Xarita aniqligi uchun mobil internet, Wi-Fi va Bluetooth doimiy yoqilgan holda",
      "Barcha ilovalar yopilib, shoshilinch qo‘ng‘iroq uchun SIM-karta faol qoldiriladi",
      "GPS signali radio to‘lqin sochmasligi uchun qurilmani qalin folga ichida saqlash",
    ],
    rationales: [
      "GPS qabul qiluvchi (passiv) chip signal tarqatmaydi; lekin uyali aloqa, Wi-Fi va Bluetooth doimiy radio-mayoq kabi signal sochib koordinatani fosh etadi.",
      "Wi-Fi/Bluetooth va LTE radioelektron razvedka (RER) vositalari tomonidan bir necha kilometrdan ushlanadi.",
      "Faol SIM-karta baza stansiyalariga uzluksiz ro‘yxatdan o‘tish impulsi yuboradi.",
      "Folgaga o‘ralsa GPS qabul qilmay qo‘yadi; oddiy passiv GPS esa tashqariga signal chiqarmaydi.",
    ],
    explanation:
      "Parvoz rejimi + Wi-Fi/BT o‘chiq + qora g‘ilof = xavfsiz raqamli navigatsiya.",
  },
];

export const ACADEMIC_COMBAT_QUESTIONS: Question[] =
  buildCombatQuestions(COMBAT_SEEDS);
