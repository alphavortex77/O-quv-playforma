import type { PlatformFacultyMeta, StudyLesson } from "../types/quiz";

export const PLATFORM_FACULTIES: readonly PlatformFacultyMeta[] = [
  {
    id: "military",
    kicker: "Asosiy bo‘lim · Akademik Modullar",
    title: "Akademik Modullar · Huquq, Tarix & STEM",
    description:
      "700 ta tahliliy savol, Konstitutsiya va Ta’lim qonunchiligi, 10 ta 110 ballik kompleks bilet, 15 ta STEM bileti (1800 savol) va 60 ta fan pasporti.",
    targetView: "home",
    badgeText: "25 bilet · 2500 savol",
    categories: ["combat", "moral", "logic", "math", "physics", "weapons"],
  },
  {
    id: "stem",
    kicker: "DTM Trening · Aniq fanlar",
    title: "DTM Trening · Aniq Fanlar",
    description:
      "OTM kirish imtihonlari uchun algebra, geometriya, kinematika va elektr zanjirlari bo‘yicha konspektlar hamda interaktiv simulyator.",
    targetView: "dtm",
    badgeText: "Simulyator · DTM test",
    categories: ["math", "physics"],
  },
  {
    id: "languages",
    kicker: "DTM Trening · Tillar & Tarix",
    title: "DTM Trening · Tillar & Tarix",
    description:
      "Majburiy fanlar (Ona tili, O‘zbekiston tarixi) va Ingliz tili grammatikasi bo‘yicha DTM blok testlari hamda qo‘llanmalar.",
    targetView: "dtm",
    badgeText: "125 ta DTM savol",
    categories: ["logic", "moral"],
  },
  {
    id: "library",
    kicker: "Milliy Sertifikat Markazi",
    title: "Milliy Sertifikat Markazi",
    description:
      "20 ta alohida fan va 5 ta til bo‘yicha ajratilgan sertifikat tayyorgarlik bo‘limlari hamda tezkor qo‘llanmalar.",
    targetView: "sertifikat",
    badgeText: "20 fan · 5 til",
    categories: ["math", "physics", "logic"],
  },
];

/**
 * Konstitutsiya, Ta’lim qonunchiligi, O‘zbekiston tarixi, Allomalar merosi
 * va STEM fanlari konspektlari Akademik Modullar bo‘limida ko‘rsatiladi.
 */
