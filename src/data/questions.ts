import type { CategoryId, CombatBranchId, DifficultyLevel, Question } from "../types/quiz";
import { ACADEMIC_HISTORY_QUESTIONS } from "./academicHistoryQuestions";
import { ACADEMIC_COMBAT_QUESTIONS } from "./academicLawQuestions";
import { EXTRA_CORE_QUESTIONS } from "./extraCoreQuestions";

export const COMBAT_BRANCH_ORDER: readonly CombatBranchId[] = [
  "otish",
  "taktik",
  "muhandis",
  "tibbiy",
  "mutaxasis",
];

export const COMBAT_BRANCH_META: Record<
  CombatBranchId,
  {
    label: string;
    shortLabel: string;
    ticketQuota: number;
    description: string;
  }
> = {
  otish: {
    label: "Otish tayyorgarligi",
    shortLabel: "Otish",
    ticketQuota: 8,
    description: "Ballistika, minglik formulasi, shamolga tuzatish, AK-74, SVD, PKM va tungi otish qoidalari.",
  },
  taktik: {
    label: "Taktik tayyorgarlik",
    shortLabel: "Taktik",
    ticketQuota: 8,
    description: "Vzvod va guruh taktikasi, qanot manyovrlari, bino ichida harakat (CQB) va o‘t sektorlari.",
  },
  muhandis: {
    label: "Muhandis tayyorgarligi",
    shortLabel: "Muhandis",
    ticketQuota: 8,
    description: "Fortifikatsiya, okop va brustver o‘lchamlari, mina to‘siqlari, kechuv va maskirovka.",
  },
  tibbiy: {
    label: "Taktik tibbiy tayyorgarlik",
    shortLabel: "Taktik tibbiy",
    ticketQuota: 8,
    description: "MARCH/TCCC algoritmi, turniket va konversiya, gemostatik tamponada, pnevmotoraks va MEDEVAC.",
  },
  mutaxasis: {
    label: "Mutaxasis tayyorgarligi",
    shortLabel: "Mutaxasis",
    ticketQuota: 8,
    description: "Harbiy topografiya va azimut, VHF/UHF radioaloqa, dronlar (UAV), termovizor va RKBM muhofaza.",
  },
};

export const CATEGORY_META: Record<
  CategoryId,
  {
    label: string;
    shortLabel: string;
    points: number;
    ticketQuota: number;
    description: string;
    kicker: string;
  }
> = {
  combat: {
    label: "Jangovor tayyorgarlik",
    shortLabel: "Jangovor",
    points: 1.2,
    ticketQuota: 40,
    kicker: "Otish · Taktik · Muhandis · Taktik tibbiy · Mutaxasis",
    description: "5 ta jangovor yo‘nalishning har biridan 8 tadan jami 40 savol · biletning asosiy bloki.",
  },
  moral: {
    label: "Ma’naviy-ma’rifiy tayyorgarlik",
    shortLabel: "Ma’naviyat",
    points: 1.1,
    ticketQuota: 20,
    kicker: "Tarix, allomalar merosi va etika",
    description: "Buyuk allomalar merosi, harbiy qasamyod, nizom intizomi, huquqiy asoslar va axborot immuniteti.",
  },
  logic: {
    label: "Mantiqiy fikrlash",
    shortLabel: "Mantiq",
    points: 1.0,
    ticketQuota: 20,
    kicker: "Tahlil va deduksiya",
    description: "Kontrapozitsiya, sillogizmlar, shartli hukmlar, tartib va mantiqiy tahlil masalalari.",
  },
  math: {
    label: "Matematika",
    shortLabel: "Matematika",
    points: 1.0,
    ticketQuota: 10,
    kicker: "Aniq hisob-kitob",
    description: "Algebra, foizlar, geometriya, ehtimollik va kombinatorikadan tezkor masalalar.",
  },
  physics: {
    label: "Fizika",
    shortLabel: "Fizika",
    points: 1.0,
    ticketQuota: 10,
    kicker: "Tabiiy fanlar",
    description: "Kinematika, dinamika, impuls, gidrostatika, optika va elektr zanjirlari.",
  },
  weapons: {
    label: "Fan va Texnologiya",
    shortLabel: "Texnologiya",
    points: 1.0,
    ticketQuota: 0,
    kicker: "STEM va Zamonaviy Texnika",
    description: "15 ta STEM va texnologiya bileti · har biri 120 ta qo‘llanma asosidagi savol.",
  },
};

export const CATEGORY_ORDER: CategoryId[] = ["combat", "moral", "logic", "math", "physics"];
export const ALL_CATEGORIES: CategoryId[] = ["combat", "moral", "logic", "math", "physics", "weapons"];

export const DIFFICULTY_LABELS: Record<DifficultyLevel, string> = {
  standard: "Standart",
  advanced: "Kengaytirilgan",
  professor: "Professor",
};

export const LETTERS: readonly ["A", "B", "C", "D"] = ["A", "B", "C", "D"];

export const QUESTION_BANK: Question[] = [
  ...ACADEMIC_COMBAT_QUESTIONS,
  ...ACADEMIC_HISTORY_QUESTIONS,
  {
    "id": "logic-curated-1",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kontrapozitsiya (P ⇒ Q ≡ ¬Q ⇒ ¬P)",
    "q": "“Agar tadqiqot guruhi stansiyaga yetib borsa, u holda telemetriya signali yuboradi.” Agar tadqiqot guruhi telemetriya signalini yubormagan bo‘lsa, quyidagi xulosalardan qaysi biri mantiqan muqarrar (100% rost)?",
    "a": [
      "Guruh stansiyaga yetib bormagan bo‘lsa ham, zaxira kanal orqali aloqa yuboriladi.",
      "Guruh boshqa stansiyaga o‘tib, ikkilamchi rejimda tasdiqlovchi signal yuborgan.",
      "Tadqiqot guruhi stansiyaga yetib borgan, lekin aloqa seansini keyinga qoldirgan.",
      "Tadqiqot guruhi belgilangan stansiyaga hali yetib bormaganligi qat’iy haqiqat."
    ],
    "c": 3,
    "explanation": "Implikatsiya (P ⇒ Q) doimo o‘z kontrapozitsiyasiga (¬Q ⇒ ¬P) ekvivalent bo‘ladi, ammo teskari (Q ⇒ P) yoki invers (¬P ⇒ ¬Q) shakllariga teng emas.",
    "rationales": [
      "Inversiya xatosi (¬P ⇒ ¬Q): guruh boshqa sabab bilan ham signal yuborishi mumkin; yetib borish yetarli shart, yagona shart emas.",
      "Qo‘shimcha shart kiritish xatosi: shartda zaxira stansiya yoki ikkinchi kanal haqida ma’lumot berilmagan.",
      "Asosiy shartga zidlik: agar P (yetib borish) bajarilganida, qoidaga ko‘ra Q (signal yuborish) albatta sodir bo‘lishi kerak edi.",
      "P ⇒ Q mulohazasi mantiqan ¬Q ⇒ ¬P (kontrapozitsiya) ga teng kuchli: natija (Q) ro‘y bermagan bo‘lsa, shart (P) ham bajarilmagan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-curated-2",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Ruxsat etilmagan inversiya (¬P ⇒ ¬Q xatosi)",
    "q": "“Agar laboratoriya serveri yoqilgan bo‘lsa, operator ekranda belgi ko‘radi.” Hozir laboratoriya serveri o‘chirilgan. Shu ma’lumot asosida qaysi xulosa qat’iy haqiqat?",
    "a": [
      "Operator ekranda nazorat belgisini ko‘rmasligi mantiqan kafolatlanadi.",
      "Operator ekranda zaxira tizimdan keladigan nazorat belgisini ko‘radi.",
      "Operator ekranda belgi ko‘rishi yoki ko‘rmasligini qat’iy aniqlab bo‘lmaydi.",
      "Ekranda belgi ko‘rinmasa, laboratoriya serveri albatta yoqilgan chiqadi."
    ],
    "c": 2,
    "explanation": "Formallashgan mantiqda “Agar P bo‘lsa, Q” deganda P bajarilmasa Q ham bajarilmasligi shart emas — P faqat yetarli shartdir.",
    "rationales": [
      "Shartni inkor etish xatosi (Denying the Antecedent): P ⇒ Q dan ¬P ⇒ ¬Q kelib chiqmaydi.",
      "Asossiz tasdiqlash: server o‘chiq bo‘lganda belgi chiqishi majburiy ekani haqida fakt yo‘q.",
      "P ⇒ Q shartida P yolg‘on (¬P) bo‘lsa, Q rost ham, yolg‘on ham bo‘lishi mumkin (masalan, ekranda test yoki zahira signali chiqishi mumkin).",
      "Asosiy shartning kontrapozitsiyasiga zid teskari da’vo."
    ],
    "source": "bank"
  },
  {
    "id": "logic-curated-3",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "O‘rinli o‘xshatish va sillogistik kvantorlar",
    "q": "Barcha dasturchilar matematika kursini tugatgan. Ba’zi matematika kursini tugatganlar tahlil markazida ishlaydi. Ushbu ikki fikrdan mantiqan qaysi hukm albatta kelib chiqadi?",
    "a": [
      "Hech bir dasturchi tahlil markazi xodimi emas.",
      "Ba’zi dasturchilar tahlil markazida ham ishlaydi.",
      "Barcha tahlil markazi xodimlari dasturchi sanaladi.",
      "Ba’zi tahlil markazi xodimlari matematika kursini bitirgan."
    ],
    "c": 3,
    "explanation": "Eyler-Venn doiralarida D ⊂ M va M ∩ T ≠ ∅ bo‘lsa, D va T doiralari kesishmasligi ham mumkin; faqat T ∩ M ≠ ∅ kafolatlanadi.",
    "rationales": [
      "Asossiz inkor: to‘plamlar kesishishi mumkin ham, kesishmasligi ham mumkin; qat’iy inkor qilish noto‘g‘ri.",
      "O‘rta had taqsimlanmasligi xatosi (Undistributed Middle): dasturchilar va tahlilchilar “kurs bitiruvchilari” to‘plamining o‘zaro kesishmaydigan qismlariga tushishi mumkin.",
      "Universal kvantorni noqonuniy kengaytirish: “ba’zi” so‘zidan “barcha” xulosasini chiqarib bo‘lmaydi.",
      "“Ba’zi A lar B” hukmi simmetrikdir: ba’zi kurs bitiruvchilari tahlil markazida ishlasa, demak tahlil markazidagilarning ba’zilari kurs bitiruvchisidir."
    ],
    "source": "bank"
  },
  {
    "id": "logic-curated-4",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Rostgo‘y va yolg‘onchi paradoksi (o‘z-o‘zini inkor)",
    "q": "Ikki talabadan biri faqat rost, ikkinchisi faqat yolg‘on gapiradi. 1-talaba: “Ikkalamiz ham yolg‘onchimiz” dedi. 2-talaba esa sukut saqladi. Bu vaziyatda kim rostgo‘y va kim yolg‘onchi?",
    "a": [
      "Har ikkala talaba ham yolg‘onchi chiqadi.",
      "1-talaba rostgo‘y, 2-talaba esa yolg‘onchi.",
      "1-talaba yolg‘onchi, 2-talaba esa rostgo‘y.",
      "Ma’lumot kam, ikkala holat ham mumkin."
    ],
    "c": 2,
    "explanation": "“Ikkalamiz ham yolg‘onchimiz” gapi yolg‘onchi tomonidan aytilganda uning inkori (“kamida bittamiz rostgo‘y”) rost bo‘ladi.",
    "rationales": [
      "Agar ikkalasi ham yolg‘onchi bo‘lsa, 1-talabaning “ikkalamiz ham yolg‘onchimiz” degan gapi rost bo‘lib qolardi.",
      "O‘z-o‘ziga zidlik: rostgo‘y odam “men yolg‘onchiman” mazmunidagi gapni ayta olmaydi.",
      "Agar 1-talaba rostgo‘y bo‘lsa, u o‘zini yolg‘onchi deya olmasdi (ziddiyat). Demak u yolg‘onchi; uning “ikkalamiz yolg‘onchimiz” gapi yolg‘on bo‘lgani uchun 2-talaba rostgo‘y chiqadi.",
      "Mantiqiy inkor yetarlicha tahlil qilinmagan: gap bir o‘zi yagona taqsimotni qat’iy belgilaydi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-curated-5",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Uch shaxsli mantiqiy deduksiya",
    "q": "Uch talaba guruhi — Alfa, Beta va Gamma — konferensiyada uch xil vazifani (ma’ruza, texnik ko‘mak, ro‘yxatga olish) bajaradi. Ma’lumki: 1) Alfa texnik ko‘makda emas; 2) Ma’ruza guruhi Gammaning chap tomonida, ro‘yxatga olish esa Alfanining o‘ng tomonida joylashgan (Alfa eng chapda emas). Alfa qaysi vazifani bajaradi?",
    "a": [
      "Alfa konferensiyada texnik ko‘mak vazifasini bajaradi.",
      "Alfa konferensiyada ro‘yxatga olish vazifasini bajaradi.",
      "Alfa konferensiyada asosiy ma’ruza vazifasini bajaradi.",
      "Alfanining vazifasini ma’ruza yoki ro‘yxatga olishdan ajratib bo‘lmaydi."
    ],
    "c": 2,
    "explanation": "Har bir shart bittadan variantni istisno qiladi: texnik ko‘mak (1-shart) va ro‘yxatga olish (o‘ngda joylashuvi) chiqarib tashlangach, faqat ma’ruza qoladi.",
    "rationales": [
      "To‘g‘ridan-to‘g‘ri shartga zid: 1-shartda Alfa texnik ko‘makda emasligi aniq aytilgan.",
      "Pozitsion ziddiyat: ro‘yxatga olish Alfanining o‘ngida bo‘lsa, Alfa o‘zi ro‘yxatga olish guruhi bo‘la olmaydi.",
      "Alfa texnik ko‘makda emas. Ro‘yxatga olish Alfanining o‘ngida bo‘lgani uchun Alfa ro‘yxatga olish ham emas. Demak, Alfa faqat ma’ruza bo‘lishi mumkin.",
      "Cheklovlar birlashtirilmagan: ikkita mustaqil istisno Alfanining vazifasini yagona qiymatga toraytiradi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-curated-6",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Zaruriy va yetarli shartlar farqi",
    "q": "“Muvaffaqiyatli ilmiy ekspeditsiya uchun energiya zaxirasi to‘liq bo‘lishi ZARUR, lekin YETARLI emas.” Bu bayonotning aniq mantiqiy ma’nosi qaysi?",
    "a": [
      "Energiya kam bo‘lsa ham ekspeditsiya boshqa tayyorgarlik hisobiga muvaffaqiyatli yakunlanishi mumkin.",
      "Energiya zaxirasisiz ekspeditsiya muvaffaqiyatsiz bo‘ladi, ammo energiya to‘liq bo‘lsa ham natija kafolatlanmaydi.",
      "Ekspeditsiya muvaffaqiyatsiz tugagan bo‘lsa, demak energiya zaxirasi albatta yetishmagan.",
      "Energiya to‘liq bo‘lsa, ekspeditsiya boshqa shartlarsiz ham albatta muvaffaqiyatli yakunlanadi."
    ],
    "c": 1,
    "explanation": "A natija uchun B zaruriy shart bo‘lsa, A ⇒ B o‘rinli; B yetarli bo‘lmasa, B ⇒ A shart emas.",
    "rationales": [
      "Zaruriy shartni inkor etish: zaruriy shart bajarilmasa, natija imkonsiz.",
      "Zaruriy shart (¬B ⇒ ¬A) shart bajarilmasa natija bo‘lmasligini, yetarli emasligi esa boshqa omillar ham kerakligini bildiradi.",
      "Yetarli shart bilan adashtirish: ekspeditsiya energiya to‘liq bo‘lganda ham boshqa sabab tufayli muvaffaqiyatsiz tugashi mumkin.",
      "Zaruriy shartni yetarli shart bilan almashtirish xatosi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-curated-7",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Teng tarozi (kafolatlangan eng kam tortish)",
    "q": "Ko‘rinishi bir xil 9 ta zaxira detaldan 1 tasi nuqsonli va qolganlaridan yengilroq. Pallali tarozi yordamida toshlarsiz eng kamida nechta tortishda nuqsonli detalni KAFOLATLI aniqlash mumkin?",
    "a": [
      "1 marta tortishda.",
      "3 marta tortishda.",
      "2 marta tortishda.",
      "4 marta tortishda."
    ],
    "c": 2,
    "explanation": "Pallali tarozi har bir qadamda 3 ta ehtimoldan birini ajratadi, shu bois k tortishda ko‘pi bilan 3ᵏ ta detal orasidan nuqsonlisini topish mumkin (3² = 9).",
    "rationales": [
      "Axborot nazariyasi chegarasi: bitta tortish atigi 3 ta holatni ajratadi (chap, o‘ng, teng), 9 ta detal uchun 3¹ < 9.",
      "Ikkilik (4+4) bo‘lish xatosi: 9 ni 3 ta teng guruhga bo‘lish o‘rniga 4+4+1 usuli bilan ortiqcha qadam qilingan.",
      "1-tortishda 3 va 3 ta detal taqqoslanadi (3 tasi qoladi): yengil guruh aniqlanadi. 2-tortishda shu 3 tadan 1 va 1 ta tortilib, yengili topiladi.",
      "Ketma-ket juftlab tekshirish (1+1 dan) samarasiz strategiyasi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-curated-8",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Tartib munosabatlari va tranzitivlik chegarasi",
    "q": "Ma’lumki: 1) A, B dan baland; 2) C, D dan baland; 3) B, D dan baland. Ushbu ma’lumotlarga tayangan holda quyidagilardan qaysi biri doimo to‘g‘ri?",
    "a": [
      "A barcha elementlardan baland va C ikkinchi o‘rinda turadi.",
      "D eng baland emas va A bilan C ning o‘zaro nisbati noaniq.",
      "C eng past element bo‘lib, qolgan uchtasidan quyida turadi.",
      "B, C dan baland bo‘lib, A bilan teng qiymatga ega bo‘ladi."
    ],
    "c": 1,
    "explanation": "Qisman tartiblangan to‘plamda (DAG) shoxlar orasidagi bevosita bog‘lanish bo‘lmasa, ularning nisbiy o‘rni aniqlanmaydi.",
    "rationales": [
      "Asossiz ustunlik: C > A > B > D tartibi ham barcha shartlarni qanoatlantiradi.",
      "A > B > D va C > D bo‘lgani uchun D kamida uchta elementdan past; biroq A va C ikkalasi ham yuqorida bo‘lib, o‘zaro taqqoslanmagan.",
      "Shartga zidlik: C > D berilgani uchun C eng past bo‘la olmaydi.",
      "Bog‘lanmagan shoxlarni tenglashtirish: B va C o‘zaro taqqoslanmagan (C > A > B bo‘lishi mumkin)."
    ],
    "source": "bank"
  },
  {
    "id": "logic-curated-9",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "De Morgan qonuni (inkorni yoyish)",
    "q": "“Barcha aloqa kanallari ochiq va hech bir xato qayd etilmagan” degan bayonotning mantiqiy INKORI (qarama-qarshisi) qaysi?",
    "a": [
      "Barcha aloqa kanallari ochiq, lekin bitta xato qayd etilgan.",
      "Kamida bitta aloqa kanali yopiq va hech bir xato qayd etilmagan.",
      "Barcha aloqa kanallari yopiq va barcha xatolar qayd etilgan.",
      "Kamida bitta aloqa kanali yopiq yoki kamida bitta xato qayd etilgan."
    ],
    "c": 3,
    "explanation": "Murakkab kon’yunksiyaning (P ∧ Q) inkori diz’yunksiyaga (¬P ∨ ¬Q) aylanadi.",
    "rationales": [
      "To‘liq inkor o‘rniga xususiy holat berilgan: birinchi qism buzilganda ham asl gap yolg‘on bo‘ladi.",
      "Yarim inkor xatosi: ikkinchi qism inkor qilinmagan va “va” bog‘lovchisi “yoki”ga o‘zgartirilmagan.",
      "Haddan tashqari inkor xatosi: “barcha A” ning inkori “hech bir A” emas, balki “kamida bitta A emas”dir.",
      "De Morgan qonuni: ¬(∀x O(x) ∧ ¬∃y E(y)) ≡ ∃x ¬O(x) ∨ ∃y E(y). “Va” bog‘lovchisi “yoki”ga, “barcha” esa “kamida bitta”ga aylanadi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-set-1",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "To‘plamlar kesishishi (Inklyuziya-eksklyuziya)",
    "q": "31 nafar talabadan 24 nafari ingliz tilini, 21 nafari esa dasturlashni biladi. 5 nafari ikkalasini ham bilmaydi. Nechta talaba faqat ingliz tilini biladi (dasturlashni bilmaydi)?",
    "a": [
      "19 nafar",
      "26 nafar",
      "14 nafar",
      "5 nafar"
    ],
    "c": 3,
    "explanation": "Ikki to‘plamda |A ∪ B| = N − N_none, kesishma |A ∩ B| = |A| + |B| − |A ∪ B|, faqat A esa |A| − |A ∩ B| ga teng.",
    "rationales": [
      "Savol almashuvi: “faqat ingliz tili” o‘rniga ikkalasini ham biladiganlar kesishmasi (19) topilgan.",
      "To‘plam birlashmasi xatosi: ikkala fandan kamida bittasini biladiganlar umumiy soni olingan.",
      "Chegara shartini unutish: hech birini bilmaydigan 5 nafar talaba umumiy sondan ayrilmagan.",
      "Kamida bittasini biladiganlar: 31 − 5 = 26. Ikkalasini biladiganlar: 24 + 21 − 26 = 19. Faqat ingliz tilini biladiganlar: 24 − 19 = 5."
    ],
    "source": "bank"
  },
  {
    "id": "logic-seq2-2",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Ikkinchi tartibli farqli ketma-ketlik",
    "q": "Qonuniyatni aniqlab, keyingi hadni toping: 2, 7, 16, 29, 46, ?",
    "a": [
      "66",
      "63",
      "71",
      "67"
    ],
    "c": 3,
    "explanation": "Birinchi farqlar o‘zgarmas bo‘lmasa, farqlarning o‘zi orasidagi ikkinchi tartibli farqni tekshirish zarur.",
    "rationales": [
      "Hisoblash siljishi: hadlar orasidagi ikkinchi darajali farq aniq hisoblanmagan.",
      "Birinchi tartibli xato: oxirgi farq (17) o‘zgarmas deb olinib, farqning +4 ga o‘sishi e’tiborsiz qoldirilgan.",
      "Qadamdan sakrash: farq +4 o‘rniga +8 ga oshirilgan.",
      "Hadlar orasidagi farqlar: 5, 9, 13, 17 — har gal +4 ga ortmoqda. Keyingi farq 21, demak 46 + 21 = 67."
    ],
    "source": "bank"
  },
  {
    "id": "logic-pigeon-3",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Dirixle prinsipi (eng yomon holat kafolati)",
    "q": "Yopiq qutida 6 ta qizil, 6 ta ko‘k va 3 ta yashil belgi bor. Qutiga qaramasdan kamida nechta belgi olinganda, ularning orasida bir xil rangdan kamida 3 ta bo‘lishi KAFOLATLANADI?",
    "a": [
      "13 ta",
      "14 ta",
      "3 ta",
      "7 ta"
    ],
    "c": 3,
    "explanation": "Dirixle prinsipiga ko‘ra k xil toifadan m ta bir xil element kafolati uchun (m−1)·k + 1 ta urinish kerak.",
    "rationales": [
      "Shartni almashtirish: “bir xil rangdan 3 ta” o‘rniga “ma’lum bitta aniq rangdan (masalan, yashildan) 1 ta” sharti bo‘yicha hisoblangan.",
      "Haddan tashqari ehtiyot: barcha elementlarni chiqarishga yaqin son olingan, Dirixle chegarasi qo‘llanmagan.",
      "Eng yaxshi holat xatosi: ketma-ket 3 ta bir xil rang chiqishi mumkin, lekin bu kafolatlanmaydi.",
      "Eng yomon holatda har bir rangdan (3−1 = 2) tadan, jami 2×3 = 6 ta olinadi. 7-olingan belgi albatta qaysidir rangni 3 taga yetkazadi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-mod-4",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Modulli arifmetika (7 kunlik sikl)",
    "q": "Agar 100 kundan keyin Yakshanba bo‘lsa, bugun haftaning qaysi kuni? (Yo‘nalishga e’tibor bering!)",
    "a": [
      "Juma",
      "Chorshanba",
      "Seshanba",
      "Dushanba"
    ],
    "c": 0,
    "explanation": "Kelajakdagi kundan bugungi kunga qaytishda qoldiq (N mod 7) oldinga emas, orqaga ayriladi.",
    "rationales": [
      "100 ≡ 2 (mod 7). Yakshanba dan 2 kun ORQAGA qaytsak, bugungi kun Juma kelib chiqadi.",
      "Boshlang‘ich nuqta xatosi: qoldiq bugungi kundan emas, yakuniy kundan ham teskari ikki barobar siljitilgan.",
      "Yo‘nalish xatosi: Yakshanba dan 2 kun orqaga qaytish o‘rniga oldinga qo‘shib yuborilgan.",
      "Qoldiq xatosi (off-by-one): 100 mod 7 qoldig‘i noto‘g‘ri hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-cipher-6",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Alifbo siljish shifri (modulli kodlash)",
    "q": "Kriptografiya mashg‘ulotida lotin harflari (I harfisiz 25 harfli kriptografik jadval) o‘ngga +3 o‘ringa davriy siljitiladi. “SHARAF” shartli so‘zi qanday kodlanadi?",
    "a": [
      "WMEVEK",
      "PEXOXC",
      "UKCTCH",
      "VLDUDJ"
    ],
    "c": 3,
    "explanation": "Davriy siljish shifrida harf o‘rni (indeks + kalit) mod N bo‘yicha hisoblanadi; shifrlash yo‘nalishini deshifrlash bilan adashtirmaslik kerak.",
    "rationales": [
      "Chegara siljish xatosi (off-by-one): +3 o‘rniga +4 pozitsiyaga surilgan.",
      "Yo‘nalish xatosi: o‘ngga +3 o‘rniga chapga −3 siljitilgan.",
      "Hisoblash xatosi: indeksni 0 dan emas, 1 dan sanab +2 siljish bajarilgan.",
      "Har bir harf jadvalda +3 pozitsiyaga o‘ngga siljitiladi (oxiridan boshiga davriy o‘tish bilan) va VLDUDJ hosil bo‘ladi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-bayes-7",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Shartli ehtimollik va yolg‘on ogohlantirish paradoksi",
    "q": "1 000 ta tekshirilgan detaldan 5% i haqiqiy nuqsonli detal, qolganlari sifatli namunadir. Lazer skaner haqiqiy nuqsonni 100% aniqlaydi, biroq sifatli namunalarning 5% ida ham “nuqson” deb ogohlantirish beradi. Skaner ogohlantirish berganda detalning haqiqiy nuqsonli bo‘lish ehtimoli taxminan necha foiz?",
    "a": [
      "95%",
      "49%",
      "51%",
      "50%"
    ],
    "c": 2,
    "explanation": "Shartli ehtimollikda (Bayes) faqat detektor aniqligiga emas, balki sinfning umumiy bazaviy uchrash chastotasiga ham tayanish shart.",
    "rationales": [
      "Bazaviy nisbat xatosi (Base Rate Fallacy): 100% − 5% hisoblanib, haqiqiy nuqsonlar ulushi (5%) e’tiborga olinmagan.",
      "Teskari hodisa xatosi: haqiqiy nuqson ehtimoli o‘rniga ogohlantirishning xato bo‘lish ehtimoli topilgan.",
      "Haqiqiy nuqsonlar: 50 ta; yolg‘on ogohlantirishlar: 950 × 5% = 48 ta. Jami ogohlantirishlar = 98 ta ⇒ 50/98 ≈ 51%.",
      "Vaznlanmagan nisbat xatosi: 5 / (5 + 5) olinib, sifatli namunalar soni (950) haqiqiy nuqsonlardan ko‘pligi unutilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-order-9",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Cheklovli navbat va o‘rin aniqlash",
    "q": "To‘rtta laboratoriya jamoasi (Tahlil, Aloqa, Muhandislik, Logistika) taqdimot uchun 1-dan 4-o‘ringacha navbatga turadi. Ma’lumki: 1) Tahlil toq o‘rinda emas; 2) Muhandislik oxirgi (4-) o‘rinda turadi; 3) Aloqa, Logistika dan oldinda turadi. 1-o‘rinda qaysi jamoa turadi?",
    "a": [
      "Aloqa",
      "Logistika",
      "Muhandislik",
      "Tahlil"
    ],
    "c": 0,
    "explanation": "Pozitsion mantiqda avval qat’iy berilgan o‘rin (Muhandislik=4) va juft-toq cheklovlar (Tahlil=2) joylashtirilgach, qolgan nisbiy shart yakuniy tartibni ochadi.",
    "rationales": [
      "Muhandislik = 4-o‘rin. Tahlil toq o‘rinda emas va 4 band bo‘lgani uchun Tahlil = 2-o‘rin. Qolgan 1- va 3-o‘rinlarda Aloqa, Logistika dan oldinda bo‘lgani uchun Aloqa = 1, Logistika = 3 bo‘ladi.",
      "Tartib inversiyasi: 3-shartga ko‘ra Aloqa, Logistika dan oldinda turishi shartligi teskari talqin qilingan.",
      "Aniq joylashuv shartiga zidlik: 2-shartda Muhandislik oxirgi (4-) o‘rinda turishi qat’iy belgilangan.",
      "Paritet shartiga zidlik: 1-shartda Tahlil toq o‘rinda (1 yoki 3) turmasligi aniq belgilangan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-kk2-10",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Qarama-qarshi bayonotlar va yagona rostgo‘y tamoyili",
    "q": "Rustam, Kamol va Botir orasida faqat BIR kishi doim rost gapiradi, qolgan ikkisi doim yolg‘on gapiradi. Rustam: “Kamol yolg‘onchi” dedi. Kamol: “Botir yolg‘onchi” dedi. Botir: “Rustam ham, Kamol ham yolg‘onchi” dedi. Yagona rostgo‘y kim?",
    "a": [
      "Kamol",
      "Rustam",
      "Botir",
      "Hech biri emas"
    ],
    "c": 0,
    "explanation": "“Faqat bitta rostgo‘y” masalalarida har bir nomzodni alohida sinab, qolgan ikki shaxsning gapi yolg‘on chiqish-chiqmasligini tekshirish eng ishonchli usuldir.",
    "rationales": [
      "Agar Kamol rostgo‘y bo‘lsa: Rustam yolg‘onchi (Rustamning gapi yolg‘on bo‘ladi ✓), Botir yolg‘onchi (Kamolning gapi rost ✓, Botirning “ikkalasi yolg‘onchi” gapi yolg‘on ✓). Qolgan holatlar ziddiyat beradi.",
      "Ziddiyat: agar Rustam rostgo‘y bo‘lsa, Kamol yolg‘onchi bo‘ladi; lekin unda Kamolning “Botir yolg‘onchi” gapi yolg‘on chiqib, Botir ham rostgo‘y bo‘lib qoladi (2 ta rostgo‘y!).",
      "Ziddiyat: agar Botir rostgo‘y bo‘lsa, Rustam va Kamol ikkalasi yolg‘onchi bo‘ladi; lekin unda Rustamning “Kamol yolg‘onchi” gapi rost bo‘lib qoladi.",
      "Faraz tekshiruvi tugallanmagan: Kamol yagona rostgo‘y bo‘lgan taqsimot uchala gapni ham to‘liq moslashtiradi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-set-11",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "To‘plamlar kesishishi (Inklyuziya-eksklyuziya)",
    "q": "45 nafar talabadan 23 nafari ingliz tilini, 32 nafari esa dasturlashni biladi. 6 nafari ikkalasini ham bilmaydi. Nechta talaba faqat ingliz tilini biladi (dasturlashni bilmaydi)?",
    "a": [
      "39 nafar",
      "7 nafar",
      "10 nafar",
      "16 nafar"
    ],
    "c": 1,
    "explanation": "Ikki to‘plamda |A ∪ B| = N − N_none, kesishma |A ∩ B| = |A| + |B| − |A ∪ B|, faqat A esa |A| − |A ∩ B| ga teng.",
    "rationales": [
      "To‘plam birlashmasi xatosi: ikkala fandan kamida bittasini biladiganlar umumiy soni olingan.",
      "Kamida bittasini biladiganlar: 45 − 6 = 39. Ikkalasini biladiganlar: 23 + 32 − 39 = 16. Faqat ingliz tilini biladiganlar: 23 − 16 = 7.",
      "Chegara shartini unutish: hech birini bilmaydigan 6 nafar talaba umumiy sondan ayrilmagan.",
      "Savol almashuvi: “faqat ingliz tili” o‘rniga ikkalasini ham biladiganlar kesishmasi (16) topilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-seq2-12",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Ikkinchi tartibli farqli ketma-ketlik",
    "q": "Qonuniyatni aniqlab, keyingi hadni toping: 3, 8, 16, 27, 41, ?",
    "a": [
      "57",
      "61",
      "58",
      "55"
    ],
    "c": 2,
    "explanation": "Birinchi farqlar o‘zgarmas bo‘lmasa, farqlarning o‘zi orasidagi ikkinchi tartibli farqni tekshirish zarur.",
    "rationales": [
      "Hisoblash siljishi: hadlar orasidagi ikkinchi darajali farq aniq hisoblanmagan.",
      "Qadamdan sakrash: farq +3 o‘rniga +6 ga oshirilgan.",
      "Hadlar orasidagi farqlar: 5, 8, 11, 14 — har gal +3 ga ortmoqda. Keyingi farq 17, demak 41 + 17 = 58.",
      "Birinchi tartibli xato: oxirgi farq (14) o‘zgarmas deb olinib, farqning +3 ga o‘sishi e’tiborsiz qoldirilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-pigeon-13",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Dirixle prinsipi (eng yomon holat kafolati)",
    "q": "Yopiq qutida 5 ta qizil, 4 ta ko‘k va 3 ta yashil belgi bor. Qutiga qaramasdan kamida nechta belgi olinganda, ularning orasida bir xil rangdan kamida 3 ta bo‘lishi KAFOLATLANADI?",
    "a": [
      "3 ta",
      "10 ta",
      "7 ta",
      "11 ta"
    ],
    "c": 2,
    "explanation": "Dirixle prinsipiga ko‘ra k xil toifadan m ta bir xil element kafolati uchun (m−1)·k + 1 ta urinish kerak.",
    "rationales": [
      "Eng yaxshi holat xatosi: ketma-ket 3 ta bir xil rang chiqishi mumkin, lekin bu kafolatlanmaydi.",
      "Shartni almashtirish: “bir xil rangdan 3 ta” o‘rniga “ma’lum bitta aniq rangdan (masalan, yashildan) 1 ta” sharti bo‘yicha hisoblangan.",
      "Eng yomon holatda har bir rangdan (3−1 = 2) tadan, jami 2×3 = 6 ta olinadi. 7-olingan belgi albatta qaysidir rangni 3 taga yetkazadi.",
      "Haddan tashqari ehtiyot: barcha elementlarni chiqarishga yaqin son olingan, Dirixle chegarasi qo‘llanmagan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-mod-14",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Modulli arifmetika (7 kunlik sikl)",
    "q": "Agar 46 kundan keyin Dushanba bo‘lsa, bugun haftaning qaysi kuni? (Yo‘nalishga e’tibor bering!)",
    "a": [
      "Seshanba",
      "Yakshanba",
      "Payshanba",
      "Juma"
    ],
    "c": 2,
    "explanation": "Kelajakdagi kundan bugungi kunga qaytishda qoldiq (N mod 7) oldinga emas, orqaga ayriladi.",
    "rationales": [
      "Qoldiq xatosi (off-by-one): 46 mod 7 qoldig‘i noto‘g‘ri hisoblangan.",
      "Boshlang‘ich nuqta xatosi: qoldiq bugungi kundan emas, yakuniy kundan ham teskari ikki barobar siljitilgan.",
      "46 ≡ 4 (mod 7). Dushanba dan 4 kun ORQAGA qaytsak, bugungi kun Payshanba kelib chiqadi.",
      "Yo‘nalish xatosi: Dushanba dan 4 kun orqaga qaytish o‘rniga oldinga qo‘shib yuborilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-inter-15",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kesishuvchi ikki oqimli ketma-ketlik",
    "q": "Ikki mustaqil qonuniyat aralashgan ketma-ketlikda keyingi (7-o‘rindagi) sonni toping: 3, 32, 9, 30, 15, 28, ?",
    "a": [
      "26",
      "21",
      "34",
      "43"
    ],
    "c": 1,
    "explanation": "Hadlar bir o‘sib, bir kamaysa, toq va juft indeksli qatorchalarni alohida tahlil qilish lozim.",
    "rationales": [
      "Oqimlarni adashtirish: 7-o‘rin (toq o‘rin) uchun juft o‘rinlar qonuniyati (−2) qo‘llangan.",
      "Toq o‘rinlar (1, 3, 5, 7): 3, 9, 15 (+6 dan o‘sadi) ⇒ 21. Juft o‘rinlar esa −2 dan kamayadi.",
      "Qo‘shni hadga tayanish: +6 o‘sish 5-hadga emas, bevosita oldingi 6-hadga qo‘shilgan.",
      "Fibonachchi taxmini: oxirgi ikki had qo‘shib yuborilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-cipher-16",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Alifbo siljish shifri (modulli kodlash)",
    "q": "Kriptografiya mashg‘ulotida lotin harflari (I harfisiz 25 harfli kriptografik jadval) o‘ngga +4 o‘ringa davriy siljitiladi. “VATAN” shartli so‘zi qanday kodlanadi?",
    "a": [
      "AFYFS",
      "RWPWJ",
      "ZEXER",
      "YDWDQ"
    ],
    "c": 2,
    "explanation": "Davriy siljish shifrida harf o‘rni (indeks + kalit) mod N bo‘yicha hisoblanadi; shifrlash yo‘nalishini deshifrlash bilan adashtirmaslik kerak.",
    "rationales": [
      "Chegara siljish xatosi (off-by-one): +4 o‘rniga +5 pozitsiyaga surilgan.",
      "Yo‘nalish xatosi: o‘ngga +4 o‘rniga chapga −4 siljitilgan.",
      "Har bir harf jadvalda +4 pozitsiyaga o‘ngga siljitiladi (oxiridan boshiga davriy o‘tish bilan) va ZEXER hosil bo‘ladi.",
      "Hisoblash xatosi: indeksni 0 dan emas, 1 dan sanab +3 siljish bajarilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-bayes-17",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Shartli ehtimollik va yolg‘on ogohlantirish paradoksi",
    "q": "1 000 ta tekshirilgan detaldan 5% i haqiqiy nuqsonli detal, qolganlari sifatli namunadir. Lazer skaner haqiqiy nuqsonni 100% aniqlaydi, biroq sifatli namunalarning 10% ida ham “nuqson” deb ogohlantirish beradi. Skaner ogohlantirish berganda detalning haqiqiy nuqsonli bo‘lish ehtimoli taxminan necha foiz?",
    "a": [
      "66%",
      "90%",
      "33%",
      "34%"
    ],
    "c": 3,
    "explanation": "Shartli ehtimollikda (Bayes) faqat detektor aniqligiga emas, balki sinfning umumiy bazaviy uchrash chastotasiga ham tayanish shart.",
    "rationales": [
      "Teskari hodisa xatosi: haqiqiy nuqson ehtimoli o‘rniga ogohlantirishning xato bo‘lish ehtimoli topilgan.",
      "Bazaviy nisbat xatosi (Base Rate Fallacy): 100% − 10% hisoblanib, haqiqiy nuqsonlar ulushi (5%) e’tiborga olinmagan.",
      "Vaznlanmagan nisbat xatosi: 5 / (5 + 10) olinib, sifatli namunalar soni (950) haqiqiy nuqsonlardan ko‘pligi unutilgan.",
      "Haqiqiy nuqsonlar: 50 ta; yolg‘on ogohlantirishlar: 950 × 10% = 95 ta. Jami ogohlantirishlar = 145 ta ⇒ 50/145 ≈ 34%."
    ],
    "source": "bank"
  },
  {
    "id": "logic-route-18",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kombinator yo‘nalish graflari (ko‘paytirish va qo‘shish qoidasi)",
    "q": "Kutubxona (A) dan Laboratoriya (C) ga borish uchun B orqali o‘tadigan yo‘llar mavjud: A → B orasida 4 ta, B → C orasida 2 ta mustaqil marshrut bor; shuningdek A dan C ga to‘g‘ridan-to‘g‘ri 3 ta aylanma yo‘l bor. A dan C ga nechta har xil marshrut bilan borish mumkin?",
    "a": [
      "8 ta",
      "9 ta",
      "24 ta",
      "11 ta"
    ],
    "c": 3,
    "explanation": "Ketma-ket bog‘liq bosqichlarda imkoniyatlar ko‘paytiriladi, o‘zaro mustaqil parallel shoxlar esa qo‘shiladi.",
    "rationales": [
      "To‘liq shoxni unutish: faqat B orqali yo‘llar hisoblanib, to‘g‘ridan-to‘g‘ri A → C yo‘llari qo‘shilmagan.",
      "Qo‘shish va ko‘paytirish qoidalarini almashtirish: ketma-ket A → B → C bosqichlari ko‘paytirilishi o‘rniga qo‘shilgan.",
      "Parallel yo‘lni ko‘paytirish: mustaqil alternativa bo‘lgan A → C yo‘llari qo‘shilish o‘rniga ko‘paytirilgan.",
      "B orqali o‘tadigan marshrutlar ko‘paytirish qoidasi bilan 4 × 2 = 8 ta; bunga 3 ta to‘g‘ridan-to‘g‘ri yo‘l qo‘shiladi: 8 + 3 = 11 ta."
    ],
    "source": "bank"
  },
  {
    "id": "logic-order-19",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Cheklovli navbat va o‘rin aniqlash",
    "q": "To‘rtta jamoa (Geometriya, Mantiq, Mexanika, Huquq) navbat bilan 1-dan 4-o‘ringacha saf tortadi. Ma’lumki: 1) Geometriya toq o‘rinda emas; 2) Mexanika oxirgi (4-) o‘rinda turadi; 3) Mantiq, Huquq dan oldinda turadi. 1-o‘rinda qaysi jamoa turadi?",
    "a": [
      "Mexanika",
      "Geometriya",
      "Mantiq",
      "Huquq"
    ],
    "c": 2,
    "explanation": "Pozitsion mantiqda avval qat’iy berilgan o‘rin (Mexanika=4) va juft-toq cheklovlar (Geometriya=2) joylashtirilgach, qolgan nisbiy shart yakuniy tartibni ochadi.",
    "rationales": [
      "Aniq joylashuv shartiga zidlik: 2-shartda Mexanika oxirgi (4-) o‘rinda turishi qat’iy belgilangan.",
      "Paritet shartiga zidlik: 1-shartda Geometriya toq o‘rinda (1 yoki 3) turmasligi aniq belgilangan.",
      "Mexanika = 4-o‘rin. Geometriya toq o‘rinda emas va 4 band bo‘lgani uchun Geometriya = 2-o‘rin. Qolgan 1- va 3-o‘rinlarda Mantiq, Huquq dan oldinda bo‘lgani uchun Mantiq = 1, Huquq = 3 bo‘ladi.",
      "Tartib inversiyasi: 3-shartga ko‘ra Mantiq, Huquq dan oldinda turishi shartligi teskari talqin qilingan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-kk2-20",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Qarama-qarshi bayonotlar va yagona rostgo‘y tamoyili",
    "q": "Aziz, Doston va Farhod orasida faqat BIR kishi doim rost gapiradi, qolgan ikkisi doim yolg‘on gapiradi. Aziz: “Doston yolg‘onchi” dedi. Doston: “Farhod yolg‘onchi” dedi. Farhod: “Aziz ham, Doston ham yolg‘onchi” dedi. Yagona rostgo‘y kim?",
    "a": [
      "Farhod",
      "Aziz",
      "Hech biri emas",
      "Doston"
    ],
    "c": 3,
    "explanation": "“Faqat bitta rostgo‘y” masalalarida har bir nomzodni alohida sinab, qolgan ikki shaxsning gapi yolg‘on chiqish-chiqmasligini tekshirish eng ishonchli usuldir.",
    "rationales": [
      "Ziddiyat: agar Farhod rostgo‘y bo‘lsa, Aziz va Doston ikkalasi yolg‘onchi bo‘ladi; lekin unda Azizning “Doston yolg‘onchi” gapi rost bo‘lib qoladi.",
      "Ziddiyat: agar Aziz rostgo‘y bo‘lsa, Doston yolg‘onchi bo‘ladi; lekin unda Dostonning “Farhod yolg‘onchi” gapi yolg‘on chiqib, Farhod ham rostgo‘y bo‘lib qoladi (2 ta rostgo‘y!).",
      "Faraz tekshiruvi tugallanmagan: Doston yagona rostgo‘y bo‘lgan taqsimot uchala gapni ham to‘liq moslashtiradi.",
      "Agar Doston rostgo‘y bo‘lsa: Aziz yolg‘onchi (Azizning gapi yolg‘on bo‘ladi ✓), Farhod yolg‘onchi (Dostonning gapi rost ✓, Farhodning “ikkalasi yolg‘onchi” gapi yolg‘on ✓). Qolgan holatlar ziddiyat beradi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-set-21",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "To‘plamlar kesishishi (Inklyuziya-eksklyuziya)",
    "q": "39 nafar talabadan 25 nafari ingliz tilini, 31 nafari esa dasturlashni biladi. 4 nafari ikkalasini ham bilmaydi. Nechta talaba faqat ingliz tilini biladi (dasturlashni bilmaydi)?",
    "a": [
      "21 nafar",
      "4 nafar",
      "17 nafar",
      "35 nafar"
    ],
    "c": 1,
    "explanation": "Ikki to‘plamda |A ∪ B| = N − N_none, kesishma |A ∩ B| = |A| + |B| − |A ∪ B|, faqat A esa |A| − |A ∩ B| ga teng.",
    "rationales": [
      "Savol almashuvi: “faqat ingliz tili” o‘rniga ikkalasini ham biladiganlar kesishmasi (21) topilgan.",
      "Kamida bittasini biladiganlar: 39 − 4 = 35. Ikkalasini biladiganlar: 25 + 31 − 35 = 21. Faqat ingliz tilini biladiganlar: 25 − 21 = 4.",
      "Chegara shartini unutish: hech birini bilmaydigan 4 nafar talaba umumiy sondan ayrilmagan.",
      "To‘plam birlashmasi xatosi: ikkala fandan kamida bittasini biladiganlar umumiy soni olingan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-seq2-22",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Ikkinchi tartibli farqli ketma-ketlik",
    "q": "Qonuniyatni aniqlab, keyingi hadni toping: 9, 14, 21, 30, 41, ?",
    "a": [
      "53",
      "56",
      "52",
      "54"
    ],
    "c": 3,
    "explanation": "Birinchi farqlar o‘zgarmas bo‘lmasa, farqlarning o‘zi orasidagi ikkinchi tartibli farqni tekshirish zarur.",
    "rationales": [
      "Hisoblash siljishi: hadlar orasidagi ikkinchi darajali farq aniq hisoblanmagan.",
      "Qadamdan sakrash: farq +2 o‘rniga +4 ga oshirilgan.",
      "Birinchi tartibli xato: oxirgi farq (11) o‘zgarmas deb olinib, farqning +2 ga o‘sishi e’tiborsiz qoldirilgan.",
      "Hadlar orasidagi farqlar: 5, 7, 9, 11 — har gal +2 ga ortmoqda. Keyingi farq 13, demak 41 + 13 = 54."
    ],
    "source": "bank"
  },
  {
    "id": "logic-pigeon-23",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Dirixle prinsipi (eng yomon holat kafolati)",
    "q": "Yopiq qutida 6 ta qizil, 5 ta ko‘k va 5 ta yashil belgi bor. Qutiga qaramasdan kamida nechta belgi olinganda, ularning orasida bir xil rangdan kamida 3 ta bo‘lishi KAFOLATLANADI?",
    "a": [
      "15 ta",
      "7 ta",
      "12 ta",
      "3 ta"
    ],
    "c": 1,
    "explanation": "Dirixle prinsipiga ko‘ra k xil toifadan m ta bir xil element kafolati uchun (m−1)·k + 1 ta urinish kerak.",
    "rationales": [
      "Haddan tashqari ehtiyot: barcha elementlarni chiqarishga yaqin son olingan, Dirixle chegarasi qo‘llanmagan.",
      "Eng yomon holatda har bir rangdan (3−1 = 2) tadan, jami 2×3 = 6 ta olinadi. 7-olingan belgi albatta qaysidir rangni 3 taga yetkazadi.",
      "Shartni almashtirish: “bir xil rangdan 3 ta” o‘rniga “ma’lum bitta aniq rangdan (masalan, yashildan) 1 ta” sharti bo‘yicha hisoblangan.",
      "Eng yaxshi holat xatosi: ketma-ket 3 ta bir xil rang chiqishi mumkin, lekin bu kafolatlanmaydi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-mod-24",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Modulli arifmetika (7 kunlik sikl)",
    "q": "Agar 88 kundan keyin Chorshanba bo‘lsa, bugun haftaning qaysi kuni? (Yo‘nalishga e’tibor bering!)",
    "a": [
      "Seshanba",
      "Yakshanba",
      "Shanba",
      "Payshanba"
    ],
    "c": 2,
    "explanation": "Kelajakdagi kundan bugungi kunga qaytishda qoldiq (N mod 7) oldinga emas, orqaga ayriladi.",
    "rationales": [
      "Boshlang‘ich nuqta xatosi: qoldiq bugungi kundan emas, yakuniy kundan ham teskari ikki barobar siljitilgan.",
      "Yo‘nalish xatosi: Chorshanba dan 4 kun orqaga qaytish o‘rniga oldinga qo‘shib yuborilgan.",
      "88 ≡ 4 (mod 7). Chorshanba dan 4 kun ORQAGA qaytsak, bugungi kun Shanba kelib chiqadi.",
      "Qoldiq xatosi (off-by-one): 88 mod 7 qoldig‘i noto‘g‘ri hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-inter-25",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kesishuvchi ikki oqimli ketma-ketlik",
    "q": "Ikki mustaqil qonuniyat aralashgan ketma-ketlikda keyingi (7-o‘rindagi) sonni toping: 8, 31, 12, 28, 16, 25, ?",
    "a": [
      "20",
      "22",
      "29",
      "41"
    ],
    "c": 0,
    "explanation": "Hadlar bir o‘sib, bir kamaysa, toq va juft indeksli qatorchalarni alohida tahlil qilish lozim.",
    "rationales": [
      "Toq o‘rinlar (1, 3, 5, 7): 8, 12, 16 (+4 dan o‘sadi) ⇒ 20. Juft o‘rinlar esa −3 dan kamayadi.",
      "Oqimlarni adashtirish: 7-o‘rin (toq o‘rin) uchun juft o‘rinlar qonuniyati (−3) qo‘llangan.",
      "Qo‘shni hadga tayanish: +4 o‘sish 5-hadga emas, bevosita oldingi 6-hadga qo‘shilgan.",
      "Fibonachchi taxmini: oxirgi ikki had qo‘shib yuborilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-cipher-26",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Alifbo siljish shifri (modulli kodlash)",
    "q": "Kriptografiya mashg‘ulotida lotin harflari (I harfisiz 25 harfli kriptografik jadval) o‘ngga +6 o‘ringa davriy siljitiladi. “QALAM” so‘zi qanday kodlanadi?",
    "a": [
      "VFPFR",
      "KUEUF",
      "WGRGS",
      "XHSHT"
    ],
    "c": 2,
    "explanation": "Davriy siljish shifrida harf o‘rni (indeks + kalit) mod N bo‘yicha hisoblanadi; shifrlash yo‘nalishini deshifrlash bilan adashtirmaslik kerak.",
    "rationales": [
      "Hisoblash xatosi: indeksni 0 dan emas, 1 dan sanab +5 siljish bajarilgan.",
      "Yo‘nalish xatosi: o‘ngga +6 o‘rniga chapga −6 siljitilgan.",
      "Har bir harf jadvalda +6 pozitsiyaga o‘ngga siljitiladi (oxiridan boshiga davriy o‘tish bilan) va WGRGS hosil bo‘ladi.",
      "Chegara siljish xatosi (off-by-one): +6 o‘rniga +7 pozitsiyaga surilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-bayes-27",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Shartli ehtimollik va yolg‘on ogohlantirish paradoksi",
    "q": "1 000 ta tekshirilgan detaldan 10% i haqiqiy nuqsonli detal, qolganlari sifatli namunadir. Lazer skaner haqiqiy nuqsonni 100% aniqlaydi, biroq sifatli namunalarning 5% ida ham “nuqson” deb ogohlantirish beradi. Skaner ogohlantirish berganda detalning haqiqiy nuqsonli bo‘lish ehtimoli taxminan necha foiz?",
    "a": [
      "95%",
      "31%",
      "67%",
      "69%"
    ],
    "c": 3,
    "explanation": "Shartli ehtimollikda (Bayes) faqat detektor aniqligiga emas, balki sinfning umumiy bazaviy uchrash chastotasiga ham tayanish shart.",
    "rationales": [
      "Bazaviy nisbat xatosi (Base Rate Fallacy): 100% − 5% hisoblanib, haqiqiy nuqsonlar ulushi (10%) e’tiborga olinmagan.",
      "Teskari hodisa xatosi: haqiqiy nuqson ehtimoli o‘rniga ogohlantirishning xato bo‘lish ehtimoli topilgan.",
      "Vaznlanmagan nisbat xatosi: 10 / (10 + 5) olinib, sifatli namunalar soni (900) haqiqiy nuqsonlardan ko‘pligi unutilgan.",
      "Haqiqiy nuqsonlar: 100 ta; yolg‘on ogohlantirishlar: 900 × 5% = 45 ta. Jami ogohlantirishlar = 145 ta ⇒ 100/145 ≈ 69%."
    ],
    "source": "bank"
  },
  {
    "id": "logic-order-29",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Cheklovli navbat va o‘rin aniqlash",
    "q": "To‘rtta jamoa (Alfa, Beta, Gamma, Delta) navbat bilan 1-dan 4-o‘ringacha saf tortadi. Ma’lumki: 1) Alfa toq o‘rinda emas; 2) Gamma oxirgi (4-) o‘rinda turadi; 3) Beta, Delta dan oldinda turadi. 1-o‘rinda qaysi jamoa turadi?",
    "a": [
      "Gamma",
      "Alfa",
      "Beta",
      "Delta"
    ],
    "c": 2,
    "explanation": "Pozitsion mantiqda avval qat’iy berilgan o‘rin (Gamma=4) va juft-toq cheklovlar (Alfa=2) joylashtirilgach, qolgan nisbiy shart yakuniy tartibni ochadi.",
    "rationales": [
      "Aniq joylashuv shartiga zidlik: 2-shartda Gamma oxirgi (4-) o‘rinda turishi qat’iy belgilangan.",
      "Paritet shartiga zidlik: 1-shartda Alfa toq o‘rinda (1 yoki 3) turmasligi aniq belgilangan.",
      "Gamma = 4-o‘rin. Alfa toq o‘rinda emas va 4 band bo‘lgani uchun Alfa = 2-o‘rin. Qolgan 1- va 3-o‘rinlarda Beta, Delta dan oldinda bo‘lgani uchun Beta = 1, Delta = 3 bo‘ladi.",
      "Tartib inversiyasi: 3-shartga ko‘ra Beta, Delta dan oldinda turishi shartligi teskari talqin qilingan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-kk2-30",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Qarama-qarshi bayonotlar va yagona rostgo‘y tamoyili",
    "q": "Temur, Nodir va Jasur orasida faqat BIR kishi doim rost gapiradi, qolgan ikkisi doim yolg‘on gapiradi. Temur: “Nodir yolg‘onchi” dedi. Nodir: “Jasur yolg‘onchi” dedi. Jasur: “Temur ham, Nodir ham yolg‘onchi” dedi. Yagona rostgo‘y kim?",
    "a": [
      "Hech biri emas",
      "Nodir",
      "Jasur",
      "Temur"
    ],
    "c": 1,
    "explanation": "“Faqat bitta rostgo‘y” masalalarida har bir nomzodni alohida sinab, qolgan ikki shaxsning gapi yolg‘on chiqish-chiqmasligini tekshirish eng ishonchli usuldir.",
    "rationales": [
      "Faraz tekshiruvi tugallanmagan: Nodir yagona rostgo‘y bo‘lgan taqsimot uchala gapni ham to‘liq moslashtiradi.",
      "Agar Nodir rostgo‘y bo‘lsa: Temur yolg‘onchi (Temurning gapi yolg‘on bo‘ladi ✓), Jasur yolg‘onchi (Nodirning gapi rost ✓, Jasurning “ikkalasi yolg‘onchi” gapi yolg‘on ✓). Qolgan holatlar ziddiyat beradi.",
      "Ziddiyat: agar Jasur rostgo‘y bo‘lsa, Temur va Nodir ikkalasi yolg‘onchi bo‘ladi; lekin unda Temurning “Nodir yolg‘onchi” gapi rost bo‘lib qoladi.",
      "Ziddiyat: agar Temur rostgo‘y bo‘lsa, Nodir yolg‘onchi bo‘ladi; lekin unda Nodirning “Jasur yolg‘onchi” gapi yolg‘on chiqib, Jasur ham rostgo‘y bo‘lib qoladi (2 ta rostgo‘y!)."
    ],
    "source": "bank"
  },
  {
    "id": "logic-set-31",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "To‘plamlar kesishishi (Inklyuziya-eksklyuziya)",
    "q": "40 nafar talabadan 19 nafari ingliz tilini, 20 nafari esa dasturlashni biladi. 4 nafari ikkalasini ham bilmaydi. Nechta talaba faqat ingliz tilini biladi (dasturlashni bilmaydi)?",
    "a": [
      "36 nafar",
      "16 nafar",
      "3 nafar",
      "-1 nafar"
    ],
    "c": 1,
    "explanation": "Ikki to‘plamda |A ∪ B| = N − N_none, kesishma |A ∩ B| = |A| + |B| − |A ∪ B|, faqat A esa |A| − |A ∩ B| ga teng.",
    "rationales": [
      "To‘plam birlashmasi xatosi: ikkala fandan kamida bittasini biladiganlar umumiy soni olingan.",
      "Kamida bittasini biladiganlar: 40 − 4 = 36. Ikkalasini biladiganlar: 19 + 20 − 36 = 3. Faqat ingliz tilini biladiganlar: 19 − 3 = 16.",
      "Savol almashuvi: “faqat ingliz tili” o‘rniga ikkalasini ham biladiganlar kesishmasi (3) topilgan.",
      "Chegara shartini unutish: hech birini bilmaydigan 4 nafar talaba umumiy sondan ayrilmagan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-seq2-32",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Ikkinchi tartibli farqli ketma-ketlik",
    "q": "Qonuniyatni aniqlab, keyingi hadni toping: 8, 12, 20, 32, 48, ?",
    "a": [
      "72",
      "67",
      "64",
      "68"
    ],
    "c": 3,
    "explanation": "Birinchi farqlar o‘zgarmas bo‘lmasa, farqlarning o‘zi orasidagi ikkinchi tartibli farqni tekshirish zarur.",
    "rationales": [
      "Qadamdan sakrash: farq +4 o‘rniga +8 ga oshirilgan.",
      "Hisoblash siljishi: hadlar orasidagi ikkinchi darajali farq aniq hisoblanmagan.",
      "Birinchi tartibli xato: oxirgi farq (16) o‘zgarmas deb olinib, farqning +4 ga o‘sishi e’tiborsiz qoldirilgan.",
      "Hadlar orasidagi farqlar: 4, 8, 12, 16 — har gal +4 ga ortmoqda. Keyingi farq 20, demak 48 + 20 = 68."
    ],
    "source": "bank"
  },
  {
    "id": "logic-pigeon-33",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Dirixle prinsipi (eng yomon holat kafolati)",
    "q": "Yopiq qutida 7 ta qizil, 7 ta ko‘k va 4 ta yashil belgi bor. Qutiga qaramasdan kamida nechta belgi olinganda, ularning orasida bir xil rangdan kamida 3 ta bo‘lishi KAFOLATLANADI?",
    "a": [
      "7 ta",
      "15 ta",
      "3 ta",
      "17 ta"
    ],
    "c": 0,
    "explanation": "Dirixle prinsipiga ko‘ra k xil toifadan m ta bir xil element kafolati uchun (m−1)·k + 1 ta urinish kerak.",
    "rationales": [
      "Eng yomon holatda har bir rangdan (3−1 = 2) tadan, jami 2×3 = 6 ta olinadi. 7-olingan belgi albatta qaysidir rangni 3 taga yetkazadi.",
      "Shartni almashtirish: “bir xil rangdan 3 ta” o‘rniga “ma’lum bitta aniq rangdan (masalan, yashildan) 1 ta” sharti bo‘yicha hisoblangan.",
      "Eng yaxshi holat xatosi: ketma-ket 3 ta bir xil rang chiqishi mumkin, lekin bu kafolatlanmaydi.",
      "Haddan tashqari ehtiyot: barcha elementlarni chiqarishga yaqin son olingan, Dirixle chegarasi qo‘llanmagan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-mod-34",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Modulli arifmetika (7 kunlik sikl)",
    "q": "Agar 61 kundan keyin Yakshanba bo‘lsa, bugun haftaning qaysi kuni? (Yo‘nalishga e’tibor bering!)",
    "a": [
      "Juma",
      "Seshanba",
      "Payshanba",
      "Dushanba"
    ],
    "c": 1,
    "explanation": "Kelajakdagi kundan bugungi kunga qaytishda qoldiq (N mod 7) oldinga emas, orqaga ayriladi.",
    "rationales": [
      "Yo‘nalish xatosi: Yakshanba dan 5 kun orqaga qaytish o‘rniga oldinga qo‘shib yuborilgan.",
      "61 ≡ 5 (mod 7). Yakshanba dan 5 kun ORQAGA qaytsak, bugungi kun Seshanba kelib chiqadi.",
      "Boshlang‘ich nuqta xatosi: qoldiq bugungi kundan emas, yakuniy kundan ham teskari ikki barobar siljitilgan.",
      "Qoldiq xatosi (off-by-one): 61 mod 7 qoldig‘i noto‘g‘ri hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-inter-35",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kesishuvchi ikki oqimli ketma-ketlik",
    "q": "Ikki mustaqil qonuniyat aralashgan ketma-ketlikda keyingi (7-o‘rindagi) sonni toping: 8, 32, 11, 28, 14, 24, ?",
    "a": [
      "38",
      "17",
      "27",
      "20"
    ],
    "c": 1,
    "explanation": "Hadlar bir o‘sib, bir kamaysa, toq va juft indeksli qatorchalarni alohida tahlil qilish lozim.",
    "rationales": [
      "Fibonachchi taxmini: oxirgi ikki had qo‘shib yuborilgan.",
      "Toq o‘rinlar (1, 3, 5, 7): 8, 11, 14 (+3 dan o‘sadi) ⇒ 17. Juft o‘rinlar esa −4 dan kamayadi.",
      "Qo‘shni hadga tayanish: +3 o‘sish 5-hadga emas, bevosita oldingi 6-hadga qo‘shilgan.",
      "Oqimlarni adashtirish: 7-o‘rin (toq o‘rin) uchun juft o‘rinlar qonuniyati (−4) qo‘llangan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-cipher-36",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Alifbo siljish shifri (modulli kodlash)",
    "q": "Kriptografiya mashg‘ulotida lotin harflari (I harfisiz 25 harfli kriptografik jadval) o‘ngga +4 o‘ringa davriy siljitiladi. “ZAFAR” shartli so‘zi qanday kodlanadi?",
    "a": [
      "EFLFW",
      "DEKEV",
      "VWBWN",
      "CDJDU"
    ],
    "c": 1,
    "explanation": "Davriy siljish shifrida harf o‘rni (indeks + kalit) mod N bo‘yicha hisoblanadi; shifrlash yo‘nalishini deshifrlash bilan adashtirmaslik kerak.",
    "rationales": [
      "Chegara siljish xatosi (off-by-one): +4 o‘rniga +5 pozitsiyaga surilgan.",
      "Har bir harf jadvalda +4 pozitsiyaga o‘ngga siljitiladi (oxiridan boshiga davriy o‘tish bilan) va DEKEV hosil bo‘ladi.",
      "Yo‘nalish xatosi: o‘ngga +4 o‘rniga chapga −4 siljitilgan.",
      "Hisoblash xatosi: indeksni 0 dan emas, 1 dan sanab +3 siljish bajarilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-seq2-42",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Ikkinchi tartibli farqli ketma-ketlik",
    "q": "Qonuniyatni aniqlab, keyingi hadni toping: 4, 9, 17, 28, 42, ?",
    "a": [
      "56",
      "62",
      "58",
      "59"
    ],
    "c": 3,
    "explanation": "Birinchi farqlar o‘zgarmas bo‘lmasa, farqlarning o‘zi orasidagi ikkinchi tartibli farqni tekshirish zarur.",
    "rationales": [
      "Birinchi tartibli xato: oxirgi farq (14) o‘zgarmas deb olinib, farqning +3 ga o‘sishi e’tiborsiz qoldirilgan.",
      "Qadamdan sakrash: farq +3 o‘rniga +6 ga oshirilgan.",
      "Hisoblash siljishi: hadlar orasidagi ikkinchi darajali farq aniq hisoblanmagan.",
      "Hadlar orasidagi farqlar: 5, 8, 11, 14 — har gal +3 ga ortmoqda. Keyingi farq 17, demak 42 + 17 = 59."
    ],
    "source": "bank"
  },
  {
    "id": "logic-pigeon-43",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Dirixle prinsipi (eng yomon holat kafolati)",
    "q": "Yopiq qutida 7 ta qizil, 5 ta ko‘k va 4 ta yashil belgi bor. Qutiga qaramasdan kamida nechta belgi olinganda, ularning orasida bir xil rangdan kamida 3 ta bo‘lishi KAFOLATLANADI?",
    "a": [
      "15 ta",
      "3 ta",
      "7 ta",
      "13 ta"
    ],
    "c": 2,
    "explanation": "Dirixle prinsipiga ko‘ra k xil toifadan m ta bir xil element kafolati uchun (m−1)·k + 1 ta urinish kerak.",
    "rationales": [
      "Haddan tashqari ehtiyot: barcha elementlarni chiqarishga yaqin son olingan, Dirixle chegarasi qo‘llanmagan.",
      "Eng yaxshi holat xatosi: ketma-ket 3 ta bir xil rang chiqishi mumkin, lekin bu kafolatlanmaydi.",
      "Eng yomon holatda har bir rangdan (3−1 = 2) tadan, jami 2×3 = 6 ta olinadi. 7-olingan belgi albatta qaysidir rangni 3 taga yetkazadi.",
      "Shartni almashtirish: “bir xil rangdan 3 ta” o‘rniga “ma’lum bitta aniq rangdan (masalan, yashildan) 1 ta” sharti bo‘yicha hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-mod-44",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Modulli arifmetika (7 kunlik sikl)",
    "q": "Agar 46 kundan keyin Chorshanba bo‘lsa, bugun haftaning qaysi kuni? (Yo‘nalishga e’tibor bering!)",
    "a": [
      "Seshanba",
      "Payshanba",
      "Yakshanba",
      "Shanba"
    ],
    "c": 3,
    "explanation": "Kelajakdagi kundan bugungi kunga qaytishda qoldiq (N mod 7) oldinga emas, orqaga ayriladi.",
    "rationales": [
      "Boshlang‘ich nuqta xatosi: qoldiq bugungi kundan emas, yakuniy kundan ham teskari ikki barobar siljitilgan.",
      "Qoldiq xatosi (off-by-one): 46 mod 7 qoldig‘i noto‘g‘ri hisoblangan.",
      "Yo‘nalish xatosi: Chorshanba dan 4 kun orqaga qaytish o‘rniga oldinga qo‘shib yuborilgan.",
      "46 ≡ 4 (mod 7). Chorshanba dan 4 kun ORQAGA qaytsak, bugungi kun Shanba kelib chiqadi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-inter-45",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kesishuvchi ikki oqimli ketma-ketlik",
    "q": "Ikki mustaqil qonuniyat aralashgan ketma-ketlikda keyingi (7-o‘rindagi) sonni toping: 9, 24, 15, 22, 21, 20, ?",
    "a": [
      "18",
      "41",
      "26",
      "27"
    ],
    "c": 3,
    "explanation": "Hadlar bir o‘sib, bir kamaysa, toq va juft indeksli qatorchalarni alohida tahlil qilish lozim.",
    "rationales": [
      "Oqimlarni adashtirish: 7-o‘rin (toq o‘rin) uchun juft o‘rinlar qonuniyati (−2) qo‘llangan.",
      "Fibonachchi taxmini: oxirgi ikki had qo‘shib yuborilgan.",
      "Qo‘shni hadga tayanish: +6 o‘sish 5-hadga emas, bevosita oldingi 6-hadga qo‘shilgan.",
      "Toq o‘rinlar (1, 3, 5, 7): 9, 15, 21 (+6 dan o‘sadi) ⇒ 27. Juft o‘rinlar esa −2 dan kamayadi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-cipher-46",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Alifbo siljish shifri (modulli kodlash)",
    "q": "Kriptografiya mashg‘ulotida lotin harflari (I harfisiz 25 harfli kriptografik jadval) o‘ngga +2 o‘ringa davriy siljitiladi. “ORBIT” shartli so‘zi qanday kodlanadi?",
    "a": [
      "PSCIU",
      "QTDIV",
      "RUEIW",
      "MPZIR"
    ],
    "c": 1,
    "explanation": "Davriy siljish shifrida harf o‘rni (indeks + kalit) mod N bo‘yicha hisoblanadi; shifrlash yo‘nalishini deshifrlash bilan adashtirmaslik kerak.",
    "rationales": [
      "Hisoblash xatosi: indeksni 0 dan emas, 1 dan sanab +1 siljish bajarilgan.",
      "Har bir harf jadvalda +2 pozitsiyaga o‘ngga siljitiladi (oxiridan boshiga davriy o‘tish bilan) va QTDIV hosil bo‘ladi.",
      "Chegara siljish xatosi (off-by-one): +2 o‘rniga +3 pozitsiyaga surilgan.",
      "Yo‘nalish xatosi: o‘ngga +2 o‘rniga chapga −2 siljitilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-route-48",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kombinator yo‘nalish graflari (ko‘paytirish va qo‘shish qoidasi)",
    "q": "Kutubxona (A) dan Laboratoriya (C) ga borish uchun B orqali o‘tadigan yo‘llar mavjud: A → B orasida 3 ta, B → C orasida 4 ta mustaqil marshrut bor; shuningdek A dan C ga to‘g‘ridan-to‘g‘ri 2 ta aylanma yo‘l bor. A dan C ga nechta har xil marshrut bilan borish mumkin?",
    "a": [
      "12 ta",
      "24 ta",
      "9 ta",
      "14 ta"
    ],
    "c": 3,
    "explanation": "Ketma-ket bog‘liq bosqichlarda imkoniyatlar ko‘paytiriladi, o‘zaro mustaqil parallel shoxlar esa qo‘shiladi.",
    "rationales": [
      "To‘liq shoxni unutish: faqat B orqali yo‘llar hisoblanib, to‘g‘ridan-to‘g‘ri A → C yo‘llari qo‘shilmagan.",
      "Parallel yo‘lni ko‘paytirish: mustaqil alternativa bo‘lgan A → C yo‘llari qo‘shilish o‘rniga ko‘paytirilgan.",
      "Qo‘shish va ko‘paytirish qoidalarini almashtirish: ketma-ket A → B → C bosqichlari ko‘paytirilishi o‘rniga qo‘shilgan.",
      "B orqali o‘tadigan marshrutlar ko‘paytirish qoidasi bilan 3 × 4 = 12 ta; bunga 2 ta to‘g‘ridan-to‘g‘ri yo‘l qo‘shiladi: 12 + 2 = 14 ta."
    ],
    "source": "bank"
  },
  {
    "id": "logic-set-51",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "To‘plamlar kesishishi (Inklyuziya-eksklyuziya)",
    "q": "40 nafar talabadan 23 nafari ingliz tilini, 22 nafari esa dasturlashni biladi. 4 nafari ikkalasini ham bilmaydi. Nechta talaba faqat ingliz tilini biladi (dasturlashni bilmaydi)?",
    "a": [
      "14 nafar",
      "5 nafar",
      "9 nafar",
      "36 nafar"
    ],
    "c": 0,
    "explanation": "Ikki to‘plamda |A ∪ B| = N − N_none, kesishma |A ∩ B| = |A| + |B| − |A ∪ B|, faqat A esa |A| − |A ∩ B| ga teng.",
    "rationales": [
      "Kamida bittasini biladiganlar: 40 − 4 = 36. Ikkalasini biladiganlar: 23 + 22 − 36 = 9. Faqat ingliz tilini biladiganlar: 23 − 9 = 14.",
      "Chegara shartini unutish: hech birini bilmaydigan 4 nafar talaba umumiy sondan ayrilmagan.",
      "Savol almashuvi: “faqat ingliz tili” o‘rniga ikkalasini ham biladiganlar kesishmasi (9) topilgan.",
      "To‘plam birlashmasi xatosi: ikkala fandan kamida bittasini biladiganlar umumiy soni olingan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-seq2-52",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Ikkinchi tartibli farqli ketma-ketlik",
    "q": "Qonuniyatni aniqlab, keyingi hadni toping: 4, 7, 13, 22, 34, ?",
    "a": [
      "46",
      "48",
      "52",
      "49"
    ],
    "c": 3,
    "explanation": "Birinchi farqlar o‘zgarmas bo‘lmasa, farqlarning o‘zi orasidagi ikkinchi tartibli farqni tekshirish zarur.",
    "rationales": [
      "Birinchi tartibli xato: oxirgi farq (12) o‘zgarmas deb olinib, farqning +3 ga o‘sishi e’tiborsiz qoldirilgan.",
      "Hisoblash siljishi: hadlar orasidagi ikkinchi darajali farq aniq hisoblanmagan.",
      "Qadamdan sakrash: farq +3 o‘rniga +6 ga oshirilgan.",
      "Hadlar orasidagi farqlar: 3, 6, 9, 12 — har gal +3 ga ortmoqda. Keyingi farq 15, demak 34 + 15 = 49."
    ],
    "source": "bank"
  },
  {
    "id": "logic-pigeon-53",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Dirixle prinsipi (eng yomon holat kafolati)",
    "q": "Yopiq qutida 4 ta qizil, 4 ta ko‘k va 6 ta yashil belgi bor. Qutiga qaramasdan kamida nechta belgi olinganda, ularning orasida bir xil rangdan kamida 3 ta bo‘lishi KAFOLATLANADI?",
    "a": [
      "3 ta",
      "7 ta",
      "13 ta",
      "9 ta"
    ],
    "c": 1,
    "explanation": "Dirixle prinsipiga ko‘ra k xil toifadan m ta bir xil element kafolati uchun (m−1)·k + 1 ta urinish kerak.",
    "rationales": [
      "Eng yaxshi holat xatosi: ketma-ket 3 ta bir xil rang chiqishi mumkin, lekin bu kafolatlanmaydi.",
      "Eng yomon holatda har bir rangdan (3−1 = 2) tadan, jami 2×3 = 6 ta olinadi. 7-olingan belgi albatta qaysidir rangni 3 taga yetkazadi.",
      "Haddan tashqari ehtiyot: barcha elementlarni chiqarishga yaqin son olingan, Dirixle chegarasi qo‘llanmagan.",
      "Shartni almashtirish: “bir xil rangdan 3 ta” o‘rniga “ma’lum bitta aniq rangdan (masalan, yashildan) 1 ta” sharti bo‘yicha hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-mod-54",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Modulli arifmetika (7 kunlik sikl)",
    "q": "Agar 61 kundan keyin Shanba bo‘lsa, bugun haftaning qaysi kuni? (Yo‘nalishga e’tibor bering!)",
    "a": [
      "Payshanba",
      "Yakshanba",
      "Dushanba",
      "Chorshanba"
    ],
    "c": 2,
    "explanation": "Kelajakdagi kundan bugungi kunga qaytishda qoldiq (N mod 7) oldinga emas, orqaga ayriladi.",
    "rationales": [
      "Yo‘nalish xatosi: Shanba dan 5 kun orqaga qaytish o‘rniga oldinga qo‘shib yuborilgan.",
      "Qoldiq xatosi (off-by-one): 61 mod 7 qoldig‘i noto‘g‘ri hisoblangan.",
      "61 ≡ 5 (mod 7). Shanba dan 5 kun ORQAGA qaytsak, bugungi kun Dushanba kelib chiqadi.",
      "Boshlang‘ich nuqta xatosi: qoldiq bugungi kundan emas, yakuniy kundan ham teskari ikki barobar siljitilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-inter-55",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kesishuvchi ikki oqimli ketma-ketlik",
    "q": "Ikki mustaqil qonuniyat aralashgan ketma-ketlikda keyingi (7-o‘rindagi) sonni toping: 9, 23, 14, 20, 19, 17, ?",
    "a": [
      "36",
      "24",
      "14",
      "22"
    ],
    "c": 1,
    "explanation": "Hadlar bir o‘sib, bir kamaysa, toq va juft indeksli qatorchalarni alohida tahlil qilish lozim.",
    "rationales": [
      "Fibonachchi taxmini: oxirgi ikki had qo‘shib yuborilgan.",
      "Toq o‘rinlar (1, 3, 5, 7): 9, 14, 19 (+5 dan o‘sadi) ⇒ 24. Juft o‘rinlar esa −3 dan kamayadi.",
      "Oqimlarni adashtirish: 7-o‘rin (toq o‘rin) uchun juft o‘rinlar qonuniyati (−3) qo‘llangan.",
      "Qo‘shni hadga tayanish: +5 o‘sish 5-hadga emas, bevosita oldingi 6-hadga qo‘shilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-cipher-56",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Alifbo siljish shifri (modulli kodlash)",
    "q": "Kriptografiya mashg‘ulotida lotin harflari (I harfisiz 25 harfli kriptografik jadval) o‘ngga +4 o‘ringa davriy siljitiladi. “QALQON” shartli so‘zi qanday kodlanadi?",
    "a": [
      "VFQVTS",
      "TDOTRQ",
      "MWGMKJ",
      "UEPUSR"
    ],
    "c": 3,
    "explanation": "Davriy siljish shifrida harf o‘rni (indeks + kalit) mod N bo‘yicha hisoblanadi; shifrlash yo‘nalishini deshifrlash bilan adashtirmaslik kerak.",
    "rationales": [
      "Chegara siljish xatosi (off-by-one): +4 o‘rniga +5 pozitsiyaga surilgan.",
      "Hisoblash xatosi: indeksni 0 dan emas, 1 dan sanab +3 siljish bajarilgan.",
      "Yo‘nalish xatosi: o‘ngga +4 o‘rniga chapga −4 siljitilgan.",
      "Har bir harf jadvalda +4 pozitsiyaga o‘ngga siljitiladi (oxiridan boshiga davriy o‘tish bilan) va UEPUSR hosil bo‘ladi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-route-58",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kombinator yo‘nalish graflari (ko‘paytirish va qo‘shish qoidasi)",
    "q": "Kutubxona (A) dan Laboratoriya (C) ga borish uchun B orqali o‘tadigan yo‘llar mavjud: A → B orasida 2 ta, B → C orasida 3 ta mustaqil marshrut bor; shuningdek A dan C ga to‘g‘ridan-to‘g‘ri 3 ta aylanma yo‘l bor. A dan C ga nechta har xil marshrut bilan borish mumkin?",
    "a": [
      "9 ta",
      "6 ta",
      "18 ta",
      "8 ta"
    ],
    "c": 0,
    "explanation": "Ketma-ket bog‘liq bosqichlarda imkoniyatlar ko‘paytiriladi, o‘zaro mustaqil parallel shoxlar esa qo‘shiladi.",
    "rationales": [
      "B orqali o‘tadigan marshrutlar ko‘paytirish qoidasi bilan 2 × 3 = 6 ta; bunga 3 ta to‘g‘ridan-to‘g‘ri yo‘l qo‘shiladi: 6 + 3 = 9 ta.",
      "To‘liq shoxni unutish: faqat B orqali yo‘llar hisoblanib, to‘g‘ridan-to‘g‘ri A → C yo‘llari qo‘shilmagan.",
      "Parallel yo‘lni ko‘paytirish: mustaqil alternativa bo‘lgan A → C yo‘llari qo‘shilish o‘rniga ko‘paytirilgan.",
      "Qo‘shish va ko‘paytirish qoidalarini almashtirish: ketma-ket A → B → C bosqichlari ko‘paytirilishi o‘rniga qo‘shilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-set-61",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "To‘plamlar kesishishi (Inklyuziya-eksklyuziya)",
    "q": "48 nafar talabadan 29 nafari ingliz tilini, 33 nafari esa dasturlashni biladi. 3 nafari ikkalasini ham bilmaydi. Nechta talaba faqat ingliz tilini biladi (dasturlashni bilmaydi)?",
    "a": [
      "45 nafar",
      "14 nafar",
      "12 nafar",
      "17 nafar"
    ],
    "c": 2,
    "explanation": "Ikki to‘plamda |A ∪ B| = N − N_none, kesishma |A ∩ B| = |A| + |B| − |A ∪ B|, faqat A esa |A| − |A ∩ B| ga teng.",
    "rationales": [
      "To‘plam birlashmasi xatosi: ikkala fandan kamida bittasini biladiganlar umumiy soni olingan.",
      "Chegara shartini unutish: hech birini bilmaydigan 3 nafar talaba umumiy sondan ayrilmagan.",
      "Kamida bittasini biladiganlar: 48 − 3 = 45. Ikkalasini biladiganlar: 29 + 33 − 45 = 17. Faqat ingliz tilini biladiganlar: 29 − 17 = 12.",
      "Savol almashuvi: “faqat ingliz tili” o‘rniga ikkalasini ham biladiganlar kesishmasi (17) topilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-seq2-62",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Ikkinchi tartibli farqli ketma-ketlik",
    "q": "Qonuniyatni aniqlab, keyingi hadni toping: 6, 9, 15, 24, 36, ?",
    "a": [
      "48",
      "51",
      "54",
      "50"
    ],
    "c": 1,
    "explanation": "Birinchi farqlar o‘zgarmas bo‘lmasa, farqlarning o‘zi orasidagi ikkinchi tartibli farqni tekshirish zarur.",
    "rationales": [
      "Birinchi tartibli xato: oxirgi farq (12) o‘zgarmas deb olinib, farqning +3 ga o‘sishi e’tiborsiz qoldirilgan.",
      "Hadlar orasidagi farqlar: 3, 6, 9, 12 — har gal +3 ga ortmoqda. Keyingi farq 15, demak 36 + 15 = 51.",
      "Qadamdan sakrash: farq +3 o‘rniga +6 ga oshirilgan.",
      "Hisoblash siljishi: hadlar orasidagi ikkinchi darajali farq aniq hisoblanmagan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-pigeon-63",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Dirixle prinsipi (eng yomon holat kafolati)",
    "q": "Yopiq qutida 7 ta qizil, 6 ta ko‘k va 3 ta yashil belgi bor. Qutiga qaramasdan kamida nechta belgi olinganda, ularning orasida bir xil rangdan kamida 3 ta bo‘lishi KAFOLATLANADI?",
    "a": [
      "14 ta",
      "3 ta",
      "7 ta",
      "15 ta"
    ],
    "c": 2,
    "explanation": "Dirixle prinsipiga ko‘ra k xil toifadan m ta bir xil element kafolati uchun (m−1)·k + 1 ta urinish kerak.",
    "rationales": [
      "Shartni almashtirish: “bir xil rangdan 3 ta” o‘rniga “ma’lum bitta aniq rangdan (masalan, yashildan) 1 ta” sharti bo‘yicha hisoblangan.",
      "Eng yaxshi holat xatosi: ketma-ket 3 ta bir xil rang chiqishi mumkin, lekin bu kafolatlanmaydi.",
      "Eng yomon holatda har bir rangdan (3−1 = 2) tadan, jami 2×3 = 6 ta olinadi. 7-olingan belgi albatta qaysidir rangni 3 taga yetkazadi.",
      "Haddan tashqari ehtiyot: barcha elementlarni chiqarishga yaqin son olingan, Dirixle chegarasi qo‘llanmagan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-inter-65",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kesishuvchi ikki oqimli ketma-ketlik",
    "q": "Ikki mustaqil qonuniyat aralashgan ketma-ketlikda keyingi (7-o‘rindagi) sonni toping: 5, 30, 8, 28, 11, 26, ?",
    "a": [
      "29",
      "24",
      "37",
      "14"
    ],
    "c": 3,
    "explanation": "Hadlar bir o‘sib, bir kamaysa, toq va juft indeksli qatorchalarni alohida tahlil qilish lozim.",
    "rationales": [
      "Qo‘shni hadga tayanish: +3 o‘sish 5-hadga emas, bevosita oldingi 6-hadga qo‘shilgan.",
      "Oqimlarni adashtirish: 7-o‘rin (toq o‘rin) uchun juft o‘rinlar qonuniyati (−2) qo‘llangan.",
      "Fibonachchi taxmini: oxirgi ikki had qo‘shib yuborilgan.",
      "Toq o‘rinlar (1, 3, 5, 7): 5, 8, 11 (+3 dan o‘sadi) ⇒ 14. Juft o‘rinlar esa −2 dan kamayadi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-cipher-66",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Alifbo siljish shifri (modulli kodlash)",
    "q": "Kriptografiya mashg‘ulotida lotin harflari (I harfisiz 25 harfli kriptografik jadval) o‘ngga +3 o‘ringa davriy siljitiladi. “MARSH” shartli so‘zi qanday kodlanadi?",
    "a": [
      "PDUVL",
      "JXOPE",
      "OCTUK",
      "QEVWM"
    ],
    "c": 0,
    "explanation": "Davriy siljish shifrida harf o‘rni (indeks + kalit) mod N bo‘yicha hisoblanadi; shifrlash yo‘nalishini deshifrlash bilan adashtirmaslik kerak.",
    "rationales": [
      "Har bir harf jadvalda +3 pozitsiyaga o‘ngga siljitiladi (oxiridan boshiga davriy o‘tish bilan) va PDUVL hosil bo‘ladi.",
      "Yo‘nalish xatosi: o‘ngga +3 o‘rniga chapga −3 siljitilgan.",
      "Hisoblash xatosi: indeksni 0 dan emas, 1 dan sanab +2 siljish bajarilgan.",
      "Chegara siljish xatosi (off-by-one): +3 o‘rniga +4 pozitsiyaga surilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-route-68",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kombinator yo‘nalish graflari (ko‘paytirish va qo‘shish qoidasi)",
    "q": "Kutubxona (A) dan Laboratoriya (C) ga borish uchun B orqali o‘tadigan yo‘llar mavjud: A → B orasida 3 ta, B → C orasida 4 ta mustaqil marshrut bor; shuningdek A dan C ga to‘g‘ridan-to‘g‘ri 3 ta aylanma yo‘l bor. A dan C ga nechta har xil marshrut bilan borish mumkin?",
    "a": [
      "12 ta",
      "10 ta",
      "15 ta",
      "36 ta"
    ],
    "c": 2,
    "explanation": "Ketma-ket bog‘liq bosqichlarda imkoniyatlar ko‘paytiriladi, o‘zaro mustaqil parallel shoxlar esa qo‘shiladi.",
    "rationales": [
      "To‘liq shoxni unutish: faqat B orqali yo‘llar hisoblanib, to‘g‘ridan-to‘g‘ri A → C yo‘llari qo‘shilmagan.",
      "Qo‘shish va ko‘paytirish qoidalarini almashtirish: ketma-ket A → B → C bosqichlari ko‘paytirilishi o‘rniga qo‘shilgan.",
      "B orqali o‘tadigan marshrutlar ko‘paytirish qoidasi bilan 3 × 4 = 12 ta; bunga 3 ta to‘g‘ridan-to‘g‘ri yo‘l qo‘shiladi: 12 + 3 = 15 ta.",
      "Parallel yo‘lni ko‘paytirish: mustaqil alternativa bo‘lgan A → C yo‘llari qo‘shilish o‘rniga ko‘paytirilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-set-71",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "To‘plamlar kesishishi (Inklyuziya-eksklyuziya)",
    "q": "43 nafar talabadan 35 nafari ingliz tilini, 22 nafari esa dasturlashni biladi. 3 nafari ikkalasini ham bilmaydi. Nechta talaba faqat ingliz tilini biladi (dasturlashni bilmaydi)?",
    "a": [
      "14 nafar",
      "18 nafar",
      "17 nafar",
      "40 nafar"
    ],
    "c": 1,
    "explanation": "Ikki to‘plamda |A ∪ B| = N − N_none, kesishma |A ∩ B| = |A| + |B| − |A ∪ B|, faqat A esa |A| − |A ∩ B| ga teng.",
    "rationales": [
      "Chegara shartini unutish: hech birini bilmaydigan 3 nafar talaba umumiy sondan ayrilmagan.",
      "Kamida bittasini biladiganlar: 43 − 3 = 40. Ikkalasini biladiganlar: 35 + 22 − 40 = 17. Faqat ingliz tilini biladiganlar: 35 − 17 = 18.",
      "Savol almashuvi: “faqat ingliz tili” o‘rniga ikkalasini ham biladiganlar kesishmasi (17) topilgan.",
      "To‘plam birlashmasi xatosi: ikkala fandan kamida bittasini biladiganlar umumiy soni olingan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-seq2-72",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Ikkinchi tartibli farqli ketma-ketlik",
    "q": "Qonuniyatni aniqlab, keyingi hadni toping: 9, 13, 20, 30, 43, ?",
    "a": [
      "59",
      "58",
      "56",
      "62"
    ],
    "c": 0,
    "explanation": "Birinchi farqlar o‘zgarmas bo‘lmasa, farqlarning o‘zi orasidagi ikkinchi tartibli farqni tekshirish zarur.",
    "rationales": [
      "Hadlar orasidagi farqlar: 4, 7, 10, 13 — har gal +3 ga ortmoqda. Keyingi farq 16, demak 43 + 16 = 59.",
      "Hisoblash siljishi: hadlar orasidagi ikkinchi darajali farq aniq hisoblanmagan.",
      "Birinchi tartibli xato: oxirgi farq (13) o‘zgarmas deb olinib, farqning +3 ga o‘sishi e’tiborsiz qoldirilgan.",
      "Qadamdan sakrash: farq +3 o‘rniga +6 ga oshirilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-inter-75",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kesishuvchi ikki oqimli ketma-ketlik",
    "q": "Ikki mustaqil qonuniyat aralashgan ketma-ketlikda keyingi (7-o‘rindagi) sonni toping: 9, 29, 13, 27, 17, 25, ?",
    "a": [
      "21",
      "42",
      "23",
      "29"
    ],
    "c": 0,
    "explanation": "Hadlar bir o‘sib, bir kamaysa, toq va juft indeksli qatorchalarni alohida tahlil qilish lozim.",
    "rationales": [
      "Toq o‘rinlar (1, 3, 5, 7): 9, 13, 17 (+4 dan o‘sadi) ⇒ 21. Juft o‘rinlar esa −2 dan kamayadi.",
      "Fibonachchi taxmini: oxirgi ikki had qo‘shib yuborilgan.",
      "Oqimlarni adashtirish: 7-o‘rin (toq o‘rin) uchun juft o‘rinlar qonuniyati (−2) qo‘llangan.",
      "Qo‘shni hadga tayanish: +4 o‘sish 5-hadga emas, bevosita oldingi 6-hadga qo‘shilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-cipher-76",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Alifbo siljish shifri (modulli kodlash)",
    "q": "Kriptografiya mashg‘ulotida lotin harflari (I harfisiz 25 harfli kriptografik jadval) o‘ngga +5 o‘ringa davriy siljitiladi. “SHARAF” shartli so‘zi qanday kodlanadi?",
    "a": [
      "XNFWFL",
      "NCVMVA",
      "WMEVEK",
      "YOGXGM"
    ],
    "c": 0,
    "explanation": "Davriy siljish shifrida harf o‘rni (indeks + kalit) mod N bo‘yicha hisoblanadi; shifrlash yo‘nalishini deshifrlash bilan adashtirmaslik kerak.",
    "rationales": [
      "Har bir harf jadvalda +5 pozitsiyaga o‘ngga siljitiladi (oxiridan boshiga davriy o‘tish bilan) va XNFWFL hosil bo‘ladi.",
      "Yo‘nalish xatosi: o‘ngga +5 o‘rniga chapga −5 siljitilgan.",
      "Hisoblash xatosi: indeksni 0 dan emas, 1 dan sanab +4 siljish bajarilgan.",
      "Chegara siljish xatosi (off-by-one): +5 o‘rniga +6 pozitsiyaga surilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-route-78",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kombinator yo‘nalish graflari (ko‘paytirish va qo‘shish qoidasi)",
    "q": "Kutubxona (A) dan Laboratoriya (C) ga borish uchun B orqali o‘tadigan yo‘llar mavjud: A → B orasida 2 ta, B → C orasida 4 ta mustaqil marshrut bor; shuningdek A dan C ga to‘g‘ridan-to‘g‘ri 3 ta aylanma yo‘l bor. A dan C ga nechta har xil marshrut bilan borish mumkin?",
    "a": [
      "24 ta",
      "9 ta",
      "11 ta",
      "8 ta"
    ],
    "c": 2,
    "explanation": "Ketma-ket bog‘liq bosqichlarda imkoniyatlar ko‘paytiriladi, o‘zaro mustaqil parallel shoxlar esa qo‘shiladi.",
    "rationales": [
      "Parallel yo‘lni ko‘paytirish: mustaqil alternativa bo‘lgan A → C yo‘llari qo‘shilish o‘rniga ko‘paytirilgan.",
      "Qo‘shish va ko‘paytirish qoidalarini almashtirish: ketma-ket A → B → C bosqichlari ko‘paytirilishi o‘rniga qo‘shilgan.",
      "B orqali o‘tadigan marshrutlar ko‘paytirish qoidasi bilan 2 × 4 = 8 ta; bunga 3 ta to‘g‘ridan-to‘g‘ri yo‘l qo‘shiladi: 8 + 3 = 11 ta.",
      "To‘liq shoxni unutish: faqat B orqali yo‘llar hisoblanib, to‘g‘ridan-to‘g‘ri A → C yo‘llari qo‘shilmagan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-set-81",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "To‘plamlar kesishishi (Inklyuziya-eksklyuziya)",
    "q": "41 nafar talabadan 34 nafari ingliz tilini, 36 nafari esa dasturlashni biladi. 2 nafari ikkalasini ham bilmaydi. Nechta talaba faqat ingliz tilini biladi (dasturlashni bilmaydi)?",
    "a": [
      "3 nafar",
      "31 nafar",
      "29 nafar",
      "39 nafar"
    ],
    "c": 0,
    "explanation": "Ikki to‘plamda |A ∪ B| = N − N_none, kesishma |A ∩ B| = |A| + |B| − |A ∪ B|, faqat A esa |A| − |A ∩ B| ga teng.",
    "rationales": [
      "Kamida bittasini biladiganlar: 41 − 2 = 39. Ikkalasini biladiganlar: 34 + 36 − 39 = 31. Faqat ingliz tilini biladiganlar: 34 − 31 = 3.",
      "Savol almashuvi: “faqat ingliz tili” o‘rniga ikkalasini ham biladiganlar kesishmasi (31) topilgan.",
      "Chegara shartini unutish: hech birini bilmaydigan 2 nafar talaba umumiy sondan ayrilmagan.",
      "To‘plam birlashmasi xatosi: ikkala fandan kamida bittasini biladiganlar umumiy soni olingan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-seq2-82",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Ikkinchi tartibli farqli ketma-ketlik",
    "q": "Qonuniyatni aniqlab, keyingi hadni toping: 4, 7, 14, 25, 40, ?",
    "a": [
      "55",
      "63",
      "59",
      "58"
    ],
    "c": 2,
    "explanation": "Birinchi farqlar o‘zgarmas bo‘lmasa, farqlarning o‘zi orasidagi ikkinchi tartibli farqni tekshirish zarur.",
    "rationales": [
      "Birinchi tartibli xato: oxirgi farq (15) o‘zgarmas deb olinib, farqning +4 ga o‘sishi e’tiborsiz qoldirilgan.",
      "Qadamdan sakrash: farq +4 o‘rniga +8 ga oshirilgan.",
      "Hadlar orasidagi farqlar: 3, 7, 11, 15 — har gal +4 ga ortmoqda. Keyingi farq 19, demak 40 + 19 = 59.",
      "Hisoblash siljishi: hadlar orasidagi ikkinchi darajali farq aniq hisoblanmagan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-pigeon-83",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Dirixle prinsipi (eng yomon holat kafolati)",
    "q": "Yopiq qutida 4 ta qizil, 7 ta ko‘k va 5 ta yashil belgi bor. Qutiga qaramasdan kamida nechta belgi olinganda, ularning orasida bir xil rangdan kamida 3 ta bo‘lishi KAFOLATLANADI?",
    "a": [
      "3 ta",
      "15 ta",
      "12 ta",
      "7 ta"
    ],
    "c": 3,
    "explanation": "Dirixle prinsipiga ko‘ra k xil toifadan m ta bir xil element kafolati uchun (m−1)·k + 1 ta urinish kerak.",
    "rationales": [
      "Eng yaxshi holat xatosi: ketma-ket 3 ta bir xil rang chiqishi mumkin, lekin bu kafolatlanmaydi.",
      "Haddan tashqari ehtiyot: barcha elementlarni chiqarishga yaqin son olingan, Dirixle chegarasi qo‘llanmagan.",
      "Shartni almashtirish: “bir xil rangdan 3 ta” o‘rniga “ma’lum bitta aniq rangdan (masalan, yashildan) 1 ta” sharti bo‘yicha hisoblangan.",
      "Eng yomon holatda har bir rangdan (3−1 = 2) tadan, jami 2×3 = 6 ta olinadi. 7-olingan belgi albatta qaysidir rangni 3 taga yetkazadi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-mod-84",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Modulli arifmetika (7 kunlik sikl)",
    "q": "Agar 61 kundan keyin Juma bo‘lsa, bugun haftaning qaysi kuni? (Yo‘nalishga e’tibor bering!)",
    "a": [
      "Seshanba",
      "Shanba",
      "Chorshanba",
      "Yakshanba"
    ],
    "c": 3,
    "explanation": "Kelajakdagi kundan bugungi kunga qaytishda qoldiq (N mod 7) oldinga emas, orqaga ayriladi.",
    "rationales": [
      "Boshlang‘ich nuqta xatosi: qoldiq bugungi kundan emas, yakuniy kundan ham teskari ikki barobar siljitilgan.",
      "Qoldiq xatosi (off-by-one): 61 mod 7 qoldig‘i noto‘g‘ri hisoblangan.",
      "Yo‘nalish xatosi: Juma dan 5 kun orqaga qaytish o‘rniga oldinga qo‘shib yuborilgan.",
      "61 ≡ 5 (mod 7). Juma dan 5 kun ORQAGA qaytsak, bugungi kun Yakshanba kelib chiqadi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-inter-85",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kesishuvchi ikki oqimli ketma-ketlik",
    "q": "Ikki mustaqil qonuniyat aralashgan ketma-ketlikda keyingi (7-o‘rindagi) sonni toping: 9, 28, 14, 23, 19, 18, ?",
    "a": [
      "37",
      "13",
      "23",
      "24"
    ],
    "c": 3,
    "explanation": "Hadlar bir o‘sib, bir kamaysa, toq va juft indeksli qatorchalarni alohida tahlil qilish lozim.",
    "rationales": [
      "Fibonachchi taxmini: oxirgi ikki had qo‘shib yuborilgan.",
      "Oqimlarni adashtirish: 7-o‘rin (toq o‘rin) uchun juft o‘rinlar qonuniyati (−5) qo‘llangan.",
      "Qo‘shni hadga tayanish: +5 o‘sish 5-hadga emas, bevosita oldingi 6-hadga qo‘shilgan.",
      "Toq o‘rinlar (1, 3, 5, 7): 9, 14, 19 (+5 dan o‘sadi) ⇒ 24. Juft o‘rinlar esa −5 dan kamayadi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-route-88",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kombinator yo‘nalish graflari (ko‘paytirish va qo‘shish qoidasi)",
    "q": "Kutubxona (A) dan Laboratoriya (C) ga borish uchun B orqali o‘tadigan yo‘llar mavjud: A → B orasida 3 ta, B → C orasida 3 ta mustaqil marshrut bor; shuningdek A dan C ga to‘g‘ridan-to‘g‘ri 2 ta aylanma yo‘l bor. A dan C ga nechta har xil marshrut bilan borish mumkin?",
    "a": [
      "9 ta",
      "8 ta",
      "11 ta",
      "18 ta"
    ],
    "c": 2,
    "explanation": "Ketma-ket bog‘liq bosqichlarda imkoniyatlar ko‘paytiriladi, o‘zaro mustaqil parallel shoxlar esa qo‘shiladi.",
    "rationales": [
      "To‘liq shoxni unutish: faqat B orqali yo‘llar hisoblanib, to‘g‘ridan-to‘g‘ri A → C yo‘llari qo‘shilmagan.",
      "Qo‘shish va ko‘paytirish qoidalarini almashtirish: ketma-ket A → B → C bosqichlari ko‘paytirilishi o‘rniga qo‘shilgan.",
      "B orqali o‘tadigan marshrutlar ko‘paytirish qoidasi bilan 3 × 3 = 9 ta; bunga 2 ta to‘g‘ridan-to‘g‘ri yo‘l qo‘shiladi: 9 + 2 = 11 ta.",
      "Parallel yo‘lni ko‘paytirish: mustaqil alternativa bo‘lgan A → C yo‘llari qo‘shilish o‘rniga ko‘paytirilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-set-91",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "To‘plamlar kesishishi (Inklyuziya-eksklyuziya)",
    "q": "43 nafar talabadan 25 nafari ingliz tilini, 18 nafari esa dasturlashni biladi. 5 nafari ikkalasini ham bilmaydi. Nechta talaba faqat ingliz tilini biladi (dasturlashni bilmaydi)?",
    "a": [
      "5 nafar",
      "20 nafar",
      "0 nafar",
      "38 nafar"
    ],
    "c": 1,
    "explanation": "Ikki to‘plamda |A ∪ B| = N − N_none, kesishma |A ∩ B| = |A| + |B| − |A ∪ B|, faqat A esa |A| − |A ∩ B| ga teng.",
    "rationales": [
      "Savol almashuvi: “faqat ingliz tili” o‘rniga ikkalasini ham biladiganlar kesishmasi (5) topilgan.",
      "Kamida bittasini biladiganlar: 43 − 5 = 38. Ikkalasini biladiganlar: 25 + 18 − 38 = 5. Faqat ingliz tilini biladiganlar: 25 − 5 = 20.",
      "Chegara shartini unutish: hech birini bilmaydigan 5 nafar talaba umumiy sondan ayrilmagan.",
      "To‘plam birlashmasi xatosi: ikkala fandan kamida bittasini biladiganlar umumiy soni olingan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-seq2-92",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Ikkinchi tartibli farqli ketma-ketlik",
    "q": "Qonuniyatni aniqlab, keyingi hadni toping: 8, 13, 20, 29, 40, ?",
    "a": [
      "53",
      "51",
      "55",
      "52"
    ],
    "c": 0,
    "explanation": "Birinchi farqlar o‘zgarmas bo‘lmasa, farqlarning o‘zi orasidagi ikkinchi tartibli farqni tekshirish zarur.",
    "rationales": [
      "Hadlar orasidagi farqlar: 5, 7, 9, 11 — har gal +2 ga ortmoqda. Keyingi farq 13, demak 40 + 13 = 53.",
      "Birinchi tartibli xato: oxirgi farq (11) o‘zgarmas deb olinib, farqning +2 ga o‘sishi e’tiborsiz qoldirilgan.",
      "Qadamdan sakrash: farq +2 o‘rniga +4 ga oshirilgan.",
      "Hisoblash siljishi: hadlar orasidagi ikkinchi darajali farq aniq hisoblanmagan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-pigeon-93",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Dirixle prinsipi (eng yomon holat kafolati)",
    "q": "Yopiq qutida 7 ta qizil, 7 ta ko‘k va 6 ta yashil belgi bor. Qutiga qaramasdan kamida nechta belgi olinganda, ularning orasida bir xil rangdan kamida 3 ta bo‘lishi KAFOLATLANADI?",
    "a": [
      "19 ta",
      "7 ta",
      "15 ta",
      "3 ta"
    ],
    "c": 1,
    "explanation": "Dirixle prinsipiga ko‘ra k xil toifadan m ta bir xil element kafolati uchun (m−1)·k + 1 ta urinish kerak.",
    "rationales": [
      "Haddan tashqari ehtiyot: barcha elementlarni chiqarishga yaqin son olingan, Dirixle chegarasi qo‘llanmagan.",
      "Eng yomon holatda har bir rangdan (3−1 = 2) tadan, jami 2×3 = 6 ta olinadi. 7-olingan belgi albatta qaysidir rangni 3 taga yetkazadi.",
      "Shartni almashtirish: “bir xil rangdan 3 ta” o‘rniga “ma’lum bitta aniq rangdan (masalan, yashildan) 1 ta” sharti bo‘yicha hisoblangan.",
      "Eng yaxshi holat xatosi: ketma-ket 3 ta bir xil rang chiqishi mumkin, lekin bu kafolatlanmaydi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-mod-94",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Modulli arifmetika (7 kunlik sikl)",
    "q": "Agar 46 kundan keyin Shanba bo‘lsa, bugun haftaning qaysi kuni? (Yo‘nalishga e’tibor bering!)",
    "a": [
      "Chorshanba",
      "Yakshanba",
      "Juma",
      "Seshanba"
    ],
    "c": 3,
    "explanation": "Kelajakdagi kundan bugungi kunga qaytishda qoldiq (N mod 7) oldinga emas, orqaga ayriladi.",
    "rationales": [
      "Yo‘nalish xatosi: Shanba dan 4 kun orqaga qaytish o‘rniga oldinga qo‘shib yuborilgan.",
      "Qoldiq xatosi (off-by-one): 46 mod 7 qoldig‘i noto‘g‘ri hisoblangan.",
      "Boshlang‘ich nuqta xatosi: qoldiq bugungi kundan emas, yakuniy kundan ham teskari ikki barobar siljitilgan.",
      "46 ≡ 4 (mod 7). Shanba dan 4 kun ORQAGA qaytsak, bugungi kun Seshanba kelib chiqadi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-inter-95",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kesishuvchi ikki oqimli ketma-ketlik",
    "q": "Ikki mustaqil qonuniyat aralashgan ketma-ketlikda keyingi (7-o‘rindagi) sonni toping: 8, 20, 11, 16, 14, 12, ?",
    "a": [
      "17",
      "26",
      "15",
      "8"
    ],
    "c": 0,
    "explanation": "Hadlar bir o‘sib, bir kamaysa, toq va juft indeksli qatorchalarni alohida tahlil qilish lozim.",
    "rationales": [
      "Toq o‘rinlar (1, 3, 5, 7): 8, 11, 14 (+3 dan o‘sadi) ⇒ 17. Juft o‘rinlar esa −4 dan kamayadi.",
      "Fibonachchi taxmini: oxirgi ikki had qo‘shib yuborilgan.",
      "Qo‘shni hadga tayanish: +3 o‘sish 5-hadga emas, bevosita oldingi 6-hadga qo‘shilgan.",
      "Oqimlarni adashtirish: 7-o‘rin (toq o‘rin) uchun juft o‘rinlar qonuniyati (−4) qo‘llangan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-cipher-96",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Alifbo siljish shifri (modulli kodlash)",
    "q": "Kriptografiya mashg‘ulotida lotin harflari (I harfisiz 25 harfli kriptografik jadval) o‘ngga +3 o‘ringa davriy siljitiladi. “QALAM” so‘zi qanday kodlanadi?",
    "a": [
      "UEPEQ",
      "TDODP",
      "SCNCN",
      "NXHXJ"
    ],
    "c": 1,
    "explanation": "Davriy siljish shifrida harf o‘rni (indeks + kalit) mod N bo‘yicha hisoblanadi; shifrlash yo‘nalishini deshifrlash bilan adashtirmaslik kerak.",
    "rationales": [
      "Chegara siljish xatosi (off-by-one): +3 o‘rniga +4 pozitsiyaga surilgan.",
      "Har bir harf jadvalda +3 pozitsiyaga o‘ngga siljitiladi (oxiridan boshiga davriy o‘tish bilan) va TDODP hosil bo‘ladi.",
      "Hisoblash xatosi: indeksni 0 dan emas, 1 dan sanab +2 siljish bajarilgan.",
      "Yo‘nalish xatosi: o‘ngga +3 o‘rniga chapga −3 siljitilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-set-101",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "To‘plamlar kesishishi (Inklyuziya-eksklyuziya)",
    "q": "38 nafar talabadan 23 nafari ingliz tilini, 26 nafari esa dasturlashni biladi. 4 nafari ikkalasini ham bilmaydi. Nechta talaba faqat ingliz tilini biladi (dasturlashni bilmaydi)?",
    "a": [
      "34 nafar",
      "11 nafar",
      "8 nafar",
      "15 nafar"
    ],
    "c": 2,
    "explanation": "Ikki to‘plamda |A ∪ B| = N − N_none, kesishma |A ∩ B| = |A| + |B| − |A ∪ B|, faqat A esa |A| − |A ∩ B| ga teng.",
    "rationales": [
      "To‘plam birlashmasi xatosi: ikkala fandan kamida bittasini biladiganlar umumiy soni olingan.",
      "Chegara shartini unutish: hech birini bilmaydigan 4 nafar talaba umumiy sondan ayrilmagan.",
      "Kamida bittasini biladiganlar: 38 − 4 = 34. Ikkalasini biladiganlar: 23 + 26 − 34 = 15. Faqat ingliz tilini biladiganlar: 23 − 15 = 8.",
      "Savol almashuvi: “faqat ingliz tili” o‘rniga ikkalasini ham biladiganlar kesishmasi (15) topilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-mod-104",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Modulli arifmetika (7 kunlik sikl)",
    "q": "Agar 88 kundan keyin Juma bo‘lsa, bugun haftaning qaysi kuni? (Yo‘nalishga e’tibor bering!)",
    "a": [
      "Seshanba",
      "Dushanba",
      "Shanba",
      "Payshanba"
    ],
    "c": 1,
    "explanation": "Kelajakdagi kundan bugungi kunga qaytishda qoldiq (N mod 7) oldinga emas, orqaga ayriladi.",
    "rationales": [
      "Yo‘nalish xatosi: Juma dan 4 kun orqaga qaytish o‘rniga oldinga qo‘shib yuborilgan.",
      "88 ≡ 4 (mod 7). Juma dan 4 kun ORQAGA qaytsak, bugungi kun Dushanba kelib chiqadi.",
      "Qoldiq xatosi (off-by-one): 88 mod 7 qoldig‘i noto‘g‘ri hisoblangan.",
      "Boshlang‘ich nuqta xatosi: qoldiq bugungi kundan emas, yakuniy kundan ham teskari ikki barobar siljitilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-inter-105",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kesishuvchi ikki oqimli ketma-ketlik",
    "q": "Ikki mustaqil qonuniyat aralashgan ketma-ketlikda keyingi (7-o‘rindagi) sonni toping: 9, 30, 13, 26, 17, 22, ?",
    "a": [
      "26",
      "21",
      "39",
      "18"
    ],
    "c": 1,
    "explanation": "Hadlar bir o‘sib, bir kamaysa, toq va juft indeksli qatorchalarni alohida tahlil qilish lozim.",
    "rationales": [
      "Qo‘shni hadga tayanish: +4 o‘sish 5-hadga emas, bevosita oldingi 6-hadga qo‘shilgan.",
      "Toq o‘rinlar (1, 3, 5, 7): 9, 13, 17 (+4 dan o‘sadi) ⇒ 21. Juft o‘rinlar esa −4 dan kamayadi.",
      "Fibonachchi taxmini: oxirgi ikki had qo‘shib yuborilgan.",
      "Oqimlarni adashtirish: 7-o‘rin (toq o‘rin) uchun juft o‘rinlar qonuniyati (−4) qo‘llangan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-seq2-112",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Ikkinchi tartibli farqli ketma-ketlik",
    "q": "Qonuniyatni aniqlab, keyingi hadni toping: 3, 8, 15, 24, 35, ?",
    "a": [
      "48",
      "46",
      "50",
      "47"
    ],
    "c": 0,
    "explanation": "Birinchi farqlar o‘zgarmas bo‘lmasa, farqlarning o‘zi orasidagi ikkinchi tartibli farqni tekshirish zarur.",
    "rationales": [
      "Hadlar orasidagi farqlar: 5, 7, 9, 11 — har gal +2 ga ortmoqda. Keyingi farq 13, demak 35 + 13 = 48.",
      "Birinchi tartibli xato: oxirgi farq (11) o‘zgarmas deb olinib, farqning +2 ga o‘sishi e’tiborsiz qoldirilgan.",
      "Qadamdan sakrash: farq +2 o‘rniga +4 ga oshirilgan.",
      "Hisoblash siljishi: hadlar orasidagi ikkinchi darajali farq aniq hisoblanmagan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-pigeon-113",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Dirixle prinsipi (eng yomon holat kafolati)",
    "q": "Yopiq qutida 6 ta qizil, 4 ta ko‘k va 5 ta yashil belgi bor. Qutiga qaramasdan kamida nechta belgi olinganda, ularning orasida bir xil rangdan kamida 3 ta bo‘lishi KAFOLATLANADI?",
    "a": [
      "14 ta",
      "7 ta",
      "11 ta",
      "3 ta"
    ],
    "c": 1,
    "explanation": "Dirixle prinsipiga ko‘ra k xil toifadan m ta bir xil element kafolati uchun (m−1)·k + 1 ta urinish kerak.",
    "rationales": [
      "Haddan tashqari ehtiyot: barcha elementlarni chiqarishga yaqin son olingan, Dirixle chegarasi qo‘llanmagan.",
      "Eng yomon holatda har bir rangdan (3−1 = 2) tadan, jami 2×3 = 6 ta olinadi. 7-olingan belgi albatta qaysidir rangni 3 taga yetkazadi.",
      "Shartni almashtirish: “bir xil rangdan 3 ta” o‘rniga “ma’lum bitta aniq rangdan (masalan, yashildan) 1 ta” sharti bo‘yicha hisoblangan.",
      "Eng yaxshi holat xatosi: ketma-ket 3 ta bir xil rang chiqishi mumkin, lekin bu kafolatlanmaydi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-mod-114",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Modulli arifmetika (7 kunlik sikl)",
    "q": "Agar 46 kundan keyin Payshanba bo‘lsa, bugun haftaning qaysi kuni? (Yo‘nalishga e’tibor bering!)",
    "a": [
      "Juma",
      "Dushanba",
      "Chorshanba",
      "Yakshanba"
    ],
    "c": 3,
    "explanation": "Kelajakdagi kundan bugungi kunga qaytishda qoldiq (N mod 7) oldinga emas, orqaga ayriladi.",
    "rationales": [
      "Qoldiq xatosi (off-by-one): 46 mod 7 qoldig‘i noto‘g‘ri hisoblangan.",
      "Yo‘nalish xatosi: Payshanba dan 4 kun orqaga qaytish o‘rniga oldinga qo‘shib yuborilgan.",
      "Boshlang‘ich nuqta xatosi: qoldiq bugungi kundan emas, yakuniy kundan ham teskari ikki barobar siljitilgan.",
      "46 ≡ 4 (mod 7). Payshanba dan 4 kun ORQAGA qaytsak, bugungi kun Yakshanba kelib chiqadi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-inter-115",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kesishuvchi ikki oqimli ketma-ketlik",
    "q": "Ikki mustaqil qonuniyat aralashgan ketma-ketlikda keyingi (7-o‘rindagi) sonni toping: 8, 21, 11, 19, 14, 17, ?",
    "a": [
      "20",
      "17",
      "15",
      "31"
    ],
    "c": 1,
    "explanation": "Hadlar bir o‘sib, bir kamaysa, toq va juft indeksli qatorchalarni alohida tahlil qilish lozim.",
    "rationales": [
      "Qo‘shni hadga tayanish: +3 o‘sish 5-hadga emas, bevosita oldingi 6-hadga qo‘shilgan.",
      "Toq o‘rinlar (1, 3, 5, 7): 8, 11, 14 (+3 dan o‘sadi) ⇒ 17. Juft o‘rinlar esa −2 dan kamayadi.",
      "Oqimlarni adashtirish: 7-o‘rin (toq o‘rin) uchun juft o‘rinlar qonuniyati (−2) qo‘llangan.",
      "Fibonachchi taxmini: oxirgi ikki had qo‘shib yuborilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-cipher-116",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Alifbo siljish shifri (modulli kodlash)",
    "q": "Kriptografiya mashg‘ulotida lotin harflari (I harfisiz 25 harfli kriptografik jadval) o‘ngga +4 o‘ringa davriy siljitiladi. “ORBIT” shartli so‘zi qanday kodlanadi?",
    "a": [
      "SVFIX",
      "RUEIW",
      "KNXIP",
      "TWGIY"
    ],
    "c": 0,
    "explanation": "Davriy siljish shifrida harf o‘rni (indeks + kalit) mod N bo‘yicha hisoblanadi; shifrlash yo‘nalishini deshifrlash bilan adashtirmaslik kerak.",
    "rationales": [
      "Har bir harf jadvalda +4 pozitsiyaga o‘ngga siljitiladi (oxiridan boshiga davriy o‘tish bilan) va SVFIX hosil bo‘ladi.",
      "Hisoblash xatosi: indeksni 0 dan emas, 1 dan sanab +3 siljish bajarilgan.",
      "Yo‘nalish xatosi: o‘ngga +4 o‘rniga chapga −4 siljitilgan.",
      "Chegara siljish xatosi (off-by-one): +4 o‘rniga +5 pozitsiyaga surilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-set-121",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "To‘plamlar kesishishi (Inklyuziya-eksklyuziya)",
    "q": "37 nafar talabadan 21 nafari ingliz tilini, 18 nafari esa dasturlashni biladi. 4 nafari ikkalasini ham bilmaydi. Nechta talaba faqat ingliz tilini biladi (dasturlashni bilmaydi)?",
    "a": [
      "2 nafar",
      "6 nafar",
      "15 nafar",
      "33 nafar"
    ],
    "c": 2,
    "explanation": "Ikki to‘plamda |A ∪ B| = N − N_none, kesishma |A ∩ B| = |A| + |B| − |A ∪ B|, faqat A esa |A| − |A ∩ B| ga teng.",
    "rationales": [
      "Chegara shartini unutish: hech birini bilmaydigan 4 nafar talaba umumiy sondan ayrilmagan.",
      "Savol almashuvi: “faqat ingliz tili” o‘rniga ikkalasini ham biladiganlar kesishmasi (6) topilgan.",
      "Kamida bittasini biladiganlar: 37 − 4 = 33. Ikkalasini biladiganlar: 21 + 18 − 33 = 6. Faqat ingliz tilini biladiganlar: 21 − 6 = 15.",
      "To‘plam birlashmasi xatosi: ikkala fandan kamida bittasini biladiganlar umumiy soni olingan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-seq2-122",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Ikkinchi tartibli farqli ketma-ketlik",
    "q": "Qonuniyatni aniqlab, keyingi hadni toping: 8, 11, 16, 23, 32, ?",
    "a": [
      "42",
      "43",
      "45",
      "41"
    ],
    "c": 1,
    "explanation": "Birinchi farqlar o‘zgarmas bo‘lmasa, farqlarning o‘zi orasidagi ikkinchi tartibli farqni tekshirish zarur.",
    "rationales": [
      "Hisoblash siljishi: hadlar orasidagi ikkinchi darajali farq aniq hisoblanmagan.",
      "Hadlar orasidagi farqlar: 3, 5, 7, 9 — har gal +2 ga ortmoqda. Keyingi farq 11, demak 32 + 11 = 43.",
      "Qadamdan sakrash: farq +2 o‘rniga +4 ga oshirilgan.",
      "Birinchi tartibli xato: oxirgi farq (9) o‘zgarmas deb olinib, farqning +2 ga o‘sishi e’tiborsiz qoldirilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-pigeon-123",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Dirixle prinsipi (eng yomon holat kafolati)",
    "q": "Yopiq qutida 7 ta qizil, 5 ta ko‘k va 5 ta yashil belgi bor. Qutiga qaramasdan kamida nechta belgi olinganda, ularning orasida bir xil rangdan kamida 3 ta bo‘lishi KAFOLATLANADI?",
    "a": [
      "7 ta",
      "3 ta",
      "16 ta",
      "13 ta"
    ],
    "c": 0,
    "explanation": "Dirixle prinsipiga ko‘ra k xil toifadan m ta bir xil element kafolati uchun (m−1)·k + 1 ta urinish kerak.",
    "rationales": [
      "Eng yomon holatda har bir rangdan (3−1 = 2) tadan, jami 2×3 = 6 ta olinadi. 7-olingan belgi albatta qaysidir rangni 3 taga yetkazadi.",
      "Eng yaxshi holat xatosi: ketma-ket 3 ta bir xil rang chiqishi mumkin, lekin bu kafolatlanmaydi.",
      "Haddan tashqari ehtiyot: barcha elementlarni chiqarishga yaqin son olingan, Dirixle chegarasi qo‘llanmagan.",
      "Shartni almashtirish: “bir xil rangdan 3 ta” o‘rniga “ma’lum bitta aniq rangdan (masalan, yashildan) 1 ta” sharti bo‘yicha hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-inter-125",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kesishuvchi ikki oqimli ketma-ketlik",
    "q": "Ikki mustaqil qonuniyat aralashgan ketma-ketlikda keyingi (7-o‘rindagi) sonni toping: 8, 30, 11, 25, 14, 20, ?",
    "a": [
      "17",
      "34",
      "23",
      "15"
    ],
    "c": 0,
    "explanation": "Hadlar bir o‘sib, bir kamaysa, toq va juft indeksli qatorchalarni alohida tahlil qilish lozim.",
    "rationales": [
      "Toq o‘rinlar (1, 3, 5, 7): 8, 11, 14 (+3 dan o‘sadi) ⇒ 17. Juft o‘rinlar esa −5 dan kamayadi.",
      "Fibonachchi taxmini: oxirgi ikki had qo‘shib yuborilgan.",
      "Qo‘shni hadga tayanish: +3 o‘sish 5-hadga emas, bevosita oldingi 6-hadga qo‘shilgan.",
      "Oqimlarni adashtirish: 7-o‘rin (toq o‘rin) uchun juft o‘rinlar qonuniyati (−5) qo‘llangan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-cipher-126",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Alifbo siljish shifri (modulli kodlash)",
    "q": "Kriptografiya mashg‘ulotida lotin harflari (I harfisiz 25 harfli kriptografik jadval) o‘ngga +6 o‘ringa davriy siljitiladi. “QALQON” shartli so‘zi qanday kodlanadi?",
    "a": [
      "KUEKHG",
      "WGRWUT",
      "VFQVTS",
      "XHSXVU"
    ],
    "c": 1,
    "explanation": "Davriy siljish shifrida harf o‘rni (indeks + kalit) mod N bo‘yicha hisoblanadi; shifrlash yo‘nalishini deshifrlash bilan adashtirmaslik kerak.",
    "rationales": [
      "Yo‘nalish xatosi: o‘ngga +6 o‘rniga chapga −6 siljitilgan.",
      "Har bir harf jadvalda +6 pozitsiyaga o‘ngga siljitiladi (oxiridan boshiga davriy o‘tish bilan) va WGRWUT hosil bo‘ladi.",
      "Hisoblash xatosi: indeksni 0 dan emas, 1 dan sanab +5 siljish bajarilgan.",
      "Chegara siljish xatosi (off-by-one): +6 o‘rniga +7 pozitsiyaga surilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-set-131",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "To‘plamlar kesishishi (Inklyuziya-eksklyuziya)",
    "q": "40 nafar talabadan 33 nafari ingliz tilini, 24 nafari esa dasturlashni biladi. 6 nafari ikkalasini ham bilmaydi. Nechta talaba faqat ingliz tilini biladi (dasturlashni bilmaydi)?",
    "a": [
      "34 nafar",
      "10 nafar",
      "23 nafar",
      "17 nafar"
    ],
    "c": 1,
    "explanation": "Ikki to‘plamda |A ∪ B| = N − N_none, kesishma |A ∩ B| = |A| + |B| − |A ∪ B|, faqat A esa |A| − |A ∩ B| ga teng.",
    "rationales": [
      "To‘plam birlashmasi xatosi: ikkala fandan kamida bittasini biladiganlar umumiy soni olingan.",
      "Kamida bittasini biladiganlar: 40 − 6 = 34. Ikkalasini biladiganlar: 33 + 24 − 34 = 23. Faqat ingliz tilini biladiganlar: 33 − 23 = 10.",
      "Savol almashuvi: “faqat ingliz tili” o‘rniga ikkalasini ham biladiganlar kesishmasi (23) topilgan.",
      "Chegara shartini unutish: hech birini bilmaydigan 6 nafar talaba umumiy sondan ayrilmagan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-seq2-132",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Ikkinchi tartibli farqli ketma-ketlik",
    "q": "Qonuniyatni aniqlab, keyingi hadni toping: 2, 4, 10, 20, 34, ?",
    "a": [
      "52",
      "51",
      "48",
      "56"
    ],
    "c": 0,
    "explanation": "Birinchi farqlar o‘zgarmas bo‘lmasa, farqlarning o‘zi orasidagi ikkinchi tartibli farqni tekshirish zarur.",
    "rationales": [
      "Hadlar orasidagi farqlar: 2, 6, 10, 14 — har gal +4 ga ortmoqda. Keyingi farq 18, demak 34 + 18 = 52.",
      "Hisoblash siljishi: hadlar orasidagi ikkinchi darajali farq aniq hisoblanmagan.",
      "Birinchi tartibli xato: oxirgi farq (14) o‘zgarmas deb olinib, farqning +4 ga o‘sishi e’tiborsiz qoldirilgan.",
      "Qadamdan sakrash: farq +4 o‘rniga +8 ga oshirilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-pigeon-133",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Dirixle prinsipi (eng yomon holat kafolati)",
    "q": "Yopiq qutida 5 ta qizil, 5 ta ko‘k va 5 ta yashil belgi bor. Qutiga qaramasdan kamida nechta belgi olinganda, ularning orasida bir xil rangdan kamida 3 ta bo‘lishi KAFOLATLANADI?",
    "a": [
      "14 ta",
      "11 ta",
      "7 ta",
      "3 ta"
    ],
    "c": 2,
    "explanation": "Dirixle prinsipiga ko‘ra k xil toifadan m ta bir xil element kafolati uchun (m−1)·k + 1 ta urinish kerak.",
    "rationales": [
      "Haddan tashqari ehtiyot: barcha elementlarni chiqarishga yaqin son olingan, Dirixle chegarasi qo‘llanmagan.",
      "Shartni almashtirish: “bir xil rangdan 3 ta” o‘rniga “ma’lum bitta aniq rangdan (masalan, yashildan) 1 ta” sharti bo‘yicha hisoblangan.",
      "Eng yomon holatda har bir rangdan (3−1 = 2) tadan, jami 2×3 = 6 ta olinadi. 7-olingan belgi albatta qaysidir rangni 3 taga yetkazadi.",
      "Eng yaxshi holat xatosi: ketma-ket 3 ta bir xil rang chiqishi mumkin, lekin bu kafolatlanmaydi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-inter-135",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kesishuvchi ikki oqimli ketma-ketlik",
    "q": "Ikki mustaqil qonuniyat aralashgan ketma-ketlikda keyingi (7-o‘rindagi) sonni toping: 7, 25, 12, 22, 17, 19, ?",
    "a": [
      "36",
      "16",
      "22",
      "24"
    ],
    "c": 2,
    "explanation": "Hadlar bir o‘sib, bir kamaysa, toq va juft indeksli qatorchalarni alohida tahlil qilish lozim.",
    "rationales": [
      "Fibonachchi taxmini: oxirgi ikki had qo‘shib yuborilgan.",
      "Oqimlarni adashtirish: 7-o‘rin (toq o‘rin) uchun juft o‘rinlar qonuniyati (−3) qo‘llangan.",
      "Toq o‘rinlar (1, 3, 5, 7): 7, 12, 17 (+5 dan o‘sadi) ⇒ 22. Juft o‘rinlar esa −3 dan kamayadi.",
      "Qo‘shni hadga tayanish: +5 o‘sish 5-hadga emas, bevosita oldingi 6-hadga qo‘shilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-set-141",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "To‘plamlar kesishishi (Inklyuziya-eksklyuziya)",
    "q": "47 nafar talabadan 34 nafari ingliz tilini, 35 nafari esa dasturlashni biladi. 2 nafari ikkalasini ham bilmaydi. Nechta talaba faqat ingliz tilini biladi (dasturlashni bilmaydi)?",
    "a": [
      "10 nafar",
      "22 nafar",
      "45 nafar",
      "24 nafar"
    ],
    "c": 0,
    "explanation": "Ikki to‘plamda |A ∪ B| = N − N_none, kesishma |A ∩ B| = |A| + |B| − |A ∪ B|, faqat A esa |A| − |A ∩ B| ga teng.",
    "rationales": [
      "Kamida bittasini biladiganlar: 47 − 2 = 45. Ikkalasini biladiganlar: 34 + 35 − 45 = 24. Faqat ingliz tilini biladiganlar: 34 − 24 = 10.",
      "Chegara shartini unutish: hech birini bilmaydigan 2 nafar talaba umumiy sondan ayrilmagan.",
      "To‘plam birlashmasi xatosi: ikkala fandan kamida bittasini biladiganlar umumiy soni olingan.",
      "Savol almashuvi: “faqat ingliz tili” o‘rniga ikkalasini ham biladiganlar kesishmasi (24) topilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-seq2-142",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Ikkinchi tartibli farqli ketma-ketlik",
    "q": "Qonuniyatni aniqlab, keyingi hadni toping: 7, 11, 17, 25, 35, ?",
    "a": [
      "45",
      "49",
      "47",
      "46"
    ],
    "c": 2,
    "explanation": "Birinchi farqlar o‘zgarmas bo‘lmasa, farqlarning o‘zi orasidagi ikkinchi tartibli farqni tekshirish zarur.",
    "rationales": [
      "Birinchi tartibli xato: oxirgi farq (10) o‘zgarmas deb olinib, farqning +2 ga o‘sishi e’tiborsiz qoldirilgan.",
      "Qadamdan sakrash: farq +2 o‘rniga +4 ga oshirilgan.",
      "Hadlar orasidagi farqlar: 4, 6, 8, 10 — har gal +2 ga ortmoqda. Keyingi farq 12, demak 35 + 12 = 47.",
      "Hisoblash siljishi: hadlar orasidagi ikkinchi darajali farq aniq hisoblanmagan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-pigeon-143",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Dirixle prinsipi (eng yomon holat kafolati)",
    "q": "Yopiq qutida 5 ta qizil, 4 ta ko‘k va 4 ta yashil belgi bor. Qutiga qaramasdan kamida nechta belgi olinganda, ularning orasida bir xil rangdan kamida 3 ta bo‘lishi KAFOLATLANADI?",
    "a": [
      "12 ta",
      "3 ta",
      "7 ta",
      "10 ta"
    ],
    "c": 2,
    "explanation": "Dirixle prinsipiga ko‘ra k xil toifadan m ta bir xil element kafolati uchun (m−1)·k + 1 ta urinish kerak.",
    "rationales": [
      "Haddan tashqari ehtiyot: barcha elementlarni chiqarishga yaqin son olingan, Dirixle chegarasi qo‘llanmagan.",
      "Eng yaxshi holat xatosi: ketma-ket 3 ta bir xil rang chiqishi mumkin, lekin bu kafolatlanmaydi.",
      "Eng yomon holatda har bir rangdan (3−1 = 2) tadan, jami 2×3 = 6 ta olinadi. 7-olingan belgi albatta qaysidir rangni 3 taga yetkazadi.",
      "Shartni almashtirish: “bir xil rangdan 3 ta” o‘rniga “ma’lum bitta aniq rangdan (masalan, yashildan) 1 ta” sharti bo‘yicha hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-inter-145",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kesishuvchi ikki oqimli ketma-ketlik",
    "q": "Ikki mustaqil qonuniyat aralashgan ketma-ketlikda keyingi (7-o‘rindagi) sonni toping: 9, 29, 12, 26, 15, 23, ?",
    "a": [
      "26",
      "20",
      "38",
      "18"
    ],
    "c": 3,
    "explanation": "Hadlar bir o‘sib, bir kamaysa, toq va juft indeksli qatorchalarni alohida tahlil qilish lozim.",
    "rationales": [
      "Qo‘shni hadga tayanish: +3 o‘sish 5-hadga emas, bevosita oldingi 6-hadga qo‘shilgan.",
      "Oqimlarni adashtirish: 7-o‘rin (toq o‘rin) uchun juft o‘rinlar qonuniyati (−3) qo‘llangan.",
      "Fibonachchi taxmini: oxirgi ikki had qo‘shib yuborilgan.",
      "Toq o‘rinlar (1, 3, 5, 7): 9, 12, 15 (+3 dan o‘sadi) ⇒ 18. Juft o‘rinlar esa −3 dan kamayadi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-set-151",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "To‘plamlar kesishishi (Inklyuziya-eksklyuziya)",
    "q": "32 nafar talabadan 27 nafari ingliz tilini, 18 nafari esa dasturlashni biladi. 2 nafari ikkalasini ham bilmaydi. Nechta talaba faqat ingliz tilini biladi (dasturlashni bilmaydi)?",
    "a": [
      "15 nafar",
      "13 nafar",
      "30 nafar",
      "12 nafar"
    ],
    "c": 3,
    "explanation": "Ikki to‘plamda |A ∪ B| = N − N_none, kesishma |A ∩ B| = |A| + |B| − |A ∪ B|, faqat A esa |A| − |A ∩ B| ga teng.",
    "rationales": [
      "Savol almashuvi: “faqat ingliz tili” o‘rniga ikkalasini ham biladiganlar kesishmasi (15) topilgan.",
      "Chegara shartini unutish: hech birini bilmaydigan 2 nafar talaba umumiy sondan ayrilmagan.",
      "To‘plam birlashmasi xatosi: ikkala fandan kamida bittasini biladiganlar umumiy soni olingan.",
      "Kamida bittasini biladiganlar: 32 − 2 = 30. Ikkalasini biladiganlar: 27 + 18 − 30 = 15. Faqat ingliz tilini biladiganlar: 27 − 15 = 12."
    ],
    "source": "bank"
  },
  {
    "id": "logic-seq2-152",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Ikkinchi tartibli farqli ketma-ketlik",
    "q": "Qonuniyatni aniqlab, keyingi hadni toping: 9, 12, 18, 27, 39, ?",
    "a": [
      "51",
      "57",
      "53",
      "54"
    ],
    "c": 3,
    "explanation": "Birinchi farqlar o‘zgarmas bo‘lmasa, farqlarning o‘zi orasidagi ikkinchi tartibli farqni tekshirish zarur.",
    "rationales": [
      "Birinchi tartibli xato: oxirgi farq (12) o‘zgarmas deb olinib, farqning +3 ga o‘sishi e’tiborsiz qoldirilgan.",
      "Qadamdan sakrash: farq +3 o‘rniga +6 ga oshirilgan.",
      "Hisoblash siljishi: hadlar orasidagi ikkinchi darajali farq aniq hisoblanmagan.",
      "Hadlar orasidagi farqlar: 3, 6, 9, 12 — har gal +3 ga ortmoqda. Keyingi farq 15, demak 39 + 15 = 54."
    ],
    "source": "bank"
  },
  {
    "id": "logic-pigeon-153",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Dirixle prinsipi (eng yomon holat kafolati)",
    "q": "Yopiq qutida 5 ta qizil, 6 ta ko‘k va 5 ta yashil belgi bor. Qutiga qaramasdan kamida nechta belgi olinganda, ularning orasida bir xil rangdan kamida 3 ta bo‘lishi KAFOLATLANADI?",
    "a": [
      "12 ta",
      "7 ta",
      "3 ta",
      "15 ta"
    ],
    "c": 1,
    "explanation": "Dirixle prinsipiga ko‘ra k xil toifadan m ta bir xil element kafolati uchun (m−1)·k + 1 ta urinish kerak.",
    "rationales": [
      "Shartni almashtirish: “bir xil rangdan 3 ta” o‘rniga “ma’lum bitta aniq rangdan (masalan, yashildan) 1 ta” sharti bo‘yicha hisoblangan.",
      "Eng yomon holatda har bir rangdan (3−1 = 2) tadan, jami 2×3 = 6 ta olinadi. 7-olingan belgi albatta qaysidir rangni 3 taga yetkazadi.",
      "Eng yaxshi holat xatosi: ketma-ket 3 ta bir xil rang chiqishi mumkin, lekin bu kafolatlanmaydi.",
      "Haddan tashqari ehtiyot: barcha elementlarni chiqarishga yaqin son olingan, Dirixle chegarasi qo‘llanmagan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-mod-154",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Modulli arifmetika (7 kunlik sikl)",
    "q": "Agar 88 kundan keyin Yakshanba bo‘lsa, bugun haftaning qaysi kuni? (Yo‘nalishga e’tibor bering!)",
    "a": [
      "Payshanba",
      "Dushanba",
      "Chorshanba",
      "Shanba"
    ],
    "c": 2,
    "explanation": "Kelajakdagi kundan bugungi kunga qaytishda qoldiq (N mod 7) oldinga emas, orqaga ayriladi.",
    "rationales": [
      "Yo‘nalish xatosi: Yakshanba dan 4 kun orqaga qaytish o‘rniga oldinga qo‘shib yuborilgan.",
      "Qoldiq xatosi (off-by-one): 88 mod 7 qoldig‘i noto‘g‘ri hisoblangan.",
      "88 ≡ 4 (mod 7). Yakshanba dan 4 kun ORQAGA qaytsak, bugungi kun Chorshanba kelib chiqadi.",
      "Boshlang‘ich nuqta xatosi: qoldiq bugungi kundan emas, yakuniy kundan ham teskari ikki barobar siljitilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-inter-155",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kesishuvchi ikki oqimli ketma-ketlik",
    "q": "Ikki mustaqil qonuniyat aralashgan ketma-ketlikda keyingi (7-o‘rindagi) sonni toping: 8, 20, 11, 15, 14, 10, ?",
    "a": [
      "13",
      "24",
      "17",
      "5"
    ],
    "c": 2,
    "explanation": "Hadlar bir o‘sib, bir kamaysa, toq va juft indeksli qatorchalarni alohida tahlil qilish lozim.",
    "rationales": [
      "Qo‘shni hadga tayanish: +3 o‘sish 5-hadga emas, bevosita oldingi 6-hadga qo‘shilgan.",
      "Fibonachchi taxmini: oxirgi ikki had qo‘shib yuborilgan.",
      "Toq o‘rinlar (1, 3, 5, 7): 8, 11, 14 (+3 dan o‘sadi) ⇒ 17. Juft o‘rinlar esa −5 dan kamayadi.",
      "Oqimlarni adashtirish: 7-o‘rin (toq o‘rin) uchun juft o‘rinlar qonuniyati (−5) qo‘llangan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-set-161",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "To‘plamlar kesishishi (Inklyuziya-eksklyuziya)",
    "q": "44 nafar talabadan 25 nafari ingliz tilini, 31 nafari esa dasturlashni biladi. 4 nafari ikkalasini ham bilmaydi. Nechta talaba faqat ingliz tilini biladi (dasturlashni bilmaydi)?",
    "a": [
      "40 nafar",
      "9 nafar",
      "16 nafar",
      "12 nafar"
    ],
    "c": 1,
    "explanation": "Ikki to‘plamda |A ∪ B| = N − N_none, kesishma |A ∩ B| = |A| + |B| − |A ∪ B|, faqat A esa |A| − |A ∩ B| ga teng.",
    "rationales": [
      "To‘plam birlashmasi xatosi: ikkala fandan kamida bittasini biladiganlar umumiy soni olingan.",
      "Kamida bittasini biladiganlar: 44 − 4 = 40. Ikkalasini biladiganlar: 25 + 31 − 40 = 16. Faqat ingliz tilini biladiganlar: 25 − 16 = 9.",
      "Savol almashuvi: “faqat ingliz tili” o‘rniga ikkalasini ham biladiganlar kesishmasi (16) topilgan.",
      "Chegara shartini unutish: hech birini bilmaydigan 4 nafar talaba umumiy sondan ayrilmagan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-seq2-162",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Ikkinchi tartibli farqli ketma-ketlik",
    "q": "Qonuniyatni aniqlab, keyingi hadni toping: 5, 10, 18, 29, 43, ?",
    "a": [
      "60",
      "57",
      "63",
      "59"
    ],
    "c": 0,
    "explanation": "Birinchi farqlar o‘zgarmas bo‘lmasa, farqlarning o‘zi orasidagi ikkinchi tartibli farqni tekshirish zarur.",
    "rationales": [
      "Hadlar orasidagi farqlar: 5, 8, 11, 14 — har gal +3 ga ortmoqda. Keyingi farq 17, demak 43 + 17 = 60.",
      "Birinchi tartibli xato: oxirgi farq (14) o‘zgarmas deb olinib, farqning +3 ga o‘sishi e’tiborsiz qoldirilgan.",
      "Qadamdan sakrash: farq +3 o‘rniga +6 ga oshirilgan.",
      "Hisoblash siljishi: hadlar orasidagi ikkinchi darajali farq aniq hisoblanmagan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-pigeon-163",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Dirixle prinsipi (eng yomon holat kafolati)",
    "q": "Yopiq qutida 6 ta qizil, 7 ta ko‘k va 4 ta yashil belgi bor. Qutiga qaramasdan kamida nechta belgi olinganda, ularning orasida bir xil rangdan kamida 3 ta bo‘lishi KAFOLATLANADI?",
    "a": [
      "14 ta",
      "16 ta",
      "7 ta",
      "3 ta"
    ],
    "c": 2,
    "explanation": "Dirixle prinsipiga ko‘ra k xil toifadan m ta bir xil element kafolati uchun (m−1)·k + 1 ta urinish kerak.",
    "rationales": [
      "Shartni almashtirish: “bir xil rangdan 3 ta” o‘rniga “ma’lum bitta aniq rangdan (masalan, yashildan) 1 ta” sharti bo‘yicha hisoblangan.",
      "Haddan tashqari ehtiyot: barcha elementlarni chiqarishga yaqin son olingan, Dirixle chegarasi qo‘llanmagan.",
      "Eng yomon holatda har bir rangdan (3−1 = 2) tadan, jami 2×3 = 6 ta olinadi. 7-olingan belgi albatta qaysidir rangni 3 taga yetkazadi.",
      "Eng yaxshi holat xatosi: ketma-ket 3 ta bir xil rang chiqishi mumkin, lekin bu kafolatlanmaydi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-inter-165",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kesishuvchi ikki oqimli ketma-ketlik",
    "q": "Ikki mustaqil qonuniyat aralashgan ketma-ketlikda keyingi (7-o‘rindagi) sonni toping: 4, 20, 10, 15, 16, 10, ?",
    "a": [
      "26",
      "22",
      "16",
      "5"
    ],
    "c": 1,
    "explanation": "Hadlar bir o‘sib, bir kamaysa, toq va juft indeksli qatorchalarni alohida tahlil qilish lozim.",
    "rationales": [
      "Fibonachchi taxmini: oxirgi ikki had qo‘shib yuborilgan.",
      "Toq o‘rinlar (1, 3, 5, 7): 4, 10, 16 (+6 dan o‘sadi) ⇒ 22. Juft o‘rinlar esa −5 dan kamayadi.",
      "Qo‘shni hadga tayanish: +6 o‘sish 5-hadga emas, bevosita oldingi 6-hadga qo‘shilgan.",
      "Oqimlarni adashtirish: 7-o‘rin (toq o‘rin) uchun juft o‘rinlar qonuniyati (−5) qo‘llangan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-set-171",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "To‘plamlar kesishishi (Inklyuziya-eksklyuziya)",
    "q": "44 nafar talabadan 21 nafari ingliz tilini, 29 nafari esa dasturlashni biladi. 6 nafari ikkalasini ham bilmaydi. Nechta talaba faqat ingliz tilini biladi (dasturlashni bilmaydi)?",
    "a": [
      "38 nafar",
      "6 nafar",
      "12 nafar",
      "9 nafar"
    ],
    "c": 3,
    "explanation": "Ikki to‘plamda |A ∪ B| = N − N_none, kesishma |A ∩ B| = |A| + |B| − |A ∪ B|, faqat A esa |A| − |A ∩ B| ga teng.",
    "rationales": [
      "To‘plam birlashmasi xatosi: ikkala fandan kamida bittasini biladiganlar umumiy soni olingan.",
      "Chegara shartini unutish: hech birini bilmaydigan 6 nafar talaba umumiy sondan ayrilmagan.",
      "Savol almashuvi: “faqat ingliz tili” o‘rniga ikkalasini ham biladiganlar kesishmasi (12) topilgan.",
      "Kamida bittasini biladiganlar: 44 − 6 = 38. Ikkalasini biladiganlar: 21 + 29 − 38 = 12. Faqat ingliz tilini biladiganlar: 21 − 12 = 9."
    ],
    "source": "bank"
  },
  {
    "id": "logic-seq2-172",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Ikkinchi tartibli farqli ketma-ketlik",
    "q": "Qonuniyatni aniqlab, keyingi hadni toping: 8, 11, 18, 29, 44, ?",
    "a": [
      "59",
      "67",
      "62",
      "63"
    ],
    "c": 3,
    "explanation": "Birinchi farqlar o‘zgarmas bo‘lmasa, farqlarning o‘zi orasidagi ikkinchi tartibli farqni tekshirish zarur.",
    "rationales": [
      "Birinchi tartibli xato: oxirgi farq (15) o‘zgarmas deb olinib, farqning +4 ga o‘sishi e’tiborsiz qoldirilgan.",
      "Qadamdan sakrash: farq +4 o‘rniga +8 ga oshirilgan.",
      "Hisoblash siljishi: hadlar orasidagi ikkinchi darajali farq aniq hisoblanmagan.",
      "Hadlar orasidagi farqlar: 3, 7, 11, 15 — har gal +4 ga ortmoqda. Keyingi farq 19, demak 44 + 19 = 63."
    ],
    "source": "bank"
  },
  {
    "id": "logic-pigeon-173",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Dirixle prinsipi (eng yomon holat kafolati)",
    "q": "Yopiq qutida 5 ta qizil, 4 ta ko‘k va 6 ta yashil belgi bor. Qutiga qaramasdan kamida nechta belgi olinganda, ularning orasida bir xil rangdan kamida 3 ta bo‘lishi KAFOLATLANADI?",
    "a": [
      "3 ta",
      "14 ta",
      "10 ta",
      "7 ta"
    ],
    "c": 3,
    "explanation": "Dirixle prinsipiga ko‘ra k xil toifadan m ta bir xil element kafolati uchun (m−1)·k + 1 ta urinish kerak.",
    "rationales": [
      "Eng yaxshi holat xatosi: ketma-ket 3 ta bir xil rang chiqishi mumkin, lekin bu kafolatlanmaydi.",
      "Haddan tashqari ehtiyot: barcha elementlarni chiqarishga yaqin son olingan, Dirixle chegarasi qo‘llanmagan.",
      "Shartni almashtirish: “bir xil rangdan 3 ta” o‘rniga “ma’lum bitta aniq rangdan (masalan, yashildan) 1 ta” sharti bo‘yicha hisoblangan.",
      "Eng yomon holatda har bir rangdan (3−1 = 2) tadan, jami 2×3 = 6 ta olinadi. 7-olingan belgi albatta qaysidir rangni 3 taga yetkazadi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-mod-174",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Modulli arifmetika (7 kunlik sikl)",
    "q": "Agar 100 kundan keyin Seshanba bo‘lsa, bugun haftaning qaysi kuni? (Yo‘nalishga e’tibor bering!)",
    "a": [
      "Yakshanba",
      "Chorshanba",
      "Juma",
      "Payshanba"
    ],
    "c": 0,
    "explanation": "Kelajakdagi kundan bugungi kunga qaytishda qoldiq (N mod 7) oldinga emas, orqaga ayriladi.",
    "rationales": [
      "100 ≡ 2 (mod 7). Seshanba dan 2 kun ORQAGA qaytsak, bugungi kun Yakshanba kelib chiqadi.",
      "Qoldiq xatosi (off-by-one): 100 mod 7 qoldig‘i noto‘g‘ri hisoblangan.",
      "Boshlang‘ich nuqta xatosi: qoldiq bugungi kundan emas, yakuniy kundan ham teskari ikki barobar siljitilgan.",
      "Yo‘nalish xatosi: Seshanba dan 2 kun orqaga qaytish o‘rniga oldinga qo‘shib yuborilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-inter-175",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kesishuvchi ikki oqimli ketma-ketlik",
    "q": "Ikki mustaqil qonuniyat aralashgan ketma-ketlikda keyingi (7-o‘rindagi) sonni toping: 5, 20, 8, 17, 11, 14, ?",
    "a": [
      "14",
      "17",
      "11",
      "25"
    ],
    "c": 0,
    "explanation": "Hadlar bir o‘sib, bir kamaysa, toq va juft indeksli qatorchalarni alohida tahlil qilish lozim.",
    "rationales": [
      "Toq o‘rinlar (1, 3, 5, 7): 5, 8, 11 (+3 dan o‘sadi) ⇒ 14. Juft o‘rinlar esa −3 dan kamayadi.",
      "Qo‘shni hadga tayanish: +3 o‘sish 5-hadga emas, bevosita oldingi 6-hadga qo‘shilgan.",
      "Oqimlarni adashtirish: 7-o‘rin (toq o‘rin) uchun juft o‘rinlar qonuniyati (−3) qo‘llangan.",
      "Fibonachchi taxmini: oxirgi ikki had qo‘shib yuborilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-cipher-176",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Alifbo siljish shifri (modulli kodlash)",
    "q": "Kriptografiya mashg‘ulotida lotin harflari (I harfisiz 25 harfli kriptografik jadval) o‘ngga +2 o‘ringa davriy siljitiladi. “ZAFAR” shartli so‘zi qanday kodlanadi?",
    "a": [
      "CDJDU",
      "ABGBS",
      "BCHCT",
      "XYDYP"
    ],
    "c": 2,
    "explanation": "Davriy siljish shifrida harf o‘rni (indeks + kalit) mod N bo‘yicha hisoblanadi; shifrlash yo‘nalishini deshifrlash bilan adashtirmaslik kerak.",
    "rationales": [
      "Chegara siljish xatosi (off-by-one): +2 o‘rniga +3 pozitsiyaga surilgan.",
      "Hisoblash xatosi: indeksni 0 dan emas, 1 dan sanab +1 siljish bajarilgan.",
      "Har bir harf jadvalda +2 pozitsiyaga o‘ngga siljitiladi (oxiridan boshiga davriy o‘tish bilan) va BCHCT hosil bo‘ladi.",
      "Yo‘nalish xatosi: o‘ngga +2 o‘rniga chapga −2 siljitilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-set-181",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "To‘plamlar kesishishi (Inklyuziya-eksklyuziya)",
    "q": "30 nafar talabadan 22 nafari ingliz tilini, 17 nafari esa dasturlashni biladi. 3 nafari ikkalasini ham bilmaydi. Nechta talaba faqat ingliz tilini biladi (dasturlashni bilmaydi)?",
    "a": [
      "27 nafar",
      "10 nafar",
      "12 nafar",
      "9 nafar"
    ],
    "c": 1,
    "explanation": "Ikki to‘plamda |A ∪ B| = N − N_none, kesishma |A ∩ B| = |A| + |B| − |A ∪ B|, faqat A esa |A| − |A ∩ B| ga teng.",
    "rationales": [
      "To‘plam birlashmasi xatosi: ikkala fandan kamida bittasini biladiganlar umumiy soni olingan.",
      "Kamida bittasini biladiganlar: 30 − 3 = 27. Ikkalasini biladiganlar: 22 + 17 − 27 = 12. Faqat ingliz tilini biladiganlar: 22 − 12 = 10.",
      "Savol almashuvi: “faqat ingliz tili” o‘rniga ikkalasini ham biladiganlar kesishmasi (12) topilgan.",
      "Chegara shartini unutish: hech birini bilmaydigan 3 nafar talaba umumiy sondan ayrilmagan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-seq2-182",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Ikkinchi tartibli farqli ketma-ketlik",
    "q": "Qonuniyatni aniqlab, keyingi hadni toping: 4, 8, 16, 28, 44, ?",
    "a": [
      "64",
      "63",
      "60",
      "68"
    ],
    "c": 0,
    "explanation": "Birinchi farqlar o‘zgarmas bo‘lmasa, farqlarning o‘zi orasidagi ikkinchi tartibli farqni tekshirish zarur.",
    "rationales": [
      "Hadlar orasidagi farqlar: 4, 8, 12, 16 — har gal +4 ga ortmoqda. Keyingi farq 20, demak 44 + 20 = 64.",
      "Hisoblash siljishi: hadlar orasidagi ikkinchi darajali farq aniq hisoblanmagan.",
      "Birinchi tartibli xato: oxirgi farq (16) o‘zgarmas deb olinib, farqning +4 ga o‘sishi e’tiborsiz qoldirilgan.",
      "Qadamdan sakrash: farq +4 o‘rniga +8 ga oshirilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-pigeon-183",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Dirixle prinsipi (eng yomon holat kafolati)",
    "q": "Yopiq qutida 4 ta qizil, 6 ta ko‘k va 5 ta yashil belgi bor. Qutiga qaramasdan kamida nechta belgi olinganda, ularning orasida bir xil rangdan kamida 3 ta bo‘lishi KAFOLATLANADI?",
    "a": [
      "11 ta",
      "7 ta",
      "14 ta",
      "3 ta"
    ],
    "c": 1,
    "explanation": "Dirixle prinsipiga ko‘ra k xil toifadan m ta bir xil element kafolati uchun (m−1)·k + 1 ta urinish kerak.",
    "rationales": [
      "Shartni almashtirish: “bir xil rangdan 3 ta” o‘rniga “ma’lum bitta aniq rangdan (masalan, yashildan) 1 ta” sharti bo‘yicha hisoblangan.",
      "Eng yomon holatda har bir rangdan (3−1 = 2) tadan, jami 2×3 = 6 ta olinadi. 7-olingan belgi albatta qaysidir rangni 3 taga yetkazadi.",
      "Haddan tashqari ehtiyot: barcha elementlarni chiqarishga yaqin son olingan, Dirixle chegarasi qo‘llanmagan.",
      "Eng yaxshi holat xatosi: ketma-ket 3 ta bir xil rang chiqishi mumkin, lekin bu kafolatlanmaydi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-inter-185",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kesishuvchi ikki oqimli ketma-ketlik",
    "q": "Ikki mustaqil qonuniyat aralashgan ketma-ketlikda keyingi (7-o‘rindagi) sonni toping: 7, 25, 11, 22, 15, 19, ?",
    "a": [
      "34",
      "16",
      "23",
      "19"
    ],
    "c": 3,
    "explanation": "Hadlar bir o‘sib, bir kamaysa, toq va juft indeksli qatorchalarni alohida tahlil qilish lozim.",
    "rationales": [
      "Fibonachchi taxmini: oxirgi ikki had qo‘shib yuborilgan.",
      "Oqimlarni adashtirish: 7-o‘rin (toq o‘rin) uchun juft o‘rinlar qonuniyati (−3) qo‘llangan.",
      "Qo‘shni hadga tayanish: +4 o‘sish 5-hadga emas, bevosita oldingi 6-hadga qo‘shilgan.",
      "Toq o‘rinlar (1, 3, 5, 7): 7, 11, 15 (+4 dan o‘sadi) ⇒ 19. Juft o‘rinlar esa −3 dan kamayadi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-cipher-186",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Alifbo siljish shifri (modulli kodlash)",
    "q": "Kriptografiya mashg‘ulotida lotin harflari (I harfisiz 25 harfli kriptografik jadval) o‘ngga +5 o‘ringa davriy siljitiladi. “ORBIT” shartli so‘zi qanday kodlanadi?",
    "a": [
      "SVFIX",
      "UXHIZ",
      "TWGIY",
      "JMWIO"
    ],
    "c": 2,
    "explanation": "Davriy siljish shifrida harf o‘rni (indeks + kalit) mod N bo‘yicha hisoblanadi; shifrlash yo‘nalishini deshifrlash bilan adashtirmaslik kerak.",
    "rationales": [
      "Hisoblash xatosi: indeksni 0 dan emas, 1 dan sanab +4 siljish bajarilgan.",
      "Chegara siljish xatosi (off-by-one): +5 o‘rniga +6 pozitsiyaga surilgan.",
      "Har bir harf jadvalda +5 pozitsiyaga o‘ngga siljitiladi (oxiridan boshiga davriy o‘tish bilan) va TWGIY hosil bo‘ladi.",
      "Yo‘nalish xatosi: o‘ngga +5 o‘rniga chapga −5 siljitilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-route-188",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kombinator yo‘nalish graflari (ko‘paytirish va qo‘shish qoidasi)",
    "q": "Kutubxona (A) dan Laboratoriya (C) ga borish uchun B orqali o‘tadigan yo‘llar mavjud: A → B orasida 4 ta, B → C orasida 3 ta mustaqil marshrut bor; shuningdek A dan C ga to‘g‘ridan-to‘g‘ri 2 ta aylanma yo‘l bor. A dan C ga nechta har xil marshrut bilan borish mumkin?",
    "a": [
      "9 ta",
      "24 ta",
      "12 ta",
      "14 ta"
    ],
    "c": 3,
    "explanation": "Ketma-ket bog‘liq bosqichlarda imkoniyatlar ko‘paytiriladi, o‘zaro mustaqil parallel shoxlar esa qo‘shiladi.",
    "rationales": [
      "Qo‘shish va ko‘paytirish qoidalarini almashtirish: ketma-ket A → B → C bosqichlari ko‘paytirilishi o‘rniga qo‘shilgan.",
      "Parallel yo‘lni ko‘paytirish: mustaqil alternativa bo‘lgan A → C yo‘llari qo‘shilish o‘rniga ko‘paytirilgan.",
      "To‘liq shoxni unutish: faqat B orqali yo‘llar hisoblanib, to‘g‘ridan-to‘g‘ri A → C yo‘llari qo‘shilmagan.",
      "B orqali o‘tadigan marshrutlar ko‘paytirish qoidasi bilan 4 × 3 = 12 ta; bunga 2 ta to‘g‘ridan-to‘g‘ri yo‘l qo‘shiladi: 12 + 2 = 14 ta."
    ],
    "source": "bank"
  },
  {
    "id": "logic-set-191",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "To‘plamlar kesishishi (Inklyuziya-eksklyuziya)",
    "q": "35 nafar talabadan 19 nafari ingliz tilini, 21 nafari esa dasturlashni biladi. 6 nafari ikkalasini ham bilmaydi. Nechta talaba faqat ingliz tilini biladi (dasturlashni bilmaydi)?",
    "a": [
      "8 nafar",
      "11 nafar",
      "29 nafar",
      "5 nafar"
    ],
    "c": 0,
    "explanation": "Ikki to‘plamda |A ∪ B| = N − N_none, kesishma |A ∩ B| = |A| + |B| − |A ∪ B|, faqat A esa |A| − |A ∩ B| ga teng.",
    "rationales": [
      "Kamida bittasini biladiganlar: 35 − 6 = 29. Ikkalasini biladiganlar: 19 + 21 − 29 = 11. Faqat ingliz tilini biladiganlar: 19 − 11 = 8.",
      "Savol almashuvi: “faqat ingliz tili” o‘rniga ikkalasini ham biladiganlar kesishmasi (11) topilgan.",
      "To‘plam birlashmasi xatosi: ikkala fandan kamida bittasini biladiganlar umumiy soni olingan.",
      "Chegara shartini unutish: hech birini bilmaydigan 6 nafar talaba umumiy sondan ayrilmagan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-seq2-192",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Ikkinchi tartibli farqli ketma-ketlik",
    "q": "Qonuniyatni aniqlab, keyingi hadni toping: 5, 7, 13, 23, 37, ?",
    "a": [
      "51",
      "59",
      "55",
      "54"
    ],
    "c": 2,
    "explanation": "Birinchi farqlar o‘zgarmas bo‘lmasa, farqlarning o‘zi orasidagi ikkinchi tartibli farqni tekshirish zarur.",
    "rationales": [
      "Birinchi tartibli xato: oxirgi farq (14) o‘zgarmas deb olinib, farqning +4 ga o‘sishi e’tiborsiz qoldirilgan.",
      "Qadamdan sakrash: farq +4 o‘rniga +8 ga oshirilgan.",
      "Hadlar orasidagi farqlar: 2, 6, 10, 14 — har gal +4 ga ortmoqda. Keyingi farq 18, demak 37 + 18 = 55.",
      "Hisoblash siljishi: hadlar orasidagi ikkinchi darajali farq aniq hisoblanmagan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-pigeon-193",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Dirixle prinsipi (eng yomon holat kafolati)",
    "q": "Yopiq qutida 4 ta qizil, 7 ta ko‘k va 3 ta yashil belgi bor. Qutiga qaramasdan kamida nechta belgi olinganda, ularning orasida bir xil rangdan kamida 3 ta bo‘lishi KAFOLATLANADI?",
    "a": [
      "13 ta",
      "3 ta",
      "7 ta",
      "12 ta"
    ],
    "c": 2,
    "explanation": "Dirixle prinsipiga ko‘ra k xil toifadan m ta bir xil element kafolati uchun (m−1)·k + 1 ta urinish kerak.",
    "rationales": [
      "Haddan tashqari ehtiyot: barcha elementlarni chiqarishga yaqin son olingan, Dirixle chegarasi qo‘llanmagan.",
      "Eng yaxshi holat xatosi: ketma-ket 3 ta bir xil rang chiqishi mumkin, lekin bu kafolatlanmaydi.",
      "Eng yomon holatda har bir rangdan (3−1 = 2) tadan, jami 2×3 = 6 ta olinadi. 7-olingan belgi albatta qaysidir rangni 3 taga yetkazadi.",
      "Shartni almashtirish: “bir xil rangdan 3 ta” o‘rniga “ma’lum bitta aniq rangdan (masalan, yashildan) 1 ta” sharti bo‘yicha hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-inter-195",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kesishuvchi ikki oqimli ketma-ketlik",
    "q": "Ikki mustaqil qonuniyat aralashgan ketma-ketlikda keyingi (7-o‘rindagi) sonni toping: 5, 25, 11, 22, 17, 19, ?",
    "a": [
      "36",
      "25",
      "16",
      "23"
    ],
    "c": 3,
    "explanation": "Hadlar bir o‘sib, bir kamaysa, toq va juft indeksli qatorchalarni alohida tahlil qilish lozim.",
    "rationales": [
      "Fibonachchi taxmini: oxirgi ikki had qo‘shib yuborilgan.",
      "Qo‘shni hadga tayanish: +6 o‘sish 5-hadga emas, bevosita oldingi 6-hadga qo‘shilgan.",
      "Oqimlarni adashtirish: 7-o‘rin (toq o‘rin) uchun juft o‘rinlar qonuniyati (−3) qo‘llangan.",
      "Toq o‘rinlar (1, 3, 5, 7): 5, 11, 17 (+6 dan o‘sadi) ⇒ 23. Juft o‘rinlar esa −3 dan kamayadi."
    ],
    "source": "bank"
  },
  {
    "id": "logic-set-201",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "To‘plamlar kesishishi (Inklyuziya-eksklyuziya)",
    "q": "42 nafar talabadan 33 nafari ingliz tilini, 33 nafari esa dasturlashni biladi. 5 nafari ikkalasini ham bilmaydi. Nechta talaba faqat ingliz tilini biladi (dasturlashni bilmaydi)?",
    "a": [
      "4 nafar",
      "37 nafar",
      "29 nafar",
      "24 nafar"
    ],
    "c": 0,
    "explanation": "Ikki to‘plamda |A ∪ B| = N − N_none, kesishma |A ∩ B| = |A| + |B| − |A ∪ B|, faqat A esa |A| − |A ∩ B| ga teng.",
    "rationales": [
      "Kamida bittasini biladiganlar: 42 − 5 = 37. Ikkalasini biladiganlar: 33 + 33 − 37 = 29. Faqat ingliz tilini biladiganlar: 33 − 29 = 4.",
      "To‘plam birlashmasi xatosi: ikkala fandan kamida bittasini biladiganlar umumiy soni olingan.",
      "Savol almashuvi: “faqat ingliz tili” o‘rniga ikkalasini ham biladiganlar kesishmasi (29) topilgan.",
      "Chegara shartini unutish: hech birini bilmaydigan 5 nafar talaba umumiy sondan ayrilmagan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-pigeon-203",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Dirixle prinsipi (eng yomon holat kafolati)",
    "q": "Yopiq qutida 4 ta qizil, 5 ta ko‘k va 5 ta yashil belgi bor. Qutiga qaramasdan kamida nechta belgi olinganda, ularning orasida bir xil rangdan kamida 3 ta bo‘lishi KAFOLATLANADI?",
    "a": [
      "3 ta",
      "13 ta",
      "7 ta",
      "10 ta"
    ],
    "c": 2,
    "explanation": "Dirixle prinsipiga ko‘ra k xil toifadan m ta bir xil element kafolati uchun (m−1)·k + 1 ta urinish kerak.",
    "rationales": [
      "Eng yaxshi holat xatosi: ketma-ket 3 ta bir xil rang chiqishi mumkin, lekin bu kafolatlanmaydi.",
      "Haddan tashqari ehtiyot: barcha elementlarni chiqarishga yaqin son olingan, Dirixle chegarasi qo‘llanmagan.",
      "Eng yomon holatda har bir rangdan (3−1 = 2) tadan, jami 2×3 = 6 ta olinadi. 7-olingan belgi albatta qaysidir rangni 3 taga yetkazadi.",
      "Shartni almashtirish: “bir xil rangdan 3 ta” o‘rniga “ma’lum bitta aniq rangdan (masalan, yashildan) 1 ta” sharti bo‘yicha hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-inter-205",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Kesishuvchi ikki oqimli ketma-ketlik",
    "q": "Ikki mustaqil qonuniyat aralashgan ketma-ketlikda keyingi (7-o‘rindagi) sonni toping: 4, 22, 8, 18, 12, 14, ?",
    "a": [
      "16",
      "10",
      "26",
      "18"
    ],
    "c": 0,
    "explanation": "Hadlar bir o‘sib, bir kamaysa, toq va juft indeksli qatorchalarni alohida tahlil qilish lozim.",
    "rationales": [
      "Toq o‘rinlar (1, 3, 5, 7): 4, 8, 12 (+4 dan o‘sadi) ⇒ 16. Juft o‘rinlar esa −4 dan kamayadi.",
      "Oqimlarni adashtirish: 7-o‘rin (toq o‘rin) uchun juft o‘rinlar qonuniyati (−4) qo‘llangan.",
      "Fibonachchi taxmini: oxirgi ikki had qo‘shib yuborilgan.",
      "Qo‘shni hadga tayanish: +4 o‘sish 5-hadga emas, bevosita oldingi 6-hadga qo‘shilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-cipher-206",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Alifbo siljish shifri (modulli kodlash)",
    "q": "Kriptografiya mashg‘ulotida lotin harflari (I harfisiz 25 harfli kriptografik jadval) o‘ngga +2 o‘ringa davriy siljitiladi. “MARSH” shartli so‘zi qanday kodlanadi?",
    "a": [
      "PDUVL",
      "NBSTJ",
      "OCTUK",
      "KYPQF"
    ],
    "c": 2,
    "explanation": "Davriy siljish shifrida harf o‘rni (indeks + kalit) mod N bo‘yicha hisoblanadi; shifrlash yo‘nalishini deshifrlash bilan adashtirmaslik kerak.",
    "rationales": [
      "Chegara siljish xatosi (off-by-one): +2 o‘rniga +3 pozitsiyaga surilgan.",
      "Hisoblash xatosi: indeksni 0 dan emas, 1 dan sanab +1 siljish bajarilgan.",
      "Har bir harf jadvalda +2 pozitsiyaga o‘ngga siljitiladi (oxiridan boshiga davriy o‘tish bilan) va OCTUK hosil bo‘ladi.",
      "Yo‘nalish xatosi: o‘ngga +2 o‘rniga chapga −2 siljitilgan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-set-211",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "To‘plamlar kesishishi (Inklyuziya-eksklyuziya)",
    "q": "31 nafar talabadan 22 nafari ingliz tilini, 23 nafari esa dasturlashni biladi. 3 nafari ikkalasini ham bilmaydi. Nechta talaba faqat ingliz tilini biladi (dasturlashni bilmaydi)?",
    "a": [
      "5 nafar",
      "17 nafar",
      "28 nafar",
      "14 nafar"
    ],
    "c": 0,
    "explanation": "Ikki to‘plamda |A ∪ B| = N − N_none, kesishma |A ∩ B| = |A| + |B| − |A ∪ B|, faqat A esa |A| − |A ∩ B| ga teng.",
    "rationales": [
      "Kamida bittasini biladiganlar: 31 − 3 = 28. Ikkalasini biladiganlar: 22 + 23 − 28 = 17. Faqat ingliz tilini biladiganlar: 22 − 17 = 5.",
      "Savol almashuvi: “faqat ingliz tili” o‘rniga ikkalasini ham biladiganlar kesishmasi (17) topilgan.",
      "To‘plam birlashmasi xatosi: ikkala fandan kamida bittasini biladiganlar umumiy soni olingan.",
      "Chegara shartini unutish: hech birini bilmaydigan 3 nafar talaba umumiy sondan ayrilmagan."
    ],
    "source": "bank"
  },
  {
    "id": "logic-seq2-212",
    "cat": "logic",
    "difficulty": "professor",
    "principle": "Ikkinchi tartibli farqli ketma-ketlik",
    "q": "Qonuniyatni aniqlab, keyingi hadni toping: 3, 5, 9, 15, 23, ?",
    "a": [
      "33",
      "35",
      "31",
      "32"
    ],
    "c": 0,
    "explanation": "Birinchi farqlar o‘zgarmas bo‘lmasa, farqlarning o‘zi orasidagi ikkinchi tartibli farqni tekshirish zarur.",
    "rationales": [
      "Hadlar orasidagi farqlar: 2, 4, 6, 8 — har gal +2 ga ortmoqda. Keyingi farq 10, demak 23 + 10 = 33.",
      "Qadamdan sakrash: farq +2 o‘rniga +4 ga oshirilgan.",
      "Birinchi tartibli xato: oxirgi farq (8) o‘zgarmas deb olinib, farqning +2 ga o‘sishi e’tiborsiz qoldirilgan.",
      "Hisoblash siljishi: hadlar orasidagi ikkinchi darajali farq aniq hisoblanmagan."
    ],
    "source": "bank"
  },
  {
    "id": "math-vieta-1",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Viyet teoremasi va kvadrat yig‘indi",
    "q": "x² − 8x + 12 = 0 tenglamaning ildizlari x₁ va x₂ bo‘lsa, x₁² + x₂² ifodaning qiymatini toping.",
    "a": [
      "88",
      "40",
      "64",
      "52"
    ],
    "c": 1,
    "explanation": "Ildizlarni alohida topmasdan Viyet teoremasi orqali simmetrik ifoda x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ shaklida yechiladi.",
    "rationales": [
      "Ishora xatosi: (x₁ + x₂)² − 2x₁x₂ o‘rniga + 2x₁x₂ qo‘shib yuborilgan.",
      "Viyet teoremasiga ko‘ra x₁ + x₂ = 8 va x₁x₂ = 12. Demak, x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 8² − 2·12 = 40.",
      "Mantiqiy xato: (x₁ + x₂)² ni x₁² + x₂² ga teng deb hisoblab, 2x₁x₂ had e’tiborsiz qoldirilgan.",
      "Koeffitsiyent xatosi: qisqa ko‘paytirish formulasidagi 2 ko‘paytuvchisi tushib qolgan (8² − 12)."
    ],
    "source": "bank"
  },
  {
    "id": "math-pct-2",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Ketma-ket foiz o‘zgarishi",
    "q": "Ombor zaxirasi dastlab 400 tonna edi. Avval u 25% ga oshirildi, so‘ng yangi hajmdan 30% kamaytirildi. Yakuniy zaxira necha tonna bo‘ladi?",
    "a": [
      "380 t",
      "350 t",
      "500 t",
      "390 t"
    ],
    "c": 1,
    "explanation": "Ketma-ket foiz o‘zgarishlari qo‘shilmaydi, balki ko‘paytiriladi: B × (1 + 25/100) × (1 − 30/100).",
    "rationales": [
      "Chiziqli foiz xatosi: ikkinchi foiz yangi bazaga emas, dastlabki bazaga nisbatan (+25% − 30% = −5%) qo‘llangan.",
      "25% oshgach 500 t bo‘ladi; shundan 30% kamaysa 500 × 0,7 = 350 t qoladi.",
      "Tugallanmagan amal: faqat birinchi bosqich (+25%) hisoblanib, ikkinchi shart bajarilmagan.",
      "Tartib va ishora almashuvi: avval 25% kamaytirilib, so‘ng 30% oshirish tarzida teskari hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-comb-3",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Kombinatorika: to‘ldiruvchi to‘plam usuli",
    "q": "5 nafar magistr va 4 nafar bakalavrdan iborat tarkibdan kamida 1 nafar magistr qatnashadigan 3 kishilik tadqiqot guruhini necha xil usulda tuzish mumkin?",
    "a": [
      "30",
      "4",
      "80",
      "140"
    ],
    "c": 2,
    "explanation": "“Kamida bitta” sharti doimo umumiy kombinatsiyalardan teskari holatni (birorta ham magistr yo‘q) ayirish orqali xatosiz topiladi.",
    "rationales": [
      "Shartni toraytirish: “kamida 1 nafar” o‘rniga “aynan 1 nafar” magistrli guruhlar soni hisoblangan.",
      "Teskari hodisa xatosi: magistrlar umuman qatnashmaydigan guruhlar soni topilgan.",
      "Jami C(9, 3) = 84 usuldan magistrsiz C(4, 3) = 4 usul ayriladi: 84 − 4 = 80.",
      "Takroriy sanash xatosi: 1 magistrni tanlab qolganlarini umumiy guruhdan olish (C(5,1)·C(8,2)) ko‘p magistrli guruhlarni bir necha bor sanab yuboradi."
    ],
    "source": "bank"
  },
  {
    "id": "math-log-6",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Logarifm xossalari",
    "q": "log_3(27) + log_3(9) − log_3(3) ifodaning qiymatini hisoblang.",
    "a": [
      "4",
      "5",
      "81",
      "6"
    ],
    "c": 0,
    "explanation": "Bir xil asosli logarifmlar yig‘indisi ko‘paytmaga, ayirmasi esa jamoaga teng.",
    "rationales": [
      "log_3(27·9/3) = log_3(3^(3+2−1)) = 4.",
      "Xossa buzilishi: logarifmlar yig‘indisida darajalar qo‘shilishi o‘rniga ko‘paytirilgan (3×2 − 1).",
      "Tugallanmagan yechim: (27·9)/3 = 81 argumenti topilgan, ammo 3 asosli logarifm olinmagan.",
      "Ishora xatosi: ayiriladigan logarifm (bo‘lish) ham qo‘shib yuborilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-ap-7",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Arifmetik progressiya yig‘indisi",
    "q": "O‘quv markazida birinchi kuni 8 ta, har keyingi kuni avvalgisidan 4 ta ko‘p masala yechildi. 9 kun davomida jami nechta masala yechiladi?",
    "a": [
      "216",
      "40",
      "432",
      "234"
    ],
    "c": 0,
    "explanation": "Arifmetik progressiyada avval oxirgi had aₙ = a₁ + (n−1)d, so‘ng Sₙ = (a₁ + aₙ)·n / 2 topiladi.",
    "rationales": [
      "a_9 = 8 + (9−1)·4 = 40. Yig‘indi S_9 = (8 + 40)·9/2 = 216.",
      "Shartni noto‘g‘ri talqin qilish: barcha 9 kunlik yig‘indi S_9 o‘rniga faqat oxirgi 9-kungi miqdor a_9 topilgan.",
      "Formula xatosi: (a₁ + aₙ)·n ko‘paytmasini 2 ga bo‘lish unutilgan.",
      "Chegara xatosi (off-by-one): n-had formulasi a₁ + (n−1)d o‘rniga a₁ + nd deb olingan."
    ],
    "source": "bank"
  },
  {
    "id": "math-work-8",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Birgalikdagi ish unumdorligi",
    "q": "1-muhandis guruhi xandaqni yolg‘iz 15 soatda, 2-guruh esa 30 soatda tayyorlaydi. Avval 1-guruh yolg‘iz 6 soat ishladi, so‘ng 2-guruh qo‘shildi. Qolgan ishni ikkala guruh birgalikda necha soatda tugatadi?",
    "a": [
      "10 soat",
      "22,5 soat",
      "6 soat",
      "12 soat"
    ],
    "c": 2,
    "explanation": "Ish masalalarida vaqtlar emas, unumdorliklar (1/t₁ + 1/t₂) qo‘shiladi va avval bajarilgan ulush chegirib tashlanadi.",
    "rationales": [
      "Birinchi bosqichni unutish: 1-guruhning 6 soatlik yakka ishi ayirilmasdan, butun ish ikki guruhga bo‘lingan.",
      "Arifmetik o‘rta xatosi: ish unumdorliklari (1/t) qo‘shilishi o‘rniga vaqtlarning o‘rtachasi olingan.",
      "6 soatda 6/15 ish bajariladi. Qoldiq: 1 − 6/15 = 9/15. Birgalikdagi tezlik: 1/15 + 1/30. Qolgan vaqt = 6 soat.",
      "Savol shartidan chetlanish: faqat qolgan qism vaqti o‘rniga umumiy vaqt (birgalikda + 6 soat) hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-tri-9",
    "cat": "math",
    "difficulty": "professor",
    "principle": "To‘g‘ri burchakli uchburchak balandligi",
    "q": "Katetlari 9 sm va 12 sm bo‘lgan to‘g‘ri burchakli uchburchakning gipotenuzasiga tushirilgan balandligi necha sm?",
    "a": [
      "72/5 sm",
      "54 sm",
      "36/5 sm",
      "7/5 sm"
    ],
    "c": 2,
    "explanation": "To‘g‘ri burchakli uchburchakda gipotenuzaga tushirilgan balandlik ikki xil yuza ifodasini tenglashtirish (a·b = c·h) orqali topiladi.",
    "rationales": [
      "Koeffitsiyent xatosi: S = c·h/2 = a·b/2 tenglikda ikkala tomondan 2 qisqartirilmasdan ortiqcha 2 ga ko‘paytirilgan.",
      "Kattalik almashuvi: balandlik o‘rniga uchburchak yuzi (a·b/2 = 54) topib qo‘yilgan.",
      "Pifagor teoremasiga ko‘ra gipotenuza c = √(9² + 12²) = 15 sm. Yuza usulidan: h = (a·b)/c = (9·12)/15 = 36/5 sm.",
      "Formula xatosi: katetlar ko‘paytmasi (a·b) o‘rniga yig‘indisi (a + b) gipotenuzaga bo‘lingan."
    ],
    "source": "bank"
  },
  {
    "id": "math-sys-10",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Chiziqli tenglamalar sistemasi",
    "q": "Avtoparkda jami 25 ta 6 g‘ildirakli yuk mashinasi va 4 g‘ildirakli yengil mashina bor. Barcha mashinalarning g‘ildiraklari jami 128 ta bo‘lsa, nechta 6 g‘ildirakli yuk mashinasi mavjud?",
    "a": [
      "11 ta",
      "13 ta",
      "14 ta",
      "32 ta"
    ],
    "c": 2,
    "explanation": "Ikki noma’lumli shartlarda bir o‘zgaruvchini yo‘qotish (masalan, hammasini 4 g‘ildirakli deb faraz qilib ortiqcha g‘ildiraklarni 2 ga bo‘lish) aniq yechim beradi.",
    "rationales": [
      "O‘zgaruvchilarni adashtirish: 6 g‘ildirakli mashinalar (x) o‘rniga 4 g‘ildirakli mashinalar soni (y = 11) ko‘rsatilgan.",
      "Taxminiy teng bo‘lish: tizimli tenglama tuzmay, umumiy son teng ikkiga bo‘lingan.",
      "x + y = 25 va 6x + 4y = 128. Bundan 2x = 128 − 4·25 = 28, ya’ni x = 14 ta.",
      "Shartni soddalashtirish: g‘ildiraklar yig‘indisi faqat 4 ga bo‘linib, ikkinchi turdagi mashinalar farqi hisobga olinmagan."
    ],
    "source": "bank"
  },
  {
    "id": "math-prob-11",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Mustaqil hodisalar ehtimoli (kamida bitta tegish)",
    "q": "Ikki mustaqil raqamli test sensorining bir martalik tekshiruvda signalni aniq ushlash ehtimolliklari mos ravishda 0,7 va 0,6 ga teng. Ikkala sensor birgalikda bir marta ishlaganda KAMIDA BITTA signal muvaffaqiyatli ushlanish ehtimoli necha foiz?",
    "a": [
      "88%",
      "12%",
      "65%",
      "42%"
    ],
    "c": 0,
    "explanation": "Mustaqil hodisalarda “kamida bittasi sodir bo‘lishi” ehtimoli P = 1 − (1 − p₁)(1 − p₂) formulasi bilan topiladi.",
    "rationales": [
      "Teskari hodisa (ikkalasi ham tegmasligi): (1 − 0,7)·(1 − 0,6) = 0,3·0,4 = 12%. Demak kamida bittasi tegishi = 100% − 12% = 88%.",
      "Teskari hodisaning o‘zini qoldirish: ikkala sensorning ham signalni o‘tkazib yuborish ehtimoli olingan.",
      "O‘rtacha qiymat xatosi: ehtimolliklar mustaqillik qoidasi o‘rniga oddiy arifmetik o‘rta bilan o‘lchangan.",
      "Savol almashuvi: “kamida bittasi” o‘rniga “ikkalasi ham bir vaqtda tegishi” (0,7·0,6) hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-coord-13",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Koordinata tekisligida Evklid masofasi",
    "q": "Geodezik koordinata to‘rida kuzatuv stansiyasi A(3; 4) nuqtada, meteorologik datchik esa B(11; 19) nuqtada joylashgan (1 birlik = 1 km). Ikkala nuqta orasidagi to‘g‘ri chiziqli masofani toping.",
    "a": [
      "23 km",
      "7 km",
      "289 km",
      "17 km"
    ],
    "c": 3,
    "explanation": "Ikki nuqta orasidagi to‘g‘ri masofa Pifagor teoremasi bilan d = √((x₂−x₁)² + (y₂−y₁)²) ko‘rinishida topiladi.",
    "rationales": [
      "Manxetten metrikasi xatosi: to‘g‘ri chiziq (Pifagor) o‘rniga o‘qlar bo‘ylab farqlar (Δx + Δy) qo‘shilgan.",
      "Koordinata farqi xatosi: |Δy − Δx| olinib, vektor qo‘shilishi noto‘g‘ri talqin qilingan.",
      "Tugallanmagan amal: Δx² + Δy² yig‘indisidan kvadrat ildiz chiqarish unutilgan.",
      "Δx = 11 − 3 = 8, Δy = 19 − 4 = 15. Masofa d = √(8² + 15²) = √289 = 17 km."
    ],
    "source": "bank"
  },
  {
    "id": "math-vieta-15",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Viyet teoremasi va kvadrat yig‘indi",
    "q": "x² − 13x + 42 = 0 tenglamaning ildizlari x₁ va x₂ bo‘lsa, x₁² + x₂² ifodaning qiymatini toping.",
    "a": [
      "253",
      "169",
      "127",
      "85"
    ],
    "c": 3,
    "explanation": "Ildizlarni alohida topmasdan Viyet teoremasi orqali simmetrik ifoda x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ shaklida yechiladi.",
    "rationales": [
      "Ishora xatosi: (x₁ + x₂)² − 2x₁x₂ o‘rniga + 2x₁x₂ qo‘shib yuborilgan.",
      "Mantiqiy xato: (x₁ + x₂)² ni x₁² + x₂² ga teng deb hisoblab, 2x₁x₂ had e’tiborsiz qoldirilgan.",
      "Koeffitsiyent xatosi: qisqa ko‘paytirish formulasidagi 2 ko‘paytuvchisi tushib qolgan (13² − 42).",
      "Viyet teoremasiga ko‘ra x₁ + x₂ = 13 va x₁x₂ = 42. Demak, x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 13² − 2·42 = 85."
    ],
    "source": "bank"
  },
  {
    "id": "math-pct-16",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Ketma-ket foiz o‘zgarishi",
    "q": "Ombor zaxirasi dastlab 200 tonna edi. Avval u 25% ga oshirildi, so‘ng yangi hajmdan 20% kamaytirildi. Yakuniy zaxira necha tonna bo‘ladi?",
    "a": [
      "250 t",
      "200 t",
      "210 t",
      "180 t"
    ],
    "c": 1,
    "explanation": "Ketma-ket foiz o‘zgarishlari qo‘shilmaydi, balki ko‘paytiriladi: B × (1 + 25/100) × (1 − 20/100).",
    "rationales": [
      "Tugallanmagan amal: faqat birinchi bosqich (+25%) hisoblanib, ikkinchi shart bajarilmagan.",
      "25% oshgach 250 t bo‘ladi; shundan 20% kamaysa 250 × 0.8 = 200 t qoladi.",
      "Chiziqli foiz xatosi: ikkinchi foiz yangi bazaga emas, dastlabki bazaga nisbatan (+25% − 20% = +5%) qo‘llangan.",
      "Tartib va ishora almashuvi: oshirish va kamaytirish foizlari teskari yo‘nalishda hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-rel-18",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Nisbiy tezlik va quvib yetish dinamikasi",
    "q": "1-kolonna 40 km/soat tezlikda yo‘lga chiqdi. Oradan 2 soat o‘tgach, 2-kolonna xuddi shu yo‘nalishda 60 km/soat tezlik bilan ortidan chiqdi. 2-kolonna necha soatdan keyin 1-kolonnani quvib yetadi?",
    "a": [
      "6 soat",
      "0,8 soat",
      "240 soat",
      "4 soat"
    ],
    "c": 3,
    "explanation": "Bir yo‘nalishda quvib yetishda nisbiy tezlik v₂ − v₁ ga teng; dastlabki masofa esa birinchi harakatlanuvchining t₀ vaqtdagi yo‘li (v₁·t₀) bilan aniqlanadi.",
    "rationales": [
      "Sanoq boshi xatosi: 2-kolonna chiqqandan keyingi vaqtga 1-kolonnaning oldindagi 2 soati ham qo‘shib yuborilgan.",
      "Yo‘nalish xatosi: bir tomonga harakatda tezliklar ayirilishi o‘rniga qarama-qarshi harakatdagidek qo‘shilgan (40 + 60).",
      "Kattalik almashuvi: quvib yetish vaqti o‘rniga uchrashish nuqtasigacha bosilgan masofa qiymati olingan.",
      "Boshlang‘ich masofa S = 40 × 2 = 80 km. Nisbiy tezlik Δv = 60 − 40 = 20 km/soat. Vaqt t = 80 / 20 = 4 soat."
    ],
    "source": "bank"
  },
  {
    "id": "math-log-20",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Logarifm xossalari",
    "q": "log_3(27) + log_3(3) − log_3(3) ifodaning qiymatini hisoblang.",
    "a": [
      "5",
      "3",
      "27",
      "2"
    ],
    "c": 1,
    "explanation": "Bir xil asosli logarifmlar yig‘indisi ko‘paytmaga, ayirmasi esa jamoaga teng.",
    "rationales": [
      "Ishora xatosi: ayiriladigan logarifm (bo‘lish) ham qo‘shib yuborilgan.",
      "log_3(27·3/3) = log_3(3^(3+1−1)) = 3.",
      "Tugallanmagan yechim: (27·3)/3 = 27 argumenti topilgan, ammo 3 asosli logarifm olinmagan.",
      "Xossa buzilishi: logarifmlar yig‘indisida darajalar qo‘shilishi o‘rniga ko‘paytirilgan (3×1 − 1)."
    ],
    "source": "bank"
  },
  {
    "id": "math-ap-21",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Arifmetik progressiya yig‘indisi",
    "q": "O‘quv markazida birinchi kuni 12 ta, har keyingi kuni avvalgisidan 4 ta ko‘p masala yechildi. 15 kun davomida jami nechta masala yechiladi?",
    "a": [
      "1 200",
      "68",
      "630",
      "600"
    ],
    "c": 3,
    "explanation": "Arifmetik progressiyada avval oxirgi had aₙ = a₁ + (n−1)d, so‘ng Sₙ = (a₁ + aₙ)·n / 2 topiladi.",
    "rationales": [
      "Formula xatosi: (a₁ + aₙ)·n ko‘paytmasini 2 ga bo‘lish unutilgan.",
      "Shartni noto‘g‘ri talqin qilish: barcha 15 kunlik yig‘indi S_15 o‘rniga faqat oxirgi 15-kungi miqdor a_15 topilgan.",
      "Chegara xatosi (off-by-one): n-had formulasi a₁ + (n−1)d o‘rniga a₁ + nd deb olingan.",
      "a_15 = 12 + (15−1)·4 = 68. Yig‘indi S_15 = (12 + 68)·15/2 = 600."
    ],
    "source": "bank"
  },
  {
    "id": "math-work-22",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Birgalikdagi ish unumdorligi",
    "q": "1-muhandis guruhi xandaqni yolg‘iz 9 soatda, 2-guruh esa 18 soatda tayyorlaydi. Avval 1-guruh yolg‘iz 3 soat ishladi, so‘ng 2-guruh qo‘shildi. Qolgan ishni ikkala guruh birgalikda necha soatda tugatadi?",
    "a": [
      "4 soat",
      "6 soat",
      "7 soat",
      "13,5 soat"
    ],
    "c": 0,
    "explanation": "Ish masalalarida vaqtlar emas, unumdorliklar (1/t₁ + 1/t₂) qo‘shiladi va avval bajarilgan ulush chegirib tashlanadi.",
    "rationales": [
      "3 soatda 3/9 ish bajariladi. Qoldiq: 1 − 3/9 = 6/9. Birgalikdagi tezlik: 1/9 + 1/18. Qolgan vaqt = 4 soat.",
      "Birinchi bosqichni unutish: 1-guruhning 3 soatlik yakka ishi ayirilmasdan, butun ish ikki guruhga bo‘lingan.",
      "Savol shartidan chetlanish: faqat qolgan qism vaqti o‘rniga umumiy vaqt (birgalikda + 3 soat) hisoblangan.",
      "Arifmetik o‘rta xatosi: ish unumdorliklari (1/t) qo‘shilishi o‘rniga vaqtlarning o‘rtachasi olingan."
    ],
    "source": "bank"
  },
  {
    "id": "math-tri-23",
    "cat": "math",
    "difficulty": "professor",
    "principle": "To‘g‘ri burchakli uchburchak balandligi",
    "q": "Katetlari 10 sm va 24 sm bo‘lgan to‘g‘ri burchakli uchburchakning gipotenuzasiga tushirilgan balandligi necha sm?",
    "a": [
      "120/13 sm",
      "240/13 sm",
      "120 sm",
      "17/13 sm"
    ],
    "c": 0,
    "explanation": "To‘g‘ri burchakli uchburchakda gipotenuzaga tushirilgan balandlik ikki xil yuza ifodasini tenglashtirish (a·b = c·h) orqali topiladi.",
    "rationales": [
      "Pifagor teoremasiga ko‘ra gipotenuza c = √(10² + 24²) = 26 sm. Yuza usulidan: h = (a·b)/c = (10·24)/26 = 120/13 sm.",
      "Koeffitsiyent xatosi: S = c·h/2 = a·b/2 tenglikda ikkala tomondan 2 qisqartirilmasdan ortiqcha 2 ga ko‘paytirilgan.",
      "Kattalik almashuvi: balandlik o‘rniga uchburchak yuzi (a·b/2 = 120) topib qo‘yilgan.",
      "Formula xatosi: katetlar ko‘paytmasi (a·b) o‘rniga yig‘indisi (a + b) gipotenuzaga bo‘lingan."
    ],
    "source": "bank"
  },
  {
    "id": "math-sys-24",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Chiziqli tenglamalar sistemasi",
    "q": "Avtoparkda jami 30 ta 6 g‘ildirakli yuk mashinasi va 4 g‘ildirakli yengil mashina bor. Barcha mashinalarning g‘ildiraklari jami 152 ta bo‘lsa, nechta 6 g‘ildirakli yuk mashinasi mavjud?",
    "a": [
      "16 ta",
      "14 ta",
      "15 ta",
      "38 ta"
    ],
    "c": 0,
    "explanation": "Ikki noma’lumli shartlarda bir o‘zgaruvchini yo‘qotish (masalan, hammasini 4 g‘ildirakli deb faraz qilib ortiqcha g‘ildiraklarni 2 ga bo‘lish) aniq yechim beradi.",
    "rationales": [
      "x + y = 30 va 6x + 4y = 152. Bundan 2x = 152 − 4·30 = 32, ya’ni x = 16 ta.",
      "O‘zgaruvchilarni adashtirish: 6 g‘ildirakli mashinalar (x) o‘rniga 4 g‘ildirakli mashinalar soni (y = 14) ko‘rsatilgan.",
      "Taxminiy teng bo‘lish: tizimli tenglama tuzmay, umumiy son teng ikkiga bo‘lingan.",
      "Shartni soddalashtirish: g‘ildiraklar yig‘indisi faqat 4 ga bo‘linib, ikkinchi turdagi mashinalar farqi hisobga olinmagan."
    ],
    "source": "bank"
  },
  {
    "id": "math-prob-25",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Mustaqil hodisalar ehtimoli (kamida bitta tegish)",
    "q": "Ikki mustaqil raqamli test sensorining bir martalik tekshiruvda signalni aniq ushlash ehtimolliklari mos ravishda 0,7 va 0,7 ga teng. Ikkala sensor birgalikda bir marta ishlaganda KAMIDA BITTA signal muvaffaqiyatli ushlanish ehtimoli necha foiz?",
    "a": [
      "49%",
      "9%",
      "70%",
      "91%"
    ],
    "c": 3,
    "explanation": "Mustaqil hodisalarda “kamida bittasi sodir bo‘lishi” ehtimoli P = 1 − (1 − p₁)(1 − p₂) formulasi bilan topiladi.",
    "rationales": [
      "Savol almashuvi: “kamida bittasi” o‘rniga “ikkalasi ham bir vaqtda tegishi” (0,7·0,7) hisoblangan.",
      "Teskari hodisaning o‘zini qoldirish: ikkala sensorning ham signalni o‘tkazib yuborish ehtimoli olingan.",
      "O‘rtacha qiymat xatosi: ehtimolliklar mustaqillik qoidasi o‘rniga oddiy arifmetik o‘rta bilan o‘lchangan.",
      "Teskari hodisa (ikkalasi ham tegmasligi): (1 − 0,7)·(1 − 0,7) = 0,3·0,3 = 9%. Demak kamida bittasi tegishi = 100% − 9% = 91%."
    ],
    "source": "bank"
  },
  {
    "id": "math-coord-27",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Koordinata tekisligida Evklid masofasi",
    "q": "Geodezik koordinata to‘rida kuzatuv stansiyasi A(5; 1) nuqtada, meteorologik datchik esa B(8; 5) nuqtada joylashgan (1 birlik = 1 km). Ikkala nuqta orasidagi to‘g‘ri chiziqli masofani toping.",
    "a": [
      "5 km",
      "25 km",
      "1 km",
      "7 km"
    ],
    "c": 0,
    "explanation": "Ikki nuqta orasidagi to‘g‘ri masofa Pifagor teoremasi bilan d = √((x₂−x₁)² + (y₂−y₁)²) ko‘rinishida topiladi.",
    "rationales": [
      "Δx = 8 − 5 = 3, Δy = 5 − 1 = 4. Masofa d = √(3² + 4²) = √25 = 5 km.",
      "Tugallanmagan amal: Δx² + Δy² yig‘indisidan kvadrat ildiz chiqarish unutilgan.",
      "Koordinata farqi xatosi: |Δy − Δx| olinib, vektor qo‘shilishi noto‘g‘ri talqin qilingan.",
      "Manxetten metrikasi xatosi: to‘g‘ri chiziq (Pifagor) o‘rniga o‘qlar bo‘ylab farqlar (Δx + Δy) qo‘shilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-ineq-28",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Kvadrat tengsizlikning butun yechimlari soni",
    "q": "x² − 16 ≤ 0 kvadrat tengsizlikni qanoatlantiradigan barcha butun sonlar nechta?",
    "a": [
      "7 ta",
      "9 ta",
      "5 ta",
      "8 ta"
    ],
    "c": 1,
    "explanation": "[a; b] yopiq oraliqdagi butun sonlar sonini topishda har ikkala chegara kirgani uchun b − a + 1 formulasi qo‘llanadi.",
    "rationales": [
      "Chegara sharti xatosi: “≤ 0” o‘rniga qat’iy “< 0” deb qarab, chegara ildizlari (-4 va 4) tashlab yuborilgan.",
      "Tenglama ildizlari x₁ = -4 va x₂ = 4. Nostrogo tengsizlik (≤ 0) bo‘lgani uchun yechim [-4; 4] kesma bo‘lib, 4 − (-4) + 1 = 9 ta butun sonni o‘z ichiga oladi.",
      "Manfiy qismni yo‘qotish: faqat noldan katta-teng ([0; 4]) butun yechimlar sanalgan.",
      "Sanoq xatosi (off-by-one): [a; b] kesmadagi butun sonlar soni (b − a + 1) o‘rniga (b − a) hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-vieta-29",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Viyet teoremasi va kvadrat yig‘indi",
    "q": "x² − 10x + 21 = 0 tenglamaning ildizlari x₁ va x₂ bo‘lsa, x₁² + x₂² ifodaning qiymatini toping.",
    "a": [
      "79",
      "142",
      "58",
      "100"
    ],
    "c": 2,
    "explanation": "Ildizlarni alohida topmasdan Viyet teoremasi orqali simmetrik ifoda x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ shaklida yechiladi.",
    "rationales": [
      "Koeffitsiyent xatosi: qisqa ko‘paytirish formulasidagi 2 ko‘paytuvchisi tushib qolgan (10² − 21).",
      "Ishora xatosi: (x₁ + x₂)² − 2x₁x₂ o‘rniga + 2x₁x₂ qo‘shib yuborilgan.",
      "Viyet teoremasiga ko‘ra x₁ + x₂ = 10 va x₁x₂ = 21. Demak, x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 10² − 2·21 = 58.",
      "Mantiqiy xato: (x₁ + x₂)² ni x₁² + x₂² ga teng deb hisoblab, 2x₁x₂ had e’tiborsiz qoldirilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-pct-30",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Ketma-ket foiz o‘zgarishi",
    "q": "Ombor zaxirasi dastlab 1 000 tonna edi. Avval u 40% ga oshirildi, so‘ng yangi hajmdan 20% kamaytirildi. Yakuniy zaxira necha tonna bo‘ladi?",
    "a": [
      "1 400 t",
      "720 t",
      "1 120 t",
      "1 200 t"
    ],
    "c": 2,
    "explanation": "Ketma-ket foiz o‘zgarishlari qo‘shilmaydi, balki ko‘paytiriladi: B × (1 + 40/100) × (1 − 20/100).",
    "rationales": [
      "Tugallanmagan amal: faqat birinchi bosqich (+40%) hisoblanib, ikkinchi shart bajarilmagan.",
      "Tartib va ishora almashuvi: oshirish va kamaytirish foizlari teskari yo‘nalishda hisoblangan.",
      "40% oshgach 1 400 t bo‘ladi; shundan 20% kamaysa 1 400 × 0.8 = 1 120 t qoladi.",
      "Chiziqli foiz xatosi: ikkinchi foiz yangi bazaga emas, dastlabki bazaga nisbatan (+40% − 20% = +20%) qo‘llangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-comb-31",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Kombinatorika: to‘ldiruvchi to‘plam usuli",
    "q": "3 nafar magistr va 6 nafar bakalavrdan iborat tarkibdan kamida 1 nafar magistr qatnashadigan 3 kishilik tadqiqot guruhini necha xil usulda tuzish mumkin?",
    "a": [
      "20",
      "84",
      "64",
      "45"
    ],
    "c": 2,
    "explanation": "“Kamida bitta” sharti doimo umumiy kombinatsiyalardan teskari holatni (birorta ham magistr yo‘q) ayirish orqali xatosiz topiladi.",
    "rationales": [
      "Teskari hodisa xatosi: magistrlar umuman qatnashmaydigan guruhlar soni topilgan.",
      "Takroriy sanash xatosi: 1 magistrni tanlab qolganlarini umumiy guruhdan olish (C(3,1)·C(8,2)) ko‘p magistrli guruhlarni bir necha bor sanab yuboradi.",
      "Jami C(9, 3) = 84 usuldan magistrsiz C(6, 3) = 20 usul ayriladi: 84 − 20 = 64.",
      "Shartni toraytirish: “kamida 1 nafar” o‘rniga “aynan 1 nafar” magistrli guruhlar soni hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-log-34",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Logarifm xossalari",
    "q": "log_2(16) + log_2(8) − log_2(2) ifodaning qiymatini hisoblang.",
    "a": [
      "8",
      "6",
      "11",
      "64"
    ],
    "c": 1,
    "explanation": "Bir xil asosli logarifmlar yig‘indisi ko‘paytmaga, ayirmasi esa jamoaga teng.",
    "rationales": [
      "Ishora xatosi: ayiriladigan logarifm (bo‘lish) ham qo‘shib yuborilgan.",
      "log_2(16·8/2) = log_2(2^(4+3−1)) = 6.",
      "Xossa buzilishi: logarifmlar yig‘indisida darajalar qo‘shilishi o‘rniga ko‘paytirilgan (4×3 − 1).",
      "Tugallanmagan yechim: (16·8)/2 = 64 argumenti topilgan, ammo 2 asosli logarifm olinmagan."
    ],
    "source": "bank"
  },
  {
    "id": "math-ap-35",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Arifmetik progressiya yig‘indisi",
    "q": "O‘quv markazida birinchi kuni 10 ta, har keyingi kuni avvalgisidan 4 ta ko‘p masala yechildi. 11 kun davomida jami nechta masala yechiladi?",
    "a": [
      "660",
      "50",
      "352",
      "330"
    ],
    "c": 3,
    "explanation": "Arifmetik progressiyada avval oxirgi had aₙ = a₁ + (n−1)d, so‘ng Sₙ = (a₁ + aₙ)·n / 2 topiladi.",
    "rationales": [
      "Formula xatosi: (a₁ + aₙ)·n ko‘paytmasini 2 ga bo‘lish unutilgan.",
      "Shartni noto‘g‘ri talqin qilish: barcha 11 kunlik yig‘indi S_11 o‘rniga faqat oxirgi 11-kungi miqdor a_11 topilgan.",
      "Chegara xatosi (off-by-one): n-had formulasi a₁ + (n−1)d o‘rniga a₁ + nd deb olingan.",
      "a_11 = 10 + (11−1)·4 = 50. Yig‘indi S_11 = (10 + 50)·11/2 = 330."
    ],
    "source": "bank"
  },
  {
    "id": "math-sys-38",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Chiziqli tenglamalar sistemasi",
    "q": "Avtoparkda jami 16 ta 6 g‘ildirakli yuk mashinasi va 4 g‘ildirakli yengil mashina bor. Barcha mashinalarning g‘ildiraklari jami 84 ta bo‘lsa, nechta 6 g‘ildirakli yuk mashinasi mavjud?",
    "a": [
      "8 ta",
      "10 ta",
      "21 ta",
      "6 ta"
    ],
    "c": 1,
    "explanation": "Ikki noma’lumli shartlarda bir o‘zgaruvchini yo‘qotish (masalan, hammasini 4 g‘ildirakli deb faraz qilib ortiqcha g‘ildiraklarni 2 ga bo‘lish) aniq yechim beradi.",
    "rationales": [
      "Taxminiy teng bo‘lish: tizimli tenglama tuzmay, umumiy son teng ikkiga bo‘lingan.",
      "x + y = 16 va 6x + 4y = 84. Bundan 2x = 84 − 4·16 = 20, ya’ni x = 10 ta.",
      "Shartni soddalashtirish: g‘ildiraklar yig‘indisi faqat 4 ga bo‘linib, ikkinchi turdagi mashinalar farqi hisobga olinmagan.",
      "O‘zgaruvchilarni adashtirish: 6 g‘ildirakli mashinalar (x) o‘rniga 4 g‘ildirakli mashinalar soni (y = 6) ko‘rsatilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-prob-39",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Mustaqil hodisalar ehtimoli (kamida bitta tegish)",
    "q": "Ikki mustaqil raqamli test sensorining bir martalik tekshiruvda signalni aniq ushlash ehtimolliklari mos ravishda 0,7 va 0,8 ga teng. Ikkala sensor birgalikda bir marta ishlaganda KAMIDA BITTA signal muvaffaqiyatli ushlanish ehtimoli necha foiz?",
    "a": [
      "6%",
      "75%",
      "94%",
      "56%"
    ],
    "c": 2,
    "explanation": "Mustaqil hodisalarda “kamida bittasi sodir bo‘lishi” ehtimoli P = 1 − (1 − p₁)(1 − p₂) formulasi bilan topiladi.",
    "rationales": [
      "Teskari hodisaning o‘zini qoldirish: ikkala sensorning ham signalni o‘tkazib yuborish ehtimoli olingan.",
      "O‘rtacha qiymat xatosi: ehtimolliklar mustaqillik qoidasi o‘rniga oddiy arifmetik o‘rta bilan o‘lchangan.",
      "Teskari hodisa (ikkalasi ham tegmasligi): (1 − 0,7)·(1 − 0,8) = 0,3·0,2 = 6%. Demak kamida bittasi tegishi = 100% − 6% = 94%.",
      "Savol almashuvi: “kamida bittasi” o‘rniga “ikkalasi ham bir vaqtda tegishi” (0,7·0,8) hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-coord-41",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Koordinata tekisligida Evklid masofasi",
    "q": "Geodezik koordinata to‘rida kuzatuv stansiyasi A(1; 4) nuqtada, meteorologik datchik esa B(10; 16) nuqtada joylashgan (1 birlik = 1 km). Ikkala nuqta orasidagi to‘g‘ri chiziqli masofani toping.",
    "a": [
      "15 km",
      "225 km",
      "21 km",
      "3 km"
    ],
    "c": 0,
    "explanation": "Ikki nuqta orasidagi to‘g‘ri masofa Pifagor teoremasi bilan d = √((x₂−x₁)² + (y₂−y₁)²) ko‘rinishida topiladi.",
    "rationales": [
      "Δx = 10 − 1 = 9, Δy = 16 − 4 = 12. Masofa d = √(9² + 12²) = √225 = 15 km.",
      "Tugallanmagan amal: Δx² + Δy² yig‘indisidan kvadrat ildiz chiqarish unutilgan.",
      "Manxetten metrikasi xatosi: to‘g‘ri chiziq (Pifagor) o‘rniga o‘qlar bo‘ylab farqlar (Δx + Δy) qo‘shilgan.",
      "Koordinata farqi xatosi: |Δy − Δx| olinib, vektor qo‘shilishi noto‘g‘ri talqin qilingan."
    ],
    "source": "bank"
  },
  {
    "id": "math-vieta-43",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Viyet teoremasi va kvadrat yig‘indi",
    "q": "x² − 15x + 50 = 0 tenglamaning ildizlari x₁ va x₂ bo‘lsa, x₁² + x₂² ifodaning qiymatini toping.",
    "a": [
      "225",
      "325",
      "175",
      "125"
    ],
    "c": 3,
    "explanation": "Ildizlarni alohida topmasdan Viyet teoremasi orqali simmetrik ifoda x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ shaklida yechiladi.",
    "rationales": [
      "Mantiqiy xato: (x₁ + x₂)² ni x₁² + x₂² ga teng deb hisoblab, 2x₁x₂ had e’tiborsiz qoldirilgan.",
      "Ishora xatosi: (x₁ + x₂)² − 2x₁x₂ o‘rniga + 2x₁x₂ qo‘shib yuborilgan.",
      "Koeffitsiyent xatosi: qisqa ko‘paytirish formulasidagi 2 ko‘paytuvchisi tushib qolgan (15² − 50).",
      "Viyet teoremasiga ko‘ra x₁ + x₂ = 15 va x₁x₂ = 50. Demak, x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 15² − 2·50 = 125."
    ],
    "source": "bank"
  },
  {
    "id": "math-pct-44",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Ketma-ket foiz o‘zgarishi",
    "q": "Ombor zaxirasi dastlab 400 tonna edi. Avval u 20% ga oshirildi, so‘ng yangi hajmdan 30% kamaytirildi. Yakuniy zaxira necha tonna bo‘ladi?",
    "a": [
      "336 t",
      "360 t",
      "480 t",
      "416 t"
    ],
    "c": 0,
    "explanation": "Ketma-ket foiz o‘zgarishlari qo‘shilmaydi, balki ko‘paytiriladi: B × (1 + 20/100) × (1 − 30/100).",
    "rationales": [
      "20% oshgach 480 t bo‘ladi; shundan 30% kamaysa 480 × 0.7 = 336 t qoladi.",
      "Chiziqli foiz xatosi: ikkinchi foiz yangi bazaga emas, dastlabki bazaga nisbatan (+20% − 30% = +-10%) qo‘llangan.",
      "Tugallanmagan amal: faqat birinchi bosqich (+20%) hisoblanib, ikkinchi shart bajarilmagan.",
      "Tartib va ishora almashuvi: oshirish va kamaytirish foizlari teskari yo‘nalishda hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-comb-45",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Kombinatorika: to‘ldiruvchi to‘plam usuli",
    "q": "3 nafar magistr va 5 nafar bakalavrdan iborat tarkibdan kamida 1 nafar magistr qatnashadigan 3 kishilik tadqiqot guruhini necha xil usulda tuzish mumkin?",
    "a": [
      "10",
      "46",
      "30",
      "63"
    ],
    "c": 1,
    "explanation": "“Kamida bitta” sharti doimo umumiy kombinatsiyalardan teskari holatni (birorta ham magistr yo‘q) ayirish orqali xatosiz topiladi.",
    "rationales": [
      "Teskari hodisa xatosi: magistrlar umuman qatnashmaydigan guruhlar soni topilgan.",
      "Jami C(8, 3) = 56 usuldan magistrsiz C(5, 3) = 10 usul ayriladi: 56 − 10 = 46.",
      "Shartni toraytirish: “kamida 1 nafar” o‘rniga “aynan 1 nafar” magistrli guruhlar soni hisoblangan.",
      "Takroriy sanash xatosi: 1 magistrni tanlab qolganlarini umumiy guruhdan olish (C(3,1)·C(7,2)) ko‘p magistrli guruhlarni bir necha bor sanab yuboradi."
    ],
    "source": "bank"
  },
  {
    "id": "math-scale-47",
    "cat": "math",
    "difficulty": "professor",
    "principle": "O‘xshashlik va o‘lchov darajasi",
    "q": "To‘g‘ri to‘rtburchak shaklidagi tajriba maydonchasining har bir tomoni 4 marta uzaytirilsa, uning dastlabki 15 ga maydoni necha gektar bo‘ladi?",
    "a": [
      "120 ga",
      "240 ga",
      "31 ga",
      "60 ga"
    ],
    "c": 1,
    "explanation": "Tekislikdagi shaklning barcha chiziqli o‘lchamlari k marta o‘zgarsa, yuzasi k² marta o‘zgaradi.",
    "rationales": [
      "Formula chalkashligi: ikki tomon bo‘yicha k × k o‘rniga 2 × k koeffitsiyent qo‘llangan.",
      "Chiziqli o‘lchamlar 4 marta oshsa, yuzalar nisbati k² = 4² = 16 marta oshadi: 15 × 16 = 240 ga.",
      "Amal turi xatosi: ko‘paytirish (× k²) o‘rniga qo‘shish (+ k²) bajarilgan.",
      "O‘lchov darajasi xatosi: yuzani perimetr kabi chiziqli (k = 4) marta oshadi deb hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-log-48",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Logarifm xossalari",
    "q": "log_2(16) + log_2(4) − log_2(4) ifodaning qiymatini hisoblang.",
    "a": [
      "8",
      "4",
      "16",
      "6"
    ],
    "c": 1,
    "explanation": "Bir xil asosli logarifmlar yig‘indisi ko‘paytmaga, ayirmasi esa jamoaga teng.",
    "rationales": [
      "Ishora xatosi: ayiriladigan logarifm (bo‘lish) ham qo‘shib yuborilgan.",
      "log_2(16·4/4) = log_2(2^(4+2−2)) = 4.",
      "Tugallanmagan yechim: (16·4)/4 = 16 argumenti topilgan, ammo 2 asosli logarifm olinmagan.",
      "Xossa buzilishi: logarifmlar yig‘indisida darajalar qo‘shilishi o‘rniga ko‘paytirilgan (4×2 − 2)."
    ],
    "source": "bank"
  },
  {
    "id": "math-ap-49",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Arifmetik progressiya yig‘indisi",
    "q": "O‘quv markazida birinchi kuni 9 ta, har keyingi kuni avvalgisidan 2 ta ko‘p masala yechildi. 9 kun davomida jami nechta masala yechiladi?",
    "a": [
      "25",
      "162",
      "153",
      "306"
    ],
    "c": 2,
    "explanation": "Arifmetik progressiyada avval oxirgi had aₙ = a₁ + (n−1)d, so‘ng Sₙ = (a₁ + aₙ)·n / 2 topiladi.",
    "rationales": [
      "Shartni noto‘g‘ri talqin qilish: barcha 9 kunlik yig‘indi S_9 o‘rniga faqat oxirgi 9-kungi miqdor a_9 topilgan.",
      "Chegara xatosi (off-by-one): n-had formulasi a₁ + (n−1)d o‘rniga a₁ + nd deb olingan.",
      "a_9 = 9 + (9−1)·2 = 25. Yig‘indi S_9 = (9 + 25)·9/2 = 153.",
      "Formula xatosi: (a₁ + aₙ)·n ko‘paytmasini 2 ga bo‘lish unutilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-work-50",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Birgalikdagi ish unumdorligi",
    "q": "1-muhandis guruhi xandaqni yolg‘iz 12 soatda, 2-guruh esa 24 soatda tayyorlaydi. Avval 1-guruh yolg‘iz 3 soat ishladi, so‘ng 2-guruh qo‘shildi. Qolgan ishni ikkala guruh birgalikda necha soatda tugatadi?",
    "a": [
      "8 soat",
      "18 soat",
      "6 soat",
      "9 soat"
    ],
    "c": 2,
    "explanation": "Ish masalalarida vaqtlar emas, unumdorliklar (1/t₁ + 1/t₂) qo‘shiladi va avval bajarilgan ulush chegirib tashlanadi.",
    "rationales": [
      "Birinchi bosqichni unutish: 1-guruhning 3 soatlik yakka ishi ayirilmasdan, butun ish ikki guruhga bo‘lingan.",
      "Arifmetik o‘rta xatosi: ish unumdorliklari (1/t) qo‘shilishi o‘rniga vaqtlarning o‘rtachasi olingan.",
      "3 soatda 3/12 ish bajariladi. Qoldiq: 1 − 3/12 = 9/12. Birgalikdagi tezlik: 1/12 + 1/24. Qolgan vaqt = 6 soat.",
      "Savol shartidan chetlanish: faqat qolgan qism vaqti o‘rniga umumiy vaqt (birgalikda + 3 soat) hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-tri-51",
    "cat": "math",
    "difficulty": "professor",
    "principle": "To‘g‘ri burchakli uchburchak balandligi",
    "q": "Katetlari 8 sm va 15 sm bo‘lgan to‘g‘ri burchakli uchburchakning gipotenuzasiga tushirilgan balandligi necha sm?",
    "a": [
      "23/17 sm",
      "60 sm",
      "240/17 sm",
      "120/17 sm"
    ],
    "c": 3,
    "explanation": "To‘g‘ri burchakli uchburchakda gipotenuzaga tushirilgan balandlik ikki xil yuza ifodasini tenglashtirish (a·b = c·h) orqali topiladi.",
    "rationales": [
      "Formula xatosi: katetlar ko‘paytmasi (a·b) o‘rniga yig‘indisi (a + b) gipotenuzaga bo‘lingan.",
      "Kattalik almashuvi: balandlik o‘rniga uchburchak yuzi (a·b/2 = 60) topib qo‘yilgan.",
      "Koeffitsiyent xatosi: S = c·h/2 = a·b/2 tenglikda ikkala tomondan 2 qisqartirilmasdan ortiqcha 2 ga ko‘paytirilgan.",
      "Pifagor teoremasiga ko‘ra gipotenuza c = √(8² + 15²) = 17 sm. Yuza usulidan: h = (a·b)/c = (8·15)/17 = 120/17 sm."
    ],
    "source": "bank"
  },
  {
    "id": "math-sys-52",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Chiziqli tenglamalar sistemasi",
    "q": "Avtoparkda jami 22 ta 6 g‘ildirakli yuk mashinasi va 4 g‘ildirakli yengil mashina bor. Barcha mashinalarning g‘ildiraklari jami 108 ta bo‘lsa, nechta 6 g‘ildirakli yuk mashinasi mavjud?",
    "a": [
      "10 ta",
      "12 ta",
      "27 ta",
      "11 ta"
    ],
    "c": 0,
    "explanation": "Ikki noma’lumli shartlarda bir o‘zgaruvchini yo‘qotish (masalan, hammasini 4 g‘ildirakli deb faraz qilib ortiqcha g‘ildiraklarni 2 ga bo‘lish) aniq yechim beradi.",
    "rationales": [
      "x + y = 22 va 6x + 4y = 108. Bundan 2x = 108 − 4·22 = 20, ya’ni x = 10 ta.",
      "O‘zgaruvchilarni adashtirish: 6 g‘ildirakli mashinalar (x) o‘rniga 4 g‘ildirakli mashinalar soni (y = 12) ko‘rsatilgan.",
      "Shartni soddalashtirish: g‘ildiraklar yig‘indisi faqat 4 ga bo‘linib, ikkinchi turdagi mashinalar farqi hisobga olinmagan.",
      "Taxminiy teng bo‘lish: tizimli tenglama tuzmay, umumiy son teng ikkiga bo‘lingan."
    ],
    "source": "bank"
  },
  {
    "id": "math-prob-53",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Mustaqil hodisalar ehtimoli (kamida bitta tegish)",
    "q": "Ikki mustaqil raqamli test sensorining bir martalik tekshiruvda signalni aniq ushlash ehtimolliklari mos ravishda 0,8 va 0,7 ga teng. Ikkala sensor birgalikda bir marta ishlaganda KAMIDA BITTA signal muvaffaqiyatli ushlanish ehtimoli necha foiz?",
    "a": [
      "94%",
      "6%",
      "75%",
      "56%"
    ],
    "c": 0,
    "explanation": "Mustaqil hodisalarda “kamida bittasi sodir bo‘lishi” ehtimoli P = 1 − (1 − p₁)(1 − p₂) formulasi bilan topiladi.",
    "rationales": [
      "Teskari hodisa (ikkalasi ham tegmasligi): (1 − 0,8)·(1 − 0,7) = 0,2·0,3 = 6%. Demak kamida bittasi tegishi = 100% − 6% = 94%.",
      "Teskari hodisaning o‘zini qoldirish: ikkala sensorning ham signalni o‘tkazib yuborish ehtimoli olingan.",
      "O‘rtacha qiymat xatosi: ehtimolliklar mustaqillik qoidasi o‘rniga oddiy arifmetik o‘rta bilan o‘lchangan.",
      "Savol almashuvi: “kamida bittasi” o‘rniga “ikkalasi ham bir vaqtda tegishi” (0,8·0,7) hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-coord-55",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Koordinata tekisligida Evklid masofasi",
    "q": "Geodezik koordinata to‘rida kuzatuv stansiyasi A(2; 2) nuqtada, meteorologik datchik esa B(10; 17) nuqtada joylashgan (1 birlik = 1 km). Ikkala nuqta orasidagi to‘g‘ri chiziqli masofani toping.",
    "a": [
      "23 km",
      "289 km",
      "17 km",
      "7 km"
    ],
    "c": 2,
    "explanation": "Ikki nuqta orasidagi to‘g‘ri masofa Pifagor teoremasi bilan d = √((x₂−x₁)² + (y₂−y₁)²) ko‘rinishida topiladi.",
    "rationales": [
      "Manxetten metrikasi xatosi: to‘g‘ri chiziq (Pifagor) o‘rniga o‘qlar bo‘ylab farqlar (Δx + Δy) qo‘shilgan.",
      "Tugallanmagan amal: Δx² + Δy² yig‘indisidan kvadrat ildiz chiqarish unutilgan.",
      "Δx = 10 − 2 = 8, Δy = 17 − 2 = 15. Masofa d = √(8² + 15²) = √289 = 17 km.",
      "Koordinata farqi xatosi: |Δy − Δx| olinib, vektor qo‘shilishi noto‘g‘ri talqin qilingan."
    ],
    "source": "bank"
  },
  {
    "id": "math-ineq-56",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Kvadrat tengsizlikning butun yechimlari soni",
    "q": "x² + 1x − 6 ≤ 0 kvadrat tengsizlikni qanoatlantiradigan barcha butun sonlar nechta?",
    "a": [
      "5 ta",
      "4 ta",
      "6 ta",
      "3 ta"
    ],
    "c": 2,
    "explanation": "[a; b] yopiq oraliqdagi butun sonlar sonini topishda har ikkala chegara kirgani uchun b − a + 1 formulasi qo‘llanadi.",
    "rationales": [
      "Sanoq xatosi (off-by-one): [a; b] kesmadagi butun sonlar soni (b − a + 1) o‘rniga (b − a) hisoblangan.",
      "Chegara sharti xatosi: “≤ 0” o‘rniga qat’iy “< 0” deb qarab, chegara ildizlari (-3 va 2) tashlab yuborilgan.",
      "Tenglama ildizlari x₁ = -3 va x₂ = 2. Nostrogo tengsizlik (≤ 0) bo‘lgani uchun yechim [-3; 2] kesma bo‘lib, 2 − (-3) + 1 = 6 ta butun sonni o‘z ichiga oladi.",
      "Manfiy qismni yo‘qotish: faqat noldan katta-teng ([0; 2]) butun yechimlar sanalgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-vieta-57",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Viyet teoremasi va kvadrat yig‘indi",
    "q": "x² − 18x + 77 = 0 tenglamaning ildizlari x₁ va x₂ bo‘lsa, x₁² + x₂² ifodaning qiymatini toping.",
    "a": [
      "324",
      "478",
      "247",
      "170"
    ],
    "c": 3,
    "explanation": "Ildizlarni alohida topmasdan Viyet teoremasi orqali simmetrik ifoda x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ shaklida yechiladi.",
    "rationales": [
      "Mantiqiy xato: (x₁ + x₂)² ni x₁² + x₂² ga teng deb hisoblab, 2x₁x₂ had e’tiborsiz qoldirilgan.",
      "Ishora xatosi: (x₁ + x₂)² − 2x₁x₂ o‘rniga + 2x₁x₂ qo‘shib yuborilgan.",
      "Koeffitsiyent xatosi: qisqa ko‘paytirish formulasidagi 2 ko‘paytuvchisi tushib qolgan (18² − 77).",
      "Viyet teoremasiga ko‘ra x₁ + x₂ = 18 va x₁x₂ = 77. Demak, x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 18² − 2·77 = 170."
    ],
    "source": "bank"
  },
  {
    "id": "math-pct-58",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Ketma-ket foiz o‘zgarishi",
    "q": "Ombor zaxirasi dastlab 500 tonna edi. Avval u 25% ga oshirildi, so‘ng yangi hajmdan 20% kamaytirildi. Yakuniy zaxira necha tonna bo‘ladi?",
    "a": [
      "500 t",
      "525 t",
      "450 t",
      "625 t"
    ],
    "c": 0,
    "explanation": "Ketma-ket foiz o‘zgarishlari qo‘shilmaydi, balki ko‘paytiriladi: B × (1 + 25/100) × (1 − 20/100).",
    "rationales": [
      "25% oshgach 625 t bo‘ladi; shundan 20% kamaysa 625 × 0.8 = 500 t qoladi.",
      "Chiziqli foiz xatosi: ikkinchi foiz yangi bazaga emas, dastlabki bazaga nisbatan (+25% − 20% = +5%) qo‘llangan.",
      "Tartib va ishora almashuvi: oshirish va kamaytirish foizlari teskari yo‘nalishda hisoblangan.",
      "Tugallanmagan amal: faqat birinchi bosqich (+25%) hisoblanib, ikkinchi shart bajarilmagan."
    ],
    "source": "bank"
  },
  {
    "id": "math-comb-59",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Kombinatorika: to‘ldiruvchi to‘plam usuli",
    "q": "5 nafar magistr va 5 nafar bakalavrdan iborat tarkibdan kamida 1 nafar magistr qatnashadigan 3 kishilik tadqiqot guruhini necha xil usulda tuzish mumkin?",
    "a": [
      "110",
      "180",
      "10",
      "50"
    ],
    "c": 0,
    "explanation": "“Kamida bitta” sharti doimo umumiy kombinatsiyalardan teskari holatni (birorta ham magistr yo‘q) ayirish orqali xatosiz topiladi.",
    "rationales": [
      "Jami C(10, 3) = 120 usuldan magistrsiz C(5, 3) = 10 usul ayriladi: 120 − 10 = 110.",
      "Takroriy sanash xatosi: 1 magistrni tanlab qolganlarini umumiy guruhdan olish (C(5,1)·C(9,2)) ko‘p magistrli guruhlarni bir necha bor sanab yuboradi.",
      "Teskari hodisa xatosi: magistrlar umuman qatnashmaydigan guruhlar soni topilgan.",
      "Shartni toraytirish: “kamida 1 nafar” o‘rniga “aynan 1 nafar” magistrli guruhlar soni hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-rel-60",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Nisbiy tezlik va quvib yetish dinamikasi",
    "q": "1-kolonna 45 km/soat tezlikda yo‘lga chiqdi. Oradan 2 soat o‘tgach, 2-kolonna xuddi shu yo‘nalishda 75 km/soat tezlik bilan ortidan chiqdi. 2-kolonna necha soatdan keyin 1-kolonnani quvib yetadi?",
    "a": [
      "0,75 soat",
      "5 soat",
      "3 soat",
      "225 soat"
    ],
    "c": 2,
    "explanation": "Bir yo‘nalishda quvib yetishda nisbiy tezlik v₂ − v₁ ga teng; dastlabki masofa esa birinchi harakatlanuvchining t₀ vaqtdagi yo‘li (v₁·t₀) bilan aniqlanadi.",
    "rationales": [
      "Yo‘nalish xatosi: bir tomonga harakatda tezliklar ayirilishi o‘rniga qarama-qarshi harakatdagidek qo‘shilgan (45 + 75).",
      "Sanoq boshi xatosi: 2-kolonna chiqqandan keyingi vaqtga 1-kolonnaning oldindagi 2 soati ham qo‘shib yuborilgan.",
      "Boshlang‘ich masofa S = 45 × 2 = 90 km. Nisbiy tezlik Δv = 75 − 45 = 30 km/soat. Vaqt t = 90 / 30 = 3 soat.",
      "Kattalik almashuvi: quvib yetish vaqti o‘rniga uchrashish nuqtasigacha bosilgan masofa qiymati olingan."
    ],
    "source": "bank"
  },
  {
    "id": "math-scale-61",
    "cat": "math",
    "difficulty": "professor",
    "principle": "O‘xshashlik va o‘lchov darajasi",
    "q": "To‘g‘ri to‘rtburchak shaklidagi tajriba maydonchasining har bir tomoni 3 marta uzaytirilsa, uning dastlabki 12 ga maydoni necha gektar bo‘ladi?",
    "a": [
      "21 ga",
      "108 ga",
      "36 ga",
      "72 ga"
    ],
    "c": 1,
    "explanation": "Tekislikdagi shaklning barcha chiziqli o‘lchamlari k marta o‘zgarsa, yuzasi k² marta o‘zgaradi.",
    "rationales": [
      "Amal turi xatosi: ko‘paytirish (× k²) o‘rniga qo‘shish (+ k²) bajarilgan.",
      "Chiziqli o‘lchamlar 3 marta oshsa, yuzalar nisbati k² = 3² = 9 marta oshadi: 12 × 9 = 108 ga.",
      "O‘lchov darajasi xatosi: yuzani perimetr kabi chiziqli (k = 3) marta oshadi deb hisoblangan.",
      "Formula chalkashligi: ikki tomon bo‘yicha k × k o‘rniga 2 × k koeffitsiyent qo‘llangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-log-62",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Logarifm xossalari",
    "q": "log_2(8) + log_2(8) − log_2(2) ifodaning qiymatini hisoblang.",
    "a": [
      "7",
      "8",
      "32",
      "5"
    ],
    "c": 3,
    "explanation": "Bir xil asosli logarifmlar yig‘indisi ko‘paytmaga, ayirmasi esa jamoaga teng.",
    "rationales": [
      "Ishora xatosi: ayiriladigan logarifm (bo‘lish) ham qo‘shib yuborilgan.",
      "Xossa buzilishi: logarifmlar yig‘indisida darajalar qo‘shilishi o‘rniga ko‘paytirilgan (3×3 − 1).",
      "Tugallanmagan yechim: (8·8)/2 = 32 argumenti topilgan, ammo 2 asosli logarifm olinmagan.",
      "log_2(8·8/2) = log_2(2^(3+3−1)) = 5."
    ],
    "source": "bank"
  },
  {
    "id": "math-ap-63",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Arifmetik progressiya yig‘indisi",
    "q": "O‘quv markazida birinchi kuni 9 ta, har keyingi kuni avvalgisidan 3 ta ko‘p masala yechildi. 8 kun davomida jami nechta masala yechiladi?",
    "a": [
      "168",
      "156",
      "30",
      "312"
    ],
    "c": 1,
    "explanation": "Arifmetik progressiyada avval oxirgi had aₙ = a₁ + (n−1)d, so‘ng Sₙ = (a₁ + aₙ)·n / 2 topiladi.",
    "rationales": [
      "Chegara xatosi (off-by-one): n-had formulasi a₁ + (n−1)d o‘rniga a₁ + nd deb olingan.",
      "a_8 = 9 + (8−1)·3 = 30. Yig‘indi S_8 = (9 + 30)·8/2 = 156.",
      "Shartni noto‘g‘ri talqin qilish: barcha 8 kunlik yig‘indi S_8 o‘rniga faqat oxirgi 8-kungi miqdor a_8 topilgan.",
      "Formula xatosi: (a₁ + aₙ)·n ko‘paytmasini 2 ga bo‘lish unutilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-tri-65",
    "cat": "math",
    "difficulty": "professor",
    "principle": "To‘g‘ri burchakli uchburchak balandligi",
    "q": "Katetlari 18 sm va 24 sm bo‘lgan to‘g‘ri burchakli uchburchakning gipotenuzasiga tushirilgan balandligi necha sm?",
    "a": [
      "72/5 sm",
      "144/5 sm",
      "216 sm",
      "7/5 sm"
    ],
    "c": 0,
    "explanation": "To‘g‘ri burchakli uchburchakda gipotenuzaga tushirilgan balandlik ikki xil yuza ifodasini tenglashtirish (a·b = c·h) orqali topiladi.",
    "rationales": [
      "Pifagor teoremasiga ko‘ra gipotenuza c = √(18² + 24²) = 30 sm. Yuza usulidan: h = (a·b)/c = (18·24)/30 = 72/5 sm.",
      "Koeffitsiyent xatosi: S = c·h/2 = a·b/2 tenglikda ikkala tomondan 2 qisqartirilmasdan ortiqcha 2 ga ko‘paytirilgan.",
      "Kattalik almashuvi: balandlik o‘rniga uchburchak yuzi (a·b/2 = 216) topib qo‘yilgan.",
      "Formula xatosi: katetlar ko‘paytmasi (a·b) o‘rniga yig‘indisi (a + b) gipotenuzaga bo‘lingan."
    ],
    "source": "bank"
  },
  {
    "id": "math-prob-67",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Mustaqil hodisalar ehtimoli (kamida bitta tegish)",
    "q": "Ikki mustaqil raqamli test sensorining bir martalik tekshiruvda signalni aniq ushlash ehtimolliklari mos ravishda 0,8 va 0,6 ga teng. Ikkala sensor birgalikda bir marta ishlaganda KAMIDA BITTA signal muvaffaqiyatli ushlanish ehtimoli necha foiz?",
    "a": [
      "48%",
      "92%",
      "8%",
      "70%"
    ],
    "c": 1,
    "explanation": "Mustaqil hodisalarda “kamida bittasi sodir bo‘lishi” ehtimoli P = 1 − (1 − p₁)(1 − p₂) formulasi bilan topiladi.",
    "rationales": [
      "Savol almashuvi: “kamida bittasi” o‘rniga “ikkalasi ham bir vaqtda tegishi” (0,8·0,6) hisoblangan.",
      "Teskari hodisa (ikkalasi ham tegmasligi): (1 − 0,8)·(1 − 0,6) = 0,2·0,4 = 8%. Demak kamida bittasi tegishi = 100% − 8% = 92%.",
      "Teskari hodisaning o‘zini qoldirish: ikkala sensorning ham signalni o‘tkazib yuborish ehtimoli olingan.",
      "O‘rtacha qiymat xatosi: ehtimolliklar mustaqillik qoidasi o‘rniga oddiy arifmetik o‘rta bilan o‘lchangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-gp-68",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Geometrik progressiya yig‘indisi",
    "q": "Aloqa tarmog‘ida 1-bosqichda 3 ta tugun, har keyingi bosqichda esa avvalgisidan 3 marta ko‘p tugun ulanadi. Jami 4 ta bosqich davomida nechta tugun ulanadi?",
    "a": [
      "81 ta",
      "39 ta",
      "120 ta",
      "240 ta"
    ],
    "c": 2,
    "explanation": "Geometrik progressiyada q ≠ 1 bo‘lganda dastlabki n ta had yig‘indisi Sₙ = b₁(qⁿ − 1)/(q − 1) ga teng.",
    "rationales": [
      "Shart almashuvi: barcha 4 bosqich yig‘indisi S_4 o‘rniga faqat 4-bosqichdagi had b_4 topilgan.",
      "Daraja xatosi (off-by-one): qⁿ o‘rniga qⁿ⁻¹ qo‘yilgan.",
      "b₁ = 3, q = 3, n = 4. S_4 = b₁(qⁿ − 1)/(q − 1) = 3·(81 − 1)/(3 − 1) = 120 ta.",
      "Maxrajni unutish: formula maxrajidagi (q − 1) bo‘lishi bajarilmagan."
    ],
    "source": "bank"
  },
  {
    "id": "math-coord-69",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Koordinata tekisligida Evklid masofasi",
    "q": "Geodezik koordinata to‘rida kuzatuv stansiyasi A(1; 3) nuqtada, meteorologik datchik esa B(6; 15) nuqtada joylashgan (1 birlik = 1 km). Ikkala nuqta orasidagi to‘g‘ri chiziqli masofani toping.",
    "a": [
      "169 km",
      "7 km",
      "17 km",
      "13 km"
    ],
    "c": 3,
    "explanation": "Ikki nuqta orasidagi to‘g‘ri masofa Pifagor teoremasi bilan d = √((x₂−x₁)² + (y₂−y₁)²) ko‘rinishida topiladi.",
    "rationales": [
      "Tugallanmagan amal: Δx² + Δy² yig‘indisidan kvadrat ildiz chiqarish unutilgan.",
      "Koordinata farqi xatosi: |Δy − Δx| olinib, vektor qo‘shilishi noto‘g‘ri talqin qilingan.",
      "Manxetten metrikasi xatosi: to‘g‘ri chiziq (Pifagor) o‘rniga o‘qlar bo‘ylab farqlar (Δx + Δy) qo‘shilgan.",
      "Δx = 6 − 1 = 5, Δy = 15 − 3 = 12. Masofa d = √(5² + 12²) = √169 = 13 km."
    ],
    "source": "bank"
  },
  {
    "id": "math-vieta-71",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Viyet teoremasi va kvadrat yig‘indi",
    "q": "x² − 17x + 70 = 0 tenglamaning ildizlari x₁ va x₂ bo‘lsa, x₁² + x₂² ifodaning qiymatini toping.",
    "a": [
      "219",
      "289",
      "149",
      "429"
    ],
    "c": 2,
    "explanation": "Ildizlarni alohida topmasdan Viyet teoremasi orqali simmetrik ifoda x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ shaklida yechiladi.",
    "rationales": [
      "Koeffitsiyent xatosi: qisqa ko‘paytirish formulasidagi 2 ko‘paytuvchisi tushib qolgan (17² − 70).",
      "Mantiqiy xato: (x₁ + x₂)² ni x₁² + x₂² ga teng deb hisoblab, 2x₁x₂ had e’tiborsiz qoldirilgan.",
      "Viyet teoremasiga ko‘ra x₁ + x₂ = 17 va x₁x₂ = 70. Demak, x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 17² − 2·70 = 149.",
      "Ishora xatosi: (x₁ + x₂)² − 2x₁x₂ o‘rniga + 2x₁x₂ qo‘shib yuborilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-pct-72",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Ketma-ket foiz o‘zgarishi",
    "q": "Ombor zaxirasi dastlab 1 000 tonna edi. Avval u 40% ga oshirildi, so‘ng yangi hajmdan 30% kamaytirildi. Yakuniy zaxira necha tonna bo‘ladi?",
    "a": [
      "1 100 t",
      "780 t",
      "980 t",
      "1 400 t"
    ],
    "c": 2,
    "explanation": "Ketma-ket foiz o‘zgarishlari qo‘shilmaydi, balki ko‘paytiriladi: B × (1 + 40/100) × (1 − 30/100).",
    "rationales": [
      "Chiziqli foiz xatosi: ikkinchi foiz yangi bazaga emas, dastlabki bazaga nisbatan (+40% − 30% = +10%) qo‘llangan.",
      "Tartib va ishora almashuvi: oshirish va kamaytirish foizlari teskari yo‘nalishda hisoblangan.",
      "40% oshgach 1 400 t bo‘ladi; shundan 30% kamaysa 1 400 × 0.7 = 980 t qoladi.",
      "Tugallanmagan amal: faqat birinchi bosqich (+40%) hisoblanib, ikkinchi shart bajarilmagan."
    ],
    "source": "bank"
  },
  {
    "id": "math-comb-73",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Kombinatorika: to‘ldiruvchi to‘plam usuli",
    "q": "4 nafar magistr va 5 nafar bakalavrdan iborat tarkibdan kamida 1 nafar magistr qatnashadigan 3 kishilik tadqiqot guruhini necha xil usulda tuzish mumkin?",
    "a": [
      "74",
      "10",
      "112",
      "40"
    ],
    "c": 0,
    "explanation": "“Kamida bitta” sharti doimo umumiy kombinatsiyalardan teskari holatni (birorta ham magistr yo‘q) ayirish orqali xatosiz topiladi.",
    "rationales": [
      "Jami C(9, 3) = 84 usuldan magistrsiz C(5, 3) = 10 usul ayriladi: 84 − 10 = 74.",
      "Teskari hodisa xatosi: magistrlar umuman qatnashmaydigan guruhlar soni topilgan.",
      "Takroriy sanash xatosi: 1 magistrni tanlab qolganlarini umumiy guruhdan olish (C(4,1)·C(8,2)) ko‘p magistrli guruhlarni bir necha bor sanab yuboradi.",
      "Shartni toraytirish: “kamida 1 nafar” o‘rniga “aynan 1 nafar” magistrli guruhlar soni hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-log-76",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Logarifm xossalari",
    "q": "log_3(27) + log_3(9) − log_3(9) ifodaning qiymatini hisoblang.",
    "a": [
      "27",
      "7",
      "3",
      "4"
    ],
    "c": 2,
    "explanation": "Bir xil asosli logarifmlar yig‘indisi ko‘paytmaga, ayirmasi esa jamoaga teng.",
    "rationales": [
      "Tugallanmagan yechim: (27·9)/9 = 27 argumenti topilgan, ammo 3 asosli logarifm olinmagan.",
      "Ishora xatosi: ayiriladigan logarifm (bo‘lish) ham qo‘shib yuborilgan.",
      "log_3(27·9/9) = log_3(3^(3+2−2)) = 3.",
      "Xossa buzilishi: logarifmlar yig‘indisida darajalar qo‘shilishi o‘rniga ko‘paytirilgan (3×2 − 2)."
    ],
    "source": "bank"
  },
  {
    "id": "math-ap-77",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Arifmetik progressiya yig‘indisi",
    "q": "O‘quv markazida birinchi kuni 6 ta, har keyingi kuni avvalgisidan 4 ta ko‘p masala yechildi. 10 kun davomida jami nechta masala yechiladi?",
    "a": [
      "480",
      "240",
      "260",
      "42"
    ],
    "c": 1,
    "explanation": "Arifmetik progressiyada avval oxirgi had aₙ = a₁ + (n−1)d, so‘ng Sₙ = (a₁ + aₙ)·n / 2 topiladi.",
    "rationales": [
      "Formula xatosi: (a₁ + aₙ)·n ko‘paytmasini 2 ga bo‘lish unutilgan.",
      "a_10 = 6 + (10−1)·4 = 42. Yig‘indi S_10 = (6 + 42)·10/2 = 240.",
      "Chegara xatosi (off-by-one): n-had formulasi a₁ + (n−1)d o‘rniga a₁ + nd deb olingan.",
      "Shartni noto‘g‘ri talqin qilish: barcha 10 kunlik yig‘indi S_10 o‘rniga faqat oxirgi 10-kungi miqdor a_10 topilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-tri-79",
    "cat": "math",
    "difficulty": "professor",
    "principle": "To‘g‘ri burchakli uchburchak balandligi",
    "q": "Katetlari 16 sm va 30 sm bo‘lgan to‘g‘ri burchakli uchburchakning gipotenuzasiga tushirilgan balandligi necha sm?",
    "a": [
      "240/17 sm",
      "23/17 sm",
      "240 sm",
      "480/17 sm"
    ],
    "c": 0,
    "explanation": "To‘g‘ri burchakli uchburchakda gipotenuzaga tushirilgan balandlik ikki xil yuza ifodasini tenglashtirish (a·b = c·h) orqali topiladi.",
    "rationales": [
      "Pifagor teoremasiga ko‘ra gipotenuza c = √(16² + 30²) = 34 sm. Yuza usulidan: h = (a·b)/c = (16·30)/34 = 240/17 sm.",
      "Formula xatosi: katetlar ko‘paytmasi (a·b) o‘rniga yig‘indisi (a + b) gipotenuzaga bo‘lingan.",
      "Kattalik almashuvi: balandlik o‘rniga uchburchak yuzi (a·b/2 = 240) topib qo‘yilgan.",
      "Koeffitsiyent xatosi: S = c·h/2 = a·b/2 tenglikda ikkala tomondan 2 qisqartirilmasdan ortiqcha 2 ga ko‘paytirilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-sys-80",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Chiziqli tenglamalar sistemasi",
    "q": "Avtoparkda jami 21 ta 6 g‘ildirakli yuk mashinasi va 4 g‘ildirakli yengil mashina bor. Barcha mashinalarning g‘ildiraklari jami 100 ta bo‘lsa, nechta 6 g‘ildirakli yuk mashinasi mavjud?",
    "a": [
      "8 ta",
      "13 ta",
      "11 ta",
      "25 ta"
    ],
    "c": 0,
    "explanation": "Ikki noma’lumli shartlarda bir o‘zgaruvchini yo‘qotish (masalan, hammasini 4 g‘ildirakli deb faraz qilib ortiqcha g‘ildiraklarni 2 ga bo‘lish) aniq yechim beradi.",
    "rationales": [
      "x + y = 21 va 6x + 4y = 100. Bundan 2x = 100 − 4·21 = 16, ya’ni x = 8 ta.",
      "O‘zgaruvchilarni adashtirish: 6 g‘ildirakli mashinalar (x) o‘rniga 4 g‘ildirakli mashinalar soni (y = 13) ko‘rsatilgan.",
      "Taxminiy teng bo‘lish: tizimli tenglama tuzmay, umumiy son teng ikkiga bo‘lingan.",
      "Shartni soddalashtirish: g‘ildiraklar yig‘indisi faqat 4 ga bo‘linib, ikkinchi turdagi mashinalar farqi hisobga olinmagan."
    ],
    "source": "bank"
  },
  {
    "id": "math-gp-82",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Geometrik progressiya yig‘indisi",
    "q": "Aloqa tarmog‘ida 1-bosqichda 5 ta tugun, har keyingi bosqichda esa avvalgisidan 3 marta ko‘p tugun ulanadi. Jami 4 ta bosqich davomida nechta tugun ulanadi?",
    "a": [
      "200 ta",
      "400 ta",
      "65 ta",
      "135 ta"
    ],
    "c": 0,
    "explanation": "Geometrik progressiyada q ≠ 1 bo‘lganda dastlabki n ta had yig‘indisi Sₙ = b₁(qⁿ − 1)/(q − 1) ga teng.",
    "rationales": [
      "b₁ = 5, q = 3, n = 4. S_4 = b₁(qⁿ − 1)/(q − 1) = 5·(81 − 1)/(3 − 1) = 200 ta.",
      "Maxrajni unutish: formula maxrajidagi (q − 1) bo‘lishi bajarilmagan.",
      "Daraja xatosi (off-by-one): qⁿ o‘rniga qⁿ⁻¹ qo‘yilgan.",
      "Shart almashuvi: barcha 4 bosqich yig‘indisi S_4 o‘rniga faqat 4-bosqichdagi had b_4 topilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-coord-83",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Koordinata tekisligida Evklid masofasi",
    "q": "Geodezik koordinata to‘rida kuzatuv stansiyasi A(6; 5) nuqtada, meteorologik datchik esa B(9; 9) nuqtada joylashgan (1 birlik = 1 km). Ikkala nuqta orasidagi to‘g‘ri chiziqli masofani toping.",
    "a": [
      "7 km",
      "25 km",
      "1 km",
      "5 km"
    ],
    "c": 3,
    "explanation": "Ikki nuqta orasidagi to‘g‘ri masofa Pifagor teoremasi bilan d = √((x₂−x₁)² + (y₂−y₁)²) ko‘rinishida topiladi.",
    "rationales": [
      "Manxetten metrikasi xatosi: to‘g‘ri chiziq (Pifagor) o‘rniga o‘qlar bo‘ylab farqlar (Δx + Δy) qo‘shilgan.",
      "Tugallanmagan amal: Δx² + Δy² yig‘indisidan kvadrat ildiz chiqarish unutilgan.",
      "Koordinata farqi xatosi: |Δy − Δx| olinib, vektor qo‘shilishi noto‘g‘ri talqin qilingan.",
      "Δx = 9 − 6 = 3, Δy = 9 − 5 = 4. Masofa d = √(3² + 4²) = √25 = 5 km."
    ],
    "source": "bank"
  },
  {
    "id": "math-ineq-84",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Kvadrat tengsizlikning butun yechimlari soni",
    "q": "x² − 9 ≤ 0 kvadrat tengsizlikni qanoatlantiradigan barcha butun sonlar nechta?",
    "a": [
      "6 ta",
      "4 ta",
      "7 ta",
      "5 ta"
    ],
    "c": 2,
    "explanation": "[a; b] yopiq oraliqdagi butun sonlar sonini topishda har ikkala chegara kirgani uchun b − a + 1 formulasi qo‘llanadi.",
    "rationales": [
      "Sanoq xatosi (off-by-one): [a; b] kesmadagi butun sonlar soni (b − a + 1) o‘rniga (b − a) hisoblangan.",
      "Manfiy qismni yo‘qotish: faqat noldan katta-teng ([0; 3]) butun yechimlar sanalgan.",
      "Tenglama ildizlari x₁ = -3 va x₂ = 3. Nostrogo tengsizlik (≤ 0) bo‘lgani uchun yechim [-3; 3] kesma bo‘lib, 3 − (-3) + 1 = 7 ta butun sonni o‘z ichiga oladi.",
      "Chegara sharti xatosi: “≤ 0” o‘rniga qat’iy “< 0” deb qarab, chegara ildizlari (-3 va 3) tashlab yuborilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-vieta-85",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Viyet teoremasi va kvadrat yig‘indi",
    "q": "x² − 11x + 24 = 0 tenglamaning ildizlari x₁ va x₂ bo‘lsa, x₁² + x₂² ifodaning qiymatini toping.",
    "a": [
      "73",
      "169",
      "97",
      "121"
    ],
    "c": 0,
    "explanation": "Ildizlarni alohida topmasdan Viyet teoremasi orqali simmetrik ifoda x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ shaklida yechiladi.",
    "rationales": [
      "Viyet teoremasiga ko‘ra x₁ + x₂ = 11 va x₁x₂ = 24. Demak, x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 11² − 2·24 = 73.",
      "Ishora xatosi: (x₁ + x₂)² − 2x₁x₂ o‘rniga + 2x₁x₂ qo‘shib yuborilgan.",
      "Koeffitsiyent xatosi: qisqa ko‘paytirish formulasidagi 2 ko‘paytuvchisi tushib qolgan (11² − 24).",
      "Mantiqiy xato: (x₁ + x₂)² ni x₁² + x₂² ga teng deb hisoblab, 2x₁x₂ had e’tiborsiz qoldirilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-pct-86",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Ketma-ket foiz o‘zgarishi",
    "q": "Ombor zaxirasi dastlab 200 tonna edi. Avval u 20% ga oshirildi, so‘ng yangi hajmdan 30% kamaytirildi. Yakuniy zaxira necha tonna bo‘ladi?",
    "a": [
      "168 t",
      "240 t",
      "180 t",
      "208 t"
    ],
    "c": 0,
    "explanation": "Ketma-ket foiz o‘zgarishlari qo‘shilmaydi, balki ko‘paytiriladi: B × (1 + 20/100) × (1 − 30/100).",
    "rationales": [
      "20% oshgach 240 t bo‘ladi; shundan 30% kamaysa 240 × 0.7 = 168 t qoladi.",
      "Tugallanmagan amal: faqat birinchi bosqich (+20%) hisoblanib, ikkinchi shart bajarilmagan.",
      "Chiziqli foiz xatosi: ikkinchi foiz yangi bazaga emas, dastlabki bazaga nisbatan (+20% − 30% = +-10%) qo‘llangan.",
      "Tartib va ishora almashuvi: oshirish va kamaytirish foizlari teskari yo‘nalishda hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-ap-91",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Arifmetik progressiya yig‘indisi",
    "q": "O‘quv markazida birinchi kuni 3 ta, har keyingi kuni avvalgisidan 6 ta ko‘p masala yechildi. 13 kun davomida jami nechta masala yechiladi?",
    "a": [
      "546",
      "507",
      "75",
      "1 014"
    ],
    "c": 1,
    "explanation": "Arifmetik progressiyada avval oxirgi had aₙ = a₁ + (n−1)d, so‘ng Sₙ = (a₁ + aₙ)·n / 2 topiladi.",
    "rationales": [
      "Chegara xatosi (off-by-one): n-had formulasi a₁ + (n−1)d o‘rniga a₁ + nd deb olingan.",
      "a_13 = 3 + (13−1)·6 = 75. Yig‘indi S_13 = (3 + 75)·13/2 = 507.",
      "Shartni noto‘g‘ri talqin qilish: barcha 13 kunlik yig‘indi S_13 o‘rniga faqat oxirgi 13-kungi miqdor a_13 topilgan.",
      "Formula xatosi: (a₁ + aₙ)·n ko‘paytmasini 2 ga bo‘lish unutilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-sys-94",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Chiziqli tenglamalar sistemasi",
    "q": "Avtoparkda jami 24 ta 6 g‘ildirakli yuk mashinasi va 4 g‘ildirakli yengil mashina bor. Barcha mashinalarning g‘ildiraklari jami 118 ta bo‘lsa, nechta 6 g‘ildirakli yuk mashinasi mavjud?",
    "a": [
      "12 ta",
      "29 ta",
      "11 ta",
      "13 ta"
    ],
    "c": 2,
    "explanation": "Ikki noma’lumli shartlarda bir o‘zgaruvchini yo‘qotish (masalan, hammasini 4 g‘ildirakli deb faraz qilib ortiqcha g‘ildiraklarni 2 ga bo‘lish) aniq yechim beradi.",
    "rationales": [
      "Taxminiy teng bo‘lish: tizimli tenglama tuzmay, umumiy son teng ikkiga bo‘lingan.",
      "Shartni soddalashtirish: g‘ildiraklar yig‘indisi faqat 4 ga bo‘linib, ikkinchi turdagi mashinalar farqi hisobga olinmagan.",
      "x + y = 24 va 6x + 4y = 118. Bundan 2x = 118 − 4·24 = 22, ya’ni x = 11 ta.",
      "O‘zgaruvchilarni adashtirish: 6 g‘ildirakli mashinalar (x) o‘rniga 4 g‘ildirakli mashinalar soni (y = 13) ko‘rsatilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-prob-95",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Mustaqil hodisalar ehtimoli (kamida bitta tegish)",
    "q": "Ikki mustaqil raqamli test sensorining bir martalik tekshiruvda signalni aniq ushlash ehtimolliklari mos ravishda 0,9 va 0,7 ga teng. Ikkala sensor birgalikda bir marta ishlaganda KAMIDA BITTA signal muvaffaqiyatli ushlanish ehtimoli necha foiz?",
    "a": [
      "80%",
      "3%",
      "97%",
      "63%"
    ],
    "c": 2,
    "explanation": "Mustaqil hodisalarda “kamida bittasi sodir bo‘lishi” ehtimoli P = 1 − (1 − p₁)(1 − p₂) formulasi bilan topiladi.",
    "rationales": [
      "O‘rtacha qiymat xatosi: ehtimolliklar mustaqillik qoidasi o‘rniga oddiy arifmetik o‘rta bilan o‘lchangan.",
      "Teskari hodisaning o‘zini qoldirish: ikkala sensorning ham signalni o‘tkazib yuborish ehtimoli olingan.",
      "Teskari hodisa (ikkalasi ham tegmasligi): (1 − 0,9)·(1 − 0,7) = 0,1·0,3 = 3%. Demak kamida bittasi tegishi = 100% − 3% = 97%.",
      "Savol almashuvi: “kamida bittasi” o‘rniga “ikkalasi ham bir vaqtda tegishi” (0,9·0,7) hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-gp-96",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Geometrik progressiya yig‘indisi",
    "q": "Aloqa tarmog‘ida 1-bosqichda 4 ta tugun, har keyingi bosqichda esa avvalgisidan 3 marta ko‘p tugun ulanadi. Jami 4 ta bosqich davomida nechta tugun ulanadi?",
    "a": [
      "320 ta",
      "160 ta",
      "108 ta",
      "52 ta"
    ],
    "c": 1,
    "explanation": "Geometrik progressiyada q ≠ 1 bo‘lganda dastlabki n ta had yig‘indisi Sₙ = b₁(qⁿ − 1)/(q − 1) ga teng.",
    "rationales": [
      "Maxrajni unutish: formula maxrajidagi (q − 1) bo‘lishi bajarilmagan.",
      "b₁ = 4, q = 3, n = 4. S_4 = b₁(qⁿ − 1)/(q − 1) = 4·(81 − 1)/(3 − 1) = 160 ta.",
      "Shart almashuvi: barcha 4 bosqich yig‘indisi S_4 o‘rniga faqat 4-bosqichdagi had b_4 topilgan.",
      "Daraja xatosi (off-by-one): qⁿ o‘rniga qⁿ⁻¹ qo‘yilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-coord-97",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Koordinata tekisligida Evklid masofasi",
    "q": "Geodezik koordinata to‘rida kuzatuv stansiyasi A(4; 6) nuqtada, meteorologik datchik esa B(7; 10) nuqtada joylashgan (1 birlik = 1 km). Ikkala nuqta orasidagi to‘g‘ri chiziqli masofani toping.",
    "a": [
      "25 km",
      "1 km",
      "7 km",
      "5 km"
    ],
    "c": 3,
    "explanation": "Ikki nuqta orasidagi to‘g‘ri masofa Pifagor teoremasi bilan d = √((x₂−x₁)² + (y₂−y₁)²) ko‘rinishida topiladi.",
    "rationales": [
      "Tugallanmagan amal: Δx² + Δy² yig‘indisidan kvadrat ildiz chiqarish unutilgan.",
      "Koordinata farqi xatosi: |Δy − Δx| olinib, vektor qo‘shilishi noto‘g‘ri talqin qilingan.",
      "Manxetten metrikasi xatosi: to‘g‘ri chiziq (Pifagor) o‘rniga o‘qlar bo‘ylab farqlar (Δx + Δy) qo‘shilgan.",
      "Δx = 7 − 4 = 3, Δy = 10 − 6 = 4. Masofa d = √(3² + 4²) = √25 = 5 km."
    ],
    "source": "bank"
  },
  {
    "id": "math-vieta-99",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Viyet teoremasi va kvadrat yig‘indi",
    "q": "x² − 13x + 36 = 0 tenglamaning ildizlari x₁ va x₂ bo‘lsa, x₁² + x₂² ifodaning qiymatini toping.",
    "a": [
      "241",
      "169",
      "97",
      "133"
    ],
    "c": 2,
    "explanation": "Ildizlarni alohida topmasdan Viyet teoremasi orqali simmetrik ifoda x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ shaklida yechiladi.",
    "rationales": [
      "Ishora xatosi: (x₁ + x₂)² − 2x₁x₂ o‘rniga + 2x₁x₂ qo‘shib yuborilgan.",
      "Mantiqiy xato: (x₁ + x₂)² ni x₁² + x₂² ga teng deb hisoblab, 2x₁x₂ had e’tiborsiz qoldirilgan.",
      "Viyet teoremasiga ko‘ra x₁ + x₂ = 13 va x₁x₂ = 36. Demak, x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 13² − 2·36 = 97.",
      "Koeffitsiyent xatosi: qisqa ko‘paytirish formulasidagi 2 ko‘paytuvchisi tushib qolgan (13² − 36)."
    ],
    "source": "bank"
  },
  {
    "id": "math-pct-100",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Ketma-ket foiz o‘zgarishi",
    "q": "Ombor zaxirasi dastlab 800 tonna edi. Avval u 50% ga oshirildi, so‘ng yangi hajmdan 30% kamaytirildi. Yakuniy zaxira necha tonna bo‘ladi?",
    "a": [
      "520 t",
      "840 t",
      "960 t",
      "1 200 t"
    ],
    "c": 1,
    "explanation": "Ketma-ket foiz o‘zgarishlari qo‘shilmaydi, balki ko‘paytiriladi: B × (1 + 50/100) × (1 − 30/100).",
    "rationales": [
      "Tartib va ishora almashuvi: oshirish va kamaytirish foizlari teskari yo‘nalishda hisoblangan.",
      "50% oshgach 1 200 t bo‘ladi; shundan 30% kamaysa 1 200 × 0.7 = 840 t qoladi.",
      "Chiziqli foiz xatosi: ikkinchi foiz yangi bazaga emas, dastlabki bazaga nisbatan (+50% − 30% = +20%) qo‘llangan.",
      "Tugallanmagan amal: faqat birinchi bosqich (+50%) hisoblanib, ikkinchi shart bajarilmagan."
    ],
    "source": "bank"
  },
  {
    "id": "math-comb-101",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Kombinatorika: to‘ldiruvchi to‘plam usuli",
    "q": "4 nafar magistr va 6 nafar bakalavrdan iborat tarkibdan kamida 1 nafar magistr qatnashadigan 3 kishilik tadqiqot guruhini necha xil usulda tuzish mumkin?",
    "a": [
      "60",
      "100",
      "144",
      "20"
    ],
    "c": 1,
    "explanation": "“Kamida bitta” sharti doimo umumiy kombinatsiyalardan teskari holatni (birorta ham magistr yo‘q) ayirish orqali xatosiz topiladi.",
    "rationales": [
      "Shartni toraytirish: “kamida 1 nafar” o‘rniga “aynan 1 nafar” magistrli guruhlar soni hisoblangan.",
      "Jami C(10, 3) = 120 usuldan magistrsiz C(6, 3) = 20 usul ayriladi: 120 − 20 = 100.",
      "Takroriy sanash xatosi: 1 magistrni tanlab qolganlarini umumiy guruhdan olish (C(4,1)·C(9,2)) ko‘p magistrli guruhlarni bir necha bor sanab yuboradi.",
      "Teskari hodisa xatosi: magistrlar umuman qatnashmaydigan guruhlar soni topilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-rel-102",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Nisbiy tezlik va quvib yetish dinamikasi",
    "q": "1-kolonna 45 km/soat tezlikda yo‘lga chiqdi. Oradan 2 soat o‘tgach, 2-kolonna xuddi shu yo‘nalishda 60 km/soat tezlik bilan ortidan chiqdi. 2-kolonna necha soatdan keyin 1-kolonnani quvib yetadi?",
    "a": [
      "8 soat",
      "360 soat",
      "6 soat",
      "0,86 soat"
    ],
    "c": 2,
    "explanation": "Bir yo‘nalishda quvib yetishda nisbiy tezlik v₂ − v₁ ga teng; dastlabki masofa esa birinchi harakatlanuvchining t₀ vaqtdagi yo‘li (v₁·t₀) bilan aniqlanadi.",
    "rationales": [
      "Sanoq boshi xatosi: 2-kolonna chiqqandan keyingi vaqtga 1-kolonnaning oldindagi 2 soati ham qo‘shib yuborilgan.",
      "Kattalik almashuvi: quvib yetish vaqti o‘rniga uchrashish nuqtasigacha bosilgan masofa qiymati olingan.",
      "Boshlang‘ich masofa S = 45 × 2 = 90 km. Nisbiy tezlik Δv = 60 − 45 = 15 km/soat. Vaqt t = 90 / 15 = 6 soat.",
      "Yo‘nalish xatosi: bir tomonga harakatda tezliklar ayirilishi o‘rniga qarama-qarshi harakatdagidek qo‘shilgan (45 + 60)."
    ],
    "source": "bank"
  },
  {
    "id": "math-scale-103",
    "cat": "math",
    "difficulty": "professor",
    "principle": "O‘xshashlik va o‘lchov darajasi",
    "q": "To‘g‘ri to‘rtburchak shaklidagi tajriba maydonchasining har bir tomoni 4 marta uzaytirilsa, uning dastlabki 14 ga maydoni necha gektar bo‘ladi?",
    "a": [
      "30 ga",
      "224 ga",
      "56 ga",
      "112 ga"
    ],
    "c": 1,
    "explanation": "Tekislikdagi shaklning barcha chiziqli o‘lchamlari k marta o‘zgarsa, yuzasi k² marta o‘zgaradi.",
    "rationales": [
      "Amal turi xatosi: ko‘paytirish (× k²) o‘rniga qo‘shish (+ k²) bajarilgan.",
      "Chiziqli o‘lchamlar 4 marta oshsa, yuzalar nisbati k² = 4² = 16 marta oshadi: 14 × 16 = 224 ga.",
      "O‘lchov darajasi xatosi: yuzani perimetr kabi chiziqli (k = 4) marta oshadi deb hisoblangan.",
      "Formula chalkashligi: ikki tomon bo‘yicha k × k o‘rniga 2 × k koeffitsiyent qo‘llangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-ap-105",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Arifmetik progressiya yig‘indisi",
    "q": "O‘quv markazida birinchi kuni 12 ta, har keyingi kuni avvalgisidan 4 ta ko‘p masala yechildi. 11 kun davomida jami nechta masala yechiladi?",
    "a": [
      "52",
      "704",
      "374",
      "352"
    ],
    "c": 3,
    "explanation": "Arifmetik progressiyada avval oxirgi had aₙ = a₁ + (n−1)d, so‘ng Sₙ = (a₁ + aₙ)·n / 2 topiladi.",
    "rationales": [
      "Shartni noto‘g‘ri talqin qilish: barcha 11 kunlik yig‘indi S_11 o‘rniga faqat oxirgi 11-kungi miqdor a_11 topilgan.",
      "Formula xatosi: (a₁ + aₙ)·n ko‘paytmasini 2 ga bo‘lish unutilgan.",
      "Chegara xatosi (off-by-one): n-had formulasi a₁ + (n−1)d o‘rniga a₁ + nd deb olingan.",
      "a_11 = 12 + (11−1)·4 = 52. Yig‘indi S_11 = (12 + 52)·11/2 = 352."
    ],
    "source": "bank"
  },
  {
    "id": "math-work-106",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Birgalikdagi ish unumdorligi",
    "q": "1-muhandis guruhi xandaqni yolg‘iz 6 soatda, 2-guruh esa 12 soatda tayyorlaydi. Avval 1-guruh yolg‘iz 3 soat ishladi, so‘ng 2-guruh qo‘shildi. Qolgan ishni ikkala guruh birgalikda necha soatda tugatadi?",
    "a": [
      "9 soat",
      "2 soat",
      "4 soat",
      "5 soat"
    ],
    "c": 1,
    "explanation": "Ish masalalarida vaqtlar emas, unumdorliklar (1/t₁ + 1/t₂) qo‘shiladi va avval bajarilgan ulush chegirib tashlanadi.",
    "rationales": [
      "Arifmetik o‘rta xatosi: ish unumdorliklari (1/t) qo‘shilishi o‘rniga vaqtlarning o‘rtachasi olingan.",
      "3 soatda 3/6 ish bajariladi. Qoldiq: 1 − 3/6 = 3/6. Birgalikdagi tezlik: 1/6 + 1/12. Qolgan vaqt = 2 soat.",
      "Birinchi bosqichni unutish: 1-guruhning 3 soatlik yakka ishi ayirilmasdan, butun ish ikki guruhga bo‘lingan.",
      "Savol shartidan chetlanish: faqat qolgan qism vaqti o‘rniga umumiy vaqt (birgalikda + 3 soat) hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-sys-108",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Chiziqli tenglamalar sistemasi",
    "q": "Avtoparkda jami 25 ta 6 g‘ildirakli yuk mashinasi va 4 g‘ildirakli yengil mashina bor. Barcha mashinalarning g‘ildiraklari jami 122 ta bo‘lsa, nechta 6 g‘ildirakli yuk mashinasi mavjud?",
    "a": [
      "14 ta",
      "30 ta",
      "11 ta",
      "13 ta"
    ],
    "c": 2,
    "explanation": "Ikki noma’lumli shartlarda bir o‘zgaruvchini yo‘qotish (masalan, hammasini 4 g‘ildirakli deb faraz qilib ortiqcha g‘ildiraklarni 2 ga bo‘lish) aniq yechim beradi.",
    "rationales": [
      "O‘zgaruvchilarni adashtirish: 6 g‘ildirakli mashinalar (x) o‘rniga 4 g‘ildirakli mashinalar soni (y = 14) ko‘rsatilgan.",
      "Shartni soddalashtirish: g‘ildiraklar yig‘indisi faqat 4 ga bo‘linib, ikkinchi turdagi mashinalar farqi hisobga olinmagan.",
      "x + y = 25 va 6x + 4y = 122. Bundan 2x = 122 − 4·25 = 22, ya’ni x = 11 ta.",
      "Taxminiy teng bo‘lish: tizimli tenglama tuzmay, umumiy son teng ikkiga bo‘lingan."
    ],
    "source": "bank"
  },
  {
    "id": "math-prob-109",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Mustaqil hodisalar ehtimoli (kamida bitta tegish)",
    "q": "Ikki mustaqil raqamli test sensorining bir martalik tekshiruvda signalni aniq ushlash ehtimolliklari mos ravishda 0,9 va 0,6 ga teng. Ikkala sensor birgalikda bir marta ishlaganda KAMIDA BITTA signal muvaffaqiyatli ushlanish ehtimoli necha foiz?",
    "a": [
      "96%",
      "54%",
      "75%",
      "4%"
    ],
    "c": 0,
    "explanation": "Mustaqil hodisalarda “kamida bittasi sodir bo‘lishi” ehtimoli P = 1 − (1 − p₁)(1 − p₂) formulasi bilan topiladi.",
    "rationales": [
      "Teskari hodisa (ikkalasi ham tegmasligi): (1 − 0,9)·(1 − 0,6) = 0,1·0,4 = 4%. Demak kamida bittasi tegishi = 100% − 4% = 96%.",
      "Savol almashuvi: “kamida bittasi” o‘rniga “ikkalasi ham bir vaqtda tegishi” (0,9·0,6) hisoblangan.",
      "O‘rtacha qiymat xatosi: ehtimolliklar mustaqillik qoidasi o‘rniga oddiy arifmetik o‘rta bilan o‘lchangan.",
      "Teskari hodisaning o‘zini qoldirish: ikkala sensorning ham signalni o‘tkazib yuborish ehtimoli olingan."
    ],
    "source": "bank"
  },
  {
    "id": "math-coord-111",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Koordinata tekisligida Evklid masofasi",
    "q": "Geodezik koordinata to‘rida kuzatuv stansiyasi A(5; 6) nuqtada, meteorologik datchik esa B(13; 21) nuqtada joylashgan (1 birlik = 1 km). Ikkala nuqta orasidagi to‘g‘ri chiziqli masofani toping.",
    "a": [
      "17 km",
      "7 km",
      "289 km",
      "23 km"
    ],
    "c": 0,
    "explanation": "Ikki nuqta orasidagi to‘g‘ri masofa Pifagor teoremasi bilan d = √((x₂−x₁)² + (y₂−y₁)²) ko‘rinishida topiladi.",
    "rationales": [
      "Δx = 13 − 5 = 8, Δy = 21 − 6 = 15. Masofa d = √(8² + 15²) = √289 = 17 km.",
      "Koordinata farqi xatosi: |Δy − Δx| olinib, vektor qo‘shilishi noto‘g‘ri talqin qilingan.",
      "Tugallanmagan amal: Δx² + Δy² yig‘indisidan kvadrat ildiz chiqarish unutilgan.",
      "Manxetten metrikasi xatosi: to‘g‘ri chiziq (Pifagor) o‘rniga o‘qlar bo‘ylab farqlar (Δx + Δy) qo‘shilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-ineq-112",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Kvadrat tengsizlikning butun yechimlari soni",
    "q": "x² − 3x − 18 ≤ 0 kvadrat tengsizlikni qanoatlantiradigan barcha butun sonlar nechta?",
    "a": [
      "10 ta",
      "9 ta",
      "7 ta",
      "8 ta"
    ],
    "c": 0,
    "explanation": "[a; b] yopiq oraliqdagi butun sonlar sonini topishda har ikkala chegara kirgani uchun b − a + 1 formulasi qo‘llanadi.",
    "rationales": [
      "Tenglama ildizlari x₁ = -3 va x₂ = 6. Nostrogo tengsizlik (≤ 0) bo‘lgani uchun yechim [-3; 6] kesma bo‘lib, 6 − (-3) + 1 = 10 ta butun sonni o‘z ichiga oladi.",
      "Sanoq xatosi (off-by-one): [a; b] kesmadagi butun sonlar soni (b − a + 1) o‘rniga (b − a) hisoblangan.",
      "Manfiy qismni yo‘qotish: faqat noldan katta-teng ([0; 6]) butun yechimlar sanalgan.",
      "Chegara sharti xatosi: “≤ 0” o‘rniga qat’iy “< 0” deb qarab, chegara ildizlari (-3 va 6) tashlab yuborilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-vieta-113",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Viyet teoremasi va kvadrat yig‘indi",
    "q": "x² − 14x + 40 = 0 tenglamaning ildizlari x₁ va x₂ bo‘lsa, x₁² + x₂² ifodaning qiymatini toping.",
    "a": [
      "156",
      "196",
      "276",
      "116"
    ],
    "c": 3,
    "explanation": "Ildizlarni alohida topmasdan Viyet teoremasi orqali simmetrik ifoda x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ shaklida yechiladi.",
    "rationales": [
      "Koeffitsiyent xatosi: qisqa ko‘paytirish formulasidagi 2 ko‘paytuvchisi tushib qolgan (14² − 40).",
      "Mantiqiy xato: (x₁ + x₂)² ni x₁² + x₂² ga teng deb hisoblab, 2x₁x₂ had e’tiborsiz qoldirilgan.",
      "Ishora xatosi: (x₁ + x₂)² − 2x₁x₂ o‘rniga + 2x₁x₂ qo‘shib yuborilgan.",
      "Viyet teoremasiga ko‘ra x₁ + x₂ = 14 va x₁x₂ = 40. Demak, x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 14² − 2·40 = 116."
    ],
    "source": "bank"
  },
  {
    "id": "math-pct-114",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Ketma-ket foiz o‘zgarishi",
    "q": "Ombor zaxirasi dastlab 400 tonna edi. Avval u 20% ga oshirildi, so‘ng yangi hajmdan 10% kamaytirildi. Yakuniy zaxira necha tonna bo‘ladi?",
    "a": [
      "480 t",
      "432 t",
      "440 t",
      "352 t"
    ],
    "c": 1,
    "explanation": "Ketma-ket foiz o‘zgarishlari qo‘shilmaydi, balki ko‘paytiriladi: B × (1 + 20/100) × (1 − 10/100).",
    "rationales": [
      "Tugallanmagan amal: faqat birinchi bosqich (+20%) hisoblanib, ikkinchi shart bajarilmagan.",
      "20% oshgach 480 t bo‘ladi; shundan 10% kamaysa 480 × 0.9 = 432 t qoladi.",
      "Chiziqli foiz xatosi: ikkinchi foiz yangi bazaga emas, dastlabki bazaga nisbatan (+20% − 10% = +10%) qo‘llangan.",
      "Tartib va ishora almashuvi: oshirish va kamaytirish foizlari teskari yo‘nalishda hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-rel-116",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Nisbiy tezlik va quvib yetish dinamikasi",
    "q": "1-kolonna 50 km/soat tezlikda yo‘lga chiqdi. Oradan 2 soat o‘tgach, 2-kolonna xuddi shu yo‘nalishda 75 km/soat tezlik bilan ortidan chiqdi. 2-kolonna necha soatdan keyin 1-kolonnani quvib yetadi?",
    "a": [
      "0,8 soat",
      "300 soat",
      "4 soat",
      "6 soat"
    ],
    "c": 2,
    "explanation": "Bir yo‘nalishda quvib yetishda nisbiy tezlik v₂ − v₁ ga teng; dastlabki masofa esa birinchi harakatlanuvchining t₀ vaqtdagi yo‘li (v₁·t₀) bilan aniqlanadi.",
    "rationales": [
      "Yo‘nalish xatosi: bir tomonga harakatda tezliklar ayirilishi o‘rniga qarama-qarshi harakatdagidek qo‘shilgan (50 + 75).",
      "Kattalik almashuvi: quvib yetish vaqti o‘rniga uchrashish nuqtasigacha bosilgan masofa qiymati olingan.",
      "Boshlang‘ich masofa S = 50 × 2 = 100 km. Nisbiy tezlik Δv = 75 − 50 = 25 km/soat. Vaqt t = 100 / 25 = 4 soat.",
      "Sanoq boshi xatosi: 2-kolonna chiqqandan keyingi vaqtga 1-kolonnaning oldindagi 2 soati ham qo‘shib yuborilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-scale-117",
    "cat": "math",
    "difficulty": "professor",
    "principle": "O‘xshashlik va o‘lchov darajasi",
    "q": "To‘g‘ri to‘rtburchak shaklidagi tajriba maydonchasining har bir tomoni 4 marta uzaytirilsa, uning dastlabki 19 ga maydoni necha gektar bo‘ladi?",
    "a": [
      "304 ga",
      "152 ga",
      "35 ga",
      "76 ga"
    ],
    "c": 0,
    "explanation": "Tekislikdagi shaklning barcha chiziqli o‘lchamlari k marta o‘zgarsa, yuzasi k² marta o‘zgaradi.",
    "rationales": [
      "Chiziqli o‘lchamlar 4 marta oshsa, yuzalar nisbati k² = 4² = 16 marta oshadi: 19 × 16 = 304 ga.",
      "Formula chalkashligi: ikki tomon bo‘yicha k × k o‘rniga 2 × k koeffitsiyent qo‘llangan.",
      "Amal turi xatosi: ko‘paytirish (× k²) o‘rniga qo‘shish (+ k²) bajarilgan.",
      "O‘lchov darajasi xatosi: yuzani perimetr kabi chiziqli (k = 4) marta oshadi deb hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-ap-119",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Arifmetik progressiya yig‘indisi",
    "q": "O‘quv markazida birinchi kuni 11 ta, har keyingi kuni avvalgisidan 2 ta ko‘p masala yechildi. 14 kun davomida jami nechta masala yechiladi?",
    "a": [
      "37",
      "336",
      "350",
      "672"
    ],
    "c": 1,
    "explanation": "Arifmetik progressiyada avval oxirgi had aₙ = a₁ + (n−1)d, so‘ng Sₙ = (a₁ + aₙ)·n / 2 topiladi.",
    "rationales": [
      "Shartni noto‘g‘ri talqin qilish: barcha 14 kunlik yig‘indi S_14 o‘rniga faqat oxirgi 14-kungi miqdor a_14 topilgan.",
      "a_14 = 11 + (14−1)·2 = 37. Yig‘indi S_14 = (11 + 37)·14/2 = 336.",
      "Chegara xatosi (off-by-one): n-had formulasi a₁ + (n−1)d o‘rniga a₁ + nd deb olingan.",
      "Formula xatosi: (a₁ + aₙ)·n ko‘paytmasini 2 ga bo‘lish unutilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-tri-121",
    "cat": "math",
    "difficulty": "professor",
    "principle": "To‘g‘ri burchakli uchburchak balandligi",
    "q": "Katetlari 3 sm va 4 sm bo‘lgan to‘g‘ri burchakli uchburchakning gipotenuzasiga tushirilgan balandligi necha sm?",
    "a": [
      "24/5 sm",
      "6 sm",
      "12/5 sm",
      "7/5 sm"
    ],
    "c": 2,
    "explanation": "To‘g‘ri burchakli uchburchakda gipotenuzaga tushirilgan balandlik ikki xil yuza ifodasini tenglashtirish (a·b = c·h) orqali topiladi.",
    "rationales": [
      "Koeffitsiyent xatosi: S = c·h/2 = a·b/2 tenglikda ikkala tomondan 2 qisqartirilmasdan ortiqcha 2 ga ko‘paytirilgan.",
      "Kattalik almashuvi: balandlik o‘rniga uchburchak yuzi (a·b/2 = 6) topib qo‘yilgan.",
      "Pifagor teoremasiga ko‘ra gipotenuza c = √(3² + 4²) = 5 sm. Yuza usulidan: h = (a·b)/c = (3·4)/5 = 12/5 sm.",
      "Formula xatosi: katetlar ko‘paytmasi (a·b) o‘rniga yig‘indisi (a + b) gipotenuzaga bo‘lingan."
    ],
    "source": "bank"
  },
  {
    "id": "math-prob-123",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Mustaqil hodisalar ehtimoli (kamida bitta tegish)",
    "q": "Ikki mustaqil raqamli test sensorining bir martalik tekshiruvda signalni aniq ushlash ehtimolliklari mos ravishda 0,8 va 0,8 ga teng. Ikkala sensor birgalikda bir marta ishlaganda KAMIDA BITTA signal muvaffaqiyatli ushlanish ehtimoli necha foiz?",
    "a": [
      "96%",
      "80%",
      "4%",
      "64%"
    ],
    "c": 0,
    "explanation": "Mustaqil hodisalarda “kamida bittasi sodir bo‘lishi” ehtimoli P = 1 − (1 − p₁)(1 − p₂) formulasi bilan topiladi.",
    "rationales": [
      "Teskari hodisa (ikkalasi ham tegmasligi): (1 − 0,8)·(1 − 0,8) = 0,2·0,2 = 4%. Demak kamida bittasi tegishi = 100% − 4% = 96%.",
      "O‘rtacha qiymat xatosi: ehtimolliklar mustaqillik qoidasi o‘rniga oddiy arifmetik o‘rta bilan o‘lchangan.",
      "Teskari hodisaning o‘zini qoldirish: ikkala sensorning ham signalni o‘tkazib yuborish ehtimoli olingan.",
      "Savol almashuvi: “kamida bittasi” o‘rniga “ikkalasi ham bir vaqtda tegishi” (0,8·0,8) hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-coord-125",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Koordinata tekisligida Evklid masofasi",
    "q": "Geodezik koordinata to‘rida kuzatuv stansiyasi A(6; 1) nuqtada, meteorologik datchik esa B(14; 16) nuqtada joylashgan (1 birlik = 1 km). Ikkala nuqta orasidagi to‘g‘ri chiziqli masofani toping.",
    "a": [
      "23 km",
      "289 km",
      "17 km",
      "7 km"
    ],
    "c": 2,
    "explanation": "Ikki nuqta orasidagi to‘g‘ri masofa Pifagor teoremasi bilan d = √((x₂−x₁)² + (y₂−y₁)²) ko‘rinishida topiladi.",
    "rationales": [
      "Manxetten metrikasi xatosi: to‘g‘ri chiziq (Pifagor) o‘rniga o‘qlar bo‘ylab farqlar (Δx + Δy) qo‘shilgan.",
      "Tugallanmagan amal: Δx² + Δy² yig‘indisidan kvadrat ildiz chiqarish unutilgan.",
      "Δx = 14 − 6 = 8, Δy = 16 − 1 = 15. Masofa d = √(8² + 15²) = √289 = 17 km.",
      "Koordinata farqi xatosi: |Δy − Δx| olinib, vektor qo‘shilishi noto‘g‘ri talqin qilingan."
    ],
    "source": "bank"
  },
  {
    "id": "math-vieta-127",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Viyet teoremasi va kvadrat yig‘indi",
    "q": "x² − 11x + 28 = 0 tenglamaning ildizlari x₁ va x₂ bo‘lsa, x₁² + x₂² ifodaning qiymatini toping.",
    "a": [
      "121",
      "65",
      "93",
      "177"
    ],
    "c": 1,
    "explanation": "Ildizlarni alohida topmasdan Viyet teoremasi orqali simmetrik ifoda x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ shaklida yechiladi.",
    "rationales": [
      "Mantiqiy xato: (x₁ + x₂)² ni x₁² + x₂² ga teng deb hisoblab, 2x₁x₂ had e’tiborsiz qoldirilgan.",
      "Viyet teoremasiga ko‘ra x₁ + x₂ = 11 va x₁x₂ = 28. Demak, x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 11² − 2·28 = 65.",
      "Koeffitsiyent xatosi: qisqa ko‘paytirish formulasidagi 2 ko‘paytuvchisi tushib qolgan (11² − 28).",
      "Ishora xatosi: (x₁ + x₂)² − 2x₁x₂ o‘rniga + 2x₁x₂ qo‘shib yuborilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-pct-128",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Ketma-ket foiz o‘zgarishi",
    "q": "Ombor zaxirasi dastlab 800 tonna edi. Avval u 50% ga oshirildi, so‘ng yangi hajmdan 10% kamaytirildi. Yakuniy zaxira necha tonna bo‘ladi?",
    "a": [
      "1 080 t",
      "1 200 t",
      "440 t",
      "1 120 t"
    ],
    "c": 0,
    "explanation": "Ketma-ket foiz o‘zgarishlari qo‘shilmaydi, balki ko‘paytiriladi: B × (1 + 50/100) × (1 − 10/100).",
    "rationales": [
      "50% oshgach 1 200 t bo‘ladi; shundan 10% kamaysa 1 200 × 0.9 = 1 080 t qoladi.",
      "Tugallanmagan amal: faqat birinchi bosqich (+50%) hisoblanib, ikkinchi shart bajarilmagan.",
      "Tartib va ishora almashuvi: oshirish va kamaytirish foizlari teskari yo‘nalishda hisoblangan.",
      "Chiziqli foiz xatosi: ikkinchi foiz yangi bazaga emas, dastlabki bazaga nisbatan (+50% − 10% = +40%) qo‘llangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-log-132",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Logarifm xossalari",
    "q": "log_2(4) + log_2(2) − log_2(4) ifodaning qiymatini hisoblang.",
    "a": [
      "5",
      "2",
      "1",
      "0"
    ],
    "c": 2,
    "explanation": "Bir xil asosli logarifmlar yig‘indisi ko‘paytmaga, ayirmasi esa jamoaga teng.",
    "rationales": [
      "Ishora xatosi: ayiriladigan logarifm (bo‘lish) ham qo‘shib yuborilgan.",
      "Tugallanmagan yechim: (4·2)/4 = 2 argumenti topilgan, ammo 2 asosli logarifm olinmagan.",
      "log_2(4·2/4) = log_2(2^(2+1−2)) = 1.",
      "Xossa buzilishi: logarifmlar yig‘indisida darajalar qo‘shilishi o‘rniga ko‘paytirilgan (2×1 − 2)."
    ],
    "source": "bank"
  },
  {
    "id": "math-ap-133",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Arifmetik progressiya yig‘indisi",
    "q": "O‘quv markazida birinchi kuni 5 ta, har keyingi kuni avvalgisidan 6 ta ko‘p masala yechildi. 11 kun davomida jami nechta masala yechiladi?",
    "a": [
      "770",
      "418",
      "385",
      "65"
    ],
    "c": 2,
    "explanation": "Arifmetik progressiyada avval oxirgi had aₙ = a₁ + (n−1)d, so‘ng Sₙ = (a₁ + aₙ)·n / 2 topiladi.",
    "rationales": [
      "Formula xatosi: (a₁ + aₙ)·n ko‘paytmasini 2 ga bo‘lish unutilgan.",
      "Chegara xatosi (off-by-one): n-had formulasi a₁ + (n−1)d o‘rniga a₁ + nd deb olingan.",
      "a_11 = 5 + (11−1)·6 = 65. Yig‘indi S_11 = (5 + 65)·11/2 = 385.",
      "Shartni noto‘g‘ri talqin qilish: barcha 11 kunlik yig‘indi S_11 o‘rniga faqat oxirgi 11-kungi miqdor a_11 topilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-work-134",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Birgalikdagi ish unumdorligi",
    "q": "1-muhandis guruhi xandaqni yolg‘iz 16 soatda, 2-guruh esa 48 soatda tayyorlaydi. Avval 1-guruh yolg‘iz 4 soat ishladi, so‘ng 2-guruh qo‘shildi. Qolgan ishni ikkala guruh birgalikda necha soatda tugatadi?",
    "a": [
      "12 soat",
      "9 soat",
      "13 soat",
      "32 soat"
    ],
    "c": 1,
    "explanation": "Ish masalalarida vaqtlar emas, unumdorliklar (1/t₁ + 1/t₂) qo‘shiladi va avval bajarilgan ulush chegirib tashlanadi.",
    "rationales": [
      "Birinchi bosqichni unutish: 1-guruhning 4 soatlik yakka ishi ayirilmasdan, butun ish ikki guruhga bo‘lingan (48 / 4 = 12 soat).",
      "4 soatda 4/16 = 1/4 ish bajariladi. Qoldiq: 1 − 1/4 = 3/4. Birgalikdagi tezlik: 1/16 + 1/48 = 1/12. Qolgan vaqt = (3/4) ÷ (1/12) = 9 soat.",
      "Savol shartidan chetlanish: faqat qolgan qism vaqti o‘rniga umumiy vaqt (birgalikda 9 + 4 = 13 soat) hisoblangan.",
      "Arifmetik o‘rta xatosi: ish unumdorliklari (1/t) qo‘shilishi o‘rniga vaqtlarning o‘rtachasi ((16 + 48) / 2 = 32 soat) olingan."
    ],
    "source": "bank"
  },
  {
    "id": "math-coord-139",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Koordinata tekisligida Evklid masofasi",
    "q": "Geodezik koordinata to‘rida kuzatuv stansiyasi A(2; 3) nuqtada, meteorologik datchik esa B(7; 15) nuqtada joylashgan (1 birlik = 1 km). Ikkala nuqta orasidagi to‘g‘ri chiziqli masofani toping.",
    "a": [
      "169 km",
      "17 km",
      "13 km",
      "7 km"
    ],
    "c": 2,
    "explanation": "Ikki nuqta orasidagi to‘g‘ri masofa Pifagor teoremasi bilan d = √((x₂−x₁)² + (y₂−y₁)²) ko‘rinishida topiladi.",
    "rationales": [
      "Tugallanmagan amal: Δx² + Δy² yig‘indisidan kvadrat ildiz chiqarish unutilgan.",
      "Manxetten metrikasi xatosi: to‘g‘ri chiziq (Pifagor) o‘rniga o‘qlar bo‘ylab farqlar (Δx + Δy) qo‘shilgan.",
      "Δx = 7 − 2 = 5, Δy = 15 − 3 = 12. Masofa d = √(5² + 12²) = √169 = 13 km.",
      "Koordinata farqi xatosi: |Δy − Δx| olinib, vektor qo‘shilishi noto‘g‘ri talqin qilingan."
    ],
    "source": "bank"
  },
  {
    "id": "math-pct-142",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Ketma-ket foiz o‘zgarishi",
    "q": "Ombor zaxirasi dastlab 1 000 tonna edi. Avval u 40% ga oshirildi, so‘ng yangi hajmdan 10% kamaytirildi. Yakuniy zaxira necha tonna bo‘ladi?",
    "a": [
      "1 300 t",
      "1 400 t",
      "660 t",
      "1 260 t"
    ],
    "c": 3,
    "explanation": "Ketma-ket foiz o‘zgarishlari qo‘shilmaydi, balki ko‘paytiriladi: B × (1 + 40/100) × (1 − 10/100).",
    "rationales": [
      "Chiziqli foiz xatosi: ikkinchi foiz yangi bazaga emas, dastlabki bazaga nisbatan (+40% − 10% = +30%) qo‘llangan.",
      "Tugallanmagan amal: faqat birinchi bosqich (+40%) hisoblanib, ikkinchi shart bajarilmagan.",
      "Tartib va ishora almashuvi: oshirish va kamaytirish foizlari teskari yo‘nalishda hisoblangan.",
      "40% oshgach 1 400 t bo‘ladi; shundan 10% kamaysa 1 400 × 0.9 = 1 260 t qoladi."
    ],
    "source": "bank"
  },
  {
    "id": "math-comb-143",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Kombinatorika: to‘ldiruvchi to‘plam usuli",
    "q": "5 nafar magistr va 6 nafar bakalavrdan iborat tarkibdan kamida 1 nafar magistr qatnashadigan 3 kishilik tadqiqot guruhini necha xil usulda tuzish mumkin?",
    "a": [
      "20",
      "75",
      "225",
      "145"
    ],
    "c": 3,
    "explanation": "“Kamida bitta” sharti doimo umumiy kombinatsiyalardan teskari holatni (birorta ham magistr yo‘q) ayirish orqali xatosiz topiladi.",
    "rationales": [
      "Teskari hodisa xatosi: magistrlar umuman qatnashmaydigan guruhlar soni topilgan.",
      "Shartni toraytirish: “kamida 1 nafar” o‘rniga “aynan 1 nafar” magistrli guruhlar soni hisoblangan.",
      "Takroriy sanash xatosi: 1 magistrni tanlab qolganlarini umumiy guruhdan olish (C(5,1)·C(10,2)) ko‘p magistrli guruhlarni bir necha bor sanab yuboradi.",
      "Jami C(11, 3) = 165 usuldan magistrsiz C(6, 3) = 20 usul ayriladi: 165 − 20 = 145."
    ],
    "source": "bank"
  },
  {
    "id": "math-log-146",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Logarifm xossalari",
    "q": "log_2(4) + log_2(8) − log_2(2) ifodaning qiymatini hisoblang.",
    "a": [
      "5",
      "4",
      "6",
      "16"
    ],
    "c": 1,
    "explanation": "Bir xil asosli logarifmlar yig‘indisi ko‘paytmaga, ayirmasi esa jamoaga teng.",
    "rationales": [
      "Xossa buzilishi: logarifmlar yig‘indisida darajalar qo‘shilishi o‘rniga ko‘paytirilgan (2×3 − 1).",
      "log_2(4·8/2) = log_2(2^(2+3−1)) = 4.",
      "Ishora xatosi: ayiriladigan logarifm (bo‘lish) ham qo‘shib yuborilgan.",
      "Tugallanmagan yechim: (4·8)/2 = 16 argumenti topilgan, ammo 2 asosli logarifm olinmagan."
    ],
    "source": "bank"
  },
  {
    "id": "math-ap-147",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Arifmetik progressiya yig‘indisi",
    "q": "O‘quv markazida birinchi kuni 3 ta, har keyingi kuni avvalgisidan 4 ta ko‘p masala yechildi. 15 kun davomida jami nechta masala yechiladi?",
    "a": [
      "465",
      "59",
      "930",
      "495"
    ],
    "c": 0,
    "explanation": "Arifmetik progressiyada avval oxirgi had aₙ = a₁ + (n−1)d, so‘ng Sₙ = (a₁ + aₙ)·n / 2 topiladi.",
    "rationales": [
      "a_15 = 3 + (15−1)·4 = 59. Yig‘indi S_15 = (3 + 59)·15/2 = 465.",
      "Shartni noto‘g‘ri talqin qilish: barcha 15 kunlik yig‘indi S_15 o‘rniga faqat oxirgi 15-kungi miqdor a_15 topilgan.",
      "Formula xatosi: (a₁ + aₙ)·n ko‘paytmasini 2 ga bo‘lish unutilgan.",
      "Chegara xatosi (off-by-one): n-had formulasi a₁ + (n−1)d o‘rniga a₁ + nd deb olingan."
    ],
    "source": "bank"
  },
  {
    "id": "math-work-148",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Birgalikdagi ish unumdorligi",
    "q": "1-muhandis guruhi xandaqni yolg‘iz 8 soatda, 2-guruh esa 24 soatda tayyorlaydi. Avval 1-guruh yolg‘iz 4 soat ishladi, so‘ng 2-guruh qo‘shildi. Qolgan ishni ikkala guruh birgalikda necha soatda tugatadi?",
    "a": [
      "6 soat",
      "3 soat",
      "7 soat",
      "16 soat"
    ],
    "c": 1,
    "explanation": "Ish masalalarida vaqtlar emas, unumdorliklar (1/t₁ + 1/t₂) qo‘shiladi va avval bajarilgan ulush chegirib tashlanadi.",
    "rationales": [
      "Birinchi bosqichni unutish: 1-guruhning 4 soatlik yakka ishi ayirilmasdan, butun ish ikki guruhga bo‘lingan.",
      "4 soatda 4/8 ish bajariladi. Qoldiq: 1 − 4/8 = 4/8. Birgalikdagi tezlik: 1/8 + 1/24. Qolgan vaqt = 3 soat.",
      "Savol shartidan chetlanish: faqat qolgan qism vaqti o‘rniga umumiy vaqt (birgalikda + 4 soat) hisoblangan.",
      "Arifmetik o‘rta xatosi: ish unumdorliklari (1/t) qo‘shilishi o‘rniga vaqtlarning o‘rtachasi olingan."
    ],
    "source": "bank"
  },
  {
    "id": "math-tri-149",
    "cat": "math",
    "difficulty": "professor",
    "principle": "To‘g‘ri burchakli uchburchak balandligi",
    "q": "Katetlari 6 sm va 8 sm bo‘lgan to‘g‘ri burchakli uchburchakning gipotenuzasiga tushirilgan balandligi necha sm?",
    "a": [
      "24 sm",
      "48/5 sm",
      "24/5 sm",
      "7/5 sm"
    ],
    "c": 2,
    "explanation": "To‘g‘ri burchakli uchburchakda gipotenuzaga tushirilgan balandlik ikki xil yuza ifodasini tenglashtirish (a·b = c·h) orqali topiladi.",
    "rationales": [
      "Kattalik almashuvi: balandlik o‘rniga uchburchak yuzi (a·b/2 = 24) topib qo‘yilgan.",
      "Koeffitsiyent xatosi: S = c·h/2 = a·b/2 tenglikda ikkala tomondan 2 qisqartirilmasdan ortiqcha 2 ga ko‘paytirilgan.",
      "Pifagor teoremasiga ko‘ra gipotenuza c = √(6² + 8²) = 10 sm. Yuza usulidan: h = (a·b)/c = (6·8)/10 = 24/5 sm.",
      "Formula xatosi: katetlar ko‘paytmasi (a·b) o‘rniga yig‘indisi (a + b) gipotenuzaga bo‘lingan."
    ],
    "source": "bank"
  },
  {
    "id": "math-sys-150",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Chiziqli tenglamalar sistemasi",
    "q": "Avtoparkda jami 14 ta 6 g‘ildirakli yuk mashinasi va 4 g‘ildirakli yengil mashina bor. Barcha mashinalarning g‘ildiraklari jami 74 ta bo‘lsa, nechta 6 g‘ildirakli yuk mashinasi mavjud?",
    "a": [
      "7 ta",
      "5 ta",
      "18 ta",
      "9 ta"
    ],
    "c": 3,
    "explanation": "Ikki noma’lumli shartlarda bir o‘zgaruvchini yo‘qotish (masalan, hammasini 4 g‘ildirakli deb faraz qilib ortiqcha g‘ildiraklarni 2 ga bo‘lish) aniq yechim beradi.",
    "rationales": [
      "Taxminiy teng bo‘lish: tizimli tenglama tuzmay, umumiy son teng ikkiga bo‘lingan.",
      "O‘zgaruvchilarni adashtirish: 6 g‘ildirakli mashinalar (x) o‘rniga 4 g‘ildirakli mashinalar soni (y = 5) ko‘rsatilgan.",
      "Shartni soddalashtirish: g‘ildiraklar yig‘indisi faqat 4 ga bo‘linib, ikkinchi turdagi mashinalar farqi hisobga olinmagan.",
      "x + y = 14 va 6x + 4y = 74. Bundan 2x = 74 − 4·14 = 18, ya’ni x = 9 ta."
    ],
    "source": "bank"
  },
  {
    "id": "math-prob-151",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Mustaqil hodisalar ehtimoli (kamida bitta tegish)",
    "q": "Ikki mustaqil raqamli test sensorining bir martalik tekshiruvda signalni aniq ushlash ehtimolliklari mos ravishda 0,9 va 0,8 ga teng. Ikkala sensor birgalikda bir marta ishlaganda KAMIDA BITTA signal muvaffaqiyatli ushlanish ehtimoli necha foiz?",
    "a": [
      "98%",
      "72%",
      "2%",
      "85%"
    ],
    "c": 0,
    "explanation": "Mustaqil hodisalarda “kamida bittasi sodir bo‘lishi” ehtimoli P = 1 − (1 − p₁)(1 − p₂) formulasi bilan topiladi.",
    "rationales": [
      "Teskari hodisa (ikkalasi ham tegmasligi): (1 − 0,9)·(1 − 0,8) = 0,1·0,2 = 2%. Demak kamida bittasi tegishi = 100% − 2% = 98%.",
      "Savol almashuvi: “kamida bittasi” o‘rniga “ikkalasi ham bir vaqtda tegishi” (0,9·0,8) hisoblangan.",
      "Teskari hodisaning o‘zini qoldirish: ikkala sensorning ham signalni o‘tkazib yuborish ehtimoli olingan.",
      "O‘rtacha qiymat xatosi: ehtimolliklar mustaqillik qoidasi o‘rniga oddiy arifmetik o‘rta bilan o‘lchangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-coord-153",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Koordinata tekisligida Evklid masofasi",
    "q": "Geodezik koordinata to‘rida kuzatuv stansiyasi A(3; 4) nuqtada, meteorologik datchik esa B(8; 16) nuqtada joylashgan (1 birlik = 1 km). Ikkala nuqta orasidagi to‘g‘ri chiziqli masofani toping.",
    "a": [
      "17 km",
      "169 km",
      "13 km",
      "7 km"
    ],
    "c": 2,
    "explanation": "Ikki nuqta orasidagi to‘g‘ri masofa Pifagor teoremasi bilan d = √((x₂−x₁)² + (y₂−y₁)²) ko‘rinishida topiladi.",
    "rationales": [
      "Manxetten metrikasi xatosi: to‘g‘ri chiziq (Pifagor) o‘rniga o‘qlar bo‘ylab farqlar (Δx + Δy) qo‘shilgan.",
      "Tugallanmagan amal: Δx² + Δy² yig‘indisidan kvadrat ildiz chiqarish unutilgan.",
      "Δx = 8 − 3 = 5, Δy = 16 − 4 = 12. Masofa d = √(5² + 12²) = √169 = 13 km.",
      "Koordinata farqi xatosi: |Δy − Δx| olinib, vektor qo‘shilishi noto‘g‘ri talqin qilingan."
    ],
    "source": "bank"
  },
  {
    "id": "math-ineq-154",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Kvadrat tengsizlikning butun yechimlari soni",
    "q": "x² + 2x − 8 ≤ 0 kvadrat tengsizlikni qanoatlantiradigan barcha butun sonlar nechta?",
    "a": [
      "7 ta",
      "6 ta",
      "3 ta",
      "5 ta"
    ],
    "c": 0,
    "explanation": "[a; b] yopiq oraliqdagi butun sonlar sonini topishda har ikkala chegara kirgani uchun b − a + 1 formulasi qo‘llanadi.",
    "rationales": [
      "Tenglama ildizlari x₁ = -4 va x₂ = 2. Nostrogo tengsizlik (≤ 0) bo‘lgani uchun yechim [-4; 2] kesma bo‘lib, 2 − (-4) + 1 = 7 ta butun sonni o‘z ichiga oladi.",
      "Sanoq xatosi (off-by-one): [a; b] kesmadagi butun sonlar soni (b − a + 1) o‘rniga (b − a) hisoblangan.",
      "Manfiy qismni yo‘qotish: faqat noldan katta-teng ([0; 2]) butun yechimlar sanalgan.",
      "Chegara sharti xatosi: “≤ 0” o‘rniga qat’iy “< 0” deb qarab, chegara ildizlari (-4 va 2) tashlab yuborilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-vieta-155",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Viyet teoremasi va kvadrat yig‘indi",
    "q": "x² − 12x + 20 = 0 tenglamaning ildizlari x₁ va x₂ bo‘lsa, x₁² + x₂² ifodaning qiymatini toping.",
    "a": [
      "184",
      "104",
      "124",
      "144"
    ],
    "c": 1,
    "explanation": "Ildizlarni alohida topmasdan Viyet teoremasi orqali simmetrik ifoda x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ shaklida yechiladi.",
    "rationales": [
      "Ishora xatosi: (x₁ + x₂)² − 2x₁x₂ o‘rniga + 2x₁x₂ qo‘shib yuborilgan.",
      "Viyet teoremasiga ko‘ra x₁ + x₂ = 12 va x₁x₂ = 20. Demak, x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 12² − 2·20 = 104.",
      "Koeffitsiyent xatosi: qisqa ko‘paytirish formulasidagi 2 ko‘paytuvchisi tushib qolgan (12² − 20).",
      "Mantiqiy xato: (x₁ + x₂)² ni x₁² + x₂² ga teng deb hisoblab, 2x₁x₂ had e’tiborsiz qoldirilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-pct-156",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Ketma-ket foiz o‘zgarishi",
    "q": "Ombor zaxirasi dastlab 200 tonna edi. Avval u 20% ga oshirildi, so‘ng yangi hajmdan 10% kamaytirildi. Yakuniy zaxira necha tonna bo‘ladi?",
    "a": [
      "216 t",
      "240 t",
      "176 t",
      "220 t"
    ],
    "c": 0,
    "explanation": "Ketma-ket foiz o‘zgarishlari qo‘shilmaydi, balki ko‘paytiriladi: B × (1 + 20/100) × (1 − 10/100).",
    "rationales": [
      "20% oshgach 240 t bo‘ladi; shundan 10% kamaysa 240 × 0.9 = 216 t qoladi.",
      "Tugallanmagan amal: faqat birinchi bosqich (+20%) hisoblanib, ikkinchi shart bajarilmagan.",
      "Tartib va ishora almashuvi: oshirish va kamaytirish foizlari teskari yo‘nalishda hisoblangan.",
      "Chiziqli foiz xatosi: ikkinchi foiz yangi bazaga emas, dastlabki bazaga nisbatan (+20% − 10% = +10%) qo‘llangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-comb-157",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Kombinatorika: to‘ldiruvchi to‘plam usuli",
    "q": "4 nafar magistr va 4 nafar bakalavrdan iborat tarkibdan kamida 1 nafar magistr qatnashadigan 3 kishilik tadqiqot guruhini necha xil usulda tuzish mumkin?",
    "a": [
      "4",
      "84",
      "52",
      "24"
    ],
    "c": 2,
    "explanation": "“Kamida bitta” sharti doimo umumiy kombinatsiyalardan teskari holatni (birorta ham magistr yo‘q) ayirish orqali xatosiz topiladi.",
    "rationales": [
      "Teskari hodisa xatosi: magistrlar umuman qatnashmaydigan guruhlar soni topilgan.",
      "Takroriy sanash xatosi: 1 magistrni tanlab qolganlarini umumiy guruhdan olish (C(4,1)·C(7,2)) ko‘p magistrli guruhlarni bir necha bor sanab yuboradi.",
      "Jami C(8, 3) = 56 usuldan magistrsiz C(4, 3) = 4 usul ayriladi: 56 − 4 = 52.",
      "Shartni toraytirish: “kamida 1 nafar” o‘rniga “aynan 1 nafar” magistrli guruhlar soni hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-log-160",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Logarifm xossalari",
    "q": "log_2(16) + log_2(2) − log_2(4) ifodaning qiymatini hisoblang.",
    "a": [
      "7",
      "8",
      "3",
      "2"
    ],
    "c": 2,
    "explanation": "Bir xil asosli logarifmlar yig‘indisi ko‘paytmaga, ayirmasi esa jamoaga teng.",
    "rationales": [
      "Ishora xatosi: ayiriladigan logarifm (bo‘lish) ham qo‘shib yuborilgan.",
      "Tugallanmagan yechim: (16·2)/4 = 8 argumenti topilgan, ammo 2 asosli logarifm olinmagan.",
      "log_2(16·2/4) = log_2(2^(4+1−2)) = 3.",
      "Xossa buzilishi: logarifmlar yig‘indisida darajalar qo‘shilishi o‘rniga ko‘paytirilgan (4×1 − 2)."
    ],
    "source": "bank"
  },
  {
    "id": "math-ap-161",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Arifmetik progressiya yig‘indisi",
    "q": "O‘quv markazida birinchi kuni 6 ta, har keyingi kuni avvalgisidan 5 ta ko‘p masala yechildi. 10 kun davomida jami nechta masala yechiladi?",
    "a": [
      "285",
      "310",
      "570",
      "51"
    ],
    "c": 0,
    "explanation": "Arifmetik progressiyada avval oxirgi had aₙ = a₁ + (n−1)d, so‘ng Sₙ = (a₁ + aₙ)·n / 2 topiladi.",
    "rationales": [
      "a_10 = 6 + (10−1)·5 = 51. Yig‘indi S_10 = (6 + 51)·10/2 = 285.",
      "Chegara xatosi (off-by-one): n-had formulasi a₁ + (n−1)d o‘rniga a₁ + nd deb olingan.",
      "Formula xatosi: (a₁ + aₙ)·n ko‘paytmasini 2 ga bo‘lish unutilgan.",
      "Shartni noto‘g‘ri talqin qilish: barcha 10 kunlik yig‘indi S_10 o‘rniga faqat oxirgi 10-kungi miqdor a_10 topilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-sys-164",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Chiziqli tenglamalar sistemasi",
    "q": "Avtoparkda jami 15 ta 6 g‘ildirakli yuk mashinasi va 4 g‘ildirakli yengil mashina bor. Barcha mashinalarning g‘ildiraklari jami 80 ta bo‘lsa, nechta 6 g‘ildirakli yuk mashinasi mavjud?",
    "a": [
      "20 ta",
      "8 ta",
      "10 ta",
      "5 ta"
    ],
    "c": 2,
    "explanation": "Ikki noma’lumli shartlarda bir o‘zgaruvchini yo‘qotish (masalan, hammasini 4 g‘ildirakli deb faraz qilib ortiqcha g‘ildiraklarni 2 ga bo‘lish) aniq yechim beradi.",
    "rationales": [
      "Shartni soddalashtirish: g‘ildiraklar yig‘indisi faqat 4 ga bo‘linib, ikkinchi turdagi mashinalar farqi hisobga olinmagan.",
      "Taxminiy teng bo‘lish: tizimli tenglama tuzmay, umumiy son teng ikkiga bo‘lingan.",
      "x + y = 15 va 6x + 4y = 80. Bundan 2x = 80 − 4·15 = 20, ya’ni x = 10 ta.",
      "O‘zgaruvchilarni adashtirish: 6 g‘ildirakli mashinalar (x) o‘rniga 4 g‘ildirakli mashinalar soni (y = 5) ko‘rsatilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-coord-167",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Koordinata tekisligida Evklid masofasi",
    "q": "Geodezik koordinata to‘rida kuzatuv stansiyasi A(6; 3) nuqtada, meteorologik datchik esa B(15; 15) nuqtada joylashgan (1 birlik = 1 km). Ikkala nuqta orasidagi to‘g‘ri chiziqli masofani toping.",
    "a": [
      "15 km",
      "3 km",
      "225 km",
      "21 km"
    ],
    "c": 0,
    "explanation": "Ikki nuqta orasidagi to‘g‘ri masofa Pifagor teoremasi bilan d = √((x₂−x₁)² + (y₂−y₁)²) ko‘rinishida topiladi.",
    "rationales": [
      "Δx = 15 − 6 = 9, Δy = 15 − 3 = 12. Masofa d = √(9² + 12²) = √225 = 15 km.",
      "Koordinata farqi xatosi: |Δy − Δx| olinib, vektor qo‘shilishi noto‘g‘ri talqin qilingan.",
      "Tugallanmagan amal: Δx² + Δy² yig‘indisidan kvadrat ildiz chiqarish unutilgan.",
      "Manxetten metrikasi xatosi: to‘g‘ri chiziq (Pifagor) o‘rniga o‘qlar bo‘ylab farqlar (Δx + Δy) qo‘shilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-vieta-169",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Viyet teoremasi va kvadrat yig‘indi",
    "q": "x² − 16x + 63 = 0 tenglamaning ildizlari x₁ va x₂ bo‘lsa, x₁² + x₂² ifodaning qiymatini toping.",
    "a": [
      "256",
      "130",
      "382",
      "193"
    ],
    "c": 1,
    "explanation": "Ildizlarni alohida topmasdan Viyet teoremasi orqali simmetrik ifoda x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ shaklida yechiladi.",
    "rationales": [
      "Mantiqiy xato: (x₁ + x₂)² ni x₁² + x₂² ga teng deb hisoblab, 2x₁x₂ had e’tiborsiz qoldirilgan.",
      "Viyet teoremasiga ko‘ra x₁ + x₂ = 16 va x₁x₂ = 63. Demak, x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 16² − 2·63 = 130.",
      "Ishora xatosi: (x₁ + x₂)² − 2x₁x₂ o‘rniga + 2x₁x₂ qo‘shib yuborilgan.",
      "Koeffitsiyent xatosi: qisqa ko‘paytirish formulasidagi 2 ko‘paytuvchisi tushib qolgan (16² − 63)."
    ],
    "source": "bank"
  },
  {
    "id": "math-pct-170",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Ketma-ket foiz o‘zgarishi",
    "q": "Ombor zaxirasi dastlab 800 tonna edi. Avval u 25% ga oshirildi, so‘ng yangi hajmdan 20% kamaytirildi. Yakuniy zaxira necha tonna bo‘ladi?",
    "a": [
      "720 t",
      "1 000 t",
      "800 t",
      "840 t"
    ],
    "c": 2,
    "explanation": "Ketma-ket foiz o‘zgarishlari qo‘shilmaydi, balki ko‘paytiriladi: B × (1 + 25/100) × (1 − 20/100).",
    "rationales": [
      "Tartib va ishora almashuvi: oshirish va kamaytirish foizlari teskari yo‘nalishda hisoblangan.",
      "Tugallanmagan amal: faqat birinchi bosqich (+25%) hisoblanib, ikkinchi shart bajarilmagan.",
      "25% oshgach 1 000 t bo‘ladi; shundan 20% kamaysa 1 000 × 0.8 = 800 t qoladi.",
      "Chiziqli foiz xatosi: ikkinchi foiz yangi bazaga emas, dastlabki bazaga nisbatan (+25% − 20% = +5%) qo‘llangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-ap-175",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Arifmetik progressiya yig‘indisi",
    "q": "O‘quv markazida birinchi kuni 8 ta, har keyingi kuni avvalgisidan 3 ta ko‘p masala yechildi. 15 kun davomida jami nechta masala yechiladi?",
    "a": [
      "50",
      "457,5",
      "870",
      "435"
    ],
    "c": 3,
    "explanation": "Arifmetik progressiyada avval oxirgi had aₙ = a₁ + (n−1)d, so‘ng Sₙ = (a₁ + aₙ)·n / 2 topiladi.",
    "rationales": [
      "Shartni noto‘g‘ri talqin qilish: barcha 15 kunlik yig‘indi S_15 o‘rniga faqat oxirgi 15-kungi miqdor a_15 topilgan.",
      "Chegara xatosi (off-by-one): n-had formulasi a₁ + (n−1)d o‘rniga a₁ + nd deb olingan.",
      "Formula xatosi: (a₁ + aₙ)·n ko‘paytmasini 2 ga bo‘lish unutilgan.",
      "a_15 = 8 + (15−1)·3 = 50. Yig‘indi S_15 = (8 + 50)·15/2 = 435."
    ],
    "source": "bank"
  },
  {
    "id": "math-coord-181",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Koordinata tekisligida Evklid masofasi",
    "q": "Geodezik koordinata to‘rida kuzatuv stansiyasi A(1; 3) nuqtada, meteorologik datchik esa B(9; 18) nuqtada joylashgan (1 birlik = 1 km). Ikkala nuqta orasidagi to‘g‘ri chiziqli masofani toping.",
    "a": [
      "17 km",
      "7 km",
      "23 km",
      "289 km"
    ],
    "c": 0,
    "explanation": "Ikki nuqta orasidagi to‘g‘ri masofa Pifagor teoremasi bilan d = √((x₂−x₁)² + (y₂−y₁)²) ko‘rinishida topiladi.",
    "rationales": [
      "Δx = 9 − 1 = 8, Δy = 18 − 3 = 15. Masofa d = √(8² + 15²) = √289 = 17 km.",
      "Koordinata farqi xatosi: |Δy − Δx| olinib, vektor qo‘shilishi noto‘g‘ri talqin qilingan.",
      "Manxetten metrikasi xatosi: to‘g‘ri chiziq (Pifagor) o‘rniga o‘qlar bo‘ylab farqlar (Δx + Δy) qo‘shilgan.",
      "Tugallanmagan amal: Δx² + Δy² yig‘indisidan kvadrat ildiz chiqarish unutilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-ineq-182",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Kvadrat tengsizlikning butun yechimlari soni",
    "q": "x² − 2x − 24 ≤ 0 kvadrat tengsizlikni qanoatlantiradigan barcha butun sonlar nechta?",
    "a": [
      "9 ta",
      "10 ta",
      "7 ta",
      "11 ta"
    ],
    "c": 3,
    "explanation": "[a; b] yopiq oraliqdagi butun sonlar sonini topishda har ikkala chegara kirgani uchun b − a + 1 formulasi qo‘llanadi.",
    "rationales": [
      "Chegara sharti xatosi: “≤ 0” o‘rniga qat’iy “< 0” deb qarab, chegara ildizlari (-4 va 6) tashlab yuborilgan.",
      "Sanoq xatosi (off-by-one): [a; b] kesmadagi butun sonlar soni (b − a + 1) o‘rniga (b − a) hisoblangan.",
      "Manfiy qismni yo‘qotish: faqat noldan katta-teng ([0; 6]) butun yechimlar sanalgan.",
      "Tenglama ildizlari x₁ = -4 va x₂ = 6. Nostrogo tengsizlik (≤ 0) bo‘lgani uchun yechim [-4; 6] kesma bo‘lib, 6 − (-4) + 1 = 11 ta butun sonni o‘z ichiga oladi."
    ],
    "source": "bank"
  },
  {
    "id": "math-vieta-183",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Viyet teoremasi va kvadrat yig‘indi",
    "q": "x² − 9x + 20 = 0 tenglamaning ildizlari x₁ va x₂ bo‘lsa, x₁² + x₂² ifodaning qiymatini toping.",
    "a": [
      "81",
      "121",
      "41",
      "61"
    ],
    "c": 2,
    "explanation": "Ildizlarni alohida topmasdan Viyet teoremasi orqali simmetrik ifoda x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ shaklida yechiladi.",
    "rationales": [
      "Mantiqiy xato: (x₁ + x₂)² ni x₁² + x₂² ga teng deb hisoblab, 2x₁x₂ had e’tiborsiz qoldirilgan.",
      "Ishora xatosi: (x₁ + x₂)² − 2x₁x₂ o‘rniga + 2x₁x₂ qo‘shib yuborilgan.",
      "Viyet teoremasiga ko‘ra x₁ + x₂ = 9 va x₁x₂ = 20. Demak, x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 9² − 2·20 = 41.",
      "Koeffitsiyent xatosi: qisqa ko‘paytirish formulasidagi 2 ko‘paytuvchisi tushib qolgan (9² − 20)."
    ],
    "source": "bank"
  },
  {
    "id": "math-pct-184",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Ketma-ket foiz o‘zgarishi",
    "q": "Ombor zaxirasi dastlab 400 tonna edi. Avval u 25% ga oshirildi, so‘ng yangi hajmdan 20% kamaytirildi. Yakuniy zaxira necha tonna bo‘ladi?",
    "a": [
      "420 t",
      "360 t",
      "400 t",
      "500 t"
    ],
    "c": 2,
    "explanation": "Ketma-ket foiz o‘zgarishlari qo‘shilmaydi, balki ko‘paytiriladi: B × (1 + 25/100) × (1 − 20/100).",
    "rationales": [
      "Chiziqli foiz xatosi: ikkinchi foiz yangi bazaga emas, dastlabki bazaga nisbatan (+25% − 20% = +5%) qo‘llangan.",
      "Tartib va ishora almashuvi: oshirish va kamaytirish foizlari teskari yo‘nalishda hisoblangan.",
      "25% oshgach 500 t bo‘ladi; shundan 20% kamaysa 500 × 0.8 = 400 t qoladi.",
      "Tugallanmagan amal: faqat birinchi bosqich (+25%) hisoblanib, ikkinchi shart bajarilmagan."
    ],
    "source": "bank"
  },
  {
    "id": "math-rel-186",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Nisbiy tezlik va quvib yetish dinamikasi",
    "q": "1-kolonna 60 km/soat tezlikda yo‘lga chiqdi. Oradan 1 soat o‘tgach, 2-kolonna xuddi shu yo‘nalishda 90 km/soat tezlik bilan ortidan chiqdi. 2-kolonna necha soatdan keyin 1-kolonnani quvib yetadi?",
    "a": [
      "0,4 soat",
      "180 soat",
      "3 soat",
      "2 soat"
    ],
    "c": 3,
    "explanation": "Bir yo‘nalishda quvib yetishda nisbiy tezlik v₂ − v₁ ga teng; dastlabki masofa esa birinchi harakatlanuvchining t₀ vaqtdagi yo‘li (v₁·t₀) bilan aniqlanadi.",
    "rationales": [
      "Yo‘nalish xatosi: bir tomonga harakatda tezliklar ayirilishi o‘rniga qarama-qarshi harakatdagidek qo‘shilgan (60 + 90).",
      "Kattalik almashuvi: quvib yetish vaqti o‘rniga uchrashish nuqtasigacha bosilgan masofa qiymati olingan.",
      "Sanoq boshi xatosi: 2-kolonna chiqqandan keyingi vaqtga 1-kolonnaning oldindagi 1 soati ham qo‘shib yuborilgan.",
      "Boshlang‘ich masofa S = 60 × 1 = 60 km. Nisbiy tezlik Δv = 90 − 60 = 30 km/soat. Vaqt t = 60 / 30 = 2 soat."
    ],
    "source": "bank"
  },
  {
    "id": "math-scale-187",
    "cat": "math",
    "difficulty": "professor",
    "principle": "O‘xshashlik va o‘lchov darajasi",
    "q": "To‘g‘ri to‘rtburchak shaklidagi tajriba maydonchasining har bir tomoni 3 marta uzaytirilsa, uning dastlabki 15 ga maydoni necha gektar bo‘ladi?",
    "a": [
      "90 ga",
      "135 ga",
      "24 ga",
      "45 ga"
    ],
    "c": 1,
    "explanation": "Tekislikdagi shaklning barcha chiziqli o‘lchamlari k marta o‘zgarsa, yuzasi k² marta o‘zgaradi.",
    "rationales": [
      "Formula chalkashligi: ikki tomon bo‘yicha k × k o‘rniga 2 × k koeffitsiyent qo‘llangan.",
      "Chiziqli o‘lchamlar 3 marta oshsa, yuzalar nisbati k² = 3² = 9 marta oshadi: 15 × 9 = 135 ga.",
      "Amal turi xatosi: ko‘paytirish (× k²) o‘rniga qo‘shish (+ k²) bajarilgan.",
      "O‘lchov darajasi xatosi: yuzani perimetr kabi chiziqli (k = 3) marta oshadi deb hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-log-188",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Logarifm xossalari",
    "q": "log_2(8) + log_2(2) − log_2(2) ifodaning qiymatini hisoblang.",
    "a": [
      "2",
      "3",
      "5",
      "8"
    ],
    "c": 1,
    "explanation": "Bir xil asosli logarifmlar yig‘indisi ko‘paytmaga, ayirmasi esa jamoaga teng.",
    "rationales": [
      "Xossa buzilishi: logarifmlar yig‘indisida darajalar qo‘shilishi o‘rniga ko‘paytirilgan (3×1 − 1).",
      "log_2(8·2/2) = log_2(2^(3+1−1)) = 3.",
      "Ishora xatosi: ayiriladigan logarifm (bo‘lish) ham qo‘shib yuborilgan.",
      "Tugallanmagan yechim: (8·2)/2 = 8 argumenti topilgan, ammo 2 asosli logarifm olinmagan."
    ],
    "source": "bank"
  },
  {
    "id": "math-ap-189",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Arifmetik progressiya yig‘indisi",
    "q": "O‘quv markazida birinchi kuni 8 ta, har keyingi kuni avvalgisidan 5 ta ko‘p masala yechildi. 12 kun davomida jami nechta masala yechiladi?",
    "a": [
      "852",
      "456",
      "63",
      "426"
    ],
    "c": 3,
    "explanation": "Arifmetik progressiyada avval oxirgi had aₙ = a₁ + (n−1)d, so‘ng Sₙ = (a₁ + aₙ)·n / 2 topiladi.",
    "rationales": [
      "Formula xatosi: (a₁ + aₙ)·n ko‘paytmasini 2 ga bo‘lish unutilgan.",
      "Chegara xatosi (off-by-one): n-had formulasi a₁ + (n−1)d o‘rniga a₁ + nd deb olingan.",
      "Shartni noto‘g‘ri talqin qilish: barcha 12 kunlik yig‘indi S_12 o‘rniga faqat oxirgi 12-kungi miqdor a_12 topilgan.",
      "a_12 = 8 + (12−1)·5 = 63. Yig‘indi S_12 = (8 + 63)·12/2 = 426."
    ],
    "source": "bank"
  },
  {
    "id": "math-sys-192",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Chiziqli tenglamalar sistemasi",
    "q": "Avtoparkda jami 23 ta 6 g‘ildirakli yuk mashinasi va 4 g‘ildirakli yengil mashina bor. Barcha mashinalarning g‘ildiraklari jami 122 ta bo‘lsa, nechta 6 g‘ildirakli yuk mashinasi mavjud?",
    "a": [
      "12 ta",
      "30 ta",
      "15 ta",
      "8 ta"
    ],
    "c": 2,
    "explanation": "Ikki noma’lumli shartlarda bir o‘zgaruvchini yo‘qotish (masalan, hammasini 4 g‘ildirakli deb faraz qilib ortiqcha g‘ildiraklarni 2 ga bo‘lish) aniq yechim beradi.",
    "rationales": [
      "Taxminiy teng bo‘lish: tizimli tenglama tuzmay, umumiy son teng ikkiga bo‘lingan.",
      "Shartni soddalashtirish: g‘ildiraklar yig‘indisi faqat 4 ga bo‘linib, ikkinchi turdagi mashinalar farqi hisobga olinmagan.",
      "x + y = 23 va 6x + 4y = 122. Bundan 2x = 122 − 4·23 = 30, ya’ni x = 15 ta.",
      "O‘zgaruvchilarni adashtirish: 6 g‘ildirakli mashinalar (x) o‘rniga 4 g‘ildirakli mashinalar soni (y = 8) ko‘rsatilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-gp-194",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Geometrik progressiya yig‘indisi",
    "q": "Aloqa tarmog‘ida 1-bosqichda 2 ta tugun, har keyingi bosqichda esa avvalgisidan 3 marta ko‘p tugun ulanadi. Jami 4 ta bosqich davomida nechta tugun ulanadi?",
    "a": [
      "54 ta",
      "80 ta",
      "26 ta",
      "160 ta"
    ],
    "c": 1,
    "explanation": "Geometrik progressiyada q ≠ 1 bo‘lganda dastlabki n ta had yig‘indisi Sₙ = b₁(qⁿ − 1)/(q − 1) ga teng.",
    "rationales": [
      "Shart almashuvi: barcha 4 bosqich yig‘indisi S_4 o‘rniga faqat 4-bosqichdagi had b_4 topilgan.",
      "b₁ = 2, q = 3, n = 4. S_4 = b₁(qⁿ − 1)/(q − 1) = 2·(81 − 1)/(3 − 1) = 80 ta.",
      "Daraja xatosi (off-by-one): qⁿ o‘rniga qⁿ⁻¹ qo‘yilgan.",
      "Maxrajni unutish: formula maxrajidagi (q − 1) bo‘lishi bajarilmagan."
    ],
    "source": "bank"
  },
  {
    "id": "math-coord-195",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Koordinata tekisligida Evklid masofasi",
    "q": "Geodezik koordinata to‘rida kuzatuv stansiyasi A(6; 4) nuqtada, meteorologik datchik esa B(14; 19) nuqtada joylashgan (1 birlik = 1 km). Ikkala nuqta orasidagi to‘g‘ri chiziqli masofani toping.",
    "a": [
      "7 km",
      "17 km",
      "23 km",
      "289 km"
    ],
    "c": 1,
    "explanation": "Ikki nuqta orasidagi to‘g‘ri masofa Pifagor teoremasi bilan d = √((x₂−x₁)² + (y₂−y₁)²) ko‘rinishida topiladi.",
    "rationales": [
      "Koordinata farqi xatosi: |Δy − Δx| olinib, vektor qo‘shilishi noto‘g‘ri talqin qilingan.",
      "Δx = 14 − 6 = 8, Δy = 19 − 4 = 15. Masofa d = √(8² + 15²) = √289 = 17 km.",
      "Manxetten metrikasi xatosi: to‘g‘ri chiziq (Pifagor) o‘rniga o‘qlar bo‘ylab farqlar (Δx + Δy) qo‘shilgan.",
      "Tugallanmagan amal: Δx² + Δy² yig‘indisidan kvadrat ildiz chiqarish unutilgan."
    ],
    "source": "bank"
  },
  {
    "id": "math-ineq-196",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Kvadrat tengsizlikning butun yechimlari soni",
    "q": "x² − 1x − 20 ≤ 0 kvadrat tengsizlikni qanoatlantiradigan barcha butun sonlar nechta?",
    "a": [
      "8 ta",
      "6 ta",
      "9 ta",
      "10 ta"
    ],
    "c": 3,
    "explanation": "[a; b] yopiq oraliqdagi butun sonlar sonini topishda har ikkala chegara kirgani uchun b − a + 1 formulasi qo‘llanadi.",
    "rationales": [
      "Chegara sharti xatosi: “≤ 0” o‘rniga qat’iy “< 0” deb qarab, chegara ildizlari (-4 va 5) tashlab yuborilgan.",
      "Manfiy qismni yo‘qotish: faqat noldan katta-teng ([0; 5]) butun yechimlar sanalgan.",
      "Sanoq xatosi (off-by-one): [a; b] kesmadagi butun sonlar soni (b − a + 1) o‘rniga (b − a) hisoblangan.",
      "Tenglama ildizlari x₁ = -4 va x₂ = 5. Nostrogo tengsizlik (≤ 0) bo‘lgani uchun yechim [-4; 5] kesma bo‘lib, 5 − (-4) + 1 = 10 ta butun sonni o‘z ichiga oladi."
    ],
    "source": "bank"
  },
  {
    "id": "math-vieta-197",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Viyet teoremasi va kvadrat yig‘indi",
    "q": "x² − 10x + 24 = 0 tenglamaning ildizlari x₁ va x₂ bo‘lsa, x₁² + x₂² ifodaning qiymatini toping.",
    "a": [
      "148",
      "100",
      "76",
      "52"
    ],
    "c": 3,
    "explanation": "Ildizlarni alohida topmasdan Viyet teoremasi orqali simmetrik ifoda x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ shaklida yechiladi.",
    "rationales": [
      "Ishora xatosi: (x₁ + x₂)² − 2x₁x₂ o‘rniga + 2x₁x₂ qo‘shib yuborilgan.",
      "Mantiqiy xato: (x₁ + x₂)² ni x₁² + x₂² ga teng deb hisoblab, 2x₁x₂ had e’tiborsiz qoldirilgan.",
      "Koeffitsiyent xatosi: qisqa ko‘paytirish formulasidagi 2 ko‘paytuvchisi tushib qolgan (10² − 24).",
      "Viyet teoremasiga ko‘ra x₁ + x₂ = 10 va x₁x₂ = 24. Demak, x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 10² − 2·24 = 52."
    ],
    "source": "bank"
  },
  {
    "id": "math-rel-200",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Nisbiy tezlik va quvib yetish dinamikasi",
    "q": "1-kolonna 60 km/soat tezlikda yo‘lga chiqdi. Oradan 2 soat o‘tgach, 2-kolonna xuddi shu yo‘nalishda 90 km/soat tezlik bilan ortidan chiqdi. 2-kolonna necha soatdan keyin 1-kolonnani quvib yetadi?",
    "a": [
      "360 soat",
      "4 soat",
      "6 soat",
      "0,8 soat"
    ],
    "c": 1,
    "explanation": "Bir yo‘nalishda quvib yetishda nisbiy tezlik v₂ − v₁ ga teng; dastlabki masofa esa birinchi harakatlanuvchining t₀ vaqtdagi yo‘li (v₁·t₀) bilan aniqlanadi.",
    "rationales": [
      "Kattalik almashuvi: quvib yetish vaqti o‘rniga uchrashish nuqtasigacha bosilgan masofa qiymati olingan.",
      "Boshlang‘ich masofa S = 60 × 2 = 120 km. Nisbiy tezlik Δv = 90 − 60 = 30 km/soat. Vaqt t = 120 / 30 = 4 soat.",
      "Sanoq boshi xatosi: 2-kolonna chiqqandan keyingi vaqtga 1-kolonnaning oldindagi 2 soati ham qo‘shib yuborilgan.",
      "Yo‘nalish xatosi: bir tomonga harakatda tezliklar ayirilishi o‘rniga qarama-qarshi harakatdagidek qo‘shilgan (60 + 90)."
    ],
    "source": "bank"
  },
  {
    "id": "math-scale-201",
    "cat": "math",
    "difficulty": "professor",
    "principle": "O‘xshashlik va o‘lchov darajasi",
    "q": "To‘g‘ri to‘rtburchak shaklidagi tajriba maydonchasining har bir tomoni 3 marta uzaytirilsa, uning dastlabki 17 ga maydoni necha gektar bo‘ladi?",
    "a": [
      "102 ga",
      "153 ga",
      "26 ga",
      "51 ga"
    ],
    "c": 1,
    "explanation": "Tekislikdagi shaklning barcha chiziqli o‘lchamlari k marta o‘zgarsa, yuzasi k² marta o‘zgaradi.",
    "rationales": [
      "Formula chalkashligi: ikki tomon bo‘yicha k × k o‘rniga 2 × k koeffitsiyent qo‘llangan.",
      "Chiziqli o‘lchamlar 3 marta oshsa, yuzalar nisbati k² = 3² = 9 marta oshadi: 17 × 9 = 153 ga.",
      "Amal turi xatosi: ko‘paytirish (× k²) o‘rniga qo‘shish (+ k²) bajarilgan.",
      "O‘lchov darajasi xatosi: yuzani perimetr kabi chiziqli (k = 3) marta oshadi deb hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "math-ap-203",
    "cat": "math",
    "difficulty": "professor",
    "principle": "Arifmetik progressiya yig‘indisi",
    "q": "O‘quv markazida birinchi kuni 10 ta, har keyingi kuni avvalgisidan 4 ta ko‘p masala yechildi. 8 kun davomida jami nechta masala yechiladi?",
    "a": [
      "38",
      "208",
      "192",
      "384"
    ],
    "c": 2,
    "explanation": "Arifmetik progressiyada avval oxirgi had aₙ = a₁ + (n−1)d, so‘ng Sₙ = (a₁ + aₙ)·n / 2 topiladi.",
    "rationales": [
      "Shartni noto‘g‘ri talqin qilish: barcha 8 kunlik yig‘indi S_8 o‘rniga faqat oxirgi 8-kungi miqdor a_8 topilgan.",
      "Chegara xatosi (off-by-one): n-had formulasi a₁ + (n−1)d o‘rniga a₁ + nd deb olingan.",
      "a_8 = 10 + (8−1)·4 = 38. Yig‘indi S_8 = (10 + 38)·8/2 = 192.",
      "Formula xatosi: (a₁ + aₙ)·n ko‘paytmasini 2 ga bo‘lish unutilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-coll-1",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Noelastik to‘qnashuvda impuls va energiya balansi",
    "q": "Massasi 3 kg bo‘lgan jism 10 m/s tezlikda harakatlanib, tinch turgan 2 kg massali jism bilan mutlaq noelastik to‘qnashadi. To‘qnashuvda issiqlikka aylangan energiya miqdorini toping.",
    "a": [
      "90 J",
      "150 J",
      "60 J",
      "120 J"
    ],
    "c": 2,
    "explanation": "Mutlaq noelastik to‘qnashuvda impuls saqlanadi, lekin mexanik energiyaning bir qismi ichki energiyaga aylanadi: ΔE = ½·μ·v₁².",
    "rationales": [
      "Kattalik chalkashligi: issiqlikka aylangan ΔE o‘rniga to‘qnashuvdan keyin qolgan kinetik energiya E₂ hisoblangan.",
      "Saqlanish qonunini buzish: tizim butunlay to‘xtab qoladi deb o‘ylab, dastlabki barcha kinetik energiya E₁ olingan.",
      "Impuls saqlanishidan u = 3·10/(3+2). Yo‘qotilgan energiya ΔE = E₁ − E₂ = ½·(m₁m₂/(m₁+m₂))·v₁² = 60 J.",
      "Koeffitsiyent xatosi: kinetik energiya formulasidagi ½ ko‘paytuvchisi tushib qolgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-brake-2",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tormozlanish yo‘lining tezlikka kvadratik bog‘liqligi",
    "q": "Xizmat avtomobili 54 km/soat tezlikda tormozlanganda 15 m yo‘l bosib to‘xtaydi. Xuddi shu yo‘l qoplamasida (bir xil ishqalanish koeffitsiyentida) tezlik 2 marta oshirilsa, tormozlanish yo‘li necha metr bo‘ladi?",
    "a": [
      "60 m",
      "19 m",
      "21,2 m",
      "30 m"
    ],
    "c": 0,
    "explanation": "Tormozlanishda ishqalanish ishi kinetik energiyaga teng: μmgs = ½mv², bundan s = v²/(2μg).",
    "rationales": [
      "Ishqalanish kuchi va sekinlanish a = μg o‘zgarmas. s = v²/(2a) bo‘lgani uchun tezlik 2 marta oshsa, tormoz yo‘li 2² = 4 marta ortadi: 15 × 4 = 60 m.",
      "Amal turi xatosi: ko‘paytirish o‘rniga kvadrat qo‘shib qo‘yilgan (15 + 4).",
      "Ildiz xatosi: kinetik energiya (mv²/2) o‘rniga vaqt bog‘liqligi noto‘g‘ri talqin qilingan.",
      "Chiziqli bog‘liqlik xatosi: s ∝ v² o‘rniga tormoz yo‘li tezlikka to‘g‘ri proporsional (s ∝ v) deb olingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-res-4",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Aralash ulangan qarshiliklar ekvivalenti",
    "q": "6 Ω va 6 Ω qarshilikli ikki rezistor o‘zaro parallel ulanib, ularga 4 Ω li uchinchi rezistor ketma-ket ulandi. Zanjirning umumiy qarshiligini toping.",
    "a": [
      "7 Ω",
      "4,33 Ω",
      "3 Ω",
      "16 Ω"
    ],
    "c": 0,
    "explanation": "Parallel tarmoqda umumiy qarshilik har doim eng kichik tarmoq qarshiligidan ham kichik bo‘ladi: R_p = R₁R₂/(R₁+R₂).",
    "rationales": [
      "Parallel qism: R_p = (6·6)/(6+6) = 3 Ω. Ketma-ket qism qo‘shilsa: R = 3 + 4 = 7 Ω.",
      "Teskari nisbat xatosi: 1/R_p = 1/6 + 1/6 qiymati ag‘darilmasdan (teskarisi olinmasdan) ishlatilgan.",
      "Tugallanmagan amal: faqat parallel bo‘lim qarshiligi topilib, ketma-ket ulangan 4 Ω qo‘shilmagan.",
      "Ulanish turini adashtirish: parallel ulangan 6 Ω va 6 Ω rezistorlar ham ketma-ket deb qo‘shib yuborilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-hydro-5",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "To‘liq gidrostatik bosim (P₀ + ρgh)",
    "q": "Suv zichligi 1000 kg/m³, atmosfera bosimi P₀ = 100 kPa va g = 10 m/s² bo‘lsa, suv sathidan 20 m chuqurlikdagi to‘liq bosim necha kPa ga teng?",
    "a": [
      "120 kPa",
      "200 kPa",
      "300 kPa",
      "100 kPa"
    ],
    "c": 2,
    "explanation": "Suyuqlik ichidagi to‘liq bosim sirtga ta’sir etuvchi tashqi atmosfera bosimi va suyuqlik ustuni bosimining yig‘indisiga teng.",
    "rationales": [
      "Birlik o‘tkazish xatosi: Pa ni kPa ga o‘tkazishda g = 10 m/s² ko‘paytuvchisi tushib qolgan.",
      "Atmosfera bosimini unutish: faqat suv ustunining gidrostatik bosimi (ρgh) hisoblanib, sirtdagi P₀ = 100 kPa qo‘shilmagan.",
      "Suv ustuni bosimi ρgh = 1000·10·20 = 200000 Pa = 200 kPa. To‘liq bosim P = P₀ + ρgh = 100 + 200 = 300 kPa.",
      "Ishora xatosi: bosim chuqurlik bilan ortishi o‘rniga atmosfera bosimidan ayrilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-mech-6",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Mexanik energiya saqlanish qonuni",
    "q": "Jism 44 m balandlikdan boshlang‘ich tezliksiz erkin tushmoqda. Qaysi balandlikda uning kinetik energiyasi potensial energiyasidan 3 marta katta bo‘ladi (havo qarshiligi yo‘q)?",
    "a": [
      "22 m",
      "33 m",
      "14,67 m",
      "11 m"
    ],
    "c": 3,
    "explanation": "To‘liq mexanik energiya E = Ep + Ek o‘zgarmas; agar Ek = n·Ep bo‘lsa, Ep = E / (n + 1) ulushni tashkil qiladi.",
    "rationales": [
      "Umumlashtirish xatosi: n = 3 nisbatdan qat’i nazar energiya tenglashadigan o‘rta nuqta (H/2) olingan.",
      "Teskari shart xatosi: Ek = 3Ep o‘rniga Ep = 3Ek holati uchun balandlik (H − h) topilgan.",
      "Proporsiya xatosi: H ni (n + 1) ga bo‘lish o‘rniga to‘g‘ridan-to‘g‘ri n = 3 ga bo‘lingan.",
      "To‘liq energiya mgH = Ep + Ek. Shartga ko‘ra Ek = 3Ep, demak mgH = (3+1)mgh ⇒ h = H/4 = 44/4 = 11 m."
    ],
    "source": "bank"
  },
  {
    "id": "phys-thermo-7",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Issiqlik balansi va FIK (η)",
    "q": "FIK (foydali ish koeffitsiyenti) 80% bo‘lgan isitkich yordamida 2 kg suvni 20°C dan 100°C gacha isitish uchun sarflangan umumiy issiqlik miqdorini toping (c = 4,2 kJ/(kg·°C)).",
    "a": [
      "840 kJ",
      "672 kJ",
      "1 050 kJ",
      "538 kJ"
    ],
    "c": 0,
    "explanation": "Sarflangan energiya doimo foydali energiyadan katta bo‘ladi: Q_sarfl = Q_foydali / η.",
    "rationales": [
      "Foydali issiqlik Q_f = c·m·ΔT = 4,2·2·(100−20) = 672 kJ. Q_sarfl = Q_f / η = 672 / 0.8 = 840 kJ.",
      "FIK ni unutish: faqat suvga o‘tgan foydali issiqlik Q_f topilib, isroflar (η = 80%) hisobga olinmagan.",
      "Harorat farqi xatosi: ΔT = 100 − 20 o‘rniga yakuniy harorat 100°C ning o‘zi qo‘yilgan.",
      "Formula inversiyasi: Q_f ni η ga bo‘lish o‘rniga ko‘paytirilgan (sarflangan issiqlik foydalisidan kam chiqib qolgan)."
    ],
    "source": "bank"
  },
  {
    "id": "phys-dyn-8",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Dinamika: tortish va ishqalanish kuchlari",
    "q": "Gorizontal sirtda turgan 5 kg massali yukka 60 N gorizontal kuch ta’sir etmoqda. Ishqalanish koeffitsiyenti μ = 0,2 (g = 10 m/s²) bo‘lsa, yukning tezlanishini toping.",
    "a": [
      "14 m/s²",
      "2 m/s²",
      "10 m/s²",
      "12 m/s²"
    ],
    "c": 2,
    "explanation": "Nyutonning 2-qonuni barcha kuchlarning vektor yig‘indisiga (F_tort − F_ishq = ma) qo‘llanadi.",
    "rationales": [
      "Yo‘nalish xatosi: harakatga qarshi yo‘nalgan ishqalanish kuchi ayrilish o‘rniga qo‘shib yuborilgan.",
      "Kuch chalkashligi: natijaviy tezlanish o‘rniga faqat ishqalanish sekinlanishi (μg) topilgan.",
      "Ishqalanish kuchi F_ishq = μmg = 0,2·5·10 = 10 N. Natijaviy kuch F_nat = 60 − 10 = 50 N ⇒ a = 50/5 = 10 m/s².",
      "Ishqalanishni unutish: F_nat o‘rniga faqat tortish kuchi F = 60 N massaga bo‘lingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-vert-9",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Vertikal otilgan jism va simmetrik harakat vaqti",
    "q": "Yuqoriga vertikal otilgan vertikal uchirilgan ilmiy zond 10 soniyadan so‘ng yana uchirish nuqtasiga qaytib tushdi (g = 10 m/s², havo qarshiligi yo‘q). Zond erishgan maksimal balandlikni toping.",
    "a": [
      "250 m",
      "125 m",
      "500 m",
      "62,5 m"
    ],
    "c": 1,
    "explanation": "Vertikal harakat vaqtga nisbatan simmetrik: umumiy uchish vaqtining yarmi tushish (yoki ko‘tarilish) vaqtiga teng.",
    "rationales": [
      "Simmetriyani unutish: H = ½gt² formulasida yarim vaqt (5 s) o‘rniga umumiy uchish vaqti (10 s) qo‘yilganda 4 baravar, yoki v₀²/g qilinganda 2 baravar ortiq chiqadi.",
      "Ko‘tarilish va tushish vaqtlari teng: t_ko‘t = 10/2 = 5 s. Shuning uchun H_max = g·t_ko‘t²/2 = 10·5²/2 = 125 m.",
      "Tekis harakat xatosi: sekinlanish hisobga olinmay, H = v₀·t_umumiy deb hisoblangan.",
      "Koeffitsiyent xatosi: olingan natija yana ikkiga bo‘lib yuborilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-proj-11",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Gorizontal otilgan jism kinematikasi",
    "q": "45 m balandlikdagi kuzatuv qoyasidan gorizontal yo‘nalishda 30 m/s boshlang‘ich tezlik bilan yuk konteyneri tashlandi (g = 10 m/s², havo qarshiligi yo‘q). Konteyner gorizontal bo‘ylab necha metr uzoqlikka tushadi?",
    "a": [
      "135 m",
      "45 m",
      "90 m",
      "180 m"
    ],
    "c": 2,
    "explanation": "Gorizontal otilgan jismda vertikal tushish vaqti t = √(2h/g) bilan, gorizontal siljish esa L = v₀·t bilan mustaqil aniqlanadi.",
    "rationales": [
      "Vektor qo‘shish xatosi: gorizontal L masofaga vertikal h balandlik ham qo‘shib yuborilgan.",
      "Koeffitsiyent xatosi: gorizontal tekis harakatda ½vₓt formulasini qo‘llab, ½ ko‘paytuvchisi ortiqcha kiritilgan.",
      "Tushish vaqti faqat balandlikka bog‘liq: t = √(2h/g) = √(90/10) = 3 s. Gorizontal uchish uzoqligi L = vₓ·t = 30·3 = 90 m.",
      "Vaqt xatosi: tushish vaqti t = √(2h/g) o‘rniga 2t hisoblanib, uchish masofasi ikki barobar oshirilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-cap-12",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Kondensator elektr maydoni energiyasi",
    "q": "Sig‘imi 2 mF (millifarad) bo‘lgan kondensator 300 V kuchlanishgacha zaryadlandi. Kondensatorda to‘plangan elektr energiyasi necha joulga teng?",
    "a": [
      "90 000 J",
      "90 J",
      "180 J",
      "300 J"
    ],
    "c": 1,
    "explanation": "Kondensator energiyasi kuchlanish kvadratiga proporsional: W = CU²/2; birliklarda mF = 10⁻³ F ni unutmaslik zarur.",
    "rationales": [
      "Old qo‘shimcha xatosi: millifarad (10⁻³ F) oddiy farad (F) sifatida hisoblangan.",
      "C = 2·10⁻³ F. Energiya W = ½CU² = 0,5 · 2·10⁻³ · 300² = 90 J.",
      "Koeffitsiyent xatosi: zaryadlashda kuchlanish chiziqli oshgani sababli formuladagi ½ ko‘paytuvchisi tushirib qoldirilgan.",
      "Daraja xatosi: U² o‘rniga U birinchi darajada olingan hamda mF (10⁻³) birliklari chalkashgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-sound-13",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tovushning qaytishi (exo) va masofa o‘lchash",
    "q": "Tog‘ qoyasi oldida akustik signal yuborilgandan 2 soniya o‘tgach qaytgan aks-sado eshitildi (havoda tovush tezligi 340 m/s). Qoyagacha bo‘lgan masofa necha metr?",
    "a": [
      "540 m",
      "170 m",
      "340 m",
      "680 m"
    ],
    "c": 2,
    "explanation": "Exo-lokatsiya (ultratovush, sonar va aks-sado) masalalarida signal ikki tomonlama yo‘l yurgani uchun S = v·t / 2 ishlatiladi.",
    "rationales": [
      "Mantiqiy bog‘lanish xatosi: fizik S = vt/2 munosabati o‘rniga birliklar qo‘shilgan.",
      "Formula inversiyasi: tezlikni vaqtga ko‘paytirish o‘rniga bo‘lingan.",
      "Tovush to‘lqini qoyagacha borib va qaytib 2S = v·t masofani bosadi. Demak S = (340·2)/2 = 340 m.",
      "Borib-qaytish xatosi: tovush masofani ikki marta (borish va qaytish) bosib o‘tgani hisobga olinmay, 2 ga jamoagan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-brake-16",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tormozlanish yo‘lining tezlikka kvadratik bog‘liqligi",
    "q": "Xizmat avtomobili 36 km/soat tezlikda tormozlanganda 17 m yo‘l bosib to‘xtaydi. Xuddi shu yo‘l qoplamasida (bir xil ishqalanish koeffitsiyentida) tezlik 3 marta oshirilsa, tormozlanish yo‘li necha metr bo‘ladi?",
    "a": [
      "153 m",
      "26 m",
      "29,4 m",
      "51 m"
    ],
    "c": 0,
    "explanation": "Tormozlanishda ishqalanish ishi kinetik energiyaga teng: μmgs = ½mv², bundan s = v²/(2μg).",
    "rationales": [
      "Ishqalanish kuchi va sekinlanish a = μg o‘zgarmas. s = v²/(2a) bo‘lgani uchun tezlik 3 marta oshsa, tormoz yo‘li 3² = 9 marta ortadi: 17 × 9 = 153 m.",
      "Amal turi xatosi: ko‘paytirish o‘rniga kvadrat qo‘shib qo‘yilgan (17 + 9).",
      "Ildiz xatosi: kinetik energiya (mv²/2) o‘rniga vaqt bog‘liqligi noto‘g‘ri talqin qilingan.",
      "Chiziqli bog‘liqlik xatosi: s ∝ v² o‘rniga tormoz yo‘li tezlikka to‘g‘ri proporsional (s ∝ v) deb olingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-thermo-21",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Issiqlik balansi va FIK (η)",
    "q": "FIK (foydali ish koeffitsiyenti) 50% bo‘lgan isitkich yordamida 2 kg suvni 20°C dan 100°C gacha isitish uchun sarflangan umumiy issiqlik miqdorini toping (c = 4,2 kJ/(kg·°C)).",
    "a": [
      "672 kJ",
      "336 kJ",
      "1 344 kJ",
      "1 680 kJ"
    ],
    "c": 2,
    "explanation": "Sarflangan energiya doimo foydali energiyadan katta bo‘ladi: Q_sarfl = Q_foydali / η.",
    "rationales": [
      "FIK ni unutish: faqat suvga o‘tgan foydali issiqlik Q_f topilib, isroflar (η = 50%) hisobga olinmagan.",
      "Formula inversiyasi: Q_f ni η ga bo‘lish o‘rniga ko‘paytirilgan (sarflangan issiqlik foydalisidan kam chiqib qolgan).",
      "Foydali issiqlik Q_f = c·m·ΔT = 4,2·2·(100−20) = 672 kJ. Q_sarfl = Q_f / η = 672 / 0.5 = 1 344 kJ.",
      "Harorat farqi xatosi: ΔT = 100 − 20 o‘rniga yakuniy harorat 100°C ning o‘zi qo‘yilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-vert-23",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Vertikal otilgan jism va simmetrik harakat vaqti",
    "q": "Yuqoriga vertikal otilgan vertikal uchirilgan ilmiy zond 4 soniyadan so‘ng yana uchirish nuqtasiga qaytib tushdi (g = 10 m/s², havo qarshiligi yo‘q). Zond erishgan maksimal balandlikni toping.",
    "a": [
      "80 m",
      "10 m",
      "40 m",
      "20 m"
    ],
    "c": 3,
    "explanation": "Vertikal harakat vaqtga nisbatan simmetrik: umumiy uchish vaqtining yarmi tushish (yoki ko‘tarilish) vaqtiga teng.",
    "rationales": [
      "Tekis harakat xatosi: sekinlanish hisobga olinmay, H = v₀·t_umumiy deb hisoblangan.",
      "Koeffitsiyent xatosi: olingan natija yana ikkiga bo‘lib yuborilgan.",
      "Simmetriyani unutish: H = ½gt² formulasida yarim vaqt (2 s) o‘rniga umumiy uchish vaqti (4 s) qo‘yilganda 4 baravar, yoki v₀²/g qilinganda 2 baravar ortiq chiqadi.",
      "Ko‘tarilish va tushish vaqtlari teng: t_ko‘t = 4/2 = 2 s. Shuning uchun H_max = g·t_ko‘t²/2 = 10·2²/2 = 20 m."
    ],
    "source": "bank"
  },
  {
    "id": "phys-cap-26",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Kondensator elektr maydoni energiyasi",
    "q": "Sig‘imi 8 mF (millifarad) bo‘lgan kondensator 300 V kuchlanishgacha zaryadlandi. Kondensatorda to‘plangan elektr energiyasi necha joulga teng?",
    "a": [
      "360 J",
      "720 J",
      "360 000 J",
      "1 200 J"
    ],
    "c": 0,
    "explanation": "Kondensator energiyasi kuchlanish kvadratiga proporsional: W = CU²/2; birliklarda mF = 10⁻³ F ni unutmaslik zarur.",
    "rationales": [
      "C = 8·10⁻³ F. Energiya W = ½CU² = 0,5 · 8·10⁻³ · 300² = 360 J.",
      "Koeffitsiyent xatosi: zaryadlashda kuchlanish chiziqli oshgani sababli formuladagi ½ ko‘paytuvchisi tushirib qoldirilgan.",
      "Old qo‘shimcha xatosi: millifarad (10⁻³ F) oddiy farad (F) sifatida hisoblangan.",
      "Daraja xatosi: U² o‘rniga U birinchi darajada olingan hamda mF (10⁻³) birliklari chalkashgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-sound-27",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tovushning qaytishi (exo) va masofa o‘lchash",
    "q": "Tog‘ qoyasi oldida akustik signal yuborilgandan 6 soniya o‘tgach qaytgan aks-sado eshitildi (havoda tovush tezligi 340 m/s). Qoyagacha bo‘lgan masofa necha metr?",
    "a": [
      "2 040 m",
      "1 020 m",
      "940 m",
      "57 m"
    ],
    "c": 1,
    "explanation": "Exo-lokatsiya (ultratovush, sonar va aks-sado) masalalarida signal ikki tomonlama yo‘l yurgani uchun S = v·t / 2 ishlatiladi.",
    "rationales": [
      "Borib-qaytish xatosi: tovush masofani ikki marta (borish va qaytish) bosib o‘tgani hisobga olinmay, 2 ga jamoagan.",
      "Tovush to‘lqini qoyagacha borib va qaytib 2S = v·t masofani bosadi. Demak S = (340·6)/2 = 1 020 m.",
      "Mantiqiy bog‘lanish xatosi: fizik S = vt/2 munosabati o‘rniga birliklar qo‘shilgan.",
      "Formula inversiyasi: tezlikni vaqtga ko‘paytirish o‘rniga bo‘lingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-decay-28",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Yarim yemirilish qonuni (eksponensial kamayish)",
    "q": "Yarim yemirilish davri 4 soat bo‘lgan izotopning boshlang‘ich massasi 160 mg. Oradan 12 soat o‘tgach, yemirilmay QOLGAN izotop massasi necha mg bo‘ladi?",
    "a": [
      "27 mg",
      "40 mg",
      "20 mg",
      "140 mg"
    ],
    "c": 2,
    "explanation": "Har T yarim yemirilish davrida modda 2 marta kamayadi: n = t/T davrdan so‘ng N = N₀ · 2⁻ⁿ qoladi.",
    "rationales": [
      "Chiziqli bo‘lish xatosi: 2ⁿ ga eksponensial bo‘lish o‘rniga 2·n ga bo‘lingan.",
      "Davrlar soni xatosi (off-by-one): n = 3 o‘rniga 2 ta davr o‘tgan deb hisoblangan.",
      "Davrlar soni n = 12/4 = 3. Qolgan massa m = m₀ / 2ⁿ = 160 / 2^3 = 20 mg.",
      "Savol almashuvi: yemirilmay qolgan massa (m) o‘rniga yemirilgan massa (m₀ − m) hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-brake-30",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tormozlanish yo‘lining tezlikka kvadratik bog‘liqligi",
    "q": "Xizmat avtomobili 54 km/soat tezlikda tormozlanganda 19 m yo‘l bosib to‘xtaydi. Xuddi shu yo‘l qoplamasida (bir xil ishqalanish koeffitsiyentida) tezlik 3 marta oshirilsa, tormozlanish yo‘li necha metr bo‘ladi?",
    "a": [
      "171 m",
      "57 m",
      "32,9 m",
      "28 m"
    ],
    "c": 0,
    "explanation": "Tormozlanishda ishqalanish ishi kinetik energiyaga teng: μmgs = ½mv², bundan s = v²/(2μg).",
    "rationales": [
      "Ishqalanish kuchi va sekinlanish a = μg o‘zgarmas. s = v²/(2a) bo‘lgani uchun tezlik 3 marta oshsa, tormoz yo‘li 3² = 9 marta ortadi: 19 × 9 = 171 m.",
      "Chiziqli bog‘liqlik xatosi: s ∝ v² o‘rniga tormoz yo‘li tezlikka to‘g‘ri proporsional (s ∝ v) deb olingan.",
      "Ildiz xatosi: kinetik energiya (mv²/2) o‘rniga vaqt bog‘liqligi noto‘g‘ri talqin qilingan.",
      "Amal turi xatosi: ko‘paytirish o‘rniga kvadrat qo‘shib qo‘yilgan (19 + 9)."
    ],
    "source": "bank"
  },
  {
    "id": "phys-hydro-33",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "To‘liq gidrostatik bosim (P₀ + ρgh)",
    "q": "Suv zichligi 1000 kg/m³, atmosfera bosimi P₀ = 100 kPa va g = 10 m/s² bo‘lsa, suv sathidan 10 m chuqurlikdagi to‘liq bosim necha kPa ga teng?",
    "a": [
      "200 kPa",
      "100 kPa",
      "0 kPa",
      "110 kPa"
    ],
    "c": 0,
    "explanation": "Suyuqlik ichidagi to‘liq bosim sirtga ta’sir etuvchi tashqi atmosfera bosimi va suyuqlik ustuni bosimining yig‘indisiga teng.",
    "rationales": [
      "Suv ustuni bosimi ρgh = 1000·10·10 = 100000 Pa = 100 kPa. To‘liq bosim P = P₀ + ρgh = 100 + 100 = 200 kPa.",
      "Atmosfera bosimini unutish: faqat suv ustunining gidrostatik bosimi (ρgh) hisoblanib, sirtdagi P₀ = 100 kPa qo‘shilmagan.",
      "Ishora xatosi: bosim chuqurlik bilan ortishi o‘rniga atmosfera bosimidan ayrilgan.",
      "Birlik o‘tkazish xatosi: Pa ni kPa ga o‘tkazishda g = 10 m/s² ko‘paytuvchisi tushib qolgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-mech-34",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Mexanik energiya saqlanish qonuni",
    "q": "Jism 60 m balandlikdan boshlang‘ich tezliksiz erkin tushmoqda. Qaysi balandlikda uning kinetik energiyasi potensial energiyasidan 4 marta katta bo‘ladi (havo qarshiligi yo‘q)?",
    "a": [
      "48 m",
      "12 m",
      "30 m",
      "15 m"
    ],
    "c": 1,
    "explanation": "To‘liq mexanik energiya E = Ep + Ek o‘zgarmas; agar Ek = n·Ep bo‘lsa, Ep = E / (n + 1) ulushni tashkil qiladi.",
    "rationales": [
      "Teskari shart xatosi: Ek = 4Ep o‘rniga Ep = 4Ek holati uchun balandlik (H − h) topilgan.",
      "To‘liq energiya mgH = Ep + Ek. Shartga ko‘ra Ek = 4Ep, demak mgH = (4+1)mgh ⇒ h = H/5 = 60/5 = 12 m.",
      "Umumlashtirish xatosi: n = 4 nisbatdan qat’i nazar energiya tenglashadigan o‘rta nuqta (H/2) olingan.",
      "Proporsiya xatosi: H ni (n + 1) ga bo‘lish o‘rniga to‘g‘ridan-to‘g‘ri n = 4 ga bo‘lingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-thermo-35",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Issiqlik balansi va FIK (η)",
    "q": "FIK (foydali ish koeffitsiyenti) 50% bo‘lgan isitkich yordamida 5 kg suvni 20°C dan 100°C gacha isitish uchun sarflangan umumiy issiqlik miqdorini toping (c = 4,2 kJ/(kg·°C)).",
    "a": [
      "4 200 kJ",
      "3 360 kJ",
      "840 kJ",
      "1 680 kJ"
    ],
    "c": 1,
    "explanation": "Sarflangan energiya doimo foydali energiyadan katta bo‘ladi: Q_sarfl = Q_foydali / η.",
    "rationales": [
      "Harorat farqi xatosi: ΔT = 100 − 20 o‘rniga yakuniy harorat 100°C ning o‘zi qo‘yilgan.",
      "Foydali issiqlik Q_f = c·m·ΔT = 4,2·5·(100−20) = 1 680 kJ. Q_sarfl = Q_f / η = 1 680 / 0.5 = 3 360 kJ.",
      "Formula inversiyasi: Q_f ni η ga bo‘lish o‘rniga ko‘paytirilgan (sarflangan issiqlik foydalisidan kam chiqib qolgan).",
      "FIK ni unutish: faqat suvga o‘tgan foydali issiqlik Q_f topilib, isroflar (η = 50%) hisobga olinmagan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-vert-37",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Vertikal otilgan jism va simmetrik harakat vaqti",
    "q": "Yuqoriga vertikal otilgan vertikal uchirilgan ilmiy zond 8 soniyadan so‘ng yana uchirish nuqtasiga qaytib tushdi (g = 10 m/s², havo qarshiligi yo‘q). Zond erishgan maksimal balandlikni toping.",
    "a": [
      "320 m",
      "80 m",
      "40 m",
      "160 m"
    ],
    "c": 1,
    "explanation": "Vertikal harakat vaqtga nisbatan simmetrik: umumiy uchish vaqtining yarmi tushish (yoki ko‘tarilish) vaqtiga teng.",
    "rationales": [
      "Tekis harakat xatosi: sekinlanish hisobga olinmay, H = v₀·t_umumiy deb hisoblangan.",
      "Ko‘tarilish va tushish vaqtlari teng: t_ko‘t = 8/2 = 4 s. Shuning uchun H_max = g·t_ko‘t²/2 = 10·4²/2 = 80 m.",
      "Koeffitsiyent xatosi: olingan natija yana ikkiga bo‘lib yuborilgan.",
      "Simmetriyani unutish: H = ½gt² formulasida yarim vaqt (4 s) o‘rniga umumiy uchish vaqti (8 s) qo‘yilganda 4 baravar, yoki v₀²/g qilinganda 2 baravar ortiq chiqadi."
    ],
    "source": "bank"
  },
  {
    "id": "phys-proj-39",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Gorizontal otilgan jism kinematikasi",
    "q": "20 m balandlikdagi kuzatuv qoyasidan gorizontal yo‘nalishda 40 m/s boshlang‘ich tezlik bilan yuk konteyneri tashlandi (g = 10 m/s², havo qarshiligi yo‘q). Konteyner gorizontal bo‘ylab necha metr uzoqlikka tushadi?",
    "a": [
      "100 m",
      "40 m",
      "160 m",
      "80 m"
    ],
    "c": 3,
    "explanation": "Gorizontal otilgan jismda vertikal tushish vaqti t = √(2h/g) bilan, gorizontal siljish esa L = v₀·t bilan mustaqil aniqlanadi.",
    "rationales": [
      "Vektor qo‘shish xatosi: gorizontal L masofaga vertikal h balandlik ham qo‘shib yuborilgan.",
      "Koeffitsiyent xatosi: gorizontal tekis harakatda ½vₓt formulasini qo‘llab, ½ ko‘paytuvchisi ortiqcha kiritilgan.",
      "Vaqt xatosi: tushish vaqti t = √(2h/g) o‘rniga 2t hisoblanib, uchish masofasi ikki barobar oshirilgan.",
      "Tushish vaqti faqat balandlikka bog‘liq: t = √(2h/g) = √(40/10) = 2 s. Gorizontal uchish uzoqligi L = vₓ·t = 40·2 = 80 m."
    ],
    "source": "bank"
  },
  {
    "id": "phys-cap-40",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Kondensator elektr maydoni energiyasi",
    "q": "Sig‘imi 6 mF (millifarad) bo‘lgan kondensator 300 V kuchlanishgacha zaryadlandi. Kondensatorda to‘plangan elektr energiyasi necha joulga teng?",
    "a": [
      "900 J",
      "270 000 J",
      "540 J",
      "270 J"
    ],
    "c": 3,
    "explanation": "Kondensator energiyasi kuchlanish kvadratiga proporsional: W = CU²/2; birliklarda mF = 10⁻³ F ni unutmaslik zarur.",
    "rationales": [
      "Daraja xatosi: U² o‘rniga U birinchi darajada olingan hamda mF (10⁻³) birliklari chalkashgan.",
      "Old qo‘shimcha xatosi: millifarad (10⁻³ F) oddiy farad (F) sifatida hisoblangan.",
      "Koeffitsiyent xatosi: zaryadlashda kuchlanish chiziqli oshgani sababli formuladagi ½ ko‘paytuvchisi tushirib qoldirilgan.",
      "C = 6·10⁻³ F. Energiya W = ½CU² = 0,5 · 6·10⁻³ · 300² = 270 J."
    ],
    "source": "bank"
  },
  {
    "id": "phys-brake-44",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tormozlanish yo‘lining tezlikka kvadratik bog‘liqligi",
    "q": "Xizmat avtomobili 36 km/soat tezlikda tormozlanganda 23 m yo‘l bosib to‘xtaydi. Xuddi shu yo‘l qoplamasida (bir xil ishqalanish koeffitsiyentida) tezlik 3 marta oshirilsa, tormozlanish yo‘li necha metr bo‘ladi?",
    "a": [
      "207 m",
      "39,8 m",
      "69 m",
      "32 m"
    ],
    "c": 0,
    "explanation": "Tormozlanishda ishqalanish ishi kinetik energiyaga teng: μmgs = ½mv², bundan s = v²/(2μg).",
    "rationales": [
      "Ishqalanish kuchi va sekinlanish a = μg o‘zgarmas. s = v²/(2a) bo‘lgani uchun tezlik 3 marta oshsa, tormoz yo‘li 3² = 9 marta ortadi: 23 × 9 = 207 m.",
      "Ildiz xatosi: kinetik energiya (mv²/2) o‘rniga vaqt bog‘liqligi noto‘g‘ri talqin qilingan.",
      "Chiziqli bog‘liqlik xatosi: s ∝ v² o‘rniga tormoz yo‘li tezlikka to‘g‘ri proporsional (s ∝ v) deb olingan.",
      "Amal turi xatosi: ko‘paytirish o‘rniga kvadrat qo‘shib qo‘yilgan (23 + 9)."
    ],
    "source": "bank"
  },
  {
    "id": "phys-hydro-47",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "To‘liq gidrostatik bosim (P₀ + ρgh)",
    "q": "Suv zichligi 1000 kg/m³, atmosfera bosimi P₀ = 100 kPa va g = 10 m/s² bo‘lsa, suv sathidan 30 m chuqurlikdagi to‘liq bosim necha kPa ga teng?",
    "a": [
      "400 kPa",
      "300 kPa",
      "200 kPa",
      "130 kPa"
    ],
    "c": 0,
    "explanation": "Suyuqlik ichidagi to‘liq bosim sirtga ta’sir etuvchi tashqi atmosfera bosimi va suyuqlik ustuni bosimining yig‘indisiga teng.",
    "rationales": [
      "Suv ustuni bosimi ρgh = 1000·10·30 = 300000 Pa = 300 kPa. To‘liq bosim P = P₀ + ρgh = 100 + 300 = 400 kPa.",
      "Atmosfera bosimini unutish: faqat suv ustunining gidrostatik bosimi (ρgh) hisoblanib, sirtdagi P₀ = 100 kPa qo‘shilmagan.",
      "Ishora xatosi: bosim chuqurlik bilan ortishi o‘rniga atmosfera bosimidan ayrilgan.",
      "Birlik o‘tkazish xatosi: Pa ni kPa ga o‘tkazishda g = 10 m/s² ko‘paytuvchisi tushib qolgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-thermo-49",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Issiqlik balansi va FIK (η)",
    "q": "FIK (foydali ish koeffitsiyenti) 50% bo‘lgan isitkich yordamida 5 kg suvni 20°C dan 70°C gacha isitish uchun sarflangan umumiy issiqlik miqdorini toping (c = 4,2 kJ/(kg·°C)).",
    "a": [
      "1 050 kJ",
      "2 940 kJ",
      "525 kJ",
      "2 100 kJ"
    ],
    "c": 3,
    "explanation": "Sarflangan energiya doimo foydali energiyadan katta bo‘ladi: Q_sarfl = Q_foydali / η.",
    "rationales": [
      "FIK ni unutish: faqat suvga o‘tgan foydali issiqlik Q_f topilib, isroflar (η = 50%) hisobga olinmagan.",
      "Harorat farqi xatosi: ΔT = 70 − 20 o‘rniga yakuniy harorat 70°C ning o‘zi qo‘yilgan.",
      "Formula inversiyasi: Q_f ni η ga bo‘lish o‘rniga ko‘paytirilgan (sarflangan issiqlik foydalisidan kam chiqib qolgan).",
      "Foydali issiqlik Q_f = c·m·ΔT = 4,2·5·(70−20) = 1 050 kJ. Q_sarfl = Q_f / η = 1 050 / 0.5 = 2 100 kJ."
    ],
    "source": "bank"
  },
  {
    "id": "phys-vert-51",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Vertikal otilgan jism va simmetrik harakat vaqti",
    "q": "Yuqoriga vertikal otilgan vertikal uchirilgan ilmiy zond 6 soniyadan so‘ng yana uchirish nuqtasiga qaytib tushdi (g = 10 m/s², havo qarshiligi yo‘q). Zond erishgan maksimal balandlikni toping.",
    "a": [
      "180 m",
      "90 m",
      "22,5 m",
      "45 m"
    ],
    "c": 3,
    "explanation": "Vertikal harakat vaqtga nisbatan simmetrik: umumiy uchish vaqtining yarmi tushish (yoki ko‘tarilish) vaqtiga teng.",
    "rationales": [
      "Tekis harakat xatosi: sekinlanish hisobga olinmay, H = v₀·t_umumiy deb hisoblangan.",
      "Simmetriyani unutish: H = ½gt² formulasida yarim vaqt (3 s) o‘rniga umumiy uchish vaqti (6 s) qo‘yilganda 4 baravar, yoki v₀²/g qilinganda 2 baravar ortiq chiqadi.",
      "Koeffitsiyent xatosi: olingan natija yana ikkiga bo‘lib yuborilgan.",
      "Ko‘tarilish va tushish vaqtlari teng: t_ko‘t = 6/2 = 3 s. Shuning uchun H_max = g·t_ko‘t²/2 = 10·3²/2 = 45 m."
    ],
    "source": "bank"
  },
  {
    "id": "phys-pow-52",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Quvvat, tortish kuchi va dvigatel FIK (η)",
    "q": "Zirhli transportyor tekis yo‘lda 4 kN tortish kuchi bilan 10 m/s o‘zgarmas tezlikda harakatlanmoqda. Dvigatelning FIK 80% bo‘lsa, u sarflayotgan to‘liq quvvatni (kW) toping.",
    "a": [
      "32 kW",
      "40 kW",
      "25 kW",
      "50 kW"
    ],
    "c": 3,
    "explanation": "O‘zgarmas tezlikda foydali quvvat P_f = F·v ga teng, dvigatelning to‘liq quvvati esa P = P_f / η bilan aniqlanadi.",
    "rationales": [
      "FIK inversiyasi: to‘liq quvvatni topish uchun bo‘lish o‘rniga η ga ko‘paytirilgan.",
      "FIK ni inobatga olmaslik: faqat mexanik foydali quvvat P_f = F·v topilib, dvigatelning ichki isrofi qo‘shilmagan.",
      "O‘rtacha tezlik chalkashligi: o‘zgarmas tezlikda harakatda P = ½Fv formulasi noto‘g‘ri qo‘llangan.",
      "Foydali quvvat P_f = F·v = 4·10 = 40 kW. To‘liq quvvat P = P_f / η = 40 / 0,80 = 50 kW."
    ],
    "source": "bank"
  },
  {
    "id": "phys-proj-53",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Gorizontal otilgan jism kinematikasi",
    "q": "20 m balandlikdagi kuzatuv qoyasidan gorizontal yo‘nalishda 30 m/s boshlang‘ich tezlik bilan yuk konteyneri tashlandi (g = 10 m/s², havo qarshiligi yo‘q). Konteyner gorizontal bo‘ylab necha metr uzoqlikka tushadi?",
    "a": [
      "120 m",
      "60 m",
      "30 m",
      "80 m"
    ],
    "c": 1,
    "explanation": "Gorizontal otilgan jismda vertikal tushish vaqti t = √(2h/g) bilan, gorizontal siljish esa L = v₀·t bilan mustaqil aniqlanadi.",
    "rationales": [
      "Vaqt xatosi: tushish vaqti t = √(2h/g) o‘rniga 2t hisoblanib, uchish masofasi ikki barobar oshirilgan.",
      "Tushish vaqti faqat balandlikka bog‘liq: t = √(2h/g) = √(40/10) = 2 s. Gorizontal uchish uzoqligi L = vₓ·t = 30·2 = 60 m.",
      "Koeffitsiyent xatosi: gorizontal tekis harakatda ½vₓt formulasini qo‘llab, ½ ko‘paytuvchisi ortiqcha kiritilgan.",
      "Vektor qo‘shish xatosi: gorizontal L masofaga vertikal h balandlik ham qo‘shib yuborilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-brake-58",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tormozlanish yo‘lining tezlikka kvadratik bog‘liqligi",
    "q": "Xizmat avtomobili 36 km/soat tezlikda tormozlanganda 18 m yo‘l bosib to‘xtaydi. Xuddi shu yo‘l qoplamasida (bir xil ishqalanish koeffitsiyentida) tezlik 3 marta oshirilsa, tormozlanish yo‘li necha metr bo‘ladi?",
    "a": [
      "162 m",
      "31,2 m",
      "54 m",
      "27 m"
    ],
    "c": 0,
    "explanation": "Tormozlanishda ishqalanish ishi kinetik energiyaga teng: μmgs = ½mv², bundan s = v²/(2μg).",
    "rationales": [
      "Ishqalanish kuchi va sekinlanish a = μg o‘zgarmas. s = v²/(2a) bo‘lgani uchun tezlik 3 marta oshsa, tormoz yo‘li 3² = 9 marta ortadi: 18 × 9 = 162 m.",
      "Ildiz xatosi: kinetik energiya (mv²/2) o‘rniga vaqt bog‘liqligi noto‘g‘ri talqin qilingan.",
      "Chiziqli bog‘liqlik xatosi: s ∝ v² o‘rniga tormoz yo‘li tezlikka to‘g‘ri proporsional (s ∝ v) deb olingan.",
      "Amal turi xatosi: ko‘paytirish o‘rniga kvadrat qo‘shib qo‘yilgan (18 + 9)."
    ],
    "source": "bank"
  },
  {
    "id": "phys-res-60",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Aralash ulangan qarshiliklar ekvivalenti",
    "q": "6 Ω va 12 Ω qarshilikli ikki rezistor o‘zaro parallel ulanib, ularga 3 Ω li uchinchi rezistor ketma-ket ulandi. Zanjirning umumiy qarshiligini toping.",
    "a": [
      "4 Ω",
      "3,25 Ω",
      "7 Ω",
      "21 Ω"
    ],
    "c": 2,
    "explanation": "Parallel tarmoqda umumiy qarshilik har doim eng kichik tarmoq qarshiligidan ham kichik bo‘ladi: R_p = R₁R₂/(R₁+R₂).",
    "rationales": [
      "Tugallanmagan amal: faqat parallel bo‘lim qarshiligi topilib, ketma-ket ulangan 3 Ω qo‘shilmagan.",
      "Teskari nisbat xatosi: 1/R_p = 1/6 + 1/12 qiymati ag‘darilmasdan (teskarisi olinmasdan) ishlatilgan.",
      "Parallel qism: R_p = (6·12)/(6+12) = 4 Ω. Ketma-ket qism qo‘shilsa: R = 4 + 3 = 7 Ω.",
      "Ulanish turini adashtirish: parallel ulangan 6 Ω va 12 Ω rezistorlar ham ketma-ket deb qo‘shib yuborilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-mech-62",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Mexanik energiya saqlanish qonuni",
    "q": "Jism 36 m balandlikdan boshlang‘ich tezliksiz erkin tushmoqda. Qaysi balandlikda uning kinetik energiyasi potensial energiyasidan 3 marta katta bo‘ladi (havo qarshiligi yo‘q)?",
    "a": [
      "27 m",
      "18 m",
      "12 m",
      "9 m"
    ],
    "c": 3,
    "explanation": "To‘liq mexanik energiya E = Ep + Ek o‘zgarmas; agar Ek = n·Ep bo‘lsa, Ep = E / (n + 1) ulushni tashkil qiladi.",
    "rationales": [
      "Teskari shart xatosi: Ek = 3Ep o‘rniga Ep = 3Ek holati uchun balandlik (H − h) topilgan.",
      "Umumlashtirish xatosi: n = 3 nisbatdan qat’i nazar energiya tenglashadigan o‘rta nuqta (H/2) olingan.",
      "Proporsiya xatosi: H ni (n + 1) ga bo‘lish o‘rniga to‘g‘ridan-to‘g‘ri n = 3 ga bo‘lingan.",
      "To‘liq energiya mgH = Ep + Ek. Shartga ko‘ra Ek = 3Ep, demak mgH = (3+1)mgh ⇒ h = H/4 = 36/4 = 9 m."
    ],
    "source": "bank"
  },
  {
    "id": "phys-thermo-63",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Issiqlik balansi va FIK (η)",
    "q": "FIK (foydali ish koeffitsiyenti) 50% bo‘lgan isitkich yordamida 2 kg suvni 20°C dan 70°C gacha isitish uchun sarflangan umumiy issiqlik miqdorini toping (c = 4,2 kJ/(kg·°C)).",
    "a": [
      "210 kJ",
      "420 kJ",
      "840 kJ",
      "1 176 kJ"
    ],
    "c": 2,
    "explanation": "Sarflangan energiya doimo foydali energiyadan katta bo‘ladi: Q_sarfl = Q_foydali / η.",
    "rationales": [
      "Formula inversiyasi: Q_f ni η ga bo‘lish o‘rniga ko‘paytirilgan (sarflangan issiqlik foydalisidan kam chiqib qolgan).",
      "FIK ni unutish: faqat suvga o‘tgan foydali issiqlik Q_f topilib, isroflar (η = 50%) hisobga olinmagan.",
      "Foydali issiqlik Q_f = c·m·ΔT = 4,2·2·(70−20) = 420 kJ. Q_sarfl = Q_f / η = 420 / 0.5 = 840 kJ.",
      "Harorat farqi xatosi: ΔT = 70 − 20 o‘rniga yakuniy harorat 70°C ning o‘zi qo‘yilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-dyn-64",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Dinamika: tortish va ishqalanish kuchlari",
    "q": "Gorizontal sirtda turgan 10 kg massali yukka 50 N gorizontal kuch ta’sir etmoqda. Ishqalanish koeffitsiyenti μ = 0,2 (g = 10 m/s²) bo‘lsa, yukning tezlanishini toping.",
    "a": [
      "3 m/s²",
      "2 m/s²",
      "5 m/s²",
      "7 m/s²"
    ],
    "c": 0,
    "explanation": "Nyutonning 2-qonuni barcha kuchlarning vektor yig‘indisiga (F_tort − F_ishq = ma) qo‘llanadi.",
    "rationales": [
      "Ishqalanish kuchi F_ishq = μmg = 0,2·10·10 = 20 N. Natijaviy kuch F_nat = 50 − 20 = 30 N ⇒ a = 30/10 = 3 m/s².",
      "Kuch chalkashligi: natijaviy tezlanish o‘rniga faqat ishqalanish sekinlanishi (μg) topilgan.",
      "Ishqalanishni unutish: F_nat o‘rniga faqat tortish kuchi F = 50 N massaga bo‘lingan.",
      "Yo‘nalish xatosi: harakatga qarshi yo‘nalgan ishqalanish kuchi ayrilish o‘rniga qo‘shib yuborilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-pow-66",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Quvvat, tortish kuchi va dvigatel FIK (η)",
    "q": "Zirhli transportyor tekis yo‘lda 8 kN tortish kuchi bilan 15 m/s o‘zgarmas tezlikda harakatlanmoqda. Dvigatelning FIK 80% bo‘lsa, u sarflayotgan to‘liq quvvatni (kW) toping.",
    "a": [
      "150 kW",
      "120 kW",
      "96 kW",
      "75 kW"
    ],
    "c": 0,
    "explanation": "O‘zgarmas tezlikda foydali quvvat P_f = F·v ga teng, dvigatelning to‘liq quvvati esa P = P_f / η bilan aniqlanadi.",
    "rationales": [
      "Foydali quvvat P_f = F·v = 8·15 = 120 kW. To‘liq quvvat P = P_f / η = 120 / 0,80 = 150 kW.",
      "FIK ni inobatga olmaslik: faqat mexanik foydali quvvat P_f = F·v topilib, dvigatelning ichki isrofi qo‘shilmagan.",
      "FIK inversiyasi: to‘liq quvvatni topish uchun bo‘lish o‘rniga η ga ko‘paytirilgan.",
      "O‘rtacha tezlik chalkashligi: o‘zgarmas tezlikda harakatda P = ½Fv formulasi noto‘g‘ri qo‘llangan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-brake-72",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tormozlanish yo‘lining tezlikka kvadratik bog‘liqligi",
    "q": "Xizmat avtomobili 72 km/soat tezlikda tormozlanganda 13 m yo‘l bosib to‘xtaydi. Xuddi shu yo‘l qoplamasida (bir xil ishqalanish koeffitsiyentida) tezlik 2 marta oshirilsa, tormozlanish yo‘li necha metr bo‘ladi?",
    "a": [
      "17 m",
      "52 m",
      "26 m",
      "18,4 m"
    ],
    "c": 1,
    "explanation": "Tormozlanishda ishqalanish ishi kinetik energiyaga teng: μmgs = ½mv², bundan s = v²/(2μg).",
    "rationales": [
      "Amal turi xatosi: ko‘paytirish o‘rniga kvadrat qo‘shib qo‘yilgan (13 + 4).",
      "Ishqalanish kuchi va sekinlanish a = μg o‘zgarmas. s = v²/(2a) bo‘lgani uchun tezlik 2 marta oshsa, tormoz yo‘li 2² = 4 marta ortadi: 13 × 4 = 52 m.",
      "Chiziqli bog‘liqlik xatosi: s ∝ v² o‘rniga tormoz yo‘li tezlikka to‘g‘ri proporsional (s ∝ v) deb olingan.",
      "Ildiz xatosi: kinetik energiya (mv²/2) o‘rniga vaqt bog‘liqligi noto‘g‘ri talqin qilingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-mech-76",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Mexanik energiya saqlanish qonuni",
    "q": "Jism 40 m balandlikdan boshlang‘ich tezliksiz erkin tushmoqda. Qaysi balandlikda uning kinetik energiyasi potensial energiyasidan 4 marta katta bo‘ladi (havo qarshiligi yo‘q)?",
    "a": [
      "20 m",
      "10 m",
      "32 m",
      "8 m"
    ],
    "c": 3,
    "explanation": "To‘liq mexanik energiya E = Ep + Ek o‘zgarmas; agar Ek = n·Ep bo‘lsa, Ep = E / (n + 1) ulushni tashkil qiladi.",
    "rationales": [
      "Umumlashtirish xatosi: n = 4 nisbatdan qat’i nazar energiya tenglashadigan o‘rta nuqta (H/2) olingan.",
      "Proporsiya xatosi: H ni (n + 1) ga bo‘lish o‘rniga to‘g‘ridan-to‘g‘ri n = 4 ga bo‘lingan.",
      "Teskari shart xatosi: Ek = 4Ep o‘rniga Ep = 4Ek holati uchun balandlik (H − h) topilgan.",
      "To‘liq energiya mgH = Ep + Ek. Shartga ko‘ra Ek = 4Ep, demak mgH = (4+1)mgh ⇒ h = H/5 = 40/5 = 8 m."
    ],
    "source": "bank"
  },
  {
    "id": "phys-dyn-78",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Dinamika: tortish va ishqalanish kuchlari",
    "q": "Gorizontal sirtda turgan 5 kg massali yukka 30 N gorizontal kuch ta’sir etmoqda. Ishqalanish koeffitsiyenti μ = 0,2 (g = 10 m/s²) bo‘lsa, yukning tezlanishini toping.",
    "a": [
      "2 m/s²",
      "4 m/s²",
      "6 m/s²",
      "8 m/s²"
    ],
    "c": 1,
    "explanation": "Nyutonning 2-qonuni barcha kuchlarning vektor yig‘indisiga (F_tort − F_ishq = ma) qo‘llanadi.",
    "rationales": [
      "Kuch chalkashligi: natijaviy tezlanish o‘rniga faqat ishqalanish sekinlanishi (μg) topilgan.",
      "Ishqalanish kuchi F_ishq = μmg = 0,2·5·10 = 10 N. Natijaviy kuch F_nat = 30 − 10 = 20 N ⇒ a = 20/5 = 4 m/s².",
      "Ishqalanishni unutish: F_nat o‘rniga faqat tortish kuchi F = 30 N massaga bo‘lingan.",
      "Yo‘nalish xatosi: harakatga qarshi yo‘nalgan ishqalanish kuchi ayrilish o‘rniga qo‘shib yuborilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-pow-80",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Quvvat, tortish kuchi va dvigatel FIK (η)",
    "q": "Zirhli transportyor tekis yo‘lda 4 kN tortish kuchi bilan 20 m/s o‘zgarmas tezlikda harakatlanmoqda. Dvigatelning FIK 80% bo‘lsa, u sarflayotgan to‘liq quvvatni (kW) toping.",
    "a": [
      "64 kW",
      "50 kW",
      "80 kW",
      "100 kW"
    ],
    "c": 3,
    "explanation": "O‘zgarmas tezlikda foydali quvvat P_f = F·v ga teng, dvigatelning to‘liq quvvati esa P = P_f / η bilan aniqlanadi.",
    "rationales": [
      "FIK inversiyasi: to‘liq quvvatni topish uchun bo‘lish o‘rniga η ga ko‘paytirilgan.",
      "O‘rtacha tezlik chalkashligi: o‘zgarmas tezlikda harakatda P = ½Fv formulasi noto‘g‘ri qo‘llangan.",
      "FIK ni inobatga olmaslik: faqat mexanik foydali quvvat P_f = F·v topilib, dvigatelning ichki isrofi qo‘shilmagan.",
      "Foydali quvvat P_f = F·v = 4·20 = 80 kW. To‘liq quvvat P = P_f / η = 80 / 0,80 = 100 kW."
    ],
    "source": "bank"
  },
  {
    "id": "phys-proj-81",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Gorizontal otilgan jism kinematikasi",
    "q": "20 m balandlikdagi kuzatuv qoyasidan gorizontal yo‘nalishda 20 m/s boshlang‘ich tezlik bilan yuk konteyneri tashlandi (g = 10 m/s², havo qarshiligi yo‘q). Konteyner gorizontal bo‘ylab necha metr uzoqlikka tushadi?",
    "a": [
      "20 m",
      "60 m",
      "40 m",
      "80 m"
    ],
    "c": 2,
    "explanation": "Gorizontal otilgan jismda vertikal tushish vaqti t = √(2h/g) bilan, gorizontal siljish esa L = v₀·t bilan mustaqil aniqlanadi.",
    "rationales": [
      "Koeffitsiyent xatosi: gorizontal tekis harakatda ½vₓt formulasini qo‘llab, ½ ko‘paytuvchisi ortiqcha kiritilgan.",
      "Vektor qo‘shish xatosi: gorizontal L masofaga vertikal h balandlik ham qo‘shib yuborilgan.",
      "Tushish vaqti faqat balandlikka bog‘liq: t = √(2h/g) = √(40/10) = 2 s. Gorizontal uchish uzoqligi L = vₓ·t = 20·2 = 40 m.",
      "Vaqt xatosi: tushish vaqti t = √(2h/g) o‘rniga 2t hisoblanib, uchish masofasi ikki barobar oshirilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-cap-82",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Kondensator elektr maydoni energiyasi",
    "q": "Sig‘imi 4 mF (millifarad) bo‘lgan kondensator 100 V kuchlanishgacha zaryadlandi. Kondensatorda to‘plangan elektr energiyasi necha joulga teng?",
    "a": [
      "40 J",
      "20 J",
      "200 J",
      "20 000 J"
    ],
    "c": 1,
    "explanation": "Kondensator energiyasi kuchlanish kvadratiga proporsional: W = CU²/2; birliklarda mF = 10⁻³ F ni unutmaslik zarur.",
    "rationales": [
      "Koeffitsiyent xatosi: zaryadlashda kuchlanish chiziqli oshgani sababli formuladagi ½ ko‘paytuvchisi tushirib qoldirilgan.",
      "C = 4·10⁻³ F. Energiya W = ½CU² = 0,5 · 4·10⁻³ · 100² = 20 J.",
      "Daraja xatosi: U² o‘rniga U birinchi darajada olingan hamda mF (10⁻³) birliklari chalkashgan.",
      "Old qo‘shimcha xatosi: millifarad (10⁻³ F) oddiy farad (F) sifatida hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-decay-84",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Yarim yemirilish qonuni (eksponensial kamayish)",
    "q": "Yarim yemirilish davri 4 soat bo‘lgan izotopning boshlang‘ich massasi 128 mg. Oradan 12 soat o‘tgach, yemirilmay QOLGAN izotop massasi necha mg bo‘ladi?",
    "a": [
      "21 mg",
      "112 mg",
      "32 mg",
      "16 mg"
    ],
    "c": 3,
    "explanation": "Har T yarim yemirilish davrida modda 2 marta kamayadi: n = t/T davrdan so‘ng N = N₀ · 2⁻ⁿ qoladi.",
    "rationales": [
      "Chiziqli bo‘lish xatosi: 2ⁿ ga eksponensial bo‘lish o‘rniga 2·n ga bo‘lingan.",
      "Savol almashuvi: yemirilmay qolgan massa (m) o‘rniga yemirilgan massa (m₀ − m) hisoblangan.",
      "Davrlar soni xatosi (off-by-one): n = 3 o‘rniga 2 ta davr o‘tgan deb hisoblangan.",
      "Davrlar soni n = 12/4 = 3. Qolgan massa m = m₀ / 2ⁿ = 128 / 2^3 = 16 mg."
    ],
    "source": "bank"
  },
  {
    "id": "phys-coll-85",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Noelastik to‘qnashuvda impuls va energiya balansi",
    "q": "Massasi 3 kg bo‘lgan jism 10 m/s tezlikda harakatlanib, tinch turgan 6 kg massali jism bilan mutlaq noelastik to‘qnashadi. To‘qnashuvda issiqlikka aylangan energiya miqdorini toping.",
    "a": [
      "200 J",
      "150 J",
      "100 J",
      "50 J"
    ],
    "c": 2,
    "explanation": "Mutlaq noelastik to‘qnashuvda impuls saqlanadi, lekin mexanik energiyaning bir qismi ichki energiyaga aylanadi: ΔE = ½·μ·v₁².",
    "rationales": [
      "Koeffitsiyent xatosi: kinetik energiya formulasidagi ½ ko‘paytuvchisi tushib qolgan.",
      "Saqlanish qonunini buzish: tizim butunlay to‘xtab qoladi deb o‘ylab, dastlabki barcha kinetik energiya E₁ olingan.",
      "Impuls saqlanishidan u = 3·10/(3+6). Yo‘qotilgan energiya ΔE = E₁ − E₂ = ½·(m₁m₂/(m₁+m₂))·v₁² = 100 J.",
      "Kattalik chalkashligi: issiqlikka aylangan ΔE o‘rniga to‘qnashuvdan keyin qolgan kinetik energiya E₂ hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-brake-86",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tormozlanish yo‘lining tezlikka kvadratik bog‘liqligi",
    "q": "Xizmat avtomobili 72 km/soat tezlikda tormozlanganda 22 m yo‘l bosib to‘xtaydi. Xuddi shu yo‘l qoplamasida (bir xil ishqalanish koeffitsiyentida) tezlik 2 marta oshirilsa, tormozlanish yo‘li necha metr bo‘ladi?",
    "a": [
      "26 m",
      "44 m",
      "88 m",
      "31,1 m"
    ],
    "c": 2,
    "explanation": "Tormozlanishda ishqalanish ishi kinetik energiyaga teng: μmgs = ½mv², bundan s = v²/(2μg).",
    "rationales": [
      "Amal turi xatosi: ko‘paytirish o‘rniga kvadrat qo‘shib qo‘yilgan (22 + 4).",
      "Chiziqli bog‘liqlik xatosi: s ∝ v² o‘rniga tormoz yo‘li tezlikka to‘g‘ri proporsional (s ∝ v) deb olingan.",
      "Ishqalanish kuchi va sekinlanish a = μg o‘zgarmas. s = v²/(2a) bo‘lgani uchun tezlik 2 marta oshsa, tormoz yo‘li 2² = 4 marta ortadi: 22 × 4 = 88 m.",
      "Ildiz xatosi: kinetik energiya (mv²/2) o‘rniga vaqt bog‘liqligi noto‘g‘ri talqin qilingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-res-88",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Aralash ulangan qarshiliklar ekvivalenti",
    "q": "6 Ω va 6 Ω qarshilikli ikki rezistor o‘zaro parallel ulanib, ularga 2 Ω li uchinchi rezistor ketma-ket ulandi. Zanjirning umumiy qarshiligini toping.",
    "a": [
      "5 Ω",
      "2,33 Ω",
      "14 Ω",
      "3 Ω"
    ],
    "c": 0,
    "explanation": "Parallel tarmoqda umumiy qarshilik har doim eng kichik tarmoq qarshiligidan ham kichik bo‘ladi: R_p = R₁R₂/(R₁+R₂).",
    "rationales": [
      "Parallel qism: R_p = (6·6)/(6+6) = 3 Ω. Ketma-ket qism qo‘shilsa: R = 3 + 2 = 5 Ω.",
      "Teskari nisbat xatosi: 1/R_p = 1/6 + 1/6 qiymati ag‘darilmasdan (teskarisi olinmasdan) ishlatilgan.",
      "Ulanish turini adashtirish: parallel ulangan 6 Ω va 6 Ω rezistorlar ham ketma-ket deb qo‘shib yuborilgan.",
      "Tugallanmagan amal: faqat parallel bo‘lim qarshiligi topilib, ketma-ket ulangan 2 Ω qo‘shilmagan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-pow-94",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Quvvat, tortish kuchi va dvigatel FIK (η)",
    "q": "Zirhli transportyor tekis yo‘lda 8 kN tortish kuchi bilan 20 m/s o‘zgarmas tezlikda harakatlanmoqda. Dvigatelning FIK 80% bo‘lsa, u sarflayotgan to‘liq quvvatni (kW) toping.",
    "a": [
      "200 kW",
      "128 kW",
      "100 kW",
      "160 kW"
    ],
    "c": 0,
    "explanation": "O‘zgarmas tezlikda foydali quvvat P_f = F·v ga teng, dvigatelning to‘liq quvvati esa P = P_f / η bilan aniqlanadi.",
    "rationales": [
      "Foydali quvvat P_f = F·v = 8·20 = 160 kW. To‘liq quvvat P = P_f / η = 160 / 0,80 = 200 kW.",
      "FIK inversiyasi: to‘liq quvvatni topish uchun bo‘lish o‘rniga η ga ko‘paytirilgan.",
      "O‘rtacha tezlik chalkashligi: o‘zgarmas tezlikda harakatda P = ½Fv formulasi noto‘g‘ri qo‘llangan.",
      "FIK ni inobatga olmaslik: faqat mexanik foydali quvvat P_f = F·v topilib, dvigatelning ichki isrofi qo‘shilmagan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-sound-97",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tovushning qaytishi (exo) va masofa o‘lchash",
    "q": "Tog‘ qoyasi oldida akustik signal yuborilgandan 3 soniya o‘tgach qaytgan aks-sado eshitildi (havoda tovush tezligi 340 m/s). Qoyagacha bo‘lgan masofa necha metr?",
    "a": [
      "510 m",
      "113 m",
      "640 m",
      "1 020 m"
    ],
    "c": 0,
    "explanation": "Exo-lokatsiya (ultratovush, sonar va aks-sado) masalalarida signal ikki tomonlama yo‘l yurgani uchun S = v·t / 2 ishlatiladi.",
    "rationales": [
      "Tovush to‘lqini qoyagacha borib va qaytib 2S = v·t masofani bosadi. Demak S = (340·3)/2 = 510 m.",
      "Formula inversiyasi: tezlikni vaqtga ko‘paytirish o‘rniga bo‘lingan.",
      "Mantiqiy bog‘lanish xatosi: fizik S = vt/2 munosabati o‘rniga birliklar qo‘shilgan.",
      "Borib-qaytish xatosi: tovush masofani ikki marta (borish va qaytish) bosib o‘tgani hisobga olinmay, 2 ga jamoagan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-coll-99",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Noelastik to‘qnashuvda impuls va energiya balansi",
    "q": "Massasi 2 kg bo‘lgan jism 8 m/s tezlikda harakatlanib, tinch turgan 6 kg massali jism bilan mutlaq noelastik to‘qnashadi. To‘qnashuvda issiqlikka aylangan energiya miqdorini toping.",
    "a": [
      "16 J",
      "64 J",
      "48 J",
      "96 J"
    ],
    "c": 2,
    "explanation": "Mutlaq noelastik to‘qnashuvda impuls saqlanadi, lekin mexanik energiyaning bir qismi ichki energiyaga aylanadi: ΔE = ½·μ·v₁².",
    "rationales": [
      "Kattalik chalkashligi: issiqlikka aylangan ΔE o‘rniga to‘qnashuvdan keyin qolgan kinetik energiya E₂ hisoblangan.",
      "Saqlanish qonunini buzish: tizim butunlay to‘xtab qoladi deb o‘ylab, dastlabki barcha kinetik energiya E₁ olingan.",
      "Impuls saqlanishidan u = 2·8/(2+6). Yo‘qotilgan energiya ΔE = E₁ − E₂ = ½·(m₁m₂/(m₁+m₂))·v₁² = 48 J.",
      "Koeffitsiyent xatosi: kinetik energiya formulasidagi ½ ko‘paytuvchisi tushib qolgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-brake-100",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tormozlanish yo‘lining tezlikka kvadratik bog‘liqligi",
    "q": "Xizmat avtomobili 54 km/soat tezlikda tormozlanganda 24 m yo‘l bosib to‘xtaydi. Xuddi shu yo‘l qoplamasida (bir xil ishqalanish koeffitsiyentida) tezlik 3 marta oshirilsa, tormozlanish yo‘li necha metr bo‘ladi?",
    "a": [
      "33 m",
      "41,6 m",
      "216 m",
      "72 m"
    ],
    "c": 2,
    "explanation": "Tormozlanishda ishqalanish ishi kinetik energiyaga teng: μmgs = ½mv², bundan s = v²/(2μg).",
    "rationales": [
      "Amal turi xatosi: ko‘paytirish o‘rniga kvadrat qo‘shib qo‘yilgan (24 + 9).",
      "Ildiz xatosi: kinetik energiya (mv²/2) o‘rniga vaqt bog‘liqligi noto‘g‘ri talqin qilingan.",
      "Ishqalanish kuchi va sekinlanish a = μg o‘zgarmas. s = v²/(2a) bo‘lgani uchun tezlik 3 marta oshsa, tormoz yo‘li 3² = 9 marta ortadi: 24 × 9 = 216 m.",
      "Chiziqli bog‘liqlik xatosi: s ∝ v² o‘rniga tormoz yo‘li tezlikka to‘g‘ri proporsional (s ∝ v) deb olingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-res-102",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Aralash ulangan qarshiliklar ekvivalenti",
    "q": "12 Ω va 12 Ω qarshilikli ikki rezistor o‘zaro parallel ulanib, ularga 2 Ω li uchinchi rezistor ketma-ket ulandi. Zanjirning umumiy qarshiligini toping.",
    "a": [
      "2,17 Ω",
      "8 Ω",
      "6 Ω",
      "26 Ω"
    ],
    "c": 1,
    "explanation": "Parallel tarmoqda umumiy qarshilik har doim eng kichik tarmoq qarshiligidan ham kichik bo‘ladi: R_p = R₁R₂/(R₁+R₂).",
    "rationales": [
      "Teskari nisbat xatosi: 1/R_p = 1/12 + 1/12 qiymati ag‘darilmasdan (teskarisi olinmasdan) ishlatilgan.",
      "Parallel qism: R_p = (12·12)/(12+12) = 6 Ω. Ketma-ket qism qo‘shilsa: R = 6 + 2 = 8 Ω.",
      "Tugallanmagan amal: faqat parallel bo‘lim qarshiligi topilib, ketma-ket ulangan 2 Ω qo‘shilmagan.",
      "Ulanish turini adashtirish: parallel ulangan 12 Ω va 12 Ω rezistorlar ham ketma-ket deb qo‘shib yuborilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-thermo-105",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Issiqlik balansi va FIK (η)",
    "q": "FIK (foydali ish koeffitsiyenti) 80% bo‘lgan isitkich yordamida 2 kg suvni 20°C dan 70°C gacha isitish uchun sarflangan umumiy issiqlik miqdorini toping (c = 4,2 kJ/(kg·°C)).",
    "a": [
      "525 kJ",
      "336 kJ",
      "420 kJ",
      "735 kJ"
    ],
    "c": 0,
    "explanation": "Sarflangan energiya doimo foydali energiyadan katta bo‘ladi: Q_sarfl = Q_foydali / η.",
    "rationales": [
      "Foydali issiqlik Q_f = c·m·ΔT = 4,2·2·(70−20) = 420 kJ. Q_sarfl = Q_f / η = 420 / 0.8 = 525 kJ.",
      "Formula inversiyasi: Q_f ni η ga bo‘lish o‘rniga ko‘paytirilgan (sarflangan issiqlik foydalisidan kam chiqib qolgan).",
      "FIK ni unutish: faqat suvga o‘tgan foydali issiqlik Q_f topilib, isroflar (η = 80%) hisobga olinmagan.",
      "Harorat farqi xatosi: ΔT = 70 − 20 o‘rniga yakuniy harorat 70°C ning o‘zi qo‘yilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-dyn-106",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Dinamika: tortish va ishqalanish kuchlari",
    "q": "Gorizontal sirtda turgan 10 kg massali yukka 30 N gorizontal kuch ta’sir etmoqda. Ishqalanish koeffitsiyenti μ = 0,2 (g = 10 m/s²) bo‘lsa, yukning tezlanishini toping.",
    "a": [
      "1 m/s²",
      "3 m/s²",
      "5 m/s²",
      "2 m/s²"
    ],
    "c": 0,
    "explanation": "Nyutonning 2-qonuni barcha kuchlarning vektor yig‘indisiga (F_tort − F_ishq = ma) qo‘llanadi.",
    "rationales": [
      "Ishqalanish kuchi F_ishq = μmg = 0,2·10·10 = 20 N. Natijaviy kuch F_nat = 30 − 20 = 10 N ⇒ a = 10/10 = 1 m/s².",
      "Ishqalanishni unutish: F_nat o‘rniga faqat tortish kuchi F = 30 N massaga bo‘lingan.",
      "Yo‘nalish xatosi: harakatga qarshi yo‘nalgan ishqalanish kuchi ayrilish o‘rniga qo‘shib yuborilgan.",
      "Kuch chalkashligi: natijaviy tezlanish o‘rniga faqat ishqalanish sekinlanishi (μg) topilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-brake-114",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tormozlanish yo‘lining tezlikka kvadratik bog‘liqligi",
    "q": "Xizmat avtomobili 72 km/soat tezlikda tormozlanganda 16 m yo‘l bosib to‘xtaydi. Xuddi shu yo‘l qoplamasida (bir xil ishqalanish koeffitsiyentida) tezlik 3 marta oshirilsa, tormozlanish yo‘li necha metr bo‘ladi?",
    "a": [
      "48 m",
      "144 m",
      "27,7 m",
      "25 m"
    ],
    "c": 1,
    "explanation": "Tormozlanishda ishqalanish ishi kinetik energiyaga teng: μmgs = ½mv², bundan s = v²/(2μg).",
    "rationales": [
      "Chiziqli bog‘liqlik xatosi: s ∝ v² o‘rniga tormoz yo‘li tezlikka to‘g‘ri proporsional (s ∝ v) deb olingan.",
      "Ishqalanish kuchi va sekinlanish a = μg o‘zgarmas. s = v²/(2a) bo‘lgani uchun tezlik 3 marta oshsa, tormoz yo‘li 3² = 9 marta ortadi: 16 × 9 = 144 m.",
      "Ildiz xatosi: kinetik energiya (mv²/2) o‘rniga vaqt bog‘liqligi noto‘g‘ri talqin qilingan.",
      "Amal turi xatosi: ko‘paytirish o‘rniga kvadrat qo‘shib qo‘yilgan (16 + 9)."
    ],
    "source": "bank"
  },
  {
    "id": "phys-ohm-115",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "To‘liq zanjir uchun Om qonuni (ichki qarshilik)",
    "q": "EYuK (elektr yurituvchi kuch) 24 V va ichki qarshiligi 3 Ω bo‘lgan manbaga 9 Ω li tashqi yuklama ulandi. Zanjirdagi tok kuchi nechaga teng?",
    "a": [
      "2 A",
      "4 A",
      "2,67 A",
      "8 A"
    ],
    "c": 0,
    "explanation": "Manbaning ichki qarshiligi tashqi yuklama bilan ketma-ket ulangan hisoblanadi, shu sababli umumiy qarshilik R + r ga teng.",
    "rationales": [
      "To‘liq zanjir uchun Om qonuni: I = E / (R + r) = 24 / (9 + 3) = 2 A.",
      "Ishora xatosi: ketma-ket qarshiliklar R + r o‘rniga R − r ko‘rinishida ayirilgan.",
      "Ichki qarshilikni e’tiborsiz qoldirish: faqat tashqi qarshilik R ishlatilib, manbaning r = 3 Ω qarshiligi qo‘shilmagan.",
      "Qisqa tutashuv xatosi: tashqi yuklama R hisobga olinmay, I = E / r hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-res-116",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Aralash ulangan qarshiliklar ekvivalenti",
    "q": "6 Ω va 6 Ω qarshilikli ikki rezistor o‘zaro parallel ulanib, ularga 8 Ω li uchinchi rezistor ketma-ket ulandi. Zanjirning umumiy qarshiligini toping.",
    "a": [
      "8,33 Ω",
      "3 Ω",
      "11 Ω",
      "20 Ω"
    ],
    "c": 2,
    "explanation": "Parallel tarmoqda umumiy qarshilik har doim eng kichik tarmoq qarshiligidan ham kichik bo‘ladi: R_p = R₁R₂/(R₁+R₂).",
    "rationales": [
      "Teskari nisbat xatosi: 1/R_p = 1/6 + 1/6 qiymati ag‘darilmasdan (teskarisi olinmasdan) ishlatilgan.",
      "Tugallanmagan amal: faqat parallel bo‘lim qarshiligi topilib, ketma-ket ulangan 8 Ω qo‘shilmagan.",
      "Parallel qism: R_p = (6·6)/(6+6) = 3 Ω. Ketma-ket qism qo‘shilsa: R = 3 + 8 = 11 Ω.",
      "Ulanish turini adashtirish: parallel ulangan 6 Ω va 6 Ω rezistorlar ham ketma-ket deb qo‘shib yuborilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-proj-123",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Gorizontal otilgan jism kinematikasi",
    "q": "80 m balandlikdagi kuzatuv qoyasidan gorizontal yo‘nalishda 30 m/s boshlang‘ich tezlik bilan yuk konteyneri tashlandi (g = 10 m/s², havo qarshiligi yo‘q). Konteyner gorizontal bo‘ylab necha metr uzoqlikka tushadi?",
    "a": [
      "200 m",
      "240 m",
      "120 m",
      "60 m"
    ],
    "c": 2,
    "explanation": "Gorizontal otilgan jismda vertikal tushish vaqti t = √(2h/g) bilan, gorizontal siljish esa L = v₀·t bilan mustaqil aniqlanadi.",
    "rationales": [
      "Vektor qo‘shish xatosi: gorizontal L masofaga vertikal h balandlik ham qo‘shib yuborilgan.",
      "Vaqt xatosi: tushish vaqti t = √(2h/g) o‘rniga 2t hisoblanib, uchish masofasi ikki barobar oshirilgan.",
      "Tushish vaqti faqat balandlikka bog‘liq: t = √(2h/g) = √(160/10) = 4 s. Gorizontal uchish uzoqligi L = vₓ·t = 30·4 = 120 m.",
      "Koeffitsiyent xatosi: gorizontal tekis harakatda ½vₓt formulasini qo‘llab, ½ ko‘paytuvchisi ortiqcha kiritilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-cap-124",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Kondensator elektr maydoni energiyasi",
    "q": "Sig‘imi 8 mF (millifarad) bo‘lgan kondensator 100 V kuchlanishgacha zaryadlandi. Kondensatorda to‘plangan elektr energiyasi necha joulga teng?",
    "a": [
      "80 J",
      "40 J",
      "40 000 J",
      "400 J"
    ],
    "c": 1,
    "explanation": "Kondensator energiyasi kuchlanish kvadratiga proporsional: W = CU²/2; birliklarda mF = 10⁻³ F ni unutmaslik zarur.",
    "rationales": [
      "Koeffitsiyent xatosi: zaryadlashda kuchlanish chiziqli oshgani sababli formuladagi ½ ko‘paytuvchisi tushirib qoldirilgan.",
      "C = 8·10⁻³ F. Energiya W = ½CU² = 0,5 · 8·10⁻³ · 100² = 40 J.",
      "Old qo‘shimcha xatosi: millifarad (10⁻³ F) oddiy farad (F) sifatida hisoblangan.",
      "Daraja xatosi: U² o‘rniga U birinchi darajada olingan hamda mF (10⁻³) birliklari chalkashgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-sound-125",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tovushning qaytishi (exo) va masofa o‘lchash",
    "q": "Tog‘ qoyasi oldida akustik signal yuborilgandan 5 soniya o‘tgach qaytgan aks-sado eshitildi (havoda tovush tezligi 340 m/s). Qoyagacha bo‘lgan masofa necha metr?",
    "a": [
      "1 700 m",
      "68 m",
      "840 m",
      "850 m"
    ],
    "c": 3,
    "explanation": "Exo-lokatsiya (ultratovush, sonar va aks-sado) masalalarida signal ikki tomonlama yo‘l yurgani uchun S = v·t / 2 ishlatiladi.",
    "rationales": [
      "Borib-qaytish xatosi: tovush masofani ikki marta (borish va qaytish) bosib o‘tgani hisobga olinmay, 2 ga jamoagan.",
      "Formula inversiyasi: tezlikni vaqtga ko‘paytirish o‘rniga bo‘lingan.",
      "Mantiqiy bog‘lanish xatosi: fizik S = vt/2 munosabati o‘rniga birliklar qo‘shilgan.",
      "Tovush to‘lqini qoyagacha borib va qaytib 2S = v·t masofani bosadi. Demak S = (340·5)/2 = 850 m."
    ],
    "source": "bank"
  },
  {
    "id": "phys-brake-128",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tormozlanish yo‘lining tezlikka kvadratik bog‘liqligi",
    "q": "Xizmat avtomobili 72 km/soat tezlikda tormozlanganda 25 m yo‘l bosib to‘xtaydi. Xuddi shu yo‘l qoplamasida (bir xil ishqalanish koeffitsiyentida) tezlik 3 marta oshirilsa, tormozlanish yo‘li necha metr bo‘ladi?",
    "a": [
      "34 m",
      "43,3 m",
      "225 m",
      "75 m"
    ],
    "c": 2,
    "explanation": "Tormozlanishda ishqalanish ishi kinetik energiyaga teng: μmgs = ½mv², bundan s = v²/(2μg).",
    "rationales": [
      "Amal turi xatosi: ko‘paytirish o‘rniga kvadrat qo‘shib qo‘yilgan (25 + 9).",
      "Ildiz xatosi: kinetik energiya (mv²/2) o‘rniga vaqt bog‘liqligi noto‘g‘ri talqin qilingan.",
      "Ishqalanish kuchi va sekinlanish a = μg o‘zgarmas. s = v²/(2a) bo‘lgani uchun tezlik 3 marta oshsa, tormoz yo‘li 3² = 9 marta ortadi: 25 × 9 = 225 m.",
      "Chiziqli bog‘liqlik xatosi: s ∝ v² o‘rniga tormoz yo‘li tezlikka to‘g‘ri proporsional (s ∝ v) deb olingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-res-130",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Aralash ulangan qarshiliklar ekvivalenti",
    "q": "12 Ω va 6 Ω qarshilikli ikki rezistor o‘zaro parallel ulanib, ularga 7 Ω li uchinchi rezistor ketma-ket ulandi. Zanjirning umumiy qarshiligini toping.",
    "a": [
      "11 Ω",
      "4 Ω",
      "25 Ω",
      "7,25 Ω"
    ],
    "c": 0,
    "explanation": "Parallel tarmoqda umumiy qarshilik har doim eng kichik tarmoq qarshiligidan ham kichik bo‘ladi: R_p = R₁R₂/(R₁+R₂).",
    "rationales": [
      "Parallel qism: R_p = (12·6)/(12+6) = 4 Ω. Ketma-ket qism qo‘shilsa: R = 4 + 7 = 11 Ω.",
      "Tugallanmagan amal: faqat parallel bo‘lim qarshiligi topilib, ketma-ket ulangan 7 Ω qo‘shilmagan.",
      "Ulanish turini adashtirish: parallel ulangan 12 Ω va 6 Ω rezistorlar ham ketma-ket deb qo‘shib yuborilgan.",
      "Teskari nisbat xatosi: 1/R_p = 1/12 + 1/6 qiymati ag‘darilmasdan (teskarisi olinmasdan) ishlatilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-thermo-133",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Issiqlik balansi va FIK (η)",
    "q": "FIK (foydali ish koeffitsiyenti) 50% bo‘lgan isitkich yordamida 4 kg suvni 20°C dan 100°C gacha isitish uchun sarflangan umumiy issiqlik miqdorini toping (c = 4,2 kJ/(kg·°C)).",
    "a": [
      "3 360 kJ",
      "2 688 kJ",
      "1 344 kJ",
      "672 kJ"
    ],
    "c": 1,
    "explanation": "Sarflangan energiya doimo foydali energiyadan katta bo‘ladi: Q_sarfl = Q_foydali / η.",
    "rationales": [
      "Harorat farqi xatosi: ΔT = 100 − 20 o‘rniga yakuniy harorat 100°C ning o‘zi qo‘yilgan.",
      "Foydali issiqlik Q_f = c·m·ΔT = 4,2·4·(100−20) = 1 344 kJ. Q_sarfl = Q_f / η = 1 344 / 0.5 = 2 688 kJ.",
      "FIK ni unutish: faqat suvga o‘tgan foydali issiqlik Q_f topilib, isroflar (η = 50%) hisobga olinmagan.",
      "Formula inversiyasi: Q_f ni η ga bo‘lish o‘rniga ko‘paytirilgan (sarflangan issiqlik foydalisidan kam chiqib qolgan)."
    ],
    "source": "bank"
  },
  {
    "id": "phys-proj-137",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Gorizontal otilgan jism kinematikasi",
    "q": "80 m balandlikdagi kuzatuv qoyasidan gorizontal yo‘nalishda 40 m/s boshlang‘ich tezlik bilan yuk konteyneri tashlandi (g = 10 m/s², havo qarshiligi yo‘q). Konteyner gorizontal bo‘ylab necha metr uzoqlikka tushadi?",
    "a": [
      "240 m",
      "80 m",
      "320 m",
      "160 m"
    ],
    "c": 3,
    "explanation": "Gorizontal otilgan jismda vertikal tushish vaqti t = √(2h/g) bilan, gorizontal siljish esa L = v₀·t bilan mustaqil aniqlanadi.",
    "rationales": [
      "Vektor qo‘shish xatosi: gorizontal L masofaga vertikal h balandlik ham qo‘shib yuborilgan.",
      "Koeffitsiyent xatosi: gorizontal tekis harakatda ½vₓt formulasini qo‘llab, ½ ko‘paytuvchisi ortiqcha kiritilgan.",
      "Vaqt xatosi: tushish vaqti t = √(2h/g) o‘rniga 2t hisoblanib, uchish masofasi ikki barobar oshirilgan.",
      "Tushish vaqti faqat balandlikka bog‘liq: t = √(2h/g) = √(160/10) = 4 s. Gorizontal uchish uzoqligi L = vₓ·t = 40·4 = 160 m."
    ],
    "source": "bank"
  },
  {
    "id": "phys-decay-140",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Yarim yemirilish qonuni (eksponensial kamayish)",
    "q": "Yarim yemirilish davri 6 soat bo‘lgan izotopning boshlang‘ich massasi 64 mg. Oradan 18 soat o‘tgach, yemirilmay QOLGAN izotop massasi necha mg bo‘ladi?",
    "a": [
      "56 mg",
      "8 mg",
      "11 mg",
      "16 mg"
    ],
    "c": 1,
    "explanation": "Har T yarim yemirilish davrida modda 2 marta kamayadi: n = t/T davrdan so‘ng N = N₀ · 2⁻ⁿ qoladi.",
    "rationales": [
      "Savol almashuvi: yemirilmay qolgan massa (m) o‘rniga yemirilgan massa (m₀ − m) hisoblangan.",
      "Davrlar soni n = 18/6 = 3. Qolgan massa m = m₀ / 2ⁿ = 64 / 2^3 = 8 mg.",
      "Chiziqli bo‘lish xatosi: 2ⁿ ga eksponensial bo‘lish o‘rniga 2·n ga bo‘lingan.",
      "Davrlar soni xatosi (off-by-one): n = 3 o‘rniga 2 ta davr o‘tgan deb hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-decay-154",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Yarim yemirilish qonuni (eksponensial kamayish)",
    "q": "Yarim yemirilish davri 6 soat bo‘lgan izotopning boshlang‘ich massasi 80 mg. Oradan 18 soat o‘tgach, yemirilmay QOLGAN izotop massasi necha mg bo‘ladi?",
    "a": [
      "13 mg",
      "70 mg",
      "10 mg",
      "20 mg"
    ],
    "c": 2,
    "explanation": "Har T yarim yemirilish davrida modda 2 marta kamayadi: n = t/T davrdan so‘ng N = N₀ · 2⁻ⁿ qoladi.",
    "rationales": [
      "Chiziqli bo‘lish xatosi: 2ⁿ ga eksponensial bo‘lish o‘rniga 2·n ga bo‘lingan.",
      "Savol almashuvi: yemirilmay qolgan massa (m) o‘rniga yemirilgan massa (m₀ − m) hisoblangan.",
      "Davrlar soni n = 18/6 = 3. Qolgan massa m = m₀ / 2ⁿ = 80 / 2^3 = 10 mg.",
      "Davrlar soni xatosi (off-by-one): n = 3 o‘rniga 2 ta davr o‘tgan deb hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-brake-156",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tormozlanish yo‘lining tezlikka kvadratik bog‘liqligi",
    "q": "Xizmat avtomobili 54 km/soat tezlikda tormozlanganda 17 m yo‘l bosib to‘xtaydi. Xuddi shu yo‘l qoplamasida (bir xil ishqalanish koeffitsiyentida) tezlik 2 marta oshirilsa, tormozlanish yo‘li necha metr bo‘ladi?",
    "a": [
      "21 m",
      "68 m",
      "34 m",
      "24 m"
    ],
    "c": 1,
    "explanation": "Tormozlanishda ishqalanish ishi kinetik energiyaga teng: μmgs = ½mv², bundan s = v²/(2μg).",
    "rationales": [
      "Amal turi xatosi: ko‘paytirish o‘rniga kvadrat qo‘shib qo‘yilgan (17 + 4).",
      "Ishqalanish kuchi va sekinlanish a = μg o‘zgarmas. s = v²/(2a) bo‘lgani uchun tezlik 2 marta oshsa, tormoz yo‘li 2² = 4 marta ortadi: 17 × 4 = 68 m.",
      "Chiziqli bog‘liqlik xatosi: s ∝ v² o‘rniga tormoz yo‘li tezlikka to‘g‘ri proporsional (s ∝ v) deb olingan.",
      "Ildiz xatosi: kinetik energiya (mv²/2) o‘rniga vaqt bog‘liqligi noto‘g‘ri talqin qilingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-ohm-157",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "To‘liq zanjir uchun Om qonuni (ichki qarshilik)",
    "q": "EYuK (elektr yurituvchi kuch) 24 V va ichki qarshiligi 2 Ω bo‘lgan manbaga 6 Ω li tashqi yuklama ulandi. Zanjirdagi tok kuchi nechaga teng?",
    "a": [
      "6 A",
      "3 A",
      "12 A",
      "4 A"
    ],
    "c": 1,
    "explanation": "Manbaning ichki qarshiligi tashqi yuklama bilan ketma-ket ulangan hisoblanadi, shu sababli umumiy qarshilik R + r ga teng.",
    "rationales": [
      "Ishora xatosi: ketma-ket qarshiliklar R + r o‘rniga R − r ko‘rinishida ayirilgan.",
      "To‘liq zanjir uchun Om qonuni: I = E / (R + r) = 24 / (6 + 2) = 3 A.",
      "Qisqa tutashuv xatosi: tashqi yuklama R hisobga olinmay, I = E / r hisoblangan.",
      "Ichki qarshilikni e’tiborsiz qoldirish: faqat tashqi qarshilik R ishlatilib, manbaning r = 2 Ω qarshiligi qo‘shilmagan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-res-158",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Aralash ulangan qarshiliklar ekvivalenti",
    "q": "6 Ω va 6 Ω qarshilikli ikki rezistor o‘zaro parallel ulanib, ularga 5 Ω li uchinchi rezistor ketma-ket ulandi. Zanjirning umumiy qarshiligini toping.",
    "a": [
      "17 Ω",
      "3 Ω",
      "8 Ω",
      "5,33 Ω"
    ],
    "c": 2,
    "explanation": "Parallel tarmoqda umumiy qarshilik har doim eng kichik tarmoq qarshiligidan ham kichik bo‘ladi: R_p = R₁R₂/(R₁+R₂).",
    "rationales": [
      "Ulanish turini adashtirish: parallel ulangan 6 Ω va 6 Ω rezistorlar ham ketma-ket deb qo‘shib yuborilgan.",
      "Tugallanmagan amal: faqat parallel bo‘lim qarshiligi topilib, ketma-ket ulangan 5 Ω qo‘shilmagan.",
      "Parallel qism: R_p = (6·6)/(6+6) = 3 Ω. Ketma-ket qism qo‘shilsa: R = 3 + 5 = 8 Ω.",
      "Teskari nisbat xatosi: 1/R_p = 1/6 + 1/6 qiymati ag‘darilmasdan (teskarisi olinmasdan) ishlatilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-mech-160",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Mexanik energiya saqlanish qonuni",
    "q": "Jism 80 m balandlikdan boshlang‘ich tezliksiz erkin tushmoqda. Qaysi balandlikda uning kinetik energiyasi potensial energiyasidan 4 marta katta bo‘ladi (havo qarshiligi yo‘q)?",
    "a": [
      "40 m",
      "64 m",
      "16 m",
      "20 m"
    ],
    "c": 2,
    "explanation": "To‘liq mexanik energiya E = Ep + Ek o‘zgarmas; agar Ek = n·Ep bo‘lsa, Ep = E / (n + 1) ulushni tashkil qiladi.",
    "rationales": [
      "Umumlashtirish xatosi: n = 4 nisbatdan qat’i nazar energiya tenglashadigan o‘rta nuqta (H/2) olingan.",
      "Teskari shart xatosi: Ek = 4Ep o‘rniga Ep = 4Ek holati uchun balandlik (H − h) topilgan.",
      "To‘liq energiya mgH = Ep + Ek. Shartga ko‘ra Ek = 4Ep, demak mgH = (4+1)mgh ⇒ h = H/5 = 80/5 = 16 m.",
      "Proporsiya xatosi: H ni (n + 1) ga bo‘lish o‘rniga to‘g‘ridan-to‘g‘ri n = 4 ga bo‘lingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-thermo-161",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Issiqlik balansi va FIK (η)",
    "q": "FIK (foydali ish koeffitsiyenti) 80% bo‘lgan isitkich yordamida 4 kg suvni 20°C dan 70°C gacha isitish uchun sarflangan umumiy issiqlik miqdorini toping (c = 4,2 kJ/(kg·°C)).",
    "a": [
      "1 050 kJ",
      "672 kJ",
      "840 kJ",
      "1 470 kJ"
    ],
    "c": 0,
    "explanation": "Sarflangan energiya doimo foydali energiyadan katta bo‘ladi: Q_sarfl = Q_foydali / η.",
    "rationales": [
      "Foydali issiqlik Q_f = c·m·ΔT = 4,2·4·(70−20) = 840 kJ. Q_sarfl = Q_f / η = 840 / 0.8 = 1 050 kJ.",
      "Formula inversiyasi: Q_f ni η ga bo‘lish o‘rniga ko‘paytirilgan (sarflangan issiqlik foydalisidan kam chiqib qolgan).",
      "FIK ni unutish: faqat suvga o‘tgan foydali issiqlik Q_f topilib, isroflar (η = 80%) hisobga olinmagan.",
      "Harorat farqi xatosi: ΔT = 70 − 20 o‘rniga yakuniy harorat 70°C ning o‘zi qo‘yilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-cap-166",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Kondensator elektr maydoni energiyasi",
    "q": "Sig‘imi 2 mF (millifarad) bo‘lgan kondensator 200 V kuchlanishgacha zaryadlandi. Kondensatorda to‘plangan elektr energiyasi necha joulga teng?",
    "a": [
      "200 J",
      "40 J",
      "80 J",
      "40 000 J"
    ],
    "c": 1,
    "explanation": "Kondensator energiyasi kuchlanish kvadratiga proporsional: W = CU²/2; birliklarda mF = 10⁻³ F ni unutmaslik zarur.",
    "rationales": [
      "Daraja xatosi: U² o‘rniga U birinchi darajada olingan hamda mF (10⁻³) birliklari chalkashgan.",
      "C = 2·10⁻³ F. Energiya W = ½CU² = 0,5 · 2·10⁻³ · 200² = 40 J.",
      "Koeffitsiyent xatosi: zaryadlashda kuchlanish chiziqli oshgani sababli formuladagi ½ ko‘paytuvchisi tushirib qoldirilgan.",
      "Old qo‘shimcha xatosi: millifarad (10⁻³ F) oddiy farad (F) sifatida hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-cap-180",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Kondensator elektr maydoni energiyasi",
    "q": "Sig‘imi 2 mF (millifarad) bo‘lgan kondensator 100 V kuchlanishgacha zaryadlandi. Kondensatorda to‘plangan elektr energiyasi necha joulga teng?",
    "a": [
      "100 J",
      "20 J",
      "10 J",
      "10 000 J"
    ],
    "c": 2,
    "explanation": "Kondensator energiyasi kuchlanish kvadratiga proporsional: W = CU²/2; birliklarda mF = 10⁻³ F ni unutmaslik zarur.",
    "rationales": [
      "Daraja xatosi: U² o‘rniga U birinchi darajada olingan hamda mF (10⁻³) birliklari chalkashgan.",
      "Koeffitsiyent xatosi: zaryadlashda kuchlanish chiziqli oshgani sababli formuladagi ½ ko‘paytuvchisi tushirib qoldirilgan.",
      "C = 2·10⁻³ F. Energiya W = ½CU² = 0,5 · 2·10⁻³ · 100² = 10 J.",
      "Old qo‘shimcha xatosi: millifarad (10⁻³ F) oddiy farad (F) sifatida hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-coll-183",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Noelastik to‘qnashuvda impuls va energiya balansi",
    "q": "Massasi 2 kg bo‘lgan jism 12 m/s tezlikda harakatlanib, tinch turgan 6 kg massali jism bilan mutlaq noelastik to‘qnashadi. To‘qnashuvda issiqlikka aylangan energiya miqdorini toping.",
    "a": [
      "144 J",
      "36 J",
      "216 J",
      "108 J"
    ],
    "c": 3,
    "explanation": "Mutlaq noelastik to‘qnashuvda impuls saqlanadi, lekin mexanik energiyaning bir qismi ichki energiyaga aylanadi: ΔE = ½·μ·v₁².",
    "rationales": [
      "Saqlanish qonunini buzish: tizim butunlay to‘xtab qoladi deb o‘ylab, dastlabki barcha kinetik energiya E₁ olingan.",
      "Kattalik chalkashligi: issiqlikka aylangan ΔE o‘rniga to‘qnashuvdan keyin qolgan kinetik energiya E₂ hisoblangan.",
      "Koeffitsiyent xatosi: kinetik energiya formulasidagi ½ ko‘paytuvchisi tushib qolgan.",
      "Impuls saqlanishidan u = 2·12/(2+6). Yo‘qotilgan energiya ΔE = E₁ − E₂ = ½·(m₁m₂/(m₁+m₂))·v₁² = 108 J."
    ],
    "source": "bank"
  },
  {
    "id": "phys-res-186",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Aralash ulangan qarshiliklar ekvivalenti",
    "q": "12 Ω va 12 Ω qarshilikli ikki rezistor o‘zaro parallel ulanib, ularga 7 Ω li uchinchi rezistor ketma-ket ulandi. Zanjirning umumiy qarshiligini toping.",
    "a": [
      "13 Ω",
      "31 Ω",
      "7,17 Ω",
      "6 Ω"
    ],
    "c": 0,
    "explanation": "Parallel tarmoqda umumiy qarshilik har doim eng kichik tarmoq qarshiligidan ham kichik bo‘ladi: R_p = R₁R₂/(R₁+R₂).",
    "rationales": [
      "Parallel qism: R_p = (12·12)/(12+12) = 6 Ω. Ketma-ket qism qo‘shilsa: R = 6 + 7 = 13 Ω.",
      "Ulanish turini adashtirish: parallel ulangan 12 Ω va 12 Ω rezistorlar ham ketma-ket deb qo‘shib yuborilgan.",
      "Teskari nisbat xatosi: 1/R_p = 1/12 + 1/12 qiymati ag‘darilmasdan (teskarisi olinmasdan) ishlatilgan.",
      "Tugallanmagan amal: faqat parallel bo‘lim qarshiligi topilib, ketma-ket ulangan 7 Ω qo‘shilmagan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-dyn-190",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Dinamika: tortish va ishqalanish kuchlari",
    "q": "Gorizontal sirtda turgan 4 kg massali yukka 40 N gorizontal kuch ta’sir etmoqda. Ishqalanish koeffitsiyenti μ = 0,2 (g = 10 m/s²) bo‘lsa, yukning tezlanishini toping.",
    "a": [
      "10 m/s²",
      "2 m/s²",
      "8 m/s²",
      "12 m/s²"
    ],
    "c": 2,
    "explanation": "Nyutonning 2-qonuni barcha kuchlarning vektor yig‘indisiga (F_tort − F_ishq = ma) qo‘llanadi.",
    "rationales": [
      "Ishqalanishni unutish: F_nat o‘rniga faqat tortish kuchi F = 40 N massaga bo‘lingan.",
      "Kuch chalkashligi: natijaviy tezlanish o‘rniga faqat ishqalanish sekinlanishi (μg) topilgan.",
      "Ishqalanish kuchi F_ishq = μmg = 0,2·4·10 = 8 N. Natijaviy kuch F_nat = 40 − 8 = 32 N ⇒ a = 32/4 = 8 m/s².",
      "Yo‘nalish xatosi: harakatga qarshi yo‘nalgan ishqalanish kuchi ayrilish o‘rniga qo‘shib yuborilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-pow-192",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Quvvat, tortish kuchi va dvigatel FIK (η)",
    "q": "Zirhli transportyor tekis yo‘lda 8 kN tortish kuchi bilan 10 m/s o‘zgarmas tezlikda harakatlanmoqda. Dvigatelning FIK 80% bo‘lsa, u sarflayotgan to‘liq quvvatni (kW) toping.",
    "a": [
      "64 kW",
      "50 kW",
      "100 kW",
      "80 kW"
    ],
    "c": 2,
    "explanation": "O‘zgarmas tezlikda foydali quvvat P_f = F·v ga teng, dvigatelning to‘liq quvvati esa P = P_f / η bilan aniqlanadi.",
    "rationales": [
      "FIK inversiyasi: to‘liq quvvatni topish uchun bo‘lish o‘rniga η ga ko‘paytirilgan.",
      "O‘rtacha tezlik chalkashligi: o‘zgarmas tezlikda harakatda P = ½Fv formulasi noto‘g‘ri qo‘llangan.",
      "Foydali quvvat P_f = F·v = 8·10 = 80 kW. To‘liq quvvat P = P_f / η = 80 / 0,80 = 100 kW.",
      "FIK ni inobatga olmaslik: faqat mexanik foydali quvvat P_f = F·v topilib, dvigatelning ichki isrofi qo‘shilmagan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-proj-193",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Gorizontal otilgan jism kinematikasi",
    "q": "45 m balandlikdagi kuzatuv qoyasidan gorizontal yo‘nalishda 20 m/s boshlang‘ich tezlik bilan yuk konteyneri tashlandi (g = 10 m/s², havo qarshiligi yo‘q). Konteyner gorizontal bo‘ylab necha metr uzoqlikka tushadi?",
    "a": [
      "30 m",
      "105 m",
      "120 m",
      "60 m"
    ],
    "c": 3,
    "explanation": "Gorizontal otilgan jismda vertikal tushish vaqti t = √(2h/g) bilan, gorizontal siljish esa L = v₀·t bilan mustaqil aniqlanadi.",
    "rationales": [
      "Koeffitsiyent xatosi: gorizontal tekis harakatda ½vₓt formulasini qo‘llab, ½ ko‘paytuvchisi ortiqcha kiritilgan.",
      "Vektor qo‘shish xatosi: gorizontal L masofaga vertikal h balandlik ham qo‘shib yuborilgan.",
      "Vaqt xatosi: tushish vaqti t = √(2h/g) o‘rniga 2t hisoblanib, uchish masofasi ikki barobar oshirilgan.",
      "Tushish vaqti faqat balandlikka bog‘liq: t = √(2h/g) = √(90/10) = 3 s. Gorizontal uchish uzoqligi L = vₓ·t = 20·3 = 60 m."
    ],
    "source": "bank"
  },
  {
    "id": "phys-sound-195",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tovushning qaytishi (exo) va masofa o‘lchash",
    "q": "Tog‘ qoyasi oldida akustik signal yuborilgandan 4 soniya o‘tgach qaytgan aks-sado eshitildi (havoda tovush tezligi 340 m/s). Qoyagacha bo‘lgan masofa necha metr?",
    "a": [
      "85 m",
      "680 m",
      "1 360 m",
      "740 m"
    ],
    "c": 1,
    "explanation": "Exo-lokatsiya (ultratovush, sonar va aks-sado) masalalarida signal ikki tomonlama yo‘l yurgani uchun S = v·t / 2 ishlatiladi.",
    "rationales": [
      "Formula inversiyasi: tezlikni vaqtga ko‘paytirish o‘rniga bo‘lingan.",
      "Tovush to‘lqini qoyagacha borib va qaytib 2S = v·t masofani bosadi. Demak S = (340·4)/2 = 680 m.",
      "Borib-qaytish xatosi: tovush masofani ikki marta (borish va qaytish) bosib o‘tgani hisobga olinmay, 2 ga jamoagan.",
      "Mantiqiy bog‘lanish xatosi: fizik S = vt/2 munosabati o‘rniga birliklar qo‘shilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-brake-198",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tormozlanish yo‘lining tezlikka kvadratik bog‘liqligi",
    "q": "Xizmat avtomobili 54 km/soat tezlikda tormozlanganda 11 m yo‘l bosib to‘xtaydi. Xuddi shu yo‘l qoplamasida (bir xil ishqalanish koeffitsiyentida) tezlik 3 marta oshirilsa, tormozlanish yo‘li necha metr bo‘ladi?",
    "a": [
      "20 m",
      "33 m",
      "19,1 m",
      "99 m"
    ],
    "c": 3,
    "explanation": "Tormozlanishda ishqalanish ishi kinetik energiyaga teng: μmgs = ½mv², bundan s = v²/(2μg).",
    "rationales": [
      "Amal turi xatosi: ko‘paytirish o‘rniga kvadrat qo‘shib qo‘yilgan (11 + 9).",
      "Chiziqli bog‘liqlik xatosi: s ∝ v² o‘rniga tormoz yo‘li tezlikka to‘g‘ri proporsional (s ∝ v) deb olingan.",
      "Ildiz xatosi: kinetik energiya (mv²/2) o‘rniga vaqt bog‘liqligi noto‘g‘ri talqin qilingan.",
      "Ishqalanish kuchi va sekinlanish a = μg o‘zgarmas. s = v²/(2a) bo‘lgani uchun tezlik 3 marta oshsa, tormoz yo‘li 3² = 9 marta ortadi: 11 × 9 = 99 m."
    ],
    "source": "bank"
  },
  {
    "id": "phys-decay-210",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Yarim yemirilish qonuni (eksponensial kamayish)",
    "q": "Yarim yemirilish davri 4 soat bo‘lgan izotopning boshlang‘ich massasi 80 mg. Oradan 12 soat o‘tgach, yemirilmay QOLGAN izotop massasi necha mg bo‘ladi?",
    "a": [
      "13 mg",
      "10 mg",
      "70 mg",
      "20 mg"
    ],
    "c": 1,
    "explanation": "Har T yarim yemirilish davrida modda 2 marta kamayadi: n = t/T davrdan so‘ng N = N₀ · 2⁻ⁿ qoladi.",
    "rationales": [
      "Chiziqli bo‘lish xatosi: 2ⁿ ga eksponensial bo‘lish o‘rniga 2·n ga bo‘lingan.",
      "Davrlar soni n = 12/4 = 3. Qolgan massa m = m₀ / 2ⁿ = 80 / 2^3 = 10 mg.",
      "Savol almashuvi: yemirilmay qolgan massa (m) o‘rniga yemirilgan massa (m₀ − m) hisoblangan.",
      "Davrlar soni xatosi (off-by-one): n = 3 o‘rniga 2 ta davr o‘tgan deb hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-brake-212",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tormozlanish yo‘lining tezlikka kvadratik bog‘liqligi",
    "q": "Xizmat avtomobili 36 km/soat tezlikda tormozlanganda 22 m yo‘l bosib to‘xtaydi. Xuddi shu yo‘l qoplamasida (bir xil ishqalanish koeffitsiyentida) tezlik 3 marta oshirilsa, tormozlanish yo‘li necha metr bo‘ladi?",
    "a": [
      "38,1 m",
      "66 m",
      "31 m",
      "198 m"
    ],
    "c": 3,
    "explanation": "Tormozlanishda ishqalanish ishi kinetik energiyaga teng: μmgs = ½mv², bundan s = v²/(2μg).",
    "rationales": [
      "Ildiz xatosi: kinetik energiya (mv²/2) o‘rniga vaqt bog‘liqligi noto‘g‘ri talqin qilingan.",
      "Chiziqli bog‘liqlik xatosi: s ∝ v² o‘rniga tormoz yo‘li tezlikka to‘g‘ri proporsional (s ∝ v) deb olingan.",
      "Amal turi xatosi: ko‘paytirish o‘rniga kvadrat qo‘shib qo‘yilgan (22 + 9).",
      "Ishqalanish kuchi va sekinlanish a = μg o‘zgarmas. s = v²/(2a) bo‘lgani uchun tezlik 3 marta oshsa, tormoz yo‘li 3² = 9 marta ortadi: 22 × 9 = 198 m."
    ],
    "source": "bank"
  },
  {
    "id": "phys-dyn-218",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Dinamika: tortish va ishqalanish kuchlari",
    "q": "Gorizontal sirtda turgan 4 kg massali yukka 60 N gorizontal kuch ta’sir etmoqda. Ishqalanish koeffitsiyenti μ = 0,2 (g = 10 m/s²) bo‘lsa, yukning tezlanishini toping.",
    "a": [
      "17 m/s²",
      "2 m/s²",
      "15 m/s²",
      "13 m/s²"
    ],
    "c": 3,
    "explanation": "Nyutonning 2-qonuni barcha kuchlarning vektor yig‘indisiga (F_tort − F_ishq = ma) qo‘llanadi.",
    "rationales": [
      "Yo‘nalish xatosi: harakatga qarshi yo‘nalgan ishqalanish kuchi ayrilish o‘rniga qo‘shib yuborilgan.",
      "Kuch chalkashligi: natijaviy tezlanish o‘rniga faqat ishqalanish sekinlanishi (μg) topilgan.",
      "Ishqalanishni unutish: F_nat o‘rniga faqat tortish kuchi F = 60 N massaga bo‘lingan.",
      "Ishqalanish kuchi F_ishq = μmg = 0,2·4·10 = 8 N. Natijaviy kuch F_nat = 60 − 8 = 52 N ⇒ a = 52/4 = 13 m/s²."
    ],
    "source": "bank"
  },
  {
    "id": "phys-proj-221",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Gorizontal otilgan jism kinematikasi",
    "q": "80 m balandlikdagi kuzatuv qoyasidan gorizontal yo‘nalishda 50 m/s boshlang‘ich tezlik bilan yuk konteyneri tashlandi (g = 10 m/s², havo qarshiligi yo‘q). Konteyner gorizontal bo‘ylab necha metr uzoqlikka tushadi?",
    "a": [
      "400 m",
      "280 m",
      "100 m",
      "200 m"
    ],
    "c": 3,
    "explanation": "Gorizontal otilgan jismda vertikal tushish vaqti t = √(2h/g) bilan, gorizontal siljish esa L = v₀·t bilan mustaqil aniqlanadi.",
    "rationales": [
      "Vaqt xatosi: tushish vaqti t = √(2h/g) o‘rniga 2t hisoblanib, uchish masofasi ikki barobar oshirilgan.",
      "Vektor qo‘shish xatosi: gorizontal L masofaga vertikal h balandlik ham qo‘shib yuborilgan.",
      "Koeffitsiyent xatosi: gorizontal tekis harakatda ½vₓt formulasini qo‘llab, ½ ko‘paytuvchisi ortiqcha kiritilgan.",
      "Tushish vaqti faqat balandlikka bog‘liq: t = √(2h/g) = √(160/10) = 4 s. Gorizontal uchish uzoqligi L = vₓ·t = 50·4 = 200 m."
    ],
    "source": "bank"
  },
  {
    "id": "phys-decay-224",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Yarim yemirilish qonuni (eksponensial kamayish)",
    "q": "Yarim yemirilish davri 6 soat bo‘lgan izotopning boshlang‘ich massasi 128 mg. Oradan 18 soat o‘tgach, yemirilmay QOLGAN izotop massasi necha mg bo‘ladi?",
    "a": [
      "21 mg",
      "112 mg",
      "32 mg",
      "16 mg"
    ],
    "c": 3,
    "explanation": "Har T yarim yemirilish davrida modda 2 marta kamayadi: n = t/T davrdan so‘ng N = N₀ · 2⁻ⁿ qoladi.",
    "rationales": [
      "Chiziqli bo‘lish xatosi: 2ⁿ ga eksponensial bo‘lish o‘rniga 2·n ga bo‘lingan.",
      "Savol almashuvi: yemirilmay qolgan massa (m) o‘rniga yemirilgan massa (m₀ − m) hisoblangan.",
      "Davrlar soni xatosi (off-by-one): n = 3 o‘rniga 2 ta davr o‘tgan deb hisoblangan.",
      "Davrlar soni n = 18/6 = 3. Qolgan massa m = m₀ / 2ⁿ = 128 / 2^3 = 16 mg."
    ],
    "source": "bank"
  },
  {
    "id": "phys-brake-226",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tormozlanish yo‘lining tezlikka kvadratik bog‘liqligi",
    "q": "Xizmat avtomobili 54 km/soat tezlikda tormozlanganda 15 m yo‘l bosib to‘xtaydi. Xuddi shu yo‘l qoplamasida (bir xil ishqalanish koeffitsiyentida) tezlik 3 marta oshirilsa, tormozlanish yo‘li necha metr bo‘ladi?",
    "a": [
      "135 m",
      "45 m",
      "24 m",
      "26 m"
    ],
    "c": 0,
    "explanation": "Tormozlanishda ishqalanish ishi kinetik energiyaga teng: μmgs = ½mv², bundan s = v²/(2μg).",
    "rationales": [
      "Ishqalanish kuchi va sekinlanish a = μg o‘zgarmas. s = v²/(2a) bo‘lgani uchun tezlik 3 marta oshsa, tormoz yo‘li 3² = 9 marta ortadi: 15 × 9 = 135 m.",
      "Chiziqli bog‘liqlik xatosi: s ∝ v² o‘rniga tormoz yo‘li tezlikka to‘g‘ri proporsional (s ∝ v) deb olingan.",
      "Amal turi xatosi: ko‘paytirish o‘rniga kvadrat qo‘shib qo‘yilgan (15 + 9).",
      "Ildiz xatosi: kinetik energiya (mv²/2) o‘rniga vaqt bog‘liqligi noto‘g‘ri talqin qilingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-brake-240",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tormozlanish yo‘lining tezlikka kvadratik bog‘liqligi",
    "q": "Xizmat avtomobili 54 km/soat tezlikda tormozlanganda 20 m yo‘l bosib to‘xtaydi. Xuddi shu yo‘l qoplamasida (bir xil ishqalanish koeffitsiyentida) tezlik 2 marta oshirilsa, tormozlanish yo‘li necha metr bo‘ladi?",
    "a": [
      "24 m",
      "28,3 m",
      "40 m",
      "80 m"
    ],
    "c": 3,
    "explanation": "Tormozlanishda ishqalanish ishi kinetik energiyaga teng: μmgs = ½mv², bundan s = v²/(2μg).",
    "rationales": [
      "Amal turi xatosi: ko‘paytirish o‘rniga kvadrat qo‘shib qo‘yilgan (20 + 4).",
      "Ildiz xatosi: kinetik energiya (mv²/2) o‘rniga vaqt bog‘liqligi noto‘g‘ri talqin qilingan.",
      "Chiziqli bog‘liqlik xatosi: s ∝ v² o‘rniga tormoz yo‘li tezlikka to‘g‘ri proporsional (s ∝ v) deb olingan.",
      "Ishqalanish kuchi va sekinlanish a = μg o‘zgarmas. s = v²/(2a) bo‘lgani uchun tezlik 2 marta oshsa, tormoz yo‘li 2² = 4 marta ortadi: 20 × 4 = 80 m."
    ],
    "source": "bank"
  },
  {
    "id": "phys-proj-249",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Gorizontal otilgan jism kinematikasi",
    "q": "45 m balandlikdagi kuzatuv qoyasidan gorizontal yo‘nalishda 50 m/s boshlang‘ich tezlik bilan yuk konteyneri tashlandi (g = 10 m/s², havo qarshiligi yo‘q). Konteyner gorizontal bo‘ylab necha metr uzoqlikka tushadi?",
    "a": [
      "150 m",
      "75 m",
      "195 m",
      "300 m"
    ],
    "c": 0,
    "explanation": "Gorizontal otilgan jismda vertikal tushish vaqti t = √(2h/g) bilan, gorizontal siljish esa L = v₀·t bilan mustaqil aniqlanadi.",
    "rationales": [
      "Tushish vaqti faqat balandlikka bog‘liq: t = √(2h/g) = √(90/10) = 3 s. Gorizontal uchish uzoqligi L = vₓ·t = 50·3 = 150 m.",
      "Koeffitsiyent xatosi: gorizontal tekis harakatda ½vₓt formulasini qo‘llab, ½ ko‘paytuvchisi ortiqcha kiritilgan.",
      "Vektor qo‘shish xatosi: gorizontal L masofaga vertikal h balandlik ham qo‘shib yuborilgan.",
      "Vaqt xatosi: tushish vaqti t = √(2h/g) o‘rniga 2t hisoblanib, uchish masofasi ikki barobar oshirilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-decay-252",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Yarim yemirilish qonuni (eksponensial kamayish)",
    "q": "Yarim yemirilish davri 4 soat bo‘lgan izotopning boshlang‘ich massasi 64 mg. Oradan 12 soat o‘tgach, yemirilmay QOLGAN izotop massasi necha mg bo‘ladi?",
    "a": [
      "11 mg",
      "56 mg",
      "16 mg",
      "8 mg"
    ],
    "c": 3,
    "explanation": "Har T yarim yemirilish davrida modda 2 marta kamayadi: n = t/T davrdan so‘ng N = N₀ · 2⁻ⁿ qoladi.",
    "rationales": [
      "Chiziqli bo‘lish xatosi: 2ⁿ ga eksponensial bo‘lish o‘rniga 2·n ga bo‘lingan.",
      "Savol almashuvi: yemirilmay qolgan massa (m) o‘rniga yemirilgan massa (m₀ − m) hisoblangan.",
      "Davrlar soni xatosi (off-by-one): n = 3 o‘rniga 2 ta davr o‘tgan deb hisoblangan.",
      "Davrlar soni n = 12/4 = 3. Qolgan massa m = m₀ / 2ⁿ = 64 / 2^3 = 8 mg."
    ],
    "source": "bank"
  },
  {
    "id": "phys-brake-254",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tormozlanish yo‘lining tezlikka kvadratik bog‘liqligi",
    "q": "Xizmat avtomobili 54 km/soat tezlikda tormozlanganda 10 m yo‘l bosib to‘xtaydi. Xuddi shu yo‘l qoplamasida (bir xil ishqalanish koeffitsiyentida) tezlik 3 marta oshirilsa, tormozlanish yo‘li necha metr bo‘ladi?",
    "a": [
      "30 m",
      "90 m",
      "19 m",
      "17,3 m"
    ],
    "c": 1,
    "explanation": "Tormozlanishda ishqalanish ishi kinetik energiyaga teng: μmgs = ½mv², bundan s = v²/(2μg).",
    "rationales": [
      "Chiziqli bog‘liqlik xatosi: s ∝ v² o‘rniga tormoz yo‘li tezlikka to‘g‘ri proporsional (s ∝ v) deb olingan.",
      "Ishqalanish kuchi va sekinlanish a = μg o‘zgarmas. s = v²/(2a) bo‘lgani uchun tezlik 3 marta oshsa, tormoz yo‘li 3² = 9 marta ortadi: 10 × 9 = 90 m.",
      "Amal turi xatosi: ko‘paytirish o‘rniga kvadrat qo‘shib qo‘yilgan (10 + 9).",
      "Ildiz xatosi: kinetik energiya (mv²/2) o‘rniga vaqt bog‘liqligi noto‘g‘ri talqin qilingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-brake-268",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tormozlanish yo‘lining tezlikka kvadratik bog‘liqligi",
    "q": "Xizmat avtomobili 36 km/soat tezlikda tormozlanganda 14 m yo‘l bosib to‘xtaydi. Xuddi shu yo‘l qoplamasida (bir xil ishqalanish koeffitsiyentida) tezlik 3 marta oshirilsa, tormozlanish yo‘li necha metr bo‘ladi?",
    "a": [
      "24,2 m",
      "126 m",
      "23 m",
      "42 m"
    ],
    "c": 1,
    "explanation": "Tormozlanishda ishqalanish ishi kinetik energiyaga teng: μmgs = ½mv², bundan s = v²/(2μg).",
    "rationales": [
      "Ildiz xatosi: kinetik energiya (mv²/2) o‘rniga vaqt bog‘liqligi noto‘g‘ri talqin qilingan.",
      "Ishqalanish kuchi va sekinlanish a = μg o‘zgarmas. s = v²/(2a) bo‘lgani uchun tezlik 3 marta oshsa, tormoz yo‘li 3² = 9 marta ortadi: 14 × 9 = 126 m.",
      "Amal turi xatosi: ko‘paytirish o‘rniga kvadrat qo‘shib qo‘yilgan (14 + 9).",
      "Chiziqli bog‘liqlik xatosi: s ∝ v² o‘rniga tormoz yo‘li tezlikka to‘g‘ri proporsional (s ∝ v) deb olingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-ohm-269",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "To‘liq zanjir uchun Om qonuni (ichki qarshilik)",
    "q": "EYuK (elektr yurituvchi kuch) 36 V va ichki qarshiligi 3 Ω bo‘lgan manbaga 9 Ω li tashqi yuklama ulandi. Zanjirdagi tok kuchi nechaga teng?",
    "a": [
      "12 A",
      "3 A",
      "4 A",
      "6 A"
    ],
    "c": 1,
    "explanation": "Manbaning ichki qarshiligi tashqi yuklama bilan ketma-ket ulangan hisoblanadi, shu sababli umumiy qarshilik R + r ga teng.",
    "rationales": [
      "Qisqa tutashuv xatosi: tashqi yuklama R hisobga olinmay, I = E / r hisoblangan.",
      "To‘liq zanjir uchun Om qonuni: I = E / (R + r) = 36 / (9 + 3) = 3 A.",
      "Ichki qarshilikni e’tiborsiz qoldirish: faqat tashqi qarshilik R ishlatilib, manbaning r = 3 Ω qarshiligi qo‘shilmagan.",
      "Ishora xatosi: ketma-ket qarshiliklar R + r o‘rniga R − r ko‘rinishida ayirilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-thermo-273",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Issiqlik balansi va FIK (η)",
    "q": "FIK (foydali ish koeffitsiyenti) 50% bo‘lgan isitkich yordamida 4 kg suvni 20°C dan 70°C gacha isitish uchun sarflangan umumiy issiqlik miqdorini toping (c = 4,2 kJ/(kg·°C)).",
    "a": [
      "840 kJ",
      "2 352 kJ",
      "1 680 kJ",
      "420 kJ"
    ],
    "c": 2,
    "explanation": "Sarflangan energiya doimo foydali energiyadan katta bo‘ladi: Q_sarfl = Q_foydali / η.",
    "rationales": [
      "FIK ni unutish: faqat suvga o‘tgan foydali issiqlik Q_f topilib, isroflar (η = 50%) hisobga olinmagan.",
      "Harorat farqi xatosi: ΔT = 70 − 20 o‘rniga yakuniy harorat 70°C ning o‘zi qo‘yilgan.",
      "Foydali issiqlik Q_f = c·m·ΔT = 4,2·4·(70−20) = 840 kJ. Q_sarfl = Q_f / η = 840 / 0.5 = 1 680 kJ.",
      "Formula inversiyasi: Q_f ni η ga bo‘lish o‘rniga ko‘paytirilgan (sarflangan issiqlik foydalisidan kam chiqib qolgan)."
    ],
    "source": "bank"
  },
  {
    "id": "phys-proj-277",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Gorizontal otilgan jism kinematikasi",
    "q": "45 m balandlikdagi kuzatuv qoyasidan gorizontal yo‘nalishda 40 m/s boshlang‘ich tezlik bilan yuk konteyneri tashlandi (g = 10 m/s², havo qarshiligi yo‘q). Konteyner gorizontal bo‘ylab necha metr uzoqlikka tushadi?",
    "a": [
      "120 m",
      "60 m",
      "240 m",
      "165 m"
    ],
    "c": 0,
    "explanation": "Gorizontal otilgan jismda vertikal tushish vaqti t = √(2h/g) bilan, gorizontal siljish esa L = v₀·t bilan mustaqil aniqlanadi.",
    "rationales": [
      "Tushish vaqti faqat balandlikka bog‘liq: t = √(2h/g) = √(90/10) = 3 s. Gorizontal uchish uzoqligi L = vₓ·t = 40·3 = 120 m.",
      "Koeffitsiyent xatosi: gorizontal tekis harakatda ½vₓt formulasini qo‘llab, ½ ko‘paytuvchisi ortiqcha kiritilgan.",
      "Vaqt xatosi: tushish vaqti t = √(2h/g) o‘rniga 2t hisoblanib, uchish masofasi ikki barobar oshirilgan.",
      "Vektor qo‘shish xatosi: gorizontal L masofaga vertikal h balandlik ham qo‘shib yuborilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-cap-278",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Kondensator elektr maydoni energiyasi",
    "q": "Sig‘imi 8 mF (millifarad) bo‘lgan kondensator 200 V kuchlanishgacha zaryadlandi. Kondensatorda to‘plangan elektr energiyasi necha joulga teng?",
    "a": [
      "320 J",
      "160 000 J",
      "160 J",
      "800 J"
    ],
    "c": 2,
    "explanation": "Kondensator energiyasi kuchlanish kvadratiga proporsional: W = CU²/2; birliklarda mF = 10⁻³ F ni unutmaslik zarur.",
    "rationales": [
      "Koeffitsiyent xatosi: zaryadlashda kuchlanish chiziqli oshgani sababli formuladagi ½ ko‘paytuvchisi tushirib qoldirilgan.",
      "Old qo‘shimcha xatosi: millifarad (10⁻³ F) oddiy farad (F) sifatida hisoblangan.",
      "C = 8·10⁻³ F. Energiya W = ½CU² = 0,5 · 8·10⁻³ · 200² = 160 J.",
      "Daraja xatosi: U² o‘rniga U birinchi darajada olingan hamda mF (10⁻³) birliklari chalkashgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-coll-281",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Noelastik to‘qnashuvda impuls va energiya balansi",
    "q": "Massasi 2 kg bo‘lgan jism 6 m/s tezlikda harakatlanib, tinch turgan 6 kg massali jism bilan mutlaq noelastik to‘qnashadi. To‘qnashuvda issiqlikka aylangan energiya miqdorini toping.",
    "a": [
      "9 J",
      "36 J",
      "27 J",
      "54 J"
    ],
    "c": 2,
    "explanation": "Mutlaq noelastik to‘qnashuvda impuls saqlanadi, lekin mexanik energiyaning bir qismi ichki energiyaga aylanadi: ΔE = ½·μ·v₁².",
    "rationales": [
      "Kattalik chalkashligi: issiqlikka aylangan ΔE o‘rniga to‘qnashuvdan keyin qolgan kinetik energiya E₂ hisoblangan.",
      "Saqlanish qonunini buzish: tizim butunlay to‘xtab qoladi deb o‘ylab, dastlabki barcha kinetik energiya E₁ olingan.",
      "Impuls saqlanishidan u = 2·6/(2+6). Yo‘qotilgan energiya ΔE = E₁ − E₂ = ½·(m₁m₂/(m₁+m₂))·v₁² = 27 J.",
      "Koeffitsiyent xatosi: kinetik energiya formulasidagi ½ ko‘paytuvchisi tushib qolgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-res-284",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Aralash ulangan qarshiliklar ekvivalenti",
    "q": "12 Ω va 12 Ω qarshilikli ikki rezistor o‘zaro parallel ulanib, ularga 3 Ω li uchinchi rezistor ketma-ket ulandi. Zanjirning umumiy qarshiligini toping.",
    "a": [
      "9 Ω",
      "6 Ω",
      "27 Ω",
      "3,17 Ω"
    ],
    "c": 0,
    "explanation": "Parallel tarmoqda umumiy qarshilik har doim eng kichik tarmoq qarshiligidan ham kichik bo‘ladi: R_p = R₁R₂/(R₁+R₂).",
    "rationales": [
      "Parallel qism: R_p = (12·12)/(12+12) = 6 Ω. Ketma-ket qism qo‘shilsa: R = 6 + 3 = 9 Ω.",
      "Tugallanmagan amal: faqat parallel bo‘lim qarshiligi topilib, ketma-ket ulangan 3 Ω qo‘shilmagan.",
      "Ulanish turini adashtirish: parallel ulangan 12 Ω va 12 Ω rezistorlar ham ketma-ket deb qo‘shib yuborilgan.",
      "Teskari nisbat xatosi: 1/R_p = 1/12 + 1/12 qiymati ag‘darilmasdan (teskarisi olinmasdan) ishlatilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-cap-292",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Kondensator elektr maydoni energiyasi",
    "q": "Sig‘imi 4 mF (millifarad) bo‘lgan kondensator 300 V kuchlanishgacha zaryadlandi. Kondensatorda to‘plangan elektr energiyasi necha joulga teng?",
    "a": [
      "360 J",
      "180 J",
      "180 000 J",
      "600 J"
    ],
    "c": 1,
    "explanation": "Kondensator energiyasi kuchlanish kvadratiga proporsional: W = CU²/2; birliklarda mF = 10⁻³ F ni unutmaslik zarur.",
    "rationales": [
      "Koeffitsiyent xatosi: zaryadlashda kuchlanish chiziqli oshgani sababli formuladagi ½ ko‘paytuvchisi tushirib qoldirilgan.",
      "C = 4·10⁻³ F. Energiya W = ½CU² = 0,5 · 4·10⁻³ · 300² = 180 J.",
      "Old qo‘shimcha xatosi: millifarad (10⁻³ F) oddiy farad (F) sifatida hisoblangan.",
      "Daraja xatosi: U² o‘rniga U birinchi darajada olingan hamda mF (10⁻³) birliklari chalkashgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-coll-295",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Noelastik to‘qnashuvda impuls va energiya balansi",
    "q": "Massasi 3 kg bo‘lgan jism 6 m/s tezlikda harakatlanib, tinch turgan 6 kg massali jism bilan mutlaq noelastik to‘qnashadi. To‘qnashuvda issiqlikka aylangan energiya miqdorini toping.",
    "a": [
      "18 J",
      "72 J",
      "54 J",
      "36 J"
    ],
    "c": 3,
    "explanation": "Mutlaq noelastik to‘qnashuvda impuls saqlanadi, lekin mexanik energiyaning bir qismi ichki energiyaga aylanadi: ΔE = ½·μ·v₁².",
    "rationales": [
      "Kattalik chalkashligi: issiqlikka aylangan ΔE o‘rniga to‘qnashuvdan keyin qolgan kinetik energiya E₂ hisoblangan.",
      "Koeffitsiyent xatosi: kinetik energiya formulasidagi ½ ko‘paytuvchisi tushib qolgan.",
      "Saqlanish qonunini buzish: tizim butunlay to‘xtab qoladi deb o‘ylab, dastlabki barcha kinetik energiya E₁ olingan.",
      "Impuls saqlanishidan u = 3·6/(3+6). Yo‘qotilgan energiya ΔE = E₁ − E₂ = ½·(m₁m₂/(m₁+m₂))·v₁² = 36 J."
    ],
    "source": "bank"
  },
  {
    "id": "phys-brake-296",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tormozlanish yo‘lining tezlikka kvadratik bog‘liqligi",
    "q": "Xizmat avtomobili 54 km/soat tezlikda tormozlanganda 14 m yo‘l bosib to‘xtaydi. Xuddi shu yo‘l qoplamasida (bir xil ishqalanish koeffitsiyentida) tezlik 3 marta oshirilsa, tormozlanish yo‘li necha metr bo‘ladi?",
    "a": [
      "126 m",
      "23 m",
      "24,2 m",
      "42 m"
    ],
    "c": 0,
    "explanation": "Tormozlanishda ishqalanish ishi kinetik energiyaga teng: μmgs = ½mv², bundan s = v²/(2μg).",
    "rationales": [
      "Ishqalanish kuchi va sekinlanish a = μg o‘zgarmas. s = v²/(2a) bo‘lgani uchun tezlik 3 marta oshsa, tormoz yo‘li 3² = 9 marta ortadi: 14 × 9 = 126 m.",
      "Amal turi xatosi: ko‘paytirish o‘rniga kvadrat qo‘shib qo‘yilgan (14 + 9).",
      "Ildiz xatosi: kinetik energiya (mv²/2) o‘rniga vaqt bog‘liqligi noto‘g‘ri talqin qilingan.",
      "Chiziqli bog‘liqlik xatosi: s ∝ v² o‘rniga tormoz yo‘li tezlikka to‘g‘ri proporsional (s ∝ v) deb olingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-res-298",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Aralash ulangan qarshiliklar ekvivalenti",
    "q": "6 Ω va 3 Ω qarshilikli ikki rezistor o‘zaro parallel ulanib, ularga 5 Ω li uchinchi rezistor ketma-ket ulandi. Zanjirning umumiy qarshiligini toping.",
    "a": [
      "5,5 Ω",
      "7 Ω",
      "2 Ω",
      "14 Ω"
    ],
    "c": 1,
    "explanation": "Parallel tarmoqda umumiy qarshilik har doim eng kichik tarmoq qarshiligidan ham kichik bo‘ladi: R_p = R₁R₂/(R₁+R₂).",
    "rationales": [
      "Teskari nisbat xatosi: 1/R_p = 1/6 + 1/3 qiymati ag‘darilmasdan (teskarisi olinmasdan) ishlatilgan.",
      "Parallel qism: R_p = (6·3)/(6+3) = 2 Ω. Ketma-ket qism qo‘shilsa: R = 2 + 5 = 7 Ω.",
      "Tugallanmagan amal: faqat parallel bo‘lim qarshiligi topilib, ketma-ket ulangan 5 Ω qo‘shilmagan.",
      "Ulanish turini adashtirish: parallel ulangan 6 Ω va 3 Ω rezistorlar ham ketma-ket deb qo‘shib yuborilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-brake-310",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tormozlanish yo‘lining tezlikka kvadratik bog‘liqligi",
    "q": "Xizmat avtomobili 72 km/soat tezlikda tormozlanganda 18 m yo‘l bosib to‘xtaydi. Xuddi shu yo‘l qoplamasida (bir xil ishqalanish koeffitsiyentida) tezlik 2 marta oshirilsa, tormozlanish yo‘li necha metr bo‘ladi?",
    "a": [
      "72 m",
      "22 m",
      "25,5 m",
      "36 m"
    ],
    "c": 0,
    "explanation": "Tormozlanishda ishqalanish ishi kinetik energiyaga teng: μmgs = ½mv², bundan s = v²/(2μg).",
    "rationales": [
      "Ishqalanish kuchi va sekinlanish a = μg o‘zgarmas. s = v²/(2a) bo‘lgani uchun tezlik 2 marta oshsa, tormoz yo‘li 2² = 4 marta ortadi: 18 × 4 = 72 m.",
      "Amal turi xatosi: ko‘paytirish o‘rniga kvadrat qo‘shib qo‘yilgan (18 + 4).",
      "Ildiz xatosi: kinetik energiya (mv²/2) o‘rniga vaqt bog‘liqligi noto‘g‘ri talqin qilingan.",
      "Chiziqli bog‘liqlik xatosi: s ∝ v² o‘rniga tormoz yo‘li tezlikka to‘g‘ri proporsional (s ∝ v) deb olingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-res-312",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Aralash ulangan qarshiliklar ekvivalenti",
    "q": "6 Ω va 12 Ω qarshilikli ikki rezistor o‘zaro parallel ulanib, ularga 4 Ω li uchinchi rezistor ketma-ket ulandi. Zanjirning umumiy qarshiligini toping.",
    "a": [
      "22 Ω",
      "4,25 Ω",
      "4 Ω",
      "8 Ω"
    ],
    "c": 3,
    "explanation": "Parallel tarmoqda umumiy qarshilik har doim eng kichik tarmoq qarshiligidan ham kichik bo‘ladi: R_p = R₁R₂/(R₁+R₂).",
    "rationales": [
      "Ulanish turini adashtirish: parallel ulangan 6 Ω va 12 Ω rezistorlar ham ketma-ket deb qo‘shib yuborilgan.",
      "Teskari nisbat xatosi: 1/R_p = 1/6 + 1/12 qiymati ag‘darilmasdan (teskarisi olinmasdan) ishlatilgan.",
      "Tugallanmagan amal: faqat parallel bo‘lim qarshiligi topilib, ketma-ket ulangan 4 Ω qo‘shilmagan.",
      "Parallel qism: R_p = (6·12)/(6+12) = 4 Ω. Ketma-ket qism qo‘shilsa: R = 4 + 4 = 8 Ω."
    ],
    "source": "bank"
  },
  {
    "id": "phys-mech-314",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Mexanik energiya saqlanish qonuni",
    "q": "Jism 120 m balandlikdan boshlang‘ich tezliksiz erkin tushmoqda. Qaysi balandlikda uning kinetik energiyasi potensial energiyasidan 4 marta katta bo‘ladi (havo qarshiligi yo‘q)?",
    "a": [
      "60 m",
      "96 m",
      "24 m",
      "30 m"
    ],
    "c": 2,
    "explanation": "To‘liq mexanik energiya E = Ep + Ek o‘zgarmas; agar Ek = n·Ep bo‘lsa, Ep = E / (n + 1) ulushni tashkil qiladi.",
    "rationales": [
      "Umumlashtirish xatosi: n = 4 nisbatdan qat’i nazar energiya tenglashadigan o‘rta nuqta (H/2 = 60 m) olingan.",
      "Teskari shart xatosi: Ek = 4Ep o‘rniga Ep = 4Ek holati uchun balandlik (H − h = 96 m) topilgan.",
      "To‘liq energiya mgH = Ep + Ek. Shartga ko‘ra Ek = 4Ep, demak mgH = (4+1)mgh ⇒ h = H/5 = 120/5 = 24 m.",
      "Proporsiya xatosi: H ni (n + 1) ga bo‘lish o‘rniga to‘g‘ridan-to‘g‘ri n = 4 ga bo‘lingan (120/4 = 30 m)."
    ],
    "source": "bank"
  },
  {
    "id": "phys-thermo-315",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Issiqlik balansi va FIK (η)",
    "q": "FIK (foydali ish koeffitsiyenti) 80% bo‘lgan isitkich yordamida 4 kg suvni 20°C dan 100°C gacha isitish uchun sarflangan umumiy issiqlik miqdorini toping (c = 4,2 kJ/(kg·°C)).",
    "a": [
      "1 344 kJ",
      "1 075 kJ",
      "1 680 kJ",
      "2 100 kJ"
    ],
    "c": 2,
    "explanation": "Sarflangan energiya doimo foydali energiyadan katta bo‘ladi: Q_sarfl = Q_foydali / η.",
    "rationales": [
      "FIK ni unutish: faqat suvga o‘tgan foydali issiqlik Q_f topilib, isroflar (η = 80%) hisobga olinmagan.",
      "Formula inversiyasi: Q_f ni η ga bo‘lish o‘rniga ko‘paytirilgan (sarflangan issiqlik foydalisidan kam chiqib qolgan).",
      "Foydali issiqlik Q_f = c·m·ΔT = 4,2·4·(100−20) = 1 344 kJ. Q_sarfl = Q_f / η = 1 344 / 0.8 = 1 680 kJ.",
      "Harorat farqi xatosi: ΔT = 100 − 20 o‘rniga yakuniy harorat 100°C ning o‘zi qo‘yilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-brake-324",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tormozlanish yo‘lining tezlikka kvadratik bog‘liqligi",
    "q": "Xizmat avtomobili 54 km/soat tezlikda tormozlanganda 12 m yo‘l bosib to‘xtaydi. Xuddi shu yo‘l qoplamasida (bir xil ishqalanish koeffitsiyentida) tezlik 2 marta oshirilsa, tormozlanish yo‘li necha metr bo‘ladi?",
    "a": [
      "16 m",
      "48 m",
      "17 m",
      "24 m"
    ],
    "c": 1,
    "explanation": "Tormozlanishda ishqalanish ishi kinetik energiyaga teng: μmgs = ½mv², bundan s = v²/(2μg).",
    "rationales": [
      "Amal turi xatosi: ko‘paytirish o‘rniga kvadrat qo‘shib qo‘yilgan (12 + 4).",
      "Ishqalanish kuchi va sekinlanish a = μg o‘zgarmas. s = v²/(2a) bo‘lgani uchun tezlik 2 marta oshsa, tormoz yo‘li 2² = 4 marta ortadi: 12 × 4 = 48 m.",
      "Ildiz xatosi: kinetik energiya (mv²/2) o‘rniga vaqt bog‘liqligi noto‘g‘ri talqin qilingan.",
      "Chiziqli bog‘liqlik xatosi: s ∝ v² o‘rniga tormoz yo‘li tezlikka to‘g‘ri proporsional (s ∝ v) deb olingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-hydro-327",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "To‘liq gidrostatik bosim (P₀ + ρgh)",
    "q": "Suv zichligi 1000 kg/m³, atmosfera bosimi P₀ = 100 kPa va g = 10 m/s² bo‘lsa, suv sathidan 15 m chuqurlikdagi to‘liq bosim necha kPa ga teng?",
    "a": [
      "250 kPa",
      "115 kPa",
      "50 kPa",
      "150 kPa"
    ],
    "c": 0,
    "explanation": "Suyuqlik ichidagi to‘liq bosim sirtga ta’sir etuvchi tashqi atmosfera bosimi va suyuqlik ustuni bosimining yig‘indisiga teng.",
    "rationales": [
      "Suv ustuni bosimi ρgh = 1000·10·15 = 150000 Pa = 150 kPa. To‘liq bosim P = P₀ + ρgh = 100 + 150 = 250 kPa.",
      "Birlik o‘tkazish xatosi: Pa ni kPa ga o‘tkazishda g = 10 m/s² ko‘paytuvchisi tushib qolgan.",
      "Ishora xatosi: bosim chuqurlik bilan ortishi o‘rniga atmosfera bosimidan ayrilgan.",
      "Atmosfera bosimini unutish: faqat suv ustunining gidrostatik bosimi (ρgh) hisoblanib, sirtdagi P₀ = 100 kPa qo‘shilmagan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-decay-336",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Yarim yemirilish qonuni (eksponensial kamayish)",
    "q": "Yarim yemirilish davri 6 soat bo‘lgan izotopning boshlang‘ich massasi 160 mg. Oradan 18 soat o‘tgach, yemirilmay QOLGAN izotop massasi necha mg bo‘ladi?",
    "a": [
      "27 mg",
      "20 mg",
      "140 mg",
      "40 mg"
    ],
    "c": 1,
    "explanation": "Har T yarim yemirilish davrida modda 2 marta kamayadi: n = t/T davrdan so‘ng N = N₀ · 2⁻ⁿ qoladi.",
    "rationales": [
      "Chiziqli bo‘lish xatosi: 2ⁿ ga eksponensial bo‘lish o‘rniga 2·n ga bo‘lingan.",
      "Davrlar soni n = 18/6 = 3. Qolgan massa m = m₀ / 2ⁿ = 160 / 2^3 = 20 mg.",
      "Savol almashuvi: yemirilmay qolgan massa (m) o‘rniga yemirilgan massa (m₀ − m) hisoblangan.",
      "Davrlar soni xatosi (off-by-one): n = 3 o‘rniga 2 ta davr o‘tgan deb hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-brake-338",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tormozlanish yo‘lining tezlikka kvadratik bog‘liqligi",
    "q": "Xizmat avtomobili 54 km/soat tezlikda tormozlanganda 19 m yo‘l bosib to‘xtaydi. Xuddi shu yo‘l qoplamasida (bir xil ishqalanish koeffitsiyentida) tezlik 2 marta oshirilsa, tormozlanish yo‘li necha metr bo‘ladi?",
    "a": [
      "38 m",
      "23 m",
      "76 m",
      "26,9 m"
    ],
    "c": 2,
    "explanation": "Tormozlanishda ishqalanish ishi kinetik energiyaga teng: μmgs = ½mv², bundan s = v²/(2μg).",
    "rationales": [
      "Chiziqli bog‘liqlik xatosi: s ∝ v² o‘rniga tormoz yo‘li tezlikka to‘g‘ri proporsional (s ∝ v) deb olingan.",
      "Amal turi xatosi: ko‘paytirish o‘rniga kvadrat qo‘shib qo‘yilgan (19 + 4).",
      "Ishqalanish kuchi va sekinlanish a = μg o‘zgarmas. s = v²/(2a) bo‘lgani uchun tezlik 2 marta oshsa, tormoz yo‘li 2² = 4 marta ortadi: 19 × 4 = 76 m.",
      "Ildiz xatosi: kinetik energiya (mv²/2) o‘rniga vaqt bog‘liqligi noto‘g‘ri talqin qilingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-mech-342",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Mexanik energiya saqlanish qonuni",
    "q": "Jism 24 m balandlikdan boshlang‘ich tezliksiz erkin tushmoqda. Qaysi balandlikda uning kinetik energiyasi potensial energiyasidan 3 marta katta bo‘ladi (havo qarshiligi yo‘q)?",
    "a": [
      "18 m",
      "8 m",
      "6 m",
      "12 m"
    ],
    "c": 2,
    "explanation": "To‘liq mexanik energiya E = Ep + Ek o‘zgarmas; agar Ek = n·Ep bo‘lsa, Ep = E / (n + 1) ulushni tashkil qiladi.",
    "rationales": [
      "Teskari shart xatosi: Ek = 3Ep o‘rniga Ep = 3Ek holati uchun balandlik (H − h) topilgan.",
      "Proporsiya xatosi: H ni (n + 1) ga bo‘lish o‘rniga to‘g‘ridan-to‘g‘ri n = 3 ga bo‘lingan.",
      "To‘liq energiya mgH = Ep + Ek. Shartga ko‘ra Ek = 3Ep, demak mgH = (3+1)mgh ⇒ h = H/4 = 24/4 = 6 m.",
      "Umumlashtirish xatosi: n = 3 nisbatdan qat’i nazar energiya tenglashadigan o‘rta nuqta (H/2) olingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-dyn-344",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Dinamika: tortish va ishqalanish kuchlari",
    "q": "Gorizontal sirtda turgan 10 kg massali yukka 60 N gorizontal kuch ta’sir etmoqda. Ishqalanish koeffitsiyenti μ = 0,2 (g = 10 m/s²) bo‘lsa, yukning tezlanishini toping.",
    "a": [
      "8 m/s²",
      "4 m/s²",
      "2 m/s²",
      "6 m/s²"
    ],
    "c": 1,
    "explanation": "Nyutonning 2-qonuni barcha kuchlarning vektor yig‘indisiga (F_tort − F_ishq = ma) qo‘llanadi.",
    "rationales": [
      "Yo‘nalish xatosi: harakatga qarshi yo‘nalgan ishqalanish kuchi ayrilish o‘rniga qo‘shib yuborilgan.",
      "Ishqalanish kuchi F_ishq = μmg = 0,2·10·10 = 20 N. Natijaviy kuch F_nat = 60 − 20 = 40 N ⇒ a = 40/10 = 4 m/s².",
      "Kuch chalkashligi: natijaviy tezlanish o‘rniga faqat ishqalanish sekinlanishi (μg) topilgan.",
      "Ishqalanishni unutish: F_nat o‘rniga faqat tortish kuchi F = 60 N massaga bo‘lingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-cap-348",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Kondensator elektr maydoni energiyasi",
    "q": "Sig‘imi 4 mF (millifarad) bo‘lgan kondensator 200 V kuchlanishgacha zaryadlandi. Kondensatorda to‘plangan elektr energiyasi necha joulga teng?",
    "a": [
      "80 J",
      "400 J",
      "80 000 J",
      "160 J"
    ],
    "c": 0,
    "explanation": "Kondensator energiyasi kuchlanish kvadratiga proporsional: W = CU²/2; birliklarda mF = 10⁻³ F ni unutmaslik zarur.",
    "rationales": [
      "C = 4·10⁻³ F. Energiya W = ½CU² = 0,5 · 4·10⁻³ · 200² = 80 J.",
      "Daraja xatosi: U² o‘rniga U birinchi darajada olingan hamda mF (10⁻³) birliklari chalkashgan.",
      "Old qo‘shimcha xatosi: millifarad (10⁻³ F) oddiy farad (F) sifatida hisoblangan.",
      "Koeffitsiyent xatosi: zaryadlashda kuchlanish chiziqli oshgani sababli formuladagi ½ ko‘paytuvchisi tushirib qoldirilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-ohm-353",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "To‘liq zanjir uchun Om qonuni (ichki qarshilik)",
    "q": "EYuK (elektr yurituvchi kuch) 48 V va ichki qarshiligi 2 Ω bo‘lgan manbaga 6 Ω li tashqi yuklama ulandi. Zanjirdagi tok kuchi nechaga teng?",
    "a": [
      "8 A",
      "6 A",
      "24 A",
      "12 A"
    ],
    "c": 1,
    "explanation": "Manbaning ichki qarshiligi tashqi yuklama bilan ketma-ket ulangan hisoblanadi, shu sababli umumiy qarshilik R + r ga teng.",
    "rationales": [
      "Ichki qarshilikni e’tiborsiz qoldirish: faqat tashqi qarshilik R ishlatilib (48 / 6 = 8 A), manbaning r = 2 Ω qarshiligi qo‘shilmagan.",
      "To‘liq zanjir uchun Om qonuni: I = E / (R + r) = 48 / (6 + 2) = 6 A.",
      "Qisqa tutashuv xatosi: tashqi yuklama R hisobga olinmay, I = E / r = 48 / 2 = 24 A hisoblangan.",
      "Ishora xatosi: ketma-ket qarshiliklar R + r o‘rniga R − r = 4 Ω ko‘rinishida ayirilib 48 / 4 = 12 A olingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-pow-360",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Quvvat, tortish kuchi va dvigatel FIK (η)",
    "q": "Zirhli transportyor tekis yo‘lda 6 kN tortish kuchi bilan 10 m/s o‘zgarmas tezlikda harakatlanmoqda. Dvigatelning FIK 80% bo‘lsa, u sarflayotgan to‘liq quvvatni (kW) toping.",
    "a": [
      "37,5 kW",
      "60 kW",
      "75 kW",
      "48 kW"
    ],
    "c": 2,
    "explanation": "O‘zgarmas tezlikda foydali quvvat P_f = F·v ga teng, dvigatelning to‘liq quvvati esa P = P_f / η bilan aniqlanadi.",
    "rationales": [
      "O‘rtacha tezlik chalkashligi: o‘zgarmas tezlikda harakatda P = ½Fv formulasi noto‘g‘ri qo‘llangan.",
      "FIK ni inobatga olmaslik: faqat mexanik foydali quvvat P_f = F·v topilib, dvigatelning ichki isrofi qo‘shilmagan.",
      "Foydali quvvat P_f = F·v = 6·10 = 60 kW. To‘liq quvvat P = P_f / η = 60 / 0,80 = 75 kW.",
      "FIK inversiyasi: to‘liq quvvatni topish uchun bo‘lish o‘rniga η ga ko‘paytirilgan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-coll-365",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Noelastik to‘qnashuvda impuls va energiya balansi",
    "q": "Massasi 3 kg bo‘lgan jism 8 m/s tezlikda harakatlanib, tinch turgan 6 kg massali jism bilan mutlaq noelastik to‘qnashadi. To‘qnashuvda issiqlikka aylangan energiya miqdorini toping.",
    "a": [
      "96 J",
      "64 J",
      "128 J",
      "32 J"
    ],
    "c": 1,
    "explanation": "Mutlaq noelastik to‘qnashuvda impuls saqlanadi, lekin mexanik energiyaning bir qismi ichki energiyaga aylanadi: ΔE = ½·μ·v₁².",
    "rationales": [
      "Saqlanish qonunini buzish: tizim butunlay to‘xtab qoladi deb o‘ylab, dastlabki barcha kinetik energiya E₁ olingan.",
      "Impuls saqlanishidan u = 3·8/(3+6). Yo‘qotilgan energiya ΔE = E₁ − E₂ = ½·(m₁m₂/(m₁+m₂))·v₁² = 64 J.",
      "Koeffitsiyent xatosi: kinetik energiya formulasidagi ½ ko‘paytuvchisi tushib qolgan.",
      "Kattalik chalkashligi: issiqlikka aylangan ΔE o‘rniga to‘qnashuvdan keyin qolgan kinetik energiya E₂ hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-cap-376",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Kondensator elektr maydoni energiyasi",
    "q": "Sig‘imi 6 mF (millifarad) bo‘lgan kondensator 100 V kuchlanishgacha zaryadlandi. Kondensatorda to‘plangan elektr energiyasi necha joulga teng?",
    "a": [
      "30 J",
      "300 J",
      "60 J",
      "30 000 J"
    ],
    "c": 0,
    "explanation": "Kondensator energiyasi kuchlanish kvadratiga proporsional: W = CU²/2; birliklarda mF = 10⁻³ F ni unutmaslik zarur.",
    "rationales": [
      "C = 6·10⁻³ F. Energiya W = ½CU² = 0,5 · 6·10⁻³ · 100² = 30 J.",
      "Daraja xatosi: U² o‘rniga U birinchi darajada olingan hamda mF (10⁻³) birliklari chalkashgan.",
      "Koeffitsiyent xatosi: zaryadlashda kuchlanish chiziqli oshgani sababli formuladagi ½ ko‘paytuvchisi tushirib qoldirilgan.",
      "Old qo‘shimcha xatosi: millifarad (10⁻³ F) oddiy farad (F) sifatida hisoblangan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-brake-380",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tormozlanish yo‘lining tezlikka kvadratik bog‘liqligi",
    "q": "Xizmat avtomobili 36 km/soat tezlikda tormozlanganda 20 m yo‘l bosib to‘xtaydi. Xuddi shu yo‘l qoplamasida (bir xil ishqalanish koeffitsiyentida) tezlik 2 marta oshirilsa, tormozlanish yo‘li necha metr bo‘ladi?",
    "a": [
      "80 m",
      "24 m",
      "10 m",
      "40 m"
    ],
    "c": 0,
    "explanation": "Tormozlanishda ishqalanish ishi kinetik energiyaga teng: μmgs = ½mv², bundan s = v²/(2μg).",
    "rationales": [
      "Ishqalanish kuchi va sekinlanish a = μg o‘zgarmas. s = v²/(2a) bo‘lgani uchun tezlik 2 marta oshsa, tormoz yo‘li 2² = 4 marta ortadi: 20 × 4 = 80 m.",
      "Amal turi xatosi: ko‘paytirish o‘rniga kvadrat qo‘shib qo‘yilgan (20 + 4).",
      "Teskari bog‘liqlik xatosi: tezlik oshganda tormoz yo‘li 2 marta qisqaradi (20 / 2) deb yanglish olingan.",
      "Chiziqli bog‘liqlik xatosi: s ∝ v² o‘rniga tormoz yo‘li tezlikka to‘g‘ri proporsional (s ∝ v) deb olingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-mech-384",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Mexanik energiya saqlanish qonuni",
    "q": "Jism 100 m balandlikdan boshlang‘ich tezliksiz erkin tushmoqda. Qaysi balandlikda uning kinetik energiyasi potensial energiyasidan 4 marta katta bo‘ladi (havo qarshiligi yo‘q)?",
    "a": [
      "50 m",
      "20 m",
      "80 m",
      "25 m"
    ],
    "c": 1,
    "explanation": "To‘liq mexanik energiya E = Ep + Ek o‘zgarmas; agar Ek = n·Ep bo‘lsa, Ep = E / (n + 1) ulushni tashkil qiladi.",
    "rationales": [
      "Umumlashtirish xatosi: n = 4 nisbatdan qat’i nazar energiya tenglashadigan o‘rta nuqta (H/2) olingan.",
      "To‘liq energiya mgH = Ep + Ek. Shartga ko‘ra Ek = 4Ep, demak mgH = (4+1)mgh ⇒ h = H/5 = 100/5 = 20 m.",
      "Teskari shart xatosi: Ek = 4Ep o‘rniga Ep = 4Ek holati uchun balandlik (H − h) topilgan.",
      "Proporsiya xatosi: H ni (n + 1) ga bo‘lish o‘rniga to‘g‘ridan-to‘g‘ri n = 4 ga bo‘lingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-dyn-386",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Dinamika: tortish va ishqalanish kuchlari",
    "q": "Gorizontal sirtda turgan 5 kg massali yukka 40 N gorizontal kuch ta’sir etmoqda. Ishqalanish koeffitsiyenti μ = 0,2 (g = 10 m/s²) bo‘lsa, yukning tezlanishini toping.",
    "a": [
      "10 m/s²",
      "2 m/s²",
      "8 m/s²",
      "6 m/s²"
    ],
    "c": 3,
    "explanation": "Nyutonning 2-qonuni barcha kuchlarning vektor yig‘indisiga (F_tort − F_ishq = ma) qo‘llanadi.",
    "rationales": [
      "Yo‘nalish xatosi: harakatga qarshi yo‘nalgan ishqalanish kuchi ayrilish o‘rniga qo‘shib yuborilgan.",
      "Kuch chalkashligi: natijaviy tezlanish o‘rniga faqat ishqalanish sekinlanishi (μg) topilgan.",
      "Ishqalanishni unutish: F_nat o‘rniga faqat tortish kuchi F = 40 N massaga bo‘lingan.",
      "Ishqalanish kuchi F_ishq = μmg = 0,2·5·10 = 10 N. Natijaviy kuch F_nat = 40 − 10 = 30 N ⇒ a = 30/5 = 6 m/s²."
    ],
    "source": "bank"
  },
  {
    "id": "phys-coll-393",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Noelastik to‘qnashuvda impuls va energiya balansi",
    "q": "Massasi 2 kg bo‘lgan jism 12 m/s tezlikda harakatlanib, tinch turgan 4 kg massali jism bilan mutlaq noelastik to‘qnashadi. To‘qnashuvda issiqlikka aylangan energiya miqdorini toping.",
    "a": [
      "48 J",
      "144 J",
      "192 J",
      "96 J"
    ],
    "c": 3,
    "explanation": "Mutlaq noelastik to‘qnashuvda impuls saqlanadi, lekin mexanik energiyaning bir qismi ichki energiyaga aylanadi: ΔE = ½·μ·v₁².",
    "rationales": [
      "Kattalik chalkashligi: issiqlikka aylangan ΔE o‘rniga to‘qnashuvdan keyin qolgan kinetik energiya E₂ hisoblangan.",
      "Saqlanish qonunini buzish: tizim butunlay to‘xtab qoladi deb o‘ylab, dastlabki barcha kinetik energiya E₁ olingan.",
      "Koeffitsiyent xatosi: kinetik energiya formulasidagi ½ ko‘paytuvchisi tushib qolgan.",
      "Impuls saqlanishidan u = 2·12/(2+4). Yo‘qotilgan energiya ΔE = E₁ − E₂ = ½·(m₁m₂/(m₁+m₂))·v₁² = 96 J."
    ],
    "source": "bank"
  },
  {
    "id": "phys-brake-394",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tormozlanish yo‘lining tezlikka kvadratik bog‘liqligi",
    "q": "Xizmat avtomobili 54 km/soat tezlikda tormozlanganda 18 m yo‘l bosib to‘xtaydi. Xuddi shu yo‘l qoplamasida (bir xil ishqalanish koeffitsiyentida) tezlik 3 marta oshirilsa, tormozlanish yo‘li necha metr bo‘ladi?",
    "a": [
      "162 m",
      "27 m",
      "31,2 m",
      "54 m"
    ],
    "c": 0,
    "explanation": "Tormozlanishda ishqalanish ishi kinetik energiyaga teng: μmgs = ½mv², bundan s = v²/(2μg).",
    "rationales": [
      "Ishqalanish kuchi va sekinlanish a = μg o‘zgarmas. s = v²/(2a) bo‘lgani uchun tezlik 3 marta oshsa, tormoz yo‘li 3² = 9 marta ortadi: 18 × 9 = 162 m.",
      "Amal turi xatosi: ko‘paytirish o‘rniga kvadrat qo‘shib qo‘yilgan (18 + 9).",
      "Ildiz xatosi: kinetik energiya (mv²/2) o‘rniga vaqt bog‘liqligi noto‘g‘ri talqin qilingan.",
      "Chiziqli bog‘liqlik xatosi: s ∝ v² o‘rniga tormoz yo‘li tezlikka to‘g‘ri proporsional (s ∝ v) deb olingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-mech-398",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Mexanik energiya saqlanish qonuni",
    "q": "Jism 20 m balandlikdan boshlang‘ich tezliksiz erkin tushmoqda. Qaysi balandlikda uning kinetik energiyasi potensial energiyasidan 3 marta katta bo‘ladi (havo qarshiligi yo‘q)?",
    "a": [
      "15 m",
      "6,67 m",
      "10 m",
      "5 m"
    ],
    "c": 3,
    "explanation": "To‘liq mexanik energiya E = Ep + Ek o‘zgarmas; agar Ek = n·Ep bo‘lsa, Ep = E / (n + 1) ulushni tashkil qiladi.",
    "rationales": [
      "Teskari shart xatosi: Ek = 3Ep o‘rniga Ep = 3Ek holati uchun balandlik (H − h) topilgan.",
      "Proporsiya xatosi: H ni (n + 1) ga bo‘lish o‘rniga to‘g‘ridan-to‘g‘ri n = 3 ga bo‘lingan.",
      "Umumlashtirish xatosi: n = 3 nisbatdan qat’i nazar energiya tenglashadigan o‘rta nuqta (H/2) olingan.",
      "To‘liq energiya mgH = Ep + Ek. Shartga ko‘ra Ek = 3Ep, demak mgH = (3+1)mgh ⇒ h = H/4 = 20/4 = 5 m."
    ],
    "source": "bank"
  },
  {
    "id": "phys-coll-407",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Noelastik to‘qnashuvda impuls va energiya balansi",
    "q": "Massasi 2 kg bo‘lgan jism 6 m/s tezlikda harakatlanib, tinch turgan 4 kg massali jism bilan mutlaq noelastik to‘qnashadi. To‘qnashuvda issiqlikka aylangan energiya miqdorini toping.",
    "a": [
      "48 J",
      "24 J",
      "12 J",
      "36 J"
    ],
    "c": 1,
    "explanation": "Mutlaq noelastik to‘qnashuvda impuls saqlanadi, lekin mexanik energiyaning bir qismi ichki energiyaga aylanadi: ΔE = ½·μ·v₁².",
    "rationales": [
      "Koeffitsiyent xatosi: kinetik energiya formulasidagi ½ ko‘paytuvchisi tushib qolgan.",
      "Impuls saqlanishidan u = 2·6/(2+4). Yo‘qotilgan energiya ΔE = E₁ − E₂ = ½·(m₁m₂/(m₁+m₂))·v₁² = 24 J.",
      "Kattalik chalkashligi: issiqlikka aylangan ΔE o‘rniga to‘qnashuvdan keyin qolgan kinetik energiya E₂ hisoblangan.",
      "Saqlanish qonunini buzish: tizim butunlay to‘xtab qoladi deb o‘ylab, dastlabki barcha kinetik energiya E₁ olingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-brake-408",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tormozlanish yo‘lining tezlikka kvadratik bog‘liqligi",
    "q": "Xizmat avtomobili 72 km/soat tezlikda tormozlanganda 10 m yo‘l bosib to‘xtaydi. Xuddi shu yo‘l qoplamasida (bir xil ishqalanish koeffitsiyentida) tezlik 3 marta oshirilsa, tormozlanish yo‘li necha metr bo‘ladi?",
    "a": [
      "90 m",
      "30 m",
      "19 m",
      "17,3 m"
    ],
    "c": 0,
    "explanation": "Tormozlanishda ishqalanish ishi kinetik energiyaga teng: μmgs = ½mv², bundan s = v²/(2μg).",
    "rationales": [
      "Ishqalanish kuchi va sekinlanish a = μg o‘zgarmas. s = v²/(2a) bo‘lgani uchun tezlik 3 marta oshsa, tormoz yo‘li 3² = 9 marta ortadi: 10 × 9 = 90 m.",
      "Chiziqli bog‘liqlik xatosi: s ∝ v² o‘rniga tormoz yo‘li tezlikka to‘g‘ri proporsional (s ∝ v) deb olingan.",
      "Amal turi xatosi: ko‘paytirish o‘rniga kvadrat qo‘shib qo‘yilgan (10 + 9).",
      "Ildiz xatosi: kinetik energiya (mv²/2) o‘rniga vaqt bog‘liqligi noto‘g‘ri talqin qilingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-brake-422",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tormozlanish yo‘lining tezlikka kvadratik bog‘liqligi",
    "q": "Xizmat avtomobili 36 km/soat tezlikda tormozlanganda 14 m yo‘l bosib to‘xtaydi. Xuddi shu yo‘l qoplamasida (bir xil ishqalanish koeffitsiyentida) tezlik 2 marta oshirilsa, tormozlanish yo‘li necha metr bo‘ladi?",
    "a": [
      "28 m",
      "56 m",
      "18 m",
      "19,8 m"
    ],
    "c": 1,
    "explanation": "Tormozlanishda ishqalanish ishi kinetik energiyaga teng: μmgs = ½mv², bundan s = v²/(2μg).",
    "rationales": [
      "Chiziqli bog‘liqlik xatosi: s ∝ v² o‘rniga tormoz yo‘li tezlikka to‘g‘ri proporsional (s ∝ v) deb olingan.",
      "Ishqalanish kuchi va sekinlanish a = μg o‘zgarmas. s = v²/(2a) bo‘lgani uchun tezlik 2 marta oshsa, tormoz yo‘li 2² = 4 marta ortadi: 14 × 4 = 56 m.",
      "Amal turi xatosi: ko‘paytirish o‘rniga kvadrat qo‘shib qo‘yilgan (14 + 4).",
      "Ildiz xatosi: kinetik energiya (mv²/2) o‘rniga vaqt bog‘liqligi noto‘g‘ri talqin qilingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-res-424",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Aralash ulangan qarshiliklar ekvivalenti",
    "q": "12 Ω va 12 Ω qarshilikli ikki rezistor o‘zaro parallel ulanib, ularga 4 Ω li uchinchi rezistor ketma-ket ulandi. Zanjirning umumiy qarshiligini toping.",
    "a": [
      "6 Ω",
      "4,17 Ω",
      "28 Ω",
      "10 Ω"
    ],
    "c": 3,
    "explanation": "Parallel tarmoqda umumiy qarshilik har doim eng kichik tarmoq qarshiligidan ham kichik bo‘ladi: R_p = R₁R₂/(R₁+R₂).",
    "rationales": [
      "Tugallanmagan amal: faqat parallel bo‘lim qarshiligi topilib, ketma-ket ulangan 4 Ω qo‘shilmagan.",
      "Teskari nisbat xatosi: 1/R_p = 1/12 + 1/12 qiymati ag‘darilmasdan (teskarisi olinmasdan) ishlatilgan.",
      "Ulanish turini adashtirish: parallel ulangan 12 Ω va 12 Ω rezistorlar ham ketma-ket deb qo‘shib yuborilgan.",
      "Parallel qism: R_p = (12·12)/(12+12) = 6 Ω. Ketma-ket qism qo‘shilsa: R = 6 + 4 = 10 Ω."
    ],
    "source": "bank"
  },
  {
    "id": "phys-mech-426",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Mexanik energiya saqlanish qonuni",
    "q": "Jism 48 m balandlikdan boshlang‘ich tezliksiz erkin tushmoqda. Qaysi balandlikda uning kinetik energiyasi potensial energiyasidan 3 marta katta bo‘ladi (havo qarshiligi yo‘q)?",
    "a": [
      "12 m",
      "36 m",
      "16 m",
      "24 m"
    ],
    "c": 0,
    "explanation": "To‘liq mexanik energiya E = Ep + Ek o‘zgarmas; agar Ek = n·Ep bo‘lsa, Ep = E / (n + 1) ulushni tashkil qiladi.",
    "rationales": [
      "To‘liq energiya mgH = Ep + Ek. Shartga ko‘ra Ek = 3Ep, demak mgH = (3+1)mgh ⇒ h = H/4 = 48/4 = 12 m.",
      "Teskari shart xatosi: Ek = 3Ep o‘rniga Ep = 3Ek holati uchun balandlik (H − h) topilgan.",
      "Proporsiya xatosi: H ni (n + 1) ga bo‘lish o‘rniga to‘g‘ridan-to‘g‘ri n = 3 ga bo‘lingan.",
      "Umumlashtirish xatosi: n = 3 nisbatdan qat’i nazar energiya tenglashadigan o‘rta nuqta (H/2) olingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-pow-430",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Quvvat, tortish kuchi va dvigatel FIK (η)",
    "q": "Zirhli transportyor tekis yo‘lda 10 kN tortish kuchi bilan 20 m/s o‘zgarmas tezlikda harakatlanmoqda. Dvigatelning FIK 80% bo‘lsa, u sarflayotgan to‘liq quvvatni (kW) toping.",
    "a": [
      "125 kW",
      "250 kW",
      "160 kW",
      "200 kW"
    ],
    "c": 1,
    "explanation": "O‘zgarmas tezlikda foydali quvvat P_f = F·v ga teng, dvigatelning to‘liq quvvati esa P = P_f / η bilan aniqlanadi.",
    "rationales": [
      "O‘rtacha tezlik chalkashligi: o‘zgarmas tezlikda harakatda P = ½Fv formulasi noto‘g‘ri qo‘llangan.",
      "Foydali quvvat P_f = F·v = 10·20 = 200 kW. To‘liq quvvat P = P_f / η = 200 / 0,80 = 250 kW.",
      "FIK inversiyasi: to‘liq quvvatni topish uchun bo‘lish o‘rniga η ga ko‘paytirilgan.",
      "FIK ni inobatga olmaslik: faqat mexanik foydali quvvat P_f = F·v topilib, dvigatelning ichki isrofi qo‘shilmagan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-brake-436",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Tormozlanish yo‘lining tezlikka kvadratik bog‘liqligi",
    "q": "Xizmat avtomobili 54 km/soat tezlikda tormozlanganda 24 m yo‘l bosib to‘xtaydi. Xuddi shu yo‘l qoplamasida (bir xil ishqalanish koeffitsiyentida) tezlik 2 marta oshirilsa, tormozlanish yo‘li necha metr bo‘ladi?",
    "a": [
      "28 m",
      "96 m",
      "48 m",
      "33,9 m"
    ],
    "c": 1,
    "explanation": "Tormozlanishda ishqalanish ishi kinetik energiyaga teng: μmgs = ½mv², bundan s = v²/(2μg).",
    "rationales": [
      "Amal turi xatosi: ko‘paytirish o‘rniga kvadrat qo‘shib qo‘yilgan (24 + 4).",
      "Ishqalanish kuchi va sekinlanish a = μg o‘zgarmas. s = v²/(2a) bo‘lgani uchun tezlik 2 marta oshsa, tormoz yo‘li 2² = 4 marta ortadi: 24 × 4 = 96 m.",
      "Chiziqli bog‘liqlik xatosi: s ∝ v² o‘rniga tormoz yo‘li tezlikka to‘g‘ri proporsional (s ∝ v) deb olingan.",
      "Ildiz xatosi: kinetik energiya (mv²/2) o‘rniga vaqt bog‘liqligi noto‘g‘ri talqin qilingan."
    ],
    "source": "bank"
  },
  {
    "id": "phys-res-438",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Aralash ulangan qarshiliklar ekvivalenti",
    "q": "6 Ω va 6 Ω qarshilikli ikki rezistor o‘zaro parallel ulanib, ularga 6 Ω li uchinchi rezistor ketma-ket ulandi. Zanjirning umumiy qarshiligini toping.",
    "a": [
      "3 Ω",
      "6,33 Ω",
      "18 Ω",
      "9 Ω"
    ],
    "c": 3,
    "explanation": "Parallel tarmoqda umumiy qarshilik har doim eng kichik tarmoq qarshiligidan ham kichik bo‘ladi: R_p = R₁R₂/(R₁+R₂).",
    "rationales": [
      "Tugallanmagan amal: faqat parallel bo‘lim qarshiligi topilib, ketma-ket ulangan 6 Ω qo‘shilmagan.",
      "Teskari nisbat xatosi: 1/R_p = 1/6 + 1/6 qiymati ag‘darilmasdan (teskarisi olinmasdan) ishlatilgan.",
      "Ulanish turini adashtirish: parallel ulangan 6 Ω va 6 Ω rezistorlar ham ketma-ket deb qo‘shib yuborilgan.",
      "Parallel qism: R_p = (6·6)/(6+6) = 3 Ω. Ketma-ket qism qo‘shilsa: R = 3 + 6 = 9 Ω."
    ],
    "source": "bank"
  },
  {
    "id": "phys-proj-445",
    "cat": "physics",
    "difficulty": "professor",
    "principle": "Gorizontal otilgan jism kinematikasi",
    "q": "20 m balandlikdagi kuzatuv qoyasidan gorizontal yo‘nalishda 50 m/s boshlang‘ich tezlik bilan yuk konteyneri tashlandi (g = 10 m/s², havo qarshiligi yo‘q). Konteyner gorizontal bo‘ylab necha metr uzoqlikka tushadi?",
    "a": [
      "50 m",
      "100 m",
      "200 m",
      "120 m"
    ],
    "c": 1,
    "explanation": "Gorizontal otilgan jismda vertikal tushish vaqti t = √(2h/g) bilan, gorizontal siljish esa L = v₀·t bilan mustaqil aniqlanadi.",
    "rationales": [
      "Koeffitsiyent xatosi: gorizontal tekis harakatda ½vₓt formulasini qo‘llab, ½ ko‘paytuvchisi ortiqcha kiritilgan.",
      "Tushish vaqti faqat balandlikka bog‘liq: t = √(2h/g) = √(40/10) = 2 s. Gorizontal uchish uzoqligi L = vₓ·t = 50·2 = 100 m.",
      "Vaqt xatosi: tushish vaqti t = √(2h/g) o‘rniga 2t hisoblanib, uchish masofasi ikki barobar oshirilgan.",
      "Vektor qo‘shish xatosi: gorizontal L masofaga vertikal h balandlik ham qo‘shib yuborilgan."
    ],
    "source": "bank"
  },
  ...EXTRA_CORE_QUESTIONS
];