export const MILITARY_ACADEMY_LESSONS: readonly StudyLesson[] = [
  {
    id: "acad-education-law",
    faculty: "military",
    title: "«Ta’lim to‘g‘risida»gi Qonun va Akademik Halollik",
    subtitle: "Huquq moduli · Ta’lim shakllari, sifat kafolati va talaba huquqlari",
    durationMinutes: 12,
    relatedCategory: "combat",
    summary:
      "2020-yilda qabul qilingan «Ta’lim to‘g‘risida»gi Qonun O‘zbekistonda uzluksiz ta’lim tizimi, dual va masofaviy ta’lim shakllari, akademik halollik va pedagog maqomini huquqiy jihatdan belgilaydi.",
    keyRules: [
      "Davlat ta’lim standartlari barcha ta’lim muassasalari uchun yagona sifat mezonini kafolatlaydi.",
      "Ta’lim olishda jinsi, millati, tili, dini va ijtimoiy kelib chiqishidan qat’i nazar teng huquqlilik ta’minlanadi.",
      "Plagiat va akademik ko‘chirmachilik ilmiy-o‘quv jarayonining halollik tamoyiliga ziddir.",
      "Inklyuziv va raqamli ta’lim texnologiyalari barcha o‘quvchilar uchun ochiq imkoniyat yaratadi.",
    ],
    formulasOrArticles: [
      { label: "Asosiy hujjat", value: "O‘RQ-637 «Ta’lim to‘g‘risida»gi Qonun" },
      { label: "Imtihon koeffitsienti", value: "1.2 ball / savol (40 ta)" },
    ],
    workedExample: {
      prompt: "Akademik halollik qoidalariga ko‘ra ilmiy ish yoki referatda boshqa muallif fikridan foydalanganda nima talab etiladi?",
      solution:
        "Manbani aniq iqtibos va havola (bibliografik ko‘rsatkich) bilan rasmiylashtirish shart; aks holda matn plagiat hisoblanadi.",
    },
    studyTip:
      "Huquq testlarida «faqat xususiy muassasalar uchun» yoki «manba ko‘rsatmasdan ko‘chirish ruxsat etiladi» kabi variantlar doimo chalg‘ituvchi tuzoqdir.",
    checkQuestion: {
      q: "«Ta’lim to‘g‘risida»gi Qonunga ko‘ra O‘zbekistonda umumiy o‘rta va o‘rta maxsus ta’lim necha yillik majburiy tizimni tashkil etadi?",
      a: [
        "11 yillik majburiy ta’lim tizimi",
        "Faqat 7 yillik boshlang‘ich bosqich",
        "Majburiy bosqich mavjud emas",
        "15 yillik majburiy doktorantura",
      ],
      c: 0,
      explanation:
        "Qonunga muvofiq 11 yillik umumiy o‘rta (yoki umumiy o‘rta + o‘rta maxsus/professional) ta’lim majburiy va bepul kafolatlangan.",
    },
  },
  {
    id: "acad-constitution-2023",
    faculty: "military",
    title: "2023-yilgi Konstitutsiya va Inson Huquqlari",
    subtitle: "Huquq moduli · Ilm-fan erkinligi, ta’lim huquqi va davlat kafolati",
    durationMinutes: 15,
    relatedCategory: "combat",
    summary:
      "2023-yilgi yangilangan Konstitutsiyada inson qadri, bepul umumiy o‘rta ta’lim, oliy ta’lim muassasalarining akademik erkinligi hamda ilm-fan va ijod erkinligi ustuvor norma sifatida mustahkamlangan.",
    keyRules: [
      "1-modda: O‘zbekiston — boshqaruvning respublika shakliga ega bo‘lgan suveren, demokratik, huquqiy, ijtimoiy va dunyoviy davlat.",
      "50-modda: Har kim ta’lim olish huquqiga ega; davlat bepul umumiy o‘rta ta’lim va boshlang‘ich kasbiy ta’limni kafolatlaydi.",
      "51-modda: Fuqarolar davlat ta’lim tashkilotlarida tanlov asosida davlat hisobidan oliy ma’lumot olishga haqli.",
      "53-modda: Har kimga ilmiy, texnikaviy va badiiy ijod erkinligi kafolatlanadi; intellektual mulk qonun bilan muhofaza qilinadi.",
    ],
    formulasOrArticles: [
      { label: "Ta’lim huquqi", value: "50–51-moddalar (Konstitutsiya)" },
      { label: "Ilm-fan va intellektual mulk", value: "53-modda" },
    ],
    workedExample: {
      prompt: "Konstitutsiyaga ko‘ra davlat hokimiyatining birdan-bir manbai kim?",
      solution: "7-moddaga binoan xalq davlat hokimiyatining birdan-bir manbaidir.",
    },
    studyTip:
      "2023-yilgi tahrirda ta’lim huquqi 50–51-moddalarda, oliy ta’lim tashkilotlarining akademik erkinligi esa 51-moddada aniq kafolatlangan.",
    checkQuestion: {
      q: "2023-yilgi Konstitutsiyaning qaysi moddalarida fuqarolarning ta’lim olish va tanlov asosida bepul oliy ma’lumot olish huquqlari mustahkamlangan?",
      a: [
        "1–2-moddalar",
        "50–51-moddalar",
        "98–99-moddalar",
        "140–141-moddalar",
      ],
      c: 1,
      explanation:
        "Yangilangan Konstitutsiyaning 50–51-moddalari ta’lim olish huquqi, bepul maktab ta’limi va oliy ta’lim muassasalarining akademik erkinligini belgilaydi.",
    },
  },
  {
    id: "acad-stem-kinematics-deep",
    faculty: "military",
    title: "Mexanika, Impuls va Energiya Saqlanish Qonuni",
    subtitle: "STEM moduli · Nyuton qonunlari, kinetik va potensial energiya",
    durationMinutes: 15,
    relatedCategory: "weapons",
    relatedWeaponTicketNumber: 1,
    summary:
      "Klassik mexanikada jismlar harakati Nyutonning uch qonuni, yopiq tizimda impulsning saqlanish qonuni (Σp = const) va mexanik energiya almashinuvi orqali aniq modellashtiriladi.",
    keyRules: [
      "Nyutonning ikkinchi qonuni: jism olgan tezlanish ta’sir etuvchi teng ta’sir etuvchi kuchga to‘g‘ri, massasiga teskari proporsional (a = F/m).",
      "Yopiq tizimda tashqi kuchlar nolga teng bo‘lsa, jismlar to‘qnashuvidan oldingi va keyingi umumiy impuls o‘zgarmaydi.",
      "Elastik to‘qnashuvda ham impuls, ham kinetik energiya saqlanadi; noelastikda esa faqat impuls saqlanadi.",
      "Konservativ maydonda to‘liq mexanik energiya E = E_k + E_p doimo o‘zgarmas qoladi.",
    ],
    formulasOrArticles: [
      { label: "Nyuton 2-qonuni", value: "F = m · a" },
      { label: "Kinetik energiya", value: "E_k = m · v² / 2" },
      { label: "Impuls", value: "p = m · v (kg·m/s)" },
    ],
    workedExample: {
      prompt: "Massasi 2 kg bo‘lgan jismga 10 N doimiy kuch 3 soniya ta’sir etsa, uning tezligi tinch holatdan nechaga yetadi?",
      solution:
        "Tezlanish a = F / m = 10 / 2 = 5 m/s². 3 soniyada tezlik v = a · t = 5 × 3 = 15 m/s ga yetadi.",
    },
    studyTip:
      "To‘qnashuv masalalarida «mutlaq noelastik» so‘zini ko‘rsangiz, jismlar birgalikda bitta umumiy v tezlik bilan harakatlanishini va mexanik energiyaning bir qismi issiqlikka aylanishini unutmang.",
    checkQuestion: {
      q: "Yopiq tizimda ikkita sharning mutlaq noelastik to‘qnashuvi jarayonida qaysi fizik kattalik albatta saqlanadi?",
      a: [
        "Tizimning to‘liq kinetik energiyasi",
        "Tizimning to‘liq impulsi (harakat miqdori)",
        "Har bir sharning boshlang‘ich tezligi",
        "Jismlar orasidagi masofa",
      ],
      c: 1,
      explanation:
        "Mutlaq noelastik to‘qnashuvda kinetik energiyaning bir qismi ichki energiya (issiqlik) ga aylanadi, ammo yopiq tizim impulsi har doim saqlanadi.",
    },
  },
  {
    id: "acad-algorithms-complexity",
    faculty: "military",
    title: "Algoritmik Fikrlash va Hisoblash Murakkabligi (Big-O)",
    subtitle: "Axborot texnologiyalari moduli · Qidiruv, tartiblash va ma’lumot tuzilmalari",
    durationMinutes: 12,
    relatedCategory: "weapons",
    relatedWeaponTicketNumber: 9,
    summary:
      "Zamonaviy dasturiy muhandislikda algoritm samaradorligi kirish ma’lumotlari hajmi (n) ortishi bilan vaqt va xotira sarfining o‘sish sur’ati — Big-O notatsiyasi orqali baholanadi.",
    keyRules: [
      "Tartiblangan massivda ikkilik qidiruv (Binary Search) har qadamda oraliqni ikki barobar qisqartirib, O(log n) vaqtda ishlaydi.",
      "Merge Sort va Quick Sort (o‘rtacha holatda) O(n log n) asimptotik murakkablik bilan tartiblaydi.",
      "Hash jadvalda kalit bo‘yicha qidirish va qo‘shish o‘rtacha O(1) doimiy vaqtni egallaydi.",
    ],
    formulasOrArticles: [
      { label: "Ikkilik qidiruv", value: "O(log₂ n)" },
      { label: "Samarali tartiblash", value: "O(n log n)" },
    ],
    workedExample: {
      prompt: "1 048 576 ta tartiblangan element ichidan ikkilik qidiruv eng ko‘pi bilan nechta taqqoslashda qiymatni topadi?",
      solution:
        "log₂(1 048 576) = 20, ya’ni eng ko‘pi bilan ~21 ta taqqoslash kifoya (chiziqli qidiruvda esa 1 milliondan ortiq!).",
    },
    studyTip:
      "Big-O da doimiy koeffitsientlar (masalan O(2n)) tashlab yuboriladi va faqat eng tez o‘suvchi had qoldiriladi.",
    checkQuestion: {
      q: "Tartiblangan 1 024 ta sondan iborat massivda ikkilik qidiruv (Binary Search) algoritmining vaqt murakkabligi qanday?",
      a: [
        "O(log n) — taxminan 10 qadam",
        "O(n²) — taxminan 1 million qadam",
        "O(2ⁿ) — eksponensial o‘sish",
        "O(n³) — kubik murakkablik",
      ],
      c: 0,
      explanation:
        "Har bir tekshiruvda qidiruv sohasi teng yarmiga qisqaradi; log₂(1024) = 10 bo‘lib, murakkablik O(log n) hisoblanadi.",
    },
  },
  {
    id: "acad-renaissance-scholars",
    faculty: "military",
    title: "Sharq Renessansi, Allomalar va Jadidchilik Merosi",
    subtitle: "Tarix moduli · Xorazmiy, Beruniy, Ibn Sino, Ulug‘bek va Jadidlar",
    durationMinutes: 12,
    relatedCategory: "moral",
    summary:
      "Markaziy Osiyo zaminida shakllangan Birinchi va Ikkinchi Renessans davrida algebra, astronomiya, tibbiyot va falsafa jahon ilm-faniga asos soldi; XIX–XX asrlarda esa Jadidlar zamonaviy maktab va matbuotni yaratdi.",
    keyRules: [
      "Muhammad ibn Muso al-Xorazmiy «Al-jabr val-muqobala» asari bilan algebra faniga va «algoritm» atamasiga asos soldi.",
      "Mirzo Ulug‘bek Samarqandda rasadxona qurdirib, 1018 yulduzni jamlagan «Ziji jadidi Ko‘ragoniy» jadvalini tuzdi.",
      "Mahmudxo‘ja Behbudiy, Munavvarqori Abdurashidxonov va Abdulla Avloniy «usuli jadid» maktablari orqali dunyoviy fanlarni yoydi.",
    ],
    formulasOrArticles: [
      { label: "Birinchi Renessans", value: "IX–XII asrlar (Xorazmiy, Beruniy, Ibn Sino)" },
      { label: "Ikkinchi Renessans", value: "XIV–XV asrlar (Ulug‘bek, Navoiy, Koshiy)" },
    ],
    workedExample: {
      prompt: "Qaysi alloma XI asrdayoq Yer sharsimon ekanini nazariy asoslab, Yer radiusini rekord aniqlikda hisoblagan?",
      solution:
        "Abu Rayhon Beruniy («Qonuni Mas’udiy» va «Geodeziya» asarlarida tog‘ balandligi va ufq burchagi usuli bilan).",
    },
    studyTip:
      "Tarix savollarida IX–XII asr allomalarini (Ma’mun akademiyasi) XIV–XV asr Temuriylar davri mutafakkirlaridan (Ulug‘bek, Navoiy) aniq ajratib oling.",
    checkQuestion: {
      q: "Quyidagi allomalardan qaysi biri «Al-jabr val-muqobala» asari bilan algebra faniga asos solgan va uning nomidan «algoritm» atamasi kelib chiqqan?",
      a: [
        "Mirzo Ulug‘bek",
        "Muhammad ibn Muso al-Xorazmiy",
        "Alisher Navoiy",
        "Mahmudxo‘ja Behbudiy",
      ],
      c: 1,
      explanation:
        "Buyuk matematik al-Xorazmiyning lotinchaga «Algoritmi» deb o‘girilgan ismi zamonaviy informatika atamasiga aylangan.",
    },
  },
  {
    id: "acad-study-psychology",
    faculty: "military",
    title: "Kognitiv Psixologiya va Samarali O‘qish Metodlari",
    subtitle: "Ma’naviyat va Psixologiya · Faol eslash, intervalli takrorlash va diqqat",
    durationMinutes: 10,
    relatedCategory: "moral",
    summary:
      "Neyropsixologiya tadqiqotlariga ko‘ra matnni shunchaki qayta o‘qishdan ko‘ra faol eslash (Active Recall), intervalli takrorlash (Spaced Repetition) va Feynman usuli xotirani bir necha barobar kuchaytiradi.",
    keyRules: [
      "Ebbingauz unutish egri chizig‘ini yengish uchun materialni 1-kun, 3-kun, 7-kun va 21-kun oralig‘ida takrorlash samaralidir.",
      "Feynman texnikasi: murakkab tushunchani oddiy, sodda tilda boshqa insonga tushuntirib berish orqali bo‘shliqlarni aniqlash.",
      "Imtihon hayajonini boshqarishda 4 bosqichli tizim (Kuzat → Tahlil qil → Qaror qil → Bajar) xatolarni keskin kamaytiradi.",
    ],
    formulasOrArticles: [
      { label: "Qaror sikli", value: "Kuzat → Tahlil → Qaror → Ijro" },
      { label: "Test koeffitsienti", value: "1.1 ball / savol (20 ta)" },
    ],
    workedExample: {
      prompt: "Katta mavzuni bir kunda 5 soat uzluksiz o‘qishdan ko‘ra qaysi jadval uzoq muddatli xotirada yaxshiroq saqlanadi?",
      solution:
        "5 kun davomida kuniga 1 soatdan intervalli takrorlash va har yakunda qisqa test yechish (Active Recall).",
    },
    studyTip:
      "Imtihonda qiyin savolda uzoq qolib ketmasdan, avval aniq bilgan savollarni yechib so‘ng murakkablariga qaytish kognitiv resursni tejaydi.",
    checkQuestion: {
      q: "Qiyin ilmiy mavzuni chuqur tushunish uchun uni oddiy va sodda tilda tushuntirib berishga asoslangan mashhur usul qanday ataladi?",
      a: [
        "Mexanik yodlash usuli",
        "Feynman texnikasi",
        "Passiv konspekt ko‘chirish",
        "Chalg‘ituvchi ko‘p vazifalilik",
      ],
      c: 1,
      explanation:
        "Fizik Richard Feynman nomi bilan ataluvchi usul murakkab g‘oyani sodda tilda izohlash orqali tushunishdagi bo‘shliqlarni darhol ochib beradi.",
    },
  },
];

/**
 * Umumiy akademik darslar (DTM Trening va Milliy Sertifikat uchun).
 */
export const GENERAL_ACADEMIC_LESSONS: readonly StudyLesson[] = [
  {
    id: "stem-algebra-comb",
    faculty: "stem",
    title: "Algebra, foizlar va kombinatorika usullari",
    subtitle: "Matematika moduli · Progressiya, logarifm va ehtimollik",
    durationMinutes: 14,
    relatedCategory: "math",
    relatedDtmSubject: "matematika",
    summary:
      "DTM matematika savollarining katta qismi mantiqiy tenglamalar, foiz o‘zgarishlari, logarifmlar, arifmetik-geometrik progressiyalar va kombinatorika formulalariga tayanadi.",
    keyRules: [
      "Narx avval p% ga oshib, so‘ng p% ga kamaysa, natijaviy qiymat boshlang‘ichidan (p²/100)% ga kichik bo‘ladi.",
      "n ta elementdan k tasini tartibsiz tanlash usullari soni C(n, k) = n! / (k!(n−k)!) bilan topiladi.",
      "Kvadrat tenglama ax² + bx + c = 0 ildizlari uchun Viyet teoremasi: x₁ + x₂ = −b/a va x₁·x₂ = c/a.",
    ],
    formulasOrArticles: [
      { label: "Kombinatsiya", value: "C(n, k) = n! / (k!(n − k)!)" },
      { label: "Arifmetik progressiya", value: "Sₙ = (a₁ + aₙ) · n / 2" },
      { label: "Ehtimollik", value: "P(A) = m / n" },
    ],
    workedExample: {
      prompt: "Guruhda 8 nafar talabadan 2 nafar vakilni nechta usulda tanlash mumkin?",
      solution:
        "Tartib ahamiyatsiz bo‘lgani uchun C(8, 2) = (8 × 7) / (2 × 1) = 28 xil usul mavjud.",
    },
    studyTip:
      "Tanlashda «tartib muhim» bo‘lsa o‘rinlashtirish A(n,k), «tartib muhim emas» bo‘lsa guruhlash C(n,k) qo‘llaniladi.",
    checkQuestion: {
      q: "Mahsulot narxi avval 20% ga oshirilib, so‘ng yangi narx 20% ga kamaytirilsa, boshlang‘ich narx qanday o‘zgaradi?",
      a: [
        "O‘zgarmaydi (0%)",
        "4% ga kamayadi",
        "4% ga oshadi",
        "10% ga kamayadi",
      ],
      c: 1,
      explanation:
        "(p² / 100)% qoidasiga ko‘ra (20² / 100) = 4% ga kamayadi (100 → 120 → 96).",
    },
  },
  {
    id: "stem-geometry-trig",
    faculty: "stem",
    title: "Geometriya va trigonometrik hisoblar",
    subtitle: "Matematika moduli · Pifagor, uchburchaklar va aylanma jismlar",
    durationMinutes: 13,
    relatedCategory: "math",
    relatedDtmSubject: "matematika",
    summary:
      "Geometrik masalalarda ko‘p uchraydigan uchburchak yuzi, kosinuslar teoremasi va hajm nisbatlari masofani tez hisoblashga xizmat qiladi.",
    keyRules: [
      "Har qanday uchburchakda tashqi burchak unga qo‘shni bo‘lmagan ikkita ichki burchak yig‘indisiga teng.",
      "O‘xshash shakllar yuzalari nisbati o‘xshashlik koeffitsiyentining kvadratiga (k²), hajmlari esa kubiga (k³) teng.",
      "Asosiy trigonometrik ayniyat: sin²α + cos²α = 1.",
    ],
    formulasOrArticles: [
      { label: "Kosinuslar teoremasi", value: "c² = a² + b² − 2ab·cos(γ)" },
      { label: "Silindr hajmi", value: "V = π · r² · h" },
    ],
    workedExample: {
      prompt: "Katetlari 6 sm va 8 sm bo‘lgan to‘g‘ri burchakli uchburchak gipotenuzasi va yuzini toping.",
      solution:
        "Pifagor teoremasi: c = √(6² + 8²) = √100 = 10 sm. Yuzi S = (6 × 8) / 2 = 24 sm².",
    },
    studyTip:
      "3-4-5, 5-12-13 va 8-15-17 Pifagor uchliklarini yodda saqlash geometriya va fizika masalalarini 3 barobar tezlashtiradi.",
    checkQuestion: {
      q: "Ikki o‘xshash shaklning chiziqli o‘lchamlari 3 marta kattalashtirilsa, ularning yuzasi necha marta ortadi?",
      a: [
        "3 marta",
        "6 marta",
        "9 marta",
        "27 marta",
      ],
      c: 2,
      explanation:
        "O‘xshash shakllar yuzasi koeffitsiyent kvadratiga proporsional (k² = 3² = 9 marta).",
    },
  },
  {
    id: "stem-kinematics-ballistics",
    faculty: "stem",
    title: "Kinematika va parabolik harakat qonunlari",
    subtitle: "Fizika moduli · Gorizontga burchak ostida otilgan jism",
    durationMinutes: 16,
    relatedCategory: "physics",
    relatedDtmSubject: "fizika",
    simulatorType: "ballistics",
    summary:
      "Og‘irlik kuchi maydonida burchak ostida otilgan jism parabolik trayektoriya bo‘ylab harakatlanadi; gorizontal tezlik o‘zgarmas, vertikal tezlik esa g tezlanish bilan o‘zgaradi.",
    keyRules: [
      "Havo qarshiligi inobatga olinmaganda maksimal uchish masofasi α = 45° burchakda kuzatiladi.",
      "Qo‘shimcha burchaklar (masalan 30° va 60°) bir xil v₀ da teng gorizontal uzoqlik beradi.",
      "Eng yuqori nuqtada vertikal tezlik nolga (vᵧ = 0) tushadi, faqat gorizontal vₓ = v₀·cosα qoladi.",
    ],
    formulasOrArticles: [
      { label: "Uchish vaqti", value: "t = 2·v₀·sin(α) / g" },
      { label: "Maksimal balandlik", value: "H = (v₀·sin(α))² / (2g)" },
      { label: "Uchish uzoqligi", value: "L = v₀²·sin(2α) / g" },
    ],
    workedExample: {
      prompt: "Jism v₀ = 40 m/s tezlik bilan 30° burchak ostida otilsa (g = 10 m/s²), maksimal ko‘tarilish balandligi qancha?",
      solution:
        "sin(30°) = 0.5 bo‘lgani uchun H = (40 × 0.5)² / (2 × 10) = 400 / 20 = 20 metr.",
    },
    studyTip:
      "Simulyatorda α = 45° burchak bilan α = 30°/60° juftligini taqqoslab ko‘ring: masofalar teng, lekin 60° da balandlik va uchish vaqti ko‘proq bo‘ladi.",
    checkQuestion: {
      q: "Gorizontga burchak ostida otilgan jism parabolaning eng yuqori nuqtasida qanday tezlikka ega bo‘ladi?",
      a: [
        "Tezlik to‘liq nolga teng (v = 0)",
        "Faqat gorizontal tashkil etuvchi vₓ = v₀·cosα qoladi",
        "Faqat vertikal tashkil etuvchi vᵧ = v₀·sinα qoladi",
        "Boshlang‘ich tezlikdan ikki barobar katta",
      ],
      c: 1,
      explanation:
        "Trayektoriyaning eng yuqori nuqtasida vᵧ = 0 bo‘ladi, ammo gorizontal yo‘nalishda tezlanish bo‘lmagani uchun vₓ = v₀·cosα o‘zgarmay qoladi.",
    },
  },
  {
    id: "stem-hydro-circuits",
    faculty: "stem",
    title: "Elektr zanjirlari va Om qonuni",
    subtitle: "Fizika moduli · Tok kuchi, kuchlanish, qarshilik va quvvat",
    durationMinutes: 14,
    relatedCategory: "physics",
    relatedDtmSubject: "fizika",
    simulatorType: "circuit",
    summary:
      "Doimiy tok zanjirida tok kuchi kuchlanishga to‘g‘ri, qarshilikka teskari proporsionaldir. Ketma-ket va parallel ulash qoidalari DTM fizika testlarida ko‘p uchraydi.",
    keyRules: [
      "Ketma-ket ulanganda tok kuchi bir xil (I = I₁ = I₂), umumiy qarshilik qo‘shiladi: R = R₁ + R₂.",
      "Parallel ulanganda kuchlanish bir xil (U = U₁ = U₂), umumiy qarshilik eng kichik qarshilikdan ham kichik bo‘ladi.",
      "Joul–Lens qonuniga ko‘ra ajraladigan issiqlik Q = I²·R·t formulasi bilan hisoblanadi.",
    ],
    formulasOrArticles: [
      { label: "Om qonuni", value: "I = U / R" },
      { label: "Elektr quvvati", value: "P = U · I = I² · R" },
      { label: "Parallel qarshilik", value: "1/R = 1/R₁ + 1/R₂" },
    ],
    workedExample: {
      prompt: "24 V manbaga 6 Ω va 6 Ω li ikkita rezistor parallel ulansa, umumiy tok kuchi qancha?",
      solution:
        "Parallel umumiy qarshilik R = 6 / 2 = 3 Ω. Om qonuniga ko‘ra I = 24 / 3 = 8 A.",
    },
    studyTip:
      "Ikkita bir xil R qiymatli rezistor parallel ulanganda umumiy qarshilik darhol R / 2 ga teng bo‘ladi.",
    checkQuestion: {
      q: "12 V kuchlanishli zanjirda umumiy qarshilik 4 Ω bo‘lsa, tok kuchi va quvvat qancha bo‘ladi?",
      a: [
        "3 A va 36 W",
        "4 A va 48 W",
        "48 A va 12 W",
        "0.33 A va 4 W",
      ],
      c: 0,
      explanation:
        "Om qonuniga ko‘ra I = U / R = 12 / 4 = 3 A; quvvat esa P = U · I = 12 × 3 = 36 W.",
    },
  },
  {
    id: "lang-onatili-imlo",
    faculty: "languages",
    title: "Ona tili imlo me’yorlari va gap bo‘laklari",
    subtitle: "DTM Majburiy fan · Tutuq belgisi, so‘z turkumlari va punktuatsiya",
    durationMinutes: 12,
    relatedCategory: "logic",
    relatedDtmSubject: "onatili",
    summary:
      "DTM majburiy blokidagi Ona tili savollari asosan imlo xatolarini topish, so‘z turkumlarini farqlash, frazeologizmlar va tinish belgilarini to‘g‘ri qo‘llashga qaratilgan.",
    keyRules: [
      "Tutuq belgisi (’) ma’no, ma’rifat, e’tiqod, ta’lim kabi so‘zlarda oldingi unlini cho‘zish yoki ajratish uchun yoziladi.",
      "Juft so‘zlar (asta-sekin, katta-kichik) chiziqcha bilan, takroriy so‘zlar ham chiziqcha bilan yoziladi.",
      "Bosh kelishikdagi ega va kesim gapning bosh bo‘laklari; aniqlovchi, to‘ldiruvchi va hol esa ikkinchi darajali bo‘laklardir.",
    ],
    formulasOrArticles: [
      { label: "Majburiy blok", value: "10 savol × 1.1 = 11 ball" },
      { label: "Adabiy meros", value: "Navoiy, Bobur, Qodiriy, Cho‘lpon" },
    ],
    workedExample: {
      prompt: "«Dars boshlandi» va «O‘zbekiston — vatanim» gaplari kesimlari qanday farqlanadi?",
      solution:
        "Birinchi gapda «boshlandi» fe’l-kesim, ikkinchisida «vatanim» ot-kesimdir.",
    },
    studyTip:
      "Ot-kesim tarkibida bog‘lama bo‘lmaganda ega va kesim orasiga tire (—) qo‘yilishini unutmang.",
    checkQuestion: {
      q: "Qaysi qatorda tutuq belgisi (’) imlo qoidasiga muvofiq to‘g‘ri qo‘llangan?",
      a: [
        "ma’rifat, ta’lim, e’tiqod",
        "ma‘rifat, o‘qituvchi, san‘at",
        "mo’tabar, shuhrat, ma’no",
        "ta’lim, maktab’lar, e’lon",
      ],
      c: 0,
      explanation:
        "Arabcha o‘zlashma so‘zlarda unlini cho‘zish va bo‘g‘in ajratish uchun tutuq belgisi (’) qo‘llanadi: ma’rifat, ta’lim, e’tiqod.",
    },
  },
  {
    id: "lang-english-tenses",
    faculty: "languages",
    title: "Ingliz tili zamonlari va Conditionals qoidalari",
    subtitle: "DTM Grammar · Passive Voice, Articles va Prepositions",
    durationMinutes: 13,
    relatedCategory: "logic",
    relatedDtmSubject: "ingliz",
    summary:
      "Ingliz tili DTM testlarida eng ko‘p tushadigan mavzular — zamonlar moslashuvi, shart ergash gaplar (1st/2nd Conditional), majhul nisbat va artikllardir.",
    keyRules: [
      "First Conditional: If + Present Simple, ... will + V₁ (real kelajak sharti).",
      "Second Conditional: If + Past Simple, ... would + V₁ (noreal hozirgi shart).",
      "Aniq vaqt ko‘rsatkichlari: at (soat), on (kun/sana), in (oy/yil/fasl).",
    ],
    formulasOrArticles: [
      { label: "Passive Voice", value: "be + V₃ (Past Participle)" },
      { label: "Present Perfect", value: "have / has + V₃" },
    ],
    workedExample: {
      prompt: "«If he ___ early tomorrow, we will catch the bus» bo‘sh o‘rniga qaysi fe’l qo‘yiladi?",
      solution:
        "1-tur shart gapda if-qismida kelasi zamon emas, Present Simple ishlatiladi: «arrives».",
    },
    studyTip:
      "Time clauses (when, as soon as, before, if) qismida kelajak ma’nosi bo‘lsa ham «will» ishlatilmaydi.",
    checkQuestion: {
      q: "«If they ___ harder now, they would pass the exam easily» gapida qaysi shakl to‘g‘ri?",
      a: [
        "study",
        "studied",
        "will study",
        "have studied",
      ],
      c: 1,
      explanation:
        "Bosh gapda «would pass» turgani uchun bu 2nd Conditional: shart qismida Past Simple («studied») ishlatiladi.",
    },
  },
  {
    id: "lib-dtm-strategy",
    faculty: "library",
    title: "DTM Blok Test strategiyasi va ball hisoblash",
    subtitle: "O‘quv qo‘llanmasi · Majburiy (30) + Asosiy (60) blok tahlili",
    durationMinutes: 9,
    relatedCategory: "math",
    relatedDtmSubject: "matematika",
    summary:
      "OTM kirish imtihonlarida 3 ta majburiy fan (1.1 balldan) va 2 ta ixtisoslik fani (3.1 va 2.1 balldan) jamlanib umumiy kirish balini belgilaydi.",
    keyRules: [
      "Majburiy fanlar: Ona tili, Matematika va O‘zbekiston tarixi har biri 1.1 balldan baholanadi.",
      "1-asosiy fan savollari 3.1 ball, 2-asosiy fan savollari 2.1 ball vaznga ega.",
      "Avval tez yechiladigan majburiy va oson savollarni ishlab, murakkab hisob-kitoblarni keyinga qoldirish vaqtni tejaydi.",
    ],
    formulasOrArticles: [
      { label: "Majburiy vazn", value: "1.1 ball / savol" },
      { label: "Asosiy fanlar", value: "3.1 va 2.1 ball / savol" },
    ],
    workedExample: {
      prompt: "Agar abituriyent 15 ta 3.1 ballik va 15 ta 2.1 ballik savolning hammasini topsa necha ball oladi?",
      solution: "15×3.1 (46.5) + 15×2.1 (31.5) = 78.0 ball (asosiy blokdan 100%).",
    },
    studyTip:
      "1-asosiy fandan 1 ta xato 3.1 ball yo‘qotish demakdir — shu sabab eng ko‘p tekshiruv vaqtini 1-asosiy fanga ajrating.",
    checkQuestion: {
      q: "DTM standart blok testida maksimal to‘plash mumkin bo‘lgan umumiy ball qancha?",
      a: [
        "110.0 ball",
        "150.0 ball",
        "189.0 ball",
        "210.0 ball",
      ],
      c: 2,
      explanation:
        "30×1.1 (33.0) + 30×3.1 (93.0) + 30×2.1 (63.0) = 189.0 ball maksimal ko‘rsatkichdir.",
    },
  },
];

export const STUDY_LESSONS: readonly StudyLesson[] = [
  ...MILITARY_ACADEMY_LESSONS,
  ...GENERAL_ACADEMIC_LESSONS,
];
