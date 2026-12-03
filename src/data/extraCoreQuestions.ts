import type { CombatBranchId, DifficultyLevel, Question } from "../types/quiz";

interface CoreSeed {
  id: string;
  cat: "combat" | "moral" | "logic" | "math" | "physics";
  combatBranch?: CombatBranchId;
  difficulty: DifficultyLevel;
  principle: string;
  q: string;
  options: [string, string, string, string]; // index 0 is ALWAYS correct before deterministic placement
  rationales: [string, string, string, string];
  explanation: string;
}

const RAW_EXTRA_SEEDS: CoreSeed[] = [
  // ===================== MORAL (54 ta · jami moral = 66 + 54 = 120 ta) =====================
  {
    id: "extra-moral-1",
    cat: "moral",
    difficulty: "standard",
    principle: "«Bayt ul-hikma» ilmiy markazi · IX asr",
    q: "IX asrda Bag‘dodda faoliyat yuritgan «Bayt ul-hikma» akademiyasida Markaziy Osiyolik allomalardan qaysi guruh vakillari astronomiya va matematika maktabini shakllantirgan?",
    options: [
      "Muhammad ibn Muso al-Xorazmiy, Ahmad al-Farg‘oniy va Abbos al-Javhariy.",
      "Abu Ali ibn Sino, Abu Rayhon Beruniy va Mahmud az-Zamaxshariy.",
      "Mirzo Ulug‘bek, Qozizoda Rumiy va G‘iyosiddin Jamshid Koshiy.",
      "Ahmad Yassaviy, Bahouddin Naqshband va Najmiddin Kubro.",
    ],
    rationales: [
      "IX asrda Xorazm va Farg‘ona vakillari al-Xorazmiy, al-Farg‘oniy va al-Javhariy Bag‘dod ilmiy markazida faoliyat yuritganlar.",
      "Beruniy va Ibn Sino XI asrda Xorazm Ma’mun akademiyasida, Zamaxshariy esa XI–XII asrlarda ijod qilgan.",
      "Ulug‘bek, Qozizoda Rumiy va Koshiy XV asrda Samarqand ilmiy maktabiga mansub edilar.",
      "Yassaviy, Kubro va Naqshband XII–XIV asrlardagi tasavvuf va ma’naviy-axloqiy ta’limot peshvolaridir.",
    ],
    explanation:
      "IX asr Bag‘dod «Bayt ul-hikma»sida aynan al-Xorazmiy va al-Farg‘oniy boshchiligidagi Movarounnahr olimlari yetakchilik qilgan.",
  },
  {
    id: "extra-moral-2",
    cat: "moral",
    difficulty: "standard",
    principle: "Xorazm Ma’mun akademiyasi · XI asr",
    q: "XI asr boshlarida Gurganjda tashkil topgan Xorazm Ma’mun akademiyasiga qaysi buyuk qomusiy allomalar boshchilik qilgan?",
    options: [
      "Abu Rayhon Beruniy, Abu Ali ibn Sino, Abu Nasr ibn Iroq va Abu Sahl Masixiy.",
      "Al-Xorazmiy, al-Farg‘oniy, al-Marvaziy va al-Forobiy.",
      "Ali Qushchi, Alisher Navoiy, Abdurahmon Jomiy va Mirxond.",
      "Mahmudxo‘ja Behbudiy, Munavvarqori Abdurashidxonov va Abdulla Avloniy.",
    ],
    rationales: [
      "Ma’mun II saroyidagi akademiyada Beruniy, Ibn Sino, Ibn Iroq va Ibn Xammor kabi allomalar astronomiya, tibbiyot va geodeziyada tadqiqot olib borgan.",
      "Xorazmiy va Farg‘oniy IX asrda, Forobiy esa X asrda yashagan.",
      "Ali Qushchi va Navoiy XV asr Temuriylar renessansi namoyandalaridir.",
      "Behbudiy, Munavvarqori va Avloniy XIX asr oxiri – XX asr boshlaridagi jadid ma’rifatparvarlaridir.",
    ],
    explanation:
      "Gurganjdagi Ma’mun akademiyasi O‘zbekiston hududida shakllangan eng yirik qadimiy fanlar akademiyasi hisoblanadi.",
  },
  {
    id: "extra-moral-3",
    cat: "moral",
    difficulty: "standard",
    principle: "Beruniy va Ibn Sino ilmiy yozishmalari",
    q: "Abu Rayhon Beruniy va Abu Ali ibn Sino o‘rtasidagi mashhur 18 ta ilmiy savol-javob (yozishma) asosan qaysi fan muammolariga bag‘ishlangan edi?",
    options: [
      "Aristotel fizikasi, yorug‘lik-issiqlik tabiati va osmon jismlari harakati",
      "Samarqand rasadxonasi loyihasi hamda katta kvadrant o‘lchov chizmalari",
      "Turkiy va fors tillarining qiyosiy grammatikasi va she’riy vaznlari",
      "Karvon yo‘llari xaritasi, bojxona tarifi va shahar soliq qoidalari",
    ],
    rationales: [
      "10 ta masala Aristotelning «Osmon haqida» kitobi tanqidiga, 8 ta savol esa issiqlik, yorug‘lik va moddaning kengayishiga oid edi.",
      "Samarqand rasadxonasi Beruniy va Ibn Sinodan to‘rt asr keyin qurilgan.",
      "Ikki til qiyosi XV asrda Alisher Navoiyning «Muhokamat ul-lug‘atayn» asarida yoritilgan.",
      "Savol-javoblar sof tabiatshunoslik, fizika va falsafa muammolarini qamrab olgan.",
    ],
    explanation:
      "Beruniy tajriba va kuzatishga, Ibn Sino esa mantiqiy falsafaga tayanib, o‘zaro hurmat bilan ilmiy munozara olib borgan.",
  },
  {
    id: "extra-moral-4",
    cat: "moral",
    difficulty: "standard",
    principle: "G‘iyosiddin Jamshid Koshiy · Hisoblash matematikasi",
    q: "Samarqand ilmiy maktabi namoyandasi G‘iyosiddin Jamshid Koshiy «Miftah al-hisob» (Arifmetika kaliti) va «Risolat ul-muhitiya» asarlarida qaysi kashfiyotlarni amalga oshirgan?",
    options: [
      "O‘nli kasrlar arifmetikasini tuzish va π sonini 16 xonagacha hisoblash",
      "Kvadrat tenglamaning geometrik yechimi va algebra nomini fanga kiritish",
      "Sayyoralarning quyosh atrofida elliptik orbitada aylanish qonunini ochish",
      "Natural logarifmlar jadvali va differensial hisob asoslarini yaratish",
    ],
    rationales: [
      "Koshiy Yevropadan (Simon Stevindan) 150 yil oldin o‘nli kasrlarni tizimli bayon qilgan va π ≈ 3,1415926535897932 qiymatini olgan.",
      "Algebra asoschisi Muhammad ibn Muso al-Xorazmiydir.",
      "Elliptik orbitalar qonuni XVII asrda Iogann Kepler tomonidan ochilgan.",
      "Logarifm XVII asrda J. Neper, differensial hisob esa Nyuton va Leybnits tomonidan ishlab chiqilgan.",
    ],
    explanation:
      "G‘iyosiddin Koshiy hisoblash matematikasi tarixida aniqlik bo‘yicha o‘z davridan bir yarim asr ilgarilab ketgan.",
  },
  {
    id: "extra-moral-5",
    cat: "moral",
    difficulty: "standard",
    principle: "Qozizoda Rumiy · Samarqand akademiyasi",
    q: "«Aflotuni zamon» nomi bilan mashhur bo‘lgan, Mirzo Ulug‘bekning ustozi va Samarqand madrasasining bosh mudarrisi kim edi?",
    options: [
      "Salohiddin Muso ibn Muhammad — Qozizoda Rumiy.",
      "Alouddin Ali ibn Muhammad — Ali Qushchi.",
      "Abdurahmon ibn Ahmad — Jomiy.",
      "Nizomiddin Mir — Alisher Navoiy.",
    ],
    rationales: [
      "Qozizoda Rumiy Ulug‘bekka yoshligidan riyoziyot va astronomiyadan saboq berib, Samarqand rasadxonasi qurilishida bosh maslahatchi bo‘lgan.",
      "Ali Qushchi Ulug‘bek va Qozizoda Rumiyning shogirdi bo‘lgan.",
      "Abdurahmon Jomiy Hirotdagi shoir va mutafakkir edi.",
      "Alisher Navoiy Hirot adabiy-davlat muhitining markaziy arbobi bo‘lgan.",
    ],
    explanation:
      "Ustoz-shogird zanjiri (Qozizoda Rumiy → Ulug‘bek → Ali Qushchi) Samarqand ilmiy maktabining barqarorligini ta’minlagan.",
  },
  {
    id: "extra-moral-6",
    cat: "moral",
    difficulty: "standard",
    principle: "O‘zbekiston Davlat gerbi · Ramziy tuzilishi",
    q: "1992-yil 2-iyulda tasdiqlangan O‘zbekiston Respublikasi Davlat gerbida quyosh nurlari ostida tasvirlangan ikki daryo nimani ifodalaydi?",
    options: [
      "Mamlakat hayot tomirlari — Amudaryo va Sirdaryoni",
      "Janubiy vohalar — Qashqadaryo va Surxondaryoni",
      "Toshkent vohasi — Chirchiq va Ohangaronni",
      "Farg‘ona bosh irmoqlari — Norin va Qoradaryoni",
    ],
    rationales: [
      "Gerb markazidagi vodiy uzra oqib o‘tayotgan ikki kumush daryo O‘zbekistonning ikki buyuk suv manbai — Amudaryo va Sirdaryoni bildiradi.",
      "Qashqadaryo va Surxondaryo Amudaryo havzasi tarmoqlaridir.",
      "Chirchiq va Ohangaron Sirdaryo havzasiga kiradi.",
      "Norin va Qoradaryo Sirdaryoni hosil qiluvchi asosiy bosh irmoqlardir.",
    ],
    explanation:
      "Amudaryo va Sirdaryo oralig‘i (Movarounnahr) tarixan xalqimizning azaliy tamaddun maskani hisoblanadi.",
  },
  {
    id: "extra-moral-7",
    cat: "moral",
    difficulty: "standard",
    principle: "O‘zbekiston Davlat madhiyasi · Mualliflar",
    q: "1992-yil 10-dekabrda qabul qilingan O‘zbekiston Respublikasi Davlat madhiyasining matni va musiqasi mualliflari kimlar?",
    options: [
      "Matni — Abdulla Oripov, musiqasi — Mutal Burhonov.",
      "Matni — Erkin Vohidov, musiqasi — Sulaymon Yudakov.",
      "Matni — G‘afur G‘ulom, musiqasi — Muxtor Ashrafiy.",
      "Matni — Hamid Olimjon, musiqasi — To‘xtasin Jalilov.",
    ],
    rationales: [
      "O‘zbekiston Qahramoni, xalq shoiri Abdulla Oripov she’ri va bastakor Mutal Burhonov musiqasi asosida Davlat madhiyasi tasdiqlangan.",
      "Erkin Vohidov ko‘plab mashhur doston va she’rlar muallifi, Yudakov esa «Maysaraning ishi» operasi muallifi.",
      "G‘afur G‘ulom va Muxtor Ashrafiy XX asr o‘zbek adabiyoti hamda simfonik musiqasi asoschilaridan.",
      "Hamid Olimjon va To‘xtasin Jalilov o‘zbek adabiyoti va maqom-bastakorlik san’ati ustozlaridir.",
    ],
    explanation:
      "Davlat madhiyasi yangraganda tik turish va qo‘lni ko‘krak ustiga qo‘yish (harbiylar uchun harbiy salom) qonuniy ehtirom tartibidir.",
  },
  {
    id: "extra-moral-8",
    cat: "moral",
    difficulty: "standard",
    principle: "Davlat bayrog‘i · 12 yulduz va yarim oy",
    q: "O‘zbekiston Davlat bayrog‘idagi oq yarim oy va 12 ta oq besh qirrali yulduz qaysi tarixiy-madaniy ma’noga ega?",
    options: [
      "Yangi mustaqil davlat, 12 oylik quyosh taqvimi va komillik ramziga ishora",
      "Tun sukunati va 1991-yildagi respublikaning yirik sanoat shaharlari soni",
      "Geografik kenglik o‘lchovi va dengiz sohilidagi qadimiy bandargohlar soni",
      "Qishloq xo‘jaligi mavsumlari hamda o‘lkadagi asosiy sanoat tarmoqlari soni",
    ],
    rationales: [
      "12 raqami qadimgi o‘zbek davlatchiligida komillik, falakiyot yilnomasi va barqarorlik timsoli sifatida tanlangan; yarim oy yangi mustaqil hayot boshlanishini anglatadi.",
      "O‘zbekiston ma’muriy bo‘linishidagi viloyatlar soni (12 viloyat + Qoraqalpog‘iston + Toshkent) keyinroq hamroh talqin sifatida aytilsa-da, asl ramz qadimiy taqvim va komillikdir.",
      "O‘zbekiston dengizga bevosita chiqishga ega emas.",
      "Ramzlar sanoat tarmoqlarini emas, tarixiy-ma’naviy tamoyillarni ifodalaydi.",
    ],
    explanation:
      "Bayroqning moviy, oq, yashil ranglari hamda yarim oy va 12 yulduzi milliy meros hamda tinch taraqqiyot uyg‘unligini ko‘rsatadi.",
  },
  {
    id: "extra-moral-9",
    cat: "moral",
    difficulty: "standard",
    principle: "O‘zbekiston qadimiy sivilizatsiyalari · Sopollitepa va Afrosiyob",
    q: "Surxondaryo hududidagi bronza davriga oid Jarqo‘ton va Sopollitepa yodgorliklari O‘zbekiston tarixi uchun nimani isbotlaydi?",
    options: [
      "3500–4000 yil avval ilk shaharsozlik, sug‘orma dehqonchilik va hunar bo‘lganini",
      "O‘rta Osiyoda ilk shahar markazlari milodiy X asrdan keyingina shakllanganini",
      "Bronza davrida voha hududida o‘troq dehqon aholi hali tarkib topmaganini",
      "Kulolchilik charxi va mis quyish usullari XVIII asrga kelib tarqalganini",
    ],
    rationales: [
      "Sopollitepa va Jarqo‘tonda mudofaa devorlari, ibodatxona, kulolchilik ustaxonalari va bronza quyish izlari topilgan.",
      "Shaharsozlik ildizlari miloddan avvalgi II ming yillikning birinchi yarmiga borib taqaladi.",
      "Voha aholisi miloddan avvalgi ming yilliklardan buyon o‘troq hayot kechirgan.",
      "Baqtriya va Xorazmda kulolchilik charxi bronza davridayoq keng qo‘llangan.",
    ],
    explanation:
      "O‘zbekiston hududi jahonning eng qadimgi shaharsozlik va sug‘orma dehqonchilik markazlaridan biridir.",
  },
  {
    id: "extra-moral-10",
    cat: "moral",
    difficulty: "standard",
    principle: "Buyuk Ipak yo‘li · Tarixiy roli",
    q: "Samarqand, Buxoro va Toshkent (Shosh) shaharlari Buyuk Ipak yo‘li chorrahasida joylashgani mintaqa taraqqiyotiga qanday asosiy ta’sir ko‘rsatgan?",
    options: [
      "Sharq va G‘arb savdo, qog‘oz-matbaa, ilm-fan va madaniy almashinuviga",
      "Mintaqaning qo‘shni o‘lkalardan iqtisodiy jihatdan uzilib qolishiga",
      "Mahalliy hunarmandchilik va kulolchilik maktablari susayib ketishiga",
      "Shaharlarning tashqi savdo uchun yopiq harbiy qal’alarga aylanishiga",
    ],
    rationales: [
      "Ipak yo‘li tufayli Samarqand qog‘ozi, shisha, metallsozlik, astronomiya va turli tillardagi ilmiy asarlar jahon bo‘ylab tarqalgan.",
      "Aksincha, Movarounnahr ochiq tranzit va ilmiy muloqot chorrahasi bo‘lgan.",
      "Savdo talabi kulolchilik, shoyichilik, zargarlik va qurolsozlik hunarlarini yuksaltirgan.",
      "Karvonsaroylar va shahar bozorlari tinch savdo hamda xalqaro diplomatiya markazi edi.",
    ],
    explanation:
      "Bugungi O‘zbekistonning xalqaro transport-logistika tashabbuslari ham tarixiy Buyuk Ipak yo‘li an’anasining davomidir.",
  },
  {
    id: "extra-moral-11",
    cat: "moral",
    difficulty: "standard",
    principle: "Harbiy intizom va nizom · Boshqaruv asosi",
    q: "O‘zbekiston Respublikasi Qurolli Kuchlari umumharbiy nizomlari harbiy xizmatchilarning qaysi asosiy munosabatlarini tartibga soladi?",
    options: [
      "Ichki, qorovul, saf xizmati, harbiy intizom va mansabdor burchlarini",
      "Fuqarolik soliq hisobi, bojxona yig‘imlari va bank kreditlari tartibini",
      "Xalqaro sport musobaqalari, hakamlik va rekordlarni tasdiqlash tartibini",
      "Shaxsiy turar joy qurilishi va shaharsozlik rejalashtirish normalarini",
    ],
    rationales: [
      "To‘rtta asosiy umumharbiy nizom — Ichki xizmat, Intizom, Saf hamda Garnizon va qorovul xizmati nizomlari harbiy hayotni aniq belgilaydi.",
      "Soliq va bank munosabatlari Soliq va Fuqarolik kodekslari bilan tartibga solinadi.",
      "Sport musobaqalari tegishli sport federatsiyalari nizomlariga bo‘ysunadi.",
      "Shaharsozlik alohida kodeks asosida yuritiladi.",
    ],
    explanation:
      "Umumharbiy nizomlar bo‘linmaning jangovar tayyorgarligi, tartibi va xavfsizligini ta’minlovchi yagona harbiy qonundir.",
  },
  {
    id: "extra-moral-12",
    cat: "moral",
    difficulty: "standard",
    principle: "Buyruqni bajarish tartibi",
    q: "Harbiy nizomga ko‘ra, komandirning (boshliqning) buyrug‘i bo‘ysunuvchi tomonidan qanday tartibda bajarilishi lozim?",
    options: [
      "So‘zsiz, aniq va o‘z vaqtida; boshqa buyruq kelsa birinchi boshliqqa xabar beriladi",
      "Bo‘ysunuvchi buyruq maqsadini muhokama qilib, ma’qul ko‘rgan qisminigina bajaradi",
      "Og‘zaki buyruq yetarli emas, albatta muhrlangan yozma farmoyish kutib turiladi",
      "Buyruq yozma ariza bilan kelishilgach, bir hafta muddatda ijroga yo‘naltiriladi",
    ],
    rationales: [
      "Yakkaboshchilik (yagona qo‘mondonlik) tamoyiliga binoan qonuniy buyruq so‘zsiz va belgilangan muddatda bajariladi.",
      "Buyruqni muhokama qilish va ijro etishdan bosh tortish harbiy intizomni qo‘pol buzishdir (faqat jinoyatga undovchi g‘ayriqonuniy buyruq bundan mustasno).",
      "Jangovar va xizmat sharoitida og‘zaki va signal buyruqlar ham to‘liq yuridik kuchga ega.",
      "Tezkor jangovar boshqaruv bir haftalik kechikishni mutlaqo qabul qilmaydi.",
    ],
    explanation:
      "Buyruq — komandirning bo‘ysunuvchilarga qaratilgan va bajarilishi majburiy bo‘lgan rasmiy talabidir.",
  },
  {
    id: "extra-moral-13",
    cat: "moral",
    difficulty: "standard",
    principle: "Harbiy kiyim va tashqi ko‘rinish madaniyati",
    q: "Harbiy xizmatchi va kursantning harbiy kiyimni (formani) toza, ozoda va nizom talablariga muvofiq kiyishi nimani ifodalaydi?",
    options: [
      "Davlat ramziga va xizmat sha’niga hurmat hamda shaxsiy intizomni",
      "Parad, rasmiy marosim va tantanali kunlargagina xos bo‘lgan odatni",
      "Shaxsiy qulaylik uchun forma detallarini o‘zboshimcha almashtirishni",
      "Harbiy unvon belgilari o‘rnatilgan qat’iy reglamentga bog‘liq emasligini",
    ],
    rationales: [
      "Forma — harbiy xizmatchining davlat vakili ekanini ko‘rsatuvchi rasmiy belgi bo‘lib, uni buzib kiyish (aralash fuqarolik kiyimi bilan) taqiqlanadi.",
      "Kiyim kiyish qoidalari har kuni va har qanday xizmat joyida majburiydir.",
      "Formani fuqarolik kiyim buyumlari bilan aralashtirish nizomga ziddir.",
      "Shevron, pogon va kokardalar qat’iy tasdiqlangan o‘lcham va tartibda taqiladi.",
    ],
    explanation:
      "Tashqi ko‘rinishdagi tartib bo‘linmadagi ichki intizom darajasining ko‘zgusidir.",
  },
  {
    id: "extra-moral-14",
    cat: "moral",
    difficulty: "standard",
    principle: "Konstitutsiya · Davlat xavfsizligi va mudofaasi",
    q: "O‘zbekiston Respublikasi Konstitutsiyasiga ko‘ra, Qurolli Kuchlar Oliy Bosh Qo‘mondoni vakolatini kim amalga oshiradi?",
    options: [
      "O‘zbekiston Respublikasi Prezidenti.",
      "O‘zbekiston Respublikasi Mudofaa vaziri.",
      "Oliy Majlis Senati Raisi.",
      "Bosh vazir va Vazirlar Mahkamasi.",
    ],
    rationales: [
      "Konstitutsiyaga binoan O‘zbekiston Respublikasi Prezidenti Qurolli Kuchlarning Oliy Bosh Qo‘mondoni hisoblanadi va oliy qo‘mondonlik tarkibini tayinlaydi.",
      "Mudofaa vaziri bevosita vazirlik tizimini boshqaradi va Prezidentga bo‘ysunadi.",
      "Oliy Majlis qonunchilik va mudofaa byudjetini tasdiqlash vakolatiga ega.",
      "Vazirlar Mahkamasi mudofaa ehtiyojlarini moddiy-iqtisodiy ta’minlashni tashkil etadi.",
    ],
    explanation:
      "Oliy Bosh Qo‘mondonlik instituti davlat mudofaasining markazlashgan va barqaror boshqaruvini kafolatlaydi.",
  },
  {
    id: "extra-moral-15",
    cat: "moral",
    difficulty: "standard",
    principle: "Xalq va armiya birligi",
    q: "«Armiya va xalq — bir tanu bir jondir» tamoyili zamonaviy O‘zbekistonda amaliy jihatdan nimani anglatadi?",
    options: [
      "Xalq tinchligini himoyalash, vatanparvarlik tarbiyasi va ofatlarda yelkadoshlikni",
      "Harbiy qismlarning jamoatchilikdan yopilib, madaniy aloqadan chetda turishini",
      "Harbiy xizmatchilarning umumiy konstitutsiyaviy fuqarolik huquqlarini cheklashni",
      "Mudofaa vazifalarini muntazam armiyadan ko‘ngilli jamoat tuzilmasiga o‘tkazishni",
    ],
    rationales: [
      "Armiyaning ma’naviy kuchi xalq ishonchi va ko‘magidan oziqlanadi; harbiylar tabiiy ofatlarda (masalan, Sardoba voqealari) birinchilardan bo‘lib aholiga yordam ko‘rsatgan.",
      "Harbiy-vatanparvarlik tadbirlari, ochiq eshiklar kunlari maktablar bilan hamkorlikda o‘tkaziladi.",
      "Harbiy xizmatchilar konstitutsiyaviy fuqarolik huquqlariga (saylash, ta’lim, ijtimoiy himoya) ega.",
      "Mudofaa vazifasi kasbiy Qurolli Kuchlar tomonidan qonun asosida bajariladi.",
    ],
    explanation:
      "Xalqning armiyaga muhabbati va ishonchi har qanday mudofaa tizimini yengilmas kuchga aylantiradi.",
  },
  {
    id: "extra-moral-16",
    cat: "moral",
    difficulty: "advanced",
    principle: "Jangovar stress · Qo‘rquvni yengish psixologiyasi",
    q: "Birinchi marta xavfli topshiriqqa kirishayotgan yosh askarda yuzaga keladigan tabiiy hayajon va qo‘rquvni boshqarishda komandirning eng to‘g‘ri usuli qaysi?",
    options: [
      "Aniq qisqa buyruq berish, askarni harakatga jalb qilish va xotirjam namuna bo‘lish",
      "Safdoshlar oldida unga keskin dashnom berib, hayajonini ochiq tanqid ostiga olish",
      "Vaziyatdagi real xavflarni yashirib, xavfsizlik choralarini soddalashtirish",
      "Askarni bo‘lim safidan ajratib, tinchlanguncha alohida yolg‘iz qoldirib ketish",
    ],
    rationales: [
      "Maqsadli jismoniy va taktik harakat miyadagi vahima markazini tormozlab, nazorat hissini qaytaradi; komandir xotirjamligi jamoaga yuqadi.",
      "Kamsitish va mazax qilish askarda psixologik blokni kuchaytirib, jangovar qobiliyatni pasaytiradi.",
      "Haqiqatdan yiroq va’dalar ishonchni yo‘qotadi.",
      "Yolg‘iz qoldirish qo‘rquvni kuchaytiradi — safdoshlar yonida turish ruhiy tayanch beradi.",
    ],
    explanation:
      "Qo‘rquv tabiiy biologik reaksiya; jasorat esa qo‘rquv yo‘qligi emas, balki uni yengib vazifani bajarishdir.",
  },
  {
    id: "extra-moral-17",
    cat: "moral",
    difficulty: "advanced",
    principle: "Axborot urushi · Feyk va deepfake aniqlash",
    q: "Zamonaviy raqamli muhitda rasmiy shaxslarning soxta video yoki ovozli murojaati («deepfake») tarqalganda uni tekshirishning eng ishonchli usuli qaysi?",
    options: [
      "Rasmiy idora kanallarida tekshirish, tasvir artikulyatsiyasi va sanaga qarash",
      "Videodagi emotsional ohang ta’sirli chiqsa, darhol ishonchli fakt deb qabul qilish",
      "Izohlar bo‘limidagi noma’lum foydalanuvchilar fikriga tayanib xulosa chiqarish",
      "Videoni tekshirmasdan barcha guruhlarga tezkor «ogohlantirish» sifatida tarqatish",
    ],
    rationales: [
      "Ikki mustaqil rasmiy manba orqali tasdiqlanmagan shov-shuvli video yoki audio kontent hech qachon ishonchli fakt sifatida qabul qilinmaydi.",
      "Manipulyatorlar aynan kuchli qo‘rquv yoki g‘azab uyg‘otuvchi emotsiyalardan foydalanadi.",
      "Sharhlar botlar va yolg‘on akkauntlar tomonidan sun’iy ravishda to‘ldirilishi mumkin.",
      "Tekshirilmagan feykni «ogohlantirish» deb ulashish ham uning tarqalishini tezlashtiradi.",
    ],
    explanation:
      "Verifikatsiya madaniyati — har bir ziyoli va harbiy xizmatchi uchun majburiy ko‘nikma.",
  },
  {
    id: "extra-moral-18",
    cat: "moral",
    difficulty: "standard",
    principle: "Qoraxoniylar va Xorazmshohlar · Davlat boshqaruvi",
    q: "XI–XII asrlarda Markaziy Osiyoda shakllangan Qoraxoniylar va Xorazmshohlar davlatchiligi davri ilm-fan hamda adabiyotda qaysi nomlar bilan mashhur?",
    options: [
      "Mahmud Koshg‘ariy, Yusuf Xos Hojib va Shayx Najmiddin Kubro",
      "Amir Temur, Mirzo Ulug‘bek va musavvir Kamoliddin Behzod",
      "Abdulla Qodiriy, Abdulhamid Cho‘lpon va shoir Usmon Nosir",
      "Muhammad Shayboniyxon, Bobur va Abulg‘ozi Bahodirxon",
    ],
    rationales: [
      "XI–XIII asr boshlari birinchi Sharq Uyg‘onish davrining yuksak bosqichi bo‘lib, Koshg‘ariy va Xos Hojib turkiy ilm-adabiy meros asosini qo‘yganlar.",
      "Temur, Ulug‘bek va Behzod XIV–XV asrlar Temuriylar davriga mansub.",
      "Qodiriy, Cho‘lpon va Usmon Nosir XX asr adiblari hisoblanadi.",
      "Shayboniyxon va Abulg‘ozi XVI–XVII asrlarda yashagan.",
    ],
    explanation:
      "«Devonu lug‘otit turk» turkiy xalqlarning tili, geografiyasi va madaniyatiga oid ilk qomusiy asardir.",
  },
  {
    id: "extra-moral-19",
    cat: "moral",
    difficulty: "standard",
    principle: "Mahmud Koshg‘ariy · «Devonu lug‘otit turk»",
    q: "XI asr allomasi Mahmud Koshg‘ariy o‘zining mashhur «Devonu lug‘otit turk» asariga ilova qilgan doira shaklidagi Dunyo xaritasida qaysi hudud markaz qilib ko‘rsatilgan?",
    options: [
      "Markaziy Osiyo va Balasog‘un hududi",
      "G‘arbiy Yevropa va Britaniya orollari hududi",
      "Shimoliy va Janubiy Amerika qit’alari qirg‘og‘i",
      "Skandinaviya yarim oroli va Boltiqbo‘yi qismi",
    ],
    rationales: [
      "Koshg‘ariy xaritasida turkiy xalqlar yashagan Markaziy Osiyo — Balasog‘un va Tyanshan hududi dunyo xaritasining markazida tasvirlangan.",
      "Yevropaning g‘arbiy qismi xaritaning chekka qismida qayd etilgan.",
      "Amerika qit’asi XI asr xaritalarida hali ma’lum emas edi.",
      "Shimoliy Yevropa xaritaning chetki hududi sifatida ko‘rsatilgan.",
    ],
    explanation:
      "Mahmud Koshg‘ariy turkiy kartografiya va qiyosiy tilshunoslikning asoschilaridan biridir.",
  },
  {
    id: "extra-moral-20",
    cat: "moral",
    difficulty: "standard",
    principle: "Buxoro «Poyi Kalon» ansambli · Me’moriy meros",
    q: "XII asrda Arslonxon davrida pishiq g‘ishtdan bunyod etilgan va asrlar davomida shahar darvozalaridan karvonlarga mayoq vazifasini o‘tagan Buxoro obidasi qaysi?",
    options: [
      "Minorai Kalon (Buxoro).",
      "Oqsaroy darvozasi (Shahrisabz).",
      "Kaltaminor (Xiva).",
      "Ko‘kaldosh madrasasi (Toshkent).",
    ],
    rationales: [
      "1127-yilda usta Baqo qurgan Minorai Kalon zilzilalarga bardoshli bo‘lib, kechasi tepasida chiroq yoqilib karvonlarga yo‘l ko‘rsatgan.",
      "Oqsaroy Amir Temur tomonidan Shahrisabzda qurdirilgan.",
      "Kaltaminor XIX asrda Xivada Muhammad Aminxon davrida barpo etilgan.",
      "Ko‘kaldosh madrasasi XVI asrda Toshkentda qurilgan.",
    ],
    explanation:
      "Minorai Kalon o‘rta asr Markaziy Osiyo muhandisligi va seysmik barqarorlik san’atining noyob namunasidir.",
  },
  {
    id: "extra-moral-21",
    cat: "moral",
    difficulty: "standard",
    principle: "Ahmad Yugnakiy · «Hibat ul-haqoyiq»",
    q: "XII asrda yaratilgan Adib Ahmad Yugnakiyning «Hibat ul-haqoyiq» (Haqiqatlar tuhfasi) dostonining markaziy g‘oyasi nimadan iborat?",
    options: [
      "Bilim ustunligi, tilni tiyish odobi, saxovat, kamtarlik va adolat",
      "Janglarda raqib qal’alarini zabt etib boylik to‘plash qoidalari",
      "Karvon savdosi bojlari hamda dengiz savdosi soliqlarini undirish",
      "Mustahkam qal’a devorlarini pishiq toshdan qurish muhandisligi",
    ],
    rationales: [
      "«Bilimlik bilan bilimsiz teng emas, bilim yo‘l ko‘rsatuvchi mash’aldir» degan fikr asarning asosiy mazmunini tashkil etadi.",
      "Doston gumanistik axloq va ma’rifatga chaqiradi.",
      "Asar iqtisodiy soliq qo‘llanmasi emas, axloqiy-falsafiy didaktik asardir.",
      "Yugnakiy aynan ma’naviy kamolot va so‘z odobini kuylagan.",
    ],
    explanation:
      "«Bilim bilan saodat yo‘li ochiladi» hikmati o‘zbek pedagogik tafakkurining tayanchlaridandir.",
  },
  {
    id: "extra-moral-22",
    cat: "moral",
    difficulty: "standard",
    principle: "Jaloliddin Manguberdi · Hind daryosi jangi",
    q: "1221-yilda Sind (Hind) daryosi bo‘yida son jihatdan bir necha barobar ustun Chingizxon qo‘shiniga qarshi tengsiz jangda Jaloliddin Manguberdi ko‘rsatgan jasorat qanday yakunlangan?",
    options: [
      "Oxirigacha kurashib, ot bilan qoyadan daryoga sakrab narigi qirg‘oqqa suzib o‘tgan",
      "Dushman qarorgohiga elchilar yuborib, o‘zaro tinchlik sulh bitimini imzolagan",
      "Tunda asosiy qo‘shinini qoldirib, yashirin tog‘ yo‘llari bilan Samarqandga qaytgan",
      "Qirg‘oqdagi qal’a devorlari ortida uch yil qamalda o‘tirib keyin taslim bo‘lgan",
    ],
    rationales: [
      "Sarkardaning bu jasoratidan hatto Chingizxonning o‘zi ham hayratlanib, o‘g‘illariga «Otaga shunday o‘g‘il kerak!» deya tan bergan.",
      "Jaloliddin hech qachon mo‘g‘ullar oldida tiz cho‘kmagan.",
      "U qolgan jangchilari bilan Hindistonda kurashni davom ettirib, qo‘shin to‘plagan.",
      "Sind bo‘yidagi jang ochiq daryo qirg‘og‘ida kechgan.",
    ],
    explanation:
      "Jaloliddin Manguberdi ordeni bugun O‘zbekistonning eng yuksak harbiy mukofotlaridan biridir.",
  },
  {
    id: "extra-moral-23",
    cat: "moral",
    difficulty: "standard",
    principle: "«Temur tuzuklari» · Askarga g‘amxo‘rlik",
    q: "Amir Temur «Temur tuzuklari»da jangda yaralangan yoki xizmatda o‘zini ko‘rsatgan sipohiy (askar)ga nisbatan qo‘mondonning qanday burchini belgilagan?",
    options: [
      "Unvon-maoshini oshirish, davolash va halok bo‘lsa oilasini himoyaga olish",
      "Jarohat olgan askarlarni safdan chiqarib, xizmat ta’minotidan ozod qilish",
      "Asosiy mukofot va unvonlarni yuqori nasabli amirlar toifasigagina berish",
      "Maosh va mukofotlarni yurish yakunlangandan bir necha oy o‘tgach ko‘rib chiqish",
    ],
    rationales: [
      "Sohibqiron jangchining ruhiyati uning oilasi tinchligi va adolatli taqdirlanishiga bog‘liq ekanini yaxshi bilgan.",
      "Tuzuklarda aksincha, mard sipohiylarni e’zozlash qat’iy belgilangan.",
      "Temur armiyasida oddiy askar ham jasorati tufayli o‘nboshi, yuzboshi va amirlik darajasiga ko‘tarila olgan.",
      "Maosh va ulufa o‘z vaqtida berilishi qonun qilib qo‘yilgan.",
    ],
    explanation:
      "Harbiy xizmatchilarning ijtimoiy himoyasi jangovar ruh va sadoqatning barqaror garovidir.",
  },
  {
    id: "extra-moral-24",
    cat: "moral",
    difficulty: "standard",
    principle: "Tinchliksevarlik va qo‘shnichilik · Markaziy Osiyo",
    q: "Zamonaviy O‘zbekiston tashqi siyosatida Markaziy Osiyo mintaqasiga nisbatan ustuvor yo‘nalish sifatida qanday tamoyil belgilangan?",
    options: [
      "Yaxshi qo‘shnichilik, o‘zaro ishonch va mintaqaviy masalalarni muloqotda hal etish",
      "Chegara o‘tkazish punktlarini yopib, iqtisodiy jihatdan yopiq siyosat olib borish",
      "Mintaqaviy savdo, temir yo‘l va transport yo‘laklari hamkorligidan voz kechish",
      "Qo‘shni davlatlar bilan rasmiy diplomatik va madaniy aloqalarni cheklash",
    ],
    rationales: [
      "Mintaqadagi tinchlik va o‘zaro bog‘liqlik Markaziy Osiyoni xavfsiz, barqaror va iqtisodiy jihatdan jozibador makonga aylantirmoqda.",
      "So‘nggi yillarda chegaralarning ochilishi, viza va savdo to‘siqlarining olib tashlanishi ustuvor bo‘ldi.",
      "Transmintaqaviy temir yo‘l va energetika loyihalari faol rivojlantirilmoqda.",
      "Strategik sheriklik barcha qo‘shni respublikalar bilan yuqori bosqichga chiqdi.",
    ],
    explanation:
      "Barqaror va ahil qo‘shnichilik — mamlakat mudofaasiz ham tinchlikni mustahkamlashning diplomatik qalqonidir.",
  },
  {
    id: "extra-moral-25",
    cat: "moral",
    difficulty: "standard",
    principle: "Vatanparvarlik tarbiyasi · «Jasorat maktabi»",
    q: "Yoshlarni vatanparvarlik ruhida tarbiyalashda tarixiy xotira va zamonaviy kasbiy bilim qanday bog‘liq?",
    options: [
      "Ajdodlar jasoratidan ruhlanib, zamonaviy ilm va muhandislik bilan hissa qo‘shishda",
      "Tarixiy xotirani o‘rganish zamonaviy texnologiyalarni egallash o‘rnini bosishida",
      "Vatanparvarlik ko‘proq bayram va tantanali marosimlarda she’r o‘qish bilan cheklanishida",
      "Kasbiy malaka va intizomning mamlakat mudofaa qudratiga bevosita ta’siri yo‘qligida",
    ],
    rationales: [
      "Haqiqiy vatanparvarlik hissiyot bilan cheklanmaydi, u o‘z kasbini mukammal egallash va halol xizmatda namoyon bo‘ladi.",
      "Tarixdan ilhom olib, zamonaviy ilm-fan bilan qurollanish zarur.",
      "Amaliy ish, intizom va bilim vatanparvarlikning haqiqiy o‘lchovidir.",
      "Har bir sohada (tibbiyot, muhandislik, harbiy xizmat, IT) sifatli mehnat davlatni kuchaytiradi.",
    ],
    explanation:
      "«Vatanimga nima foyda keltira olaman?» degan amaliy savol yetuk shaxs mezonidir.",
  },
  {
    id: "extra-moral-26",
    cat: "moral",
    difficulty: "standard",
    principle: "Ibrohim Mo‘minov · Ilm-fan fidoyisi",
    q: "XX asr o‘zbek falsafa va fan tarixshunosligi maktabi asoschilaridan biri, Amir Temur va allomalar merosini qiyin davrlarda ilmiy asoslab himoya qilgan akademik kim?",
    options: [
      "Akademik Ibrohim Mo‘minov.",
      "Akademik Toshmuhammad Qori-Niyoziy.",
      "Akademik Habib Abdullayev.",
      "Akademik Obid Sodiqov.",
    ],
    rationales: [
      "Ibrohim Mo‘minov 1968-yilda «Amir Temurning O‘rta Osiyo tarixida tutgan o‘rni va roli» asarini nashr ettirib, tarixiy haqiqatni jasorat bilan tiklagan.",
      "Toshmuhammad Qori-Niyoziy matematika va Ulug‘bek rasadxonasi tarixchisi, O‘zbekiston Fanlar akademiyasining ilk prezidenti edi.",
      "Habib Abdullayev mashhur geolog olim va akademiya prezidenti bo‘lgan.",
      "Obid Sodiqov bioorganik kimyo maktabi asoschisi sanaladi.",
    ],
    explanation:
      "Ilmiy haqiqatni himoya qilish ma’naviy jasorat va milliy o‘zlikka sadoqat namunasi sanaladi.",
  },
  {
    id: "extra-moral-27",
    cat: "moral",
    difficulty: "standard",
    principle: "Ikkinchi jahon urushi · Shomahmudovlar oilasi",
    q: "Toshkentlik temirchi Shoahmad Shomahmudov va Bahri Akramova oilasining Ikkinchi jahon urushi yillaridagi jasorati nimada?",
    options: [
      "Turli millatli 15 nafar yetim bolani asrab olib voyaga yetkazganliklarida",
      "Toshkentda front ehtiyoji uchun birinchi yirik temirchilik zavodi qurganliklarida",
      "Samarqand va Buxoroda qadimiy me’moriy obidalarni ta’mirlab saqlaganliklarida",
      "Urushdan keyingi yillarda qardosh mamlakatlarda elchixona ishini ochganliklarida",
    ],
    rationales: [
      "Shomahmudovlar oilasi o‘zbek xalqining urush yillaridagi ulkan bag‘rikengligi va insonparvarligi timsoliga aylangan.",
      "Bu oila aynan frontorti yetim bolalarga ota-onalik mehri ko‘rsatgani bilan mashhur.",
      "Shomahmudovlar nomi Toshkentdagi Xalqlar do‘stligi maydonidagi haykalda abadiylashtirilgan.",
      "Ular oddiy mehnatkash oila bo‘lib, o‘z uylarida insoniylik maktabi yaratganlar.",
    ],
    explanation:
      "Og‘ir damda boshqaning dardiga sherik bo‘lish o‘zbek xalqining qoniga singgan oliy qadriyatdir.",
  },
  {
    id: "extra-moral-28",
    cat: "moral",
    difficulty: "standard",
    principle: "Mamasharif va Zulfiya · Sabr va sadoqat",
    q: "O‘zbekiston xalq shoirasi Zulfiya Isroilovaning ijodiy va hayotiy yo‘li yoshlarga qaysi ma’naviy fazilatni o‘rgatadi?",
    options: [
      "Og‘ir sinovlarda sinmaslik, vafo-sadoqat, matonat va bunyodkorlikni",
      "Qiyinchilikka duch kelganda ijodiy izlanish va mehnatdan chekinishni",
      "O‘tmish hasratiga berilib, kelajak maqsad va umidlaridan uzoqlashishni",
      "Jamoatchilik hayoti va yosh ijodkorlar tarbiyasidan chetda turishni",
    ],
    rationales: [
      "Hamid Olimjon vafotidan keyin ham Zulfiyaxonim sabr, sadoqat va ijodiy qudrat ramzi sifatida milliy adabiyotimizni boyitgan.",
      "U aksincha, hayotsevarlik va matonat bilan ijod qilgan.",
      "Zulfiya she’riyati bahor, tong, do‘stlik va umid nurlari bilan sug‘orilgan.",
      "Bugun qizlar uchun ta’sis etilgan Zulfiya nomidagi Davlat mukofoti uning merosi davomidir.",
    ],
    explanation:
      "Qalb matonati va sadoqat insonni har qanday sinovdan yuksaklikka olib chiqadi.",
  },
  {
    id: "extra-moral-29",
    cat: "moral",
    difficulty: "standard",
    principle: "Harbiy va davlat xizmatida korrupsiyaga murosasizlik",
    q: "Xizmat vazifasini bajarishda «manfaatlar to‘qnashuvi» va korrupsion taklifga duch kelgan xizmatchi qanday yo‘l tutishi shart?",
    options: [
      "Taklifni rad etib, rahbariyatga yozma xabar berish va qonuniy qaror chiqarish",
      "Hech kimga bildirmasdan yaqin qarindosh foydasiga rasmiy qaror chiqarish",
      "Moddiy minnatdorchilikni qabul qilib, «an’anaviy hurmat» deb rasmiylashtirish",
      "Yuqori organlardan maxsus xizmat tekshiruvi kelmaguncha sukut saqlab turish",
    ],
    rationales: [
      "«Manfaatlar to‘qnashuvi to‘g‘risida»gi va «Korrupsiyaga qarshi kurashish to‘g‘risida»gi qonunlar shaffoflik va xolislikni talab etadi.",
      "Tanish-bilishchilik davlat nufuzi va jangovar tayyorgarlikka putur yetkazadi.",
      "Xizmat mavqeyidan foydalanib har qanday sovg‘a yoki imtiyoz olish korrupsiya sanaladi.",
      "O‘z vaqtida ma’lum qilish xizmatchini huquqiy va axloqiy xatardan saqlaydi.",
    ],
    explanation:
      "Halollik va poklik — davlat boshqaruvi hamda Qurolli Kuchlar obro‘sining eng mustahkam tayanchidir.",
  },
  {
    id: "extra-moral-30",
    cat: "moral",
    difficulty: "standard",
    principle: "O‘zbekistonda Konstitutsiyaviy islohot · Ijtimoiy davlat",
    q: "Konstitutsiyaning 1-moddasida O‘zbekistonning «ijtimoiy davlat» deb e’lon qilinishi fuqarolar oldida qanday kafolatni kuchaytirdi?",
    options: [
      "Munosib turmush, sifatli ta’lim, tibbiy yordam va ijtimoiy himoyani",
      "Iqtisodiyotda barcha xususiy mulk shakllarini bosqichma-bosqich tugatishni",
      "Aholining barcha toifalarini davlat soliq to‘lash majburiyatidan ozod etishni",
      "Umumiy o‘rta va o‘rta-maxsus ta’lim muassasalarini to‘liq pullik qilishni",
    ],
    rationales: [
      "Ijtimoiy davlat inson kapitaliga (maktab, sog‘liqni saqlash, ehtiyojmandlarni qo‘llab-quvvatlash) ustuvor sarmoya kiritadi.",
      "Konstitutsiya xususiy mulk daxlsizligini va bozor iqtisodiyotini kafolatlaydi.",
      "Soliqlar ijtimoiy dasturlarni moliyalashtirish manbaidir.",
      "Davlat bepul umumiy o‘rta ta’limni kafolatlaydi.",
    ],
    explanation:
      "Ijtimoiy adolat va kuchli ta’lim tizimi jamiyat barqarorligini ta’minlaydi.",
  },
  {
    id: "extra-moral-31",
    cat: "moral",
    difficulty: "standard",
    principle: "Harbiy psixologiya · Jamoada adaptatsiya",
    q: "Yangi harbiy qism yoki o‘quv guruhiga kelgan yosh kursantning jamoaga tez va sog‘lom moslashishi (adaptatsiyasi) uchun nima eng muhim?",
    options: [
      "Tartib-qoidani tez o‘zlashtirish, samimiy muloqot va o‘zaro hurmat",
      "Safdoshlardan uzilib, topshiriqni ko‘pincha yakka holda bajarish",
      "O‘zini boshqalardan ustun qo‘yib, kibr va masofa bilan muomala qilish",
      "Rasmiy ichki nizomni chetlab, norasmiy guruh qoidalariga ergashish",
    ],
    rationales: [
      "Tartibni bilish, ochiqlik va o‘zaro yordam adaptatsiya davridagi psixologik zo‘riqishni keskin kamaytiradi.",
      "Yakkalanish ishonchsizlik va stressni oshiradi.",
      "Kibr jamoa tomonidan qabul qilinmaydi.",
      "Harbiy va akademik muhitda faqat rasmiy qonuniy tartib amal qiladi.",
    ],
    explanation:
      "Sog‘lom moslashuv jamoada o‘zaro ishonch va tezkor kasbiy o‘sishni ta’minlaydi.",
  },
  {
    id: "extra-moral-32",
    cat: "moral",
    difficulty: "standard",
    principle: "Nutq madaniyati · Harbiy va ilmiy nutq",
    q: "Jangovar vaziyatda yoki xizmat topshirig‘ida komandir va mutaxassis nutqining asosiy talablari qaysilar?",
    options: [
      "Qisqalik, aniqlik, bir ma’nolilik, baland va vazmin ohang hamda atamalarning to‘g‘ri qo‘llanilishi.",
      "Uzoq badiiy kirish so‘zlari va ko‘p ma’noli majoziy iboralar ishlatish.",
      "Shoshilinch va tushunarsiz qisqartmalardan o‘zboshimchalik bilan foydalanish.",
      "His-hayajon bilan baland qichqirib, asosiy ma’lumotni o‘tkazib yuborish.",
    ],
    rationales: [
      "Radioefir va jang maydonida har bir soniya qimmat — buyruq va ma’ruza bir xil tushunilishi shart.",
      "Ko‘p ma’noli iboralar buyruqning noto‘g‘ri bajarilishiga olib keladi.",
      "Faqat standart tasdiqlangan shartli signallar va qisqartmalar ishlatiladi.",
      "Sovuqqon va tiniq talaffuz xabar ishonchliligini ta’minlaydi.",
    ],
    explanation:
      "Aniq va lo‘nda nutq — tezkor boshqaruv hamda xavfsizlikning muhim qurolidir.",
  },
  {
    id: "extra-moral-33",
    cat: "moral",
    difficulty: "advanced",
    principle: "Etika · Akademik va ilmiy halollik",
    q: "Ilmiy tadqiqot yoki imtihon topshirishda «akademik halollik» tamoyili qaysi harakatlarni qat’iyan rad etadi?",
    options: [
      "Plagiat, manbasiz iqtibos, shpargalka va natijani soxtalashni",
      "Kutubxona manbalari va ilmiy jurnallardan aniq havola bilan iqtibos keltirishni",
      "Ilmiy rahbar va ustoz ko‘magida murakkab nazariy masalalarni muhokama qilishni",
      "Tajribadan olingan o‘lchov natijalarini laboratoriya daftarida qayta tekshirishni",
    ],
    rationales: [
      "Soxta baho olgan mutaxassis kelajakda amaliy hayotda jiddiy va xavfli xatolarga yo‘l qo‘yishi mumkin.",
      "To‘g‘ri iqtibos va havola berish akademik halollikning asosiy qoidasidir.",
      "Ilmiy maslahat olish tadqiqot sifatini oshiradi.",
      "Natijalarni qayta tekshirish ilmiy vijdonning talabidir.",
    ],
    explanation:
      "Halol olingan bilim mutaxassisga haqiqiy ishonch va kasbiy barqarorlik beradi.",
  },
  {
    id: "extra-moral-34",
    cat: "moral",
    difficulty: "standard",
    principle: "O‘zbekiston Respublikasi Qizil yarim oy va qutqaruv madaniyati",
    q: "Favqulodda vaziyatlar (zilzila, suv toshqini, yong‘in) chog‘ida fuqaroning eng birinchi va oqilona vazifasi nima?",
    options: [
      "Vahimasiz xavfsizlikni saqlash, 101/103/112 ga aniq xabar berish va qoidaga bo‘ysunish",
      "Hodisa joyiga tomosha uchun yaqinlashib, qutqaruv texnikasi kirish yo‘lini to‘sish",
      "Tasdiqlanmagan xabar va suratlarni zudlik bilan ijtimoiy tarmoqlarga joylashtirish",
      "Shikastlangan xavfli binoga mutaxassis ruxsatisiz darhol qaytib kirib borish",
    ],
    rationales: [
      "Tartibli harakat va qutqaruvchilarga yo‘l ochib berish ko‘plab insonlar hayotini saqlab qoladi.",
      "Tomoshabinlar to‘planishi tez yordam va o‘t o‘chiruvchilar ishini sekinlashtiradi.",
      "Vahima keltiruvchi mish-mishlar qutqaruv operatsiyasiga xalaqit beradi.",
      "Shikastlangan binoga mutaxassis ruxsatisiz kirish hayot uchun xavflidir.",
    ],
    explanation:
      "Favqulodda vaziyatda sovuqqonlik va qoidaga bo‘ysunish eng katta najot chorasidir.",
  },
  {
    id: "extra-moral-35",
    cat: "moral",
    difficulty: "standard",
    principle: "Milliy qadriyatlar · Mehmondo‘stlik va oqibat",
    q: "O‘zbek xalqining «Oqibat» va «Mahalla hamjihatligi» an’anasi zamonaviy jamiyatda qanday ijtimoiy vazifani bajaradi?",
    options: [
      "Keksa va ehtiyojmandlarga ko‘maklashish, yoshlarni mehr-oqibatda tarbiyalash",
      "Marosim va oilaviy tadbirlarni dabdabali tarzda o‘tkazishni rag‘batlantirish",
      "Mahalla aholisining huquqiy savodxonligi va erkin muloqotini cheklab qo‘yish",
      "Shahar va qishloq aholisi o‘rtasidagi madaniy-iqtisodiy aloqalarni uzish",
    ],
    rationales: [
      "Mahalla instituti ijtimoiy birdamlik, hasharchilik va ma’naviy tarbiyaning noyob milliy tizimidir.",
      "Dabdababozlik va isrofgarchilik ma’naviy qadriyatlarimizga yot illatdir.",
      "Mahalla fuqarolarning o‘zini o‘zi boshqarish maktabidir.",
      "Hamjihatlik barcha hududlarni yagona qadriyat atrofida birlashtiradi.",
    ],
    explanation:
      "Mehr-oqibat bor joyda ijtimoiy osoyishtalik va o‘zaro ishonch mustahkam bo‘ladi.",
  },
  {
    id: "extra-moral-36",
    cat: "moral",
    difficulty: "standard",
    principle: "Kibermadaniyat · Shaxsiy ma’lumotlar gigiyenasi",
    q: "Zamonaviy harbiy va fuqaro uchun bank kartasi PIN-kodi, SMS tasdiqlash kodi va elektron kalitlarni himoyalash nima sababdan ma’naviy-huquqiy hushyorlik talabi sanaladi?",
    options: [
      "Kiberfiribgarlik ko‘pincha odamning shoshqaloqligi va ishonuvchanligidan foydalanadi",
      "Axborot xavfsizligi asosan bank va IT dasturchilar zimmasidagi texnik masala",
      "Tasdiqlash kodini telefon orqali o‘zini «operator» degan shaxsga aytish xavfsiz",
      "Oddiy smartfon foydalanuvchisi ma’lumotlari hujumchilar uchun qiziqish uyg‘otmaydi",
    ],
    rationales: [
      "Rasmiy bank yoki davlat idorasi xodimi hech qachon SMS-kod yoki parol so‘ramaydi; bir soniyalik hushyorlik katta zararni oldini oladi.",
      "Texnik himoyaning eng zaif bo‘g‘ini odatda inson omilidir.",
      "SMS-kod shaxsiy imzo bilan barobar maxfiy kalitdir.",
      "Har bir smartfon foydalanuvchisi kiberxavfsizlik qoidalarini bilishi zarur.",
    ],
    explanation:
      "Raqamli hushyorlik — o‘zingiz va yaqinlaringiz xavfsizligining kundalik kafolatidir.",
  },
  {
    id: "extra-moral-37",
    cat: "moral",
    difficulty: "standard",
    principle: "Harbiy tarix · Qizilqum va Amudaryo chegarachilari",
    q: "Davlat chegaralarini qo‘riqlashda xizmat qiluvchi harbiy xizmatchi uchun «hushyorlik» tushunchasi qaysi amaliy talabni anglatadi?",
    options: [
      "Tinch ko‘ringan vaqtlarda ham kuzatish va tartibni bir soniya susaytirmaslik",
      "Asosan trevoga yoki ogohlantirish signali yangragandagina atrofni kuzatish",
      "Postda turganda uzoq shaxsiy telefon suhbatlari va yozishmalar olib borish",
      "O‘z kuzatish zonasini tekshirmasdan qo‘shni post tomonga tez o‘tib ketish",
    ],
    rationales: [
      "Qonunbuzar odatda eng tinch va e’tibor susaygan lahzani kutadi — doimiy hushyorlik xizmatning asosiy shartidir.",
      "Signal berilgunga qadar hushyor turish tahdidni o‘z vaqtida aniqlash imkonini beradi.",
      "Postda va naryadda shaxsiy telefon va chalg‘ituvchi vositalar qat’iyan taqiqlanadi.",
      "Postni almashtirilgunga qadar tark etish og‘ir harbiy qoidabuzarlikdir.",
    ],
    explanation:
      "Vatan sarhadlaridagi tinchlik posbonlarning kecha-kunduz hushyor xizmatiga tayanadi.",
  },
  {
    id: "extra-moral-38",
    cat: "moral",
    difficulty: "standard",
    principle: "Vatanparvar adabiyot · Hamid Olimjon va G‘afur G‘ulom",
    q: "Ikkinchi jahon urushi yillarida G‘afur G‘ulomning «Sen yetim emassan» va Hamid Olimjonning «Qo‘lingga qurol ol!» asarlari qanday tarixiy vazifani bajargan?",
    options: [
      "Xalq ruhiyatini ko‘tarib, g‘alabaga ishonch va frontorti birdamligini mustahkamlagan",
      "Jang va urush davrida shaxsiy loqaydlik hamda chekinish kayfiyatini targ‘ib etgan",
      "Urush tugagandan ancha keyin arxiv hujjatlari asosida yozilgan ilmiy tadqiqotdir",
      "Og‘ir sinov yillarida badiiy adabiyot jamiyat ruhiyatiga ta’sir etmasligini ko‘rsatgan",
    ],
    rationales: [
      "O‘zbek shoirlarining otashin so‘zlari ham frontda, ham frontortida ruhiy madad va insonparvarlik bayrog‘i bo‘lib xizmat qilgan.",
      "Ular xalqni matonat, mehr va g‘alaba yo‘lida birlashishga chorlaganlar.",
      "Asarlar bevosita urushning eng og‘ir 1941–1942-yillarida yaratilgan.",
      "So‘z qudrati eng og‘ir kunlarda insonlarga kuch bergan.",
    ],
    explanation:
      "Adabiyot va san’at xalqning ma’naviy ruhini eng qiyin sinovlarda ham asrab qoluvchi kuchdir.",
  },
  {
    id: "extra-moral-39",
    cat: "moral",
    difficulty: "standard",
    principle: "Jismoniy va ma’naviy chiniqish",
    q: "«Sog‘ tanda — sog‘lom aql» hikmati harbiy xizmatchi va talabaning kundalik hayotida qanday muvozanatni talab qiladi?",
    options: [
      "Muntazam jismoniy mashq bilan aqliy mutolaa, ma’naviyat va dam olishni uyg‘unlash",
      "Asosiy vaqtni jismoniy mashqlarga qaratib, nazariy fanlarni keyinga qoldirish",
      "Kun davomida jismoniy harakatsiz ekran qarshisida nazariy ish bilan band bo‘lish",
      "Tungi uyquni 3–4 soatgacha qisqartirish hisobiga qo‘shimcha mashg‘ulot bajarish",
    ],
    rationales: [
      "Jismoniy bardoshlilik, intellektual tezlik va ruhiy xotirjamlik bir-birini o‘zaro kuchaytiradi.",
      "Zamonaviy jang va fan faqat kuch bilan emas, aql va texnologik savodxonlik bilan yutiladi.",
      "Harakatsizlik yurak-qon tomir va diqqat pasayishiga olib keladi.",
      "Me’yoridagi uyqu xotira mustahkamlanishi va tiklanish uchun shartdir.",
    ],
    explanation:
      "Jismoniy quvvat va yuksak aql-zakovat birgalikda komil mutaxassisni yaratadi.",
  },
  {
    id: "extra-moral-40",
    cat: "moral",
    difficulty: "standard",
    principle: "Jamoada tanqid va o‘z-o‘zini tahlil",
    q: "O‘quv mashg‘uloti yoki topshiriq yakunida «xolis tahlil» (After Action Review / Razbor) o‘tkazishdan asosiy maqsad nima?",
    options: [
      "Aybdorni kamsitmay, xato sababini aniqlab kelgusida takrorlamaslikni ta’minlash",
      "Jamoa oldida kimnidir obro‘sizlantirib, intizomiy jazo ro‘yxatini kengaytirish",
      "Erishilgan yutuqlarnigina sanab, xato va kamchiliklarni muhokamadan chetda tutish",
      "Rasmiy hisobot qog‘ozini tezroq yopib, amaliy tahlilsiz mashg‘ulotni tugatish",
    ],
    rationales: [
      "Konstruktiv tahlil «Nima rejalashtirilgan edi? Aslida nima bo‘ldi? Qanday yaxshilash mumkin?» degan uch savolga halol javob beradi.",
      "Haqorat jamoani himoyalanish va xatolarni yashirishga majbur qiladi.",
      "Xatolarni ko‘rmaslik kelgusida yanada og‘ir yo‘qotishlarga olib keladi.",
      "Haqiqiy o‘sish har bir mashqdan aniq xulosa chiqarish bilan boshlanadi.",
    ],
    explanation:
      "Xolis tahlil — jamoa mahoratini uzluksiz oshiruvchi eng samarali usuldir.",
  },
  {
    id: "extra-moral-41",
    cat: "moral",
    difficulty: "standard",
    principle: "Xoja Ahror Valiy · El osoyishtaligi",
    q: "XV asr Movarounnahr tarixida «Xalq osoyishtaligi va sulh» g‘oyasi bilan mashhur bo‘lgan yirik ma’naviy arbob kim?",
    options: [
      "Xoja Ubaydulloh Ahror",
      "Xoja Ahmad Yassaviy",
      "Shayx Sulaymon Boqirg‘oniy",
      "Pahlavon Mahmud",
    ],
    rationales: [
      "Xoja Ahror Valiy Temuriy shahzodalar o‘rtasidagi o‘zaro nizolarni tinch sulh bilan to‘xtatish va mehnatkash xalq soliq yukini yengillashtirishda katta rol o‘ynagan.",
      "Ahmad Yassaviy XII asrda Turkistonda yashagan.",
      "Sulaymon Boqirg‘oniy XII asr turkiy tasavvuf shoiri edi.",
      "Pahlavon Mahmud XIII–XIV asrlarda Xivada yashagan pahlavon va shoir edi.",
    ],
    explanation:
      "Ichki nizolarni bartaraf etib, yurt tinchligini saqlash eng oliy ma’naviy burch sifatida qadrlangan.",
  },
  {
    id: "extra-moral-42",
    cat: "moral",
    difficulty: "standard",
    principle: "Pahlavon Mahmud · Mardlik va halollik",
    q: "Xorazm tarixida pahlavonlik, po‘stindo‘zlik va ruboiygo‘y shoirlikni birlashtirgan «Piriyor Valiy» — Pahlavon Mahmudning mardlik falsafasi nimaga asoslangan?",
    options: [
      "Kuchsizni himoyalash, halol mehnat qilish va raqib sha’nini hurmatlashga",
      "Kuch ustunligidan foydalanib boshqalar mulki va haqini tortib olishga",
      "Oddiy hunar va mehnatdan uyalib, saroy sovg‘a-ehsonlariga qaram bo‘lishga",
      "Bellashuvda mag‘lub bo‘lgan raqibni omma oldida kamsitib obro‘ orttirishga",
    ],
    rationales: [
      "«G‘olib bo‘lsang ham, kek saqlama; zaiflarga yordam ber» ruhiyati o‘zbek javonmardlik (fidoiylik va mardlik) maktabining asosidir.",
      "Haqiqiy pahlavonlik adolat va himoya bilan belgilanadi.",
      "Pahlavon Mahmud umri davomida o‘z mehnati bilan po‘stindo‘zlik qilgan.",
      "Sport va harbiy etika raqibga ham munosib muomala qilishni talab etadi.",
    ],
    explanation:
      "Javonmardlik — kuchning halollik va olijanoblikka xizmat qilishidir.",
  },
  {
    id: "extra-moral-43",
    cat: "moral",
    difficulty: "standard",
    principle: "Tinchliksevarlik va oilaviy mas’uliyat",
    q: "Xizmat va o‘qish jarayonida yosh mutaxassisning shaxsiy moliyaviy savodxonligi va tejamkorligi nima uchun muhim sanaladi?",
    options: [
      "Qarzga va qaramlikka tushmaslik, xizmat vazifasiga xotirjam diqqat qaratish uchun",
      "Moliyaviy reja va tejamkorlik asosan nafaqa yoshidagi kishilargagina kerak bo‘lgani uchun",
      "Shaxsiy byudjet yuritish kasbiy ijodkorlik hamda tashabbusni bo‘g‘ib qo‘ygani uchun",
      "Shaxsiy qarzdorlik xizmat intizomi va qarorlarga sezilarli ta’sir ko‘rsatmagani uchun",
    ],
    rationales: [
      "Byudjetni rejalashtirish, qimor va shubhali moliyaviy tuzoqlardan saqlanish xodimning halolligi va ruhiy xotirjamligini himoya qiladi.",
      "Yoshlikdan moliyaviy intizomni shakllantirish butun hayot barqarorligini beradi.",
      "Tartibli moliya aksincha, ta’lim va oila uchun imkoniyat yaratadi.",
      "Og‘ir qarzdorlik stress va xizmatda noto‘g‘ri qarorlarga sabab bo‘lishi mumkin.",
    ],
    explanation:
      "Tejamkorlik va halol daromad shaxsiy mustaqillikning tayanchidir.",
  },
  {
    id: "extra-moral-44",
    cat: "moral",
    difficulty: "standard",
    principle: "Ilmiy jamoa · Muvaffaqiyat psixologiyasi",
    q: "Musobaqa, o‘quv mashg‘uloti yoki loyihada yuqori natija qayd etilgandan keyin «kibr va xotirjamlikka berilish» qanday xavf tug‘diradi?",
    options: [
      "Izlanish to‘xtab, hushyorlik pasayadi va keyingi sinovda xatolarga yo‘l qo‘yiladi",
      "Birinchi muvaffaqiyatdan so‘ng mashqni to‘xtatish kasbiy mahoratni o‘zicha saqlaydi",
      "Kibr va o‘ziga haddan ortiq bino qo‘yish jamoa ichidagi hamkorlikni kuchaytiradi",
      "Kamtarlik va ehtiyotkorlik yosh mutaxassisning jamoa oldidagi obro‘sini tushiradi",
    ],
    rationales: [
      "Eng kuchli sportchilar va mutaxassislar g‘alabadan keyin ham tahlilni davom ettirib, zaif nuqtalarini mustahkamlaydilar.",
      "Mashqsiz malaka qisqa vaqtda pasayishni boshlaydi.",
      "Kibr safdoshlarni uzoqlashtiradi va foydali maslahatni eshitishga to‘sqinlik qiladi.",
      "Kamtarlik — kuchli insonning bezagidir.",
    ],
    explanation:
      "Kecha erishilgan g‘alaba bugungi yangi mehnatning boshlanish nuqtasidir.",
  },
  {
    id: "extra-moral-45",
    cat: "moral",
    difficulty: "standard",
    principle: "Ona tili va davlat tili nufuzi",
    q: "«Davlat tili haqida»gi qonun va milliy ma’naviyatimiz nuqtayi nazaridan o‘zbek tilida sof va to‘g‘ri gapirish nima uchun har bir kadr uchun sharaf?",
    options: [
      "Ona tili — xalq ruhiyati, tarixiy xotira va davlat suvereniteti ramzi bo‘lgani uchun",
      "Xorijiy tillarni o‘rganishni kamaytirib, yagona til doirasida qolish zarurligi uchun",
      "Asosan filolog, jurnalist va adabiyot o‘qituvchilari kasbiy talabi hisoblangani uchun",
      "Texnik va harbiy atamalarni tushuntirishda ona tili imkoniyati yetarli bo‘lmagani uchun",
    ],
    rationales: [
      "Ona tilini mukammal bilish chet tillarni chuqur egallash uchun mustahkam poydevor yaratadi va davlat xizmati madaniyatini ko‘rsatadi.",
      "Ona tiliga hurmat xorijiy tillarni o‘rganishni inkor etmaydi, balki boyitadi.",
      "Har bir rahbar, ofitser, shifokor va muhandis davlat tilida savodli fikr bayon qila olishi lozim.",
      "O‘zbek tili Alisher Navoiy davridan buyon boy ilmiy va badiiy imkoniyatga ega.",
    ],
    explanation:
      "Ona tilini asrash va rivojlantirish — milliy davlatchilikni mustahkamlash demakdir.",
  },
  {
    id: "extra-moral-46",
    cat: "moral",
    difficulty: "standard",
    principle: "Tarixiy xotira · «Shahidlar xotirasi» majmuasi",
    q: "Toshkentdagi «Shahidlar xotirasi» yodgorlik majmuasi va Qatag‘on qurbonlari xotirasi muzeyi nima maqsadda barpo etilgan?",
    options: [
      "XX asrda Vatan ozodligi uchun nohaq qatag‘on qilingan ajdodlar nomini tiklash uchun",
      "O‘rta asr me’morchiligi hamda kulolchilik ko‘rgazmalarini doimiy o‘tkazib turish uchun",
      "XIX asrda Buxoro va Toshkent orasidagi savdo karvon yo‘llari tarixini ko‘rsatish uchun",
      "Shahar ichidagi tabiat qo‘riqxonasi sifatida noyob daraxt va o‘simliklarni saqlash uchun",
    ],
    rationales: [
      "Bo‘zsuv sohilida joylashgan bu majmua milliy ziyolilarimiz taqdirini unutmaslik va inson huquqlarini qadrlashga da’vat etadi.",
      "Muzey ekspozitsiyasi XX asr qatag‘on siyosati hujjatlari va shaxslariga bag‘ishlangan.",
      "Bu tarixiy xotira va adolat tiklanishi ramzidir.",
      "Majmua ma’naviy-tarbiyaviy va ilmiy-tarixiy markaz hisoblanadi.",
    ],
    explanation:
      "Tarixiy adolatni tiklash xalqning ma’naviy poklanishi va ogohligini kuchaytiradi.",
  },
  {
    id: "extra-moral-47",
    cat: "moral",
    difficulty: "standard",
    principle: "Xotin-qizlar nufuzi va oila barqarorligi",
    q: "Jamiyat va Qurolli Kuchlar tizimida ayollar va onalarga nisbatan hurmat, teng imkoniyatlar va himoya muhitini yaratish qanday natija beradi?",
    options: [
      "Ma’naviy sog‘lomlik, farzandlar tarbiyasi sifati va intellektual salohiyat ortadi",
      "Xizmat sohasidagi qat’iy kasbiy mezon va intizomiy talablarni yumshatishga keladi",
      "Ayollar asosan oilaviy yumushlar bilan cheklanishi lozimligini ko‘rsatib beradi",
      "Kadrlar raqobatbardoshligi va jamoa samaradorligiga sezilarli o‘zgarish bermaydi",
    ],
    rationales: [
      "To‘maris va Nodirabegim avlodlari bo‘lgan o‘zbek ayollarining ilm-fan, tibbiyot, mudofaa va boshqaruvdagi ishtiroki taraqqiyotni tezlashtiradi.",
      "Teng imkoniyatlar yuqori kasbiy mezonlar saqlangan holda ta’minlanadi.",
      "Zamonaviy O‘zbekistonda xotin-qizlarning ta’limi va kasbiy rivoji davlat siyosati darajasidadir.",
      "Bilimli ona — bilimli avlod tarbiyachisidir.",
    ],
    explanation:
      "Ayolga hurmat va e’zoz — millat madaniyatining eng aniq ko‘rsatkichidir.",
  },
  {
    id: "extra-moral-48",
    cat: "moral",
    difficulty: "standard",
    principle: "Nodirabegim va Uvaysiy · Madaniy meros",
    q: "XIX asr Qo‘qon adabiy muhitining yorqin vakillari Nodirabegim va Jahonotin Uvaysiy o‘zbek madaniyatiga qanday ulkan hissa qo‘shganlar?",
    options: [
      "Yuksak g‘azallar yaratib, ayollar ta’limi va ma’rifat homiyligini rivojlantirganlar",
      "Qo‘qon xonligi qo‘shinlari uchun maxfiy harbiy xaritalar chizish bilan shug‘ullanganlar",
      "An’anaviy maktab va madrasalar faoliyatini vaqtincha yopish to‘g‘risida qaror olganlar",
      "Badiiy ijod namunalarini yozma devon qilmasdan og‘zaki ertaklar bilan cheklaganlar",
    ],
    rationales: [
      "Nodirabegim shoirlikdan tashqari madrasalar, hammomlar, karvonsaroylar qurdirib, olim va xattotlarni qo‘llab-quvvatlagan.",
      "Ular adabiyot va ma’naviyat peshvolari edilar.",
      "Aksincha, qizlar ta’limi (Uvaysiy maktabi) rivojiga katta hissa qo‘shganlar.",
      "Ularning devonlari mumtoz o‘zbek she’riyatining durdonalaridir.",
    ],
    explanation:
      "Adabiyot va ma’rifatga homiylik davlat taraqqiyotining ajralmas qismi bo‘lib kelgan.",
  },
  {
    id: "extra-moral-49",
    cat: "moral",
    difficulty: "advanced",
    principle: "Qaror qabul qilishda tanqidiy tafakkur",
    q: "Harbiy va analitik faoliyatda «kognitiv xato» — ya’ni faqat o‘z dastlabki fikrini tasdiqlovchi faktlarnigina ko‘rish (Confirmation bias) qanday xavf tug‘diradi?",
    options: [
      "Vaziyat o‘zgarganini ko‘rsatuvchi qarshi dalillar chetda qolib xato xulosa chiqadi",
      "Tahlil jarayonini tezlashtirib, har doim aniq va ishonchli natijaga olib keladi",
      "Qo‘shimcha razvedka va manbalarni qayta tekshirish ehtiyojini yanada kuchaytiradi",
      "Jamoaviy muhokamani haddan tashqari cho‘zib, tezkor qaror qabul qilishni sekinlatadi",
    ],
    rationales: [
      "Sifatli tahlilchi doimo «Agar men yanglishayotgan bo‘lsam, qaysi dalil buni ko‘rsatadi?» degan savolni o‘ziga berishi kerak.",
      "Bir tomonlama fakt yig‘ish xavfli strategik xatolarga olib keladi.",
      "Aksincha, tasdiqlash moyilligi muqobil ma’lumotlarni e’tiborsiz qoldirishga moyil qiladi.",
      "Qisqa «shayton advokati» tekshiruvi xato narxini keskin kamaytiradi.",
    ],
    explanation:
      "Muqobil gipotezalarni halol tekshirish tanqidiy tafakkurning bosh qoidasidir.",
  },
  {
    id: "extra-moral-50",
    cat: "moral",
    difficulty: "standard",
    principle: "Yuridik va harbiy mas’uliyat · Qonun bilish",
    q: "«Qonunni bilmaslik javobgarlikdan ozod qilmaydi» tamoyili har bir fuqaro va harbiy xizmatchidan nimani talab qiladi?",
    options: [
      "Xizmat va hayotga oid qonun, nizom va xavfsizlikni oldindan o‘rganib amal qilishni",
      "Qonun hujjatlarini mukammal bilish asosan huquqshunos mutaxassislar vazifasi ekanini",
      "Qoidabuzarlik holati sodir bo‘lgandan keyingina tegishli nizom moddalarini ko‘rib chiqishni",
      "Mahalliy og‘zaki odatlarni rasmiy yozma qonun va nizom talablaridan ustun qo‘yishni",
    ],
    rationales: [
      "Huquqiy savodxonlik ham o‘zingizni noqonuniy xatti-harakatdan asrash, ham qonuniy huquqlaringizni himoya qilish vositasidir.",
      "Har bir fuqaro o‘z burch va huquqlari doirasini bilishi shart.",
      "Oqibat yuz bergach qonunni bilmaslik uzr bo‘la olmaydi.",
      "Rasmiy qonun va harbiy nizom barcha uchun majburiydir.",
    ],
    explanation:
      "Huquqiy madaniyat — tartibli va xavfsiz xizmatning kafolati.",
  },
  {
    id: "extra-moral-51",
    cat: "moral",
    difficulty: "standard",
    principle: "O‘zbekiston san’ati · Shashmaqom",
    q: "YUNESKO nomoddiy madaniy merosi ro‘yxatiga kiritilgan o‘zbek va tojik xalqlarining mumtoz «Shashmaqom» san’ati nechta asosiy maqom turkumidan tashkil topgan?",
    options: [
      "6 ta asosiy maqom (Buzruk, Rost, Navo, Dugoh, Segoh, Iroq).",
      "4 ta asosiy maqom (Bayot, Ushshoq, Dugoh, Nasr).",
      "12 ta asosiy maqom (O‘n ikki maqom tizimi).",
      "8 ta asosiy maqom (Sharq musiqiy parda tizimi).",
    ],
    rationales: [
      "«Shash» — fors-tojik tilida «olti» degani; Buxoroda shakllangan Shashmaqom aynan 6 ta katta vokal-instrumental turkumdan iborat.",
      "Ushshoq va Nasr maqomlarning ichki sho‘balariga kiradi.",
      "O‘n ikki maqom Shashmaqomdan avvalgi O‘rta asr tizimi bo‘lgan.",
      "Shashmaqom 6 turkumdan tuzilgan.",
    ],
    explanation:
      "Mumtoz musiqa insonning estetik didini yuksaltirib, ma’naviy muvozanatni mustahkamlaydi.",
  },
  {
    id: "extra-moral-52",
    cat: "moral",
    difficulty: "standard",
    principle: "Jamoa ruhiyatini qo‘llab-quvvatlash",
    q: "Uzoq muddatli dala o‘quv mashg‘ulotlari yoki og‘ir tayyorgarlik davrida bo‘linmadagi ruhiy charchoqni (emotsional yonishni) kamaytirish uchun nima yordam beradi?",
    options: [
      "Uyqu va dam olish jadvaliga amal qilish, ma’naviy hordiq va jamoaviy qo‘llab-quvvatlash",
      "Belgilangan tanaffus va dam olish soatlarini bekor qilib, uzluksiz yuklama berib borish",
      "Askarlarni o‘zaro muloqotdan ajratib, har biriga alohida yakka tartibda topshiriq berish",
      "Tungi soatlarda ham tinimsiz navbatdan tashqari tekshiruvlar o‘tkazib uyquni qisqartirish",
    ],
    rationales: [
      "Resursni tiklash jangovar va o‘quv qobiliyatini uzoq vaqt yuqori darajada saqlashning ilmiy asoslangan shartidir.",
      "Tiklanishsiz uzluksiz yuklama diqqatni pasaytirib, jarohat va xato xavfini oshiradi.",
      "Safdoshlar bilan iliq muloqot stress darajasini pasaytiradi.",
      "Sifatli uyqu asab tizimi tiklanishining asosiy manbaidir.",
    ],
    explanation:
      "Kuchli armiya nafaqat qattiq mashqni, balki vaqtni va inson kuchini to‘g‘ri tiklashni ham biladi.",
  },
  {
    id: "extra-moral-53",
    cat: "moral",
    difficulty: "standard",
    principle: "O‘zbekiston qahramonlari · Zamonaviy namunalar",
    q: "O‘zbekistonning mustaqillik yillarida «O‘zbekiston Qahramoni» unvoni qaysi sohalarda mislsiz fidoyilik ko‘rsatgan yurtdoshlarga berib kelinmoqda?",
    options: [
      "Davlat va xalq oldidagi xizmatlar, ilm, adabiyot, ta’lim va mudofaada fidoyilik uchun",
      "Harbiy harakatlar vaqtida qo‘mondonlik qilgan yuqori martabali generallar uchun",
      "Xorijiy investorlar va xalqaro hamkorlarga minnatdorchilik belgisi sifatida",
      "Olimpiya chempionlari va xalqaro sport musobaqalari g‘oliblariga avtomatik tarzda",
    ],
    rationales: [
      "Abdulla Oripov, Erkin Vohidov, Ozod Sharafiddinov, Suyima G‘aniyeva, Vera Pak, Lola Murotova kabi ko‘plab fidoyi insonlar bu oliy unvonga sazovor bo‘lishgan.",
      "Tinchlik davrida ham yaratuvchanlik va halol fidoyilik qahramonlik deb e’tirof etiladi.",
      "Xorijiy fuqarolarga maxsus davlat mukofotlari alohida tartibda beriladi.",
      "Sportchilar ko‘plab davlat orden va medallari bilan taqdirlanadi, Qahramon unvoni esa eng oliy darajadir.",
    ],
    explanation:
      "Tinch mehnat va ilm-fandagi fidoyilik ham Vatan himoyasi kabi qadrlanadigan oliy qadriyatdir.",
  },
  {
    id: "extra-moral-54",
    cat: "moral",
    difficulty: "standard",
    principle: "Ekologik madaniyat · Suvni tejash",
    q: "Markaziy Osiyo iqlim sharoitida suv resurslaridan oqilona foydalanish nima uchun har bir fuqaro uchun strategik ma’naviy burch hisoblanadi?",
    options: [
      "Suv — oziq-ovqat xavfsizligi, ekologiya va hayotning cheklangan manbai bo‘lgani uchun",
      "Muzliklar erishi hisobiga mintaqadagi suv zaxiralari yildan-yilga ortib borayotgani uchun",
      "Suvni tejash asosan fermerlar hamda gidrologlar zimmasidagi tor kasbiy vazifa ekani uchun",
      "Suv tanqisligi sanoat ishlab chiqarishi va energetika barqarorligiga ta’sir etmagani uchun",
    ],
    rationales: [
      "Ajdodlarimiz «Suv — tabiatning bebaho ne’mati, unga isrof va ifloslik gunoh» deb tarbiya berishgan; bugun iqlim o‘zgarishi buni yanada dolzarb qildi.",
      "Muzliklar qisqarishi va aholi o‘sishi sababli har bir tomchi suv qimmatli.",
      "Maishiy hayotda ham, harbiy qismda ham suvni tejash umumiy madaniyatdir.",
      "Gidroenergetika, sanoat va qishloq xo‘jaligi suvga bevosita bog‘liq.",
    ],
    explanation:
      "Suvni qadrlash va tejash — O‘zbekistonda ekologik va milliy xavfsizlik madaniyatining asosidir.",
  },

  // ===================== COMBAT (25 ta: 5 x 5 bo'lim · jami 125 + 25 = 150 ta) =====================
  {
    id: "extra-combat-1",
    cat: "combat",
    combatBranch: "otish",
    difficulty: "professor",
    principle: "Otish · SVD mergan miltig‘i",
    q: "7,62×54R mm Dragunov mergan miltig‘ining (SVD) PSO-1 optik nishonlagichida bitta asosiy masofa bo‘linmasi nechaga teng (minglikda)?",
    options: ["1 minglik (0-01)", "2 minglik (0-02)", "5 minglik (0-05)", "10 minglik (0-10)"],
    rationales: [
      "PSO-1 shkalasining gorizontal bo‘linmalari har 1 minglik (0-01) dan qo‘yilgan bo‘lib, masofa va yon tuzatishni aniq hisoblashga xizmat qiladi.",
      "2 minglik (0-02) ko‘rsatkichi har bir bo‘linma uchun emas, qo‘shbo‘linmali durbin xatosiga xos.",
      "5 minglik (0-05) kichik bo‘linmalar soniga teng: B6 / B8 durbinning kichik chizig‘i 0-05 dir.",
      "10 minglik (0-10) durbinning katta shkalasi bo‘linmasidir.",
    ],
    explanation:
      "PSO-1 to‘rining kichik chiziqchasi 1 minglik (1000 m da 1 m) burchak qiymatiga ega.",
  },
  {
    id: "extra-combat-2",
    cat: "combat",
    combatBranch: "otish",
    difficulty: "advanced",
    principle: "Otish · Yon shamolga tuzatish (AK-74)",
    q: "AK-74 dan 400 m masofaga o‘rtacha yon shamol (4 m/s, 90°) esganda nishonga olish nuqtasi qancha chetga (tuzatish sifatida) ko‘chiriladi?",
    options: [
      "1 ta inson tanasi kengligiga shamol esayotgan tomonga.",
      "3 ta inson tanasi kengligiga shamol esayotgan tomonga.",
      "0,5 ta tanaga shamol esib ketayotgan qarama-qarshi tomonga.",
      "400 m gacha masofada 4 m/s yon shamol og‘ishga sezilarli farq bermaydi.",
    ],
    rationales: [
      "5,45 mm AK-74 o‘qi 400 m masofada 4 m/s yon shamolda ~0,4–0,5 m (1 figura) og‘adi; o‘q shamol yo‘nalishida og‘ishini qoplash uchun nishonlash shamol kelayotgan tomonga suriladi.",
      "3 ta figura (1,5 m) ko‘rsatkichi 700 m dan uzoq masofalar yoki kuchli bo‘ronli shamolga xos.",
      "Shamol ketayotgan tomonga olinsa, og‘ish ikki barobar ortib ketadi.",
      "400 m masofada yengil 3,4 g o‘q sezilarli darajada og‘adi.",
    ],
    explanation:
      "Shamol esib kelayotgan tomonga qarab tuzatish kiritiladi («qarshisiga olish» qoidasi).",
  },
  {
    id: "extra-combat-3",
    cat: "combat",
    combatBranch: "otish",
    difficulty: "standard",
    principle: "Otish · Qatorlik va avtomatik otish tartibi",
    q: "AK-74 avtomatining saqlagich-o‘tkazgich dastagi (perevodchik) o‘rta holatda («AV») turganda qanday otish rejimi yoqiladi?",
    options: [
      "Avtomatik otish — uzluksiz yoki qisqa navbatli otish rejimi",
      "Yakka otish — har bosishda bitta aniq o‘q uzish rejimi",
      "Saqlagich — zatvor va tepkini berkitib qo‘yish holati",
      "Uch o‘qli qat’iy cheklangan navbatli yarim avtomatik otish rejimi",
    ],
    rationales: [
      "Yuqori holat — saqlagich (PR), o‘rta holat — avtomatik (AV), eng quyi holat — yakka (OD) tartibidir (shunda stress ostida oxirigacha tushirilsa aniq yakka otadi).",
      "Yakka otish («OD») eng quyi holatda joylashgan.",
      "Saqlagich holati eng yuqori pozitsiyadir.",
      "AK-74 standart versiyasida mexanik 3 o‘qli cheklagich mavjud emas.",
    ],
    explanation:
      "Konstruktor strelka shoshganda oxirigacha tushirsa, patronni behuda sarflamaslik uchun «OD» ni eng pastga joylashtirgan.",
  },
  {
    id: "extra-combat-4",
    cat: "combat",
    combatBranch: "otish",
    difficulty: "advanced",
    principle: "Otish · RPG-7 granatomyoti",
    q: "RPG-7 qo‘l tankka qarshi granatomyotidan otish vaqtida uning orqa tomonidagi xavfli reaktiv gaz chiqish zonasi kamida necha metr bo‘sh bo‘lishi shart?",
    options: [
      "Kamida 20–30 m (~60° sektor)",
      "Kamida 2–3 m (yaqin zona)",
      "Kamida 5–8 m (o‘rta zona)",
      "Kamida 80–100 m (uzoq zona)",
    ],
    rationales: [
      "Granata uchib chiqishida orqaga yuqori bosimli olov va gaz oqimi chiqadi; 20–30 m ichida devor bo‘lsa qaytgan to‘lqin o‘qchining o‘zini jarohatlaydi.",
      "2–3 m orqa masofa jiddiy kuyish va barotravmaga olib keladi.",
      "5 m masofa ham reaktiv gaz oqimi uchun o‘ta xavfli zona sanaladi.",
      "30 m dan ortiq masofada oqim kuchi tarqaladi.",
    ],
    explanation:
      "RPG-7 dan otishda pozitsiya orqasidagi bo‘shliq va devordan uzoqlikni tekshirish hayotiy shartdir.",
  },
  {
    id: "extra-combat-5",
    cat: "combat",
    combatBranch: "otish",
    difficulty: "standard",
    principle: "Otish · PM pistoleti",
    q: "9×18 mm Makarov pistoleti (PM) jangovar qismlar soni va boshlang‘ich o‘q tezligi bo‘yicha qaysi ko‘rsatkichlarga ega?",
    options: [
      "Magazini 8 patron, boshlang‘ich tezligi 315 m/s, mo‘ljalli masofasi 50 m",
      "Magazini 15 patron, boshlang‘ich tezligi 420 m/s, mo‘ljalli masofasi 150 m",
      "Magazini 6 patron, boshlang‘ich tezligi 260 m/s, mo‘ljalli masofasi 25 m",
      "Magazini 12 patron, boshlang‘ich tezligi 500 m/s, mo‘ljalli masofasi 200 m",
    ],
    rationales: [
      "PM pistoleti 8 patronli magazin, 315 m/s boshlang‘ich tezlik va 50 m gacha ishonchli samarali otish masofasi bilan tavsiflanadi.",
      "15–18 ta patron zamonaviy Glock-17/Yarigin MP-443 kabi pistoletlarga xos.",
      "6 ta o‘q ba’zi kompakt revolverlarda uchraydi.",
      "500 m/s pistolet o‘qlari uchun emas, kuchaytirilgan pistolet-pulemyotlarga yaqin.",
    ],
    explanation:
      "PM pistoleti erkin zatvorli, ixcham va ishonchli shaxsiy quroldir.",
  },
  {
    id: "extra-combat-6",
    cat: "combat",
    combatBranch: "taktik",
    difficulty: "professor",
    principle: "Taktik · Qanotdan aylanib o‘tish (Obxod va Oxvat)",
    q: "Taktik hujumda «Oxvat» (qamrash) va «Obxod» (aylanib o‘tish) manyovrlari o‘rtasidagi asosiy farq nimada?",
    options: [
      "Oxvat — o‘t aloqasini uzmay qanotga chiqish; Obxod — chuqur orqa tomon aylanishi",
      "Oxvat tungi sharoitda, Obxod esa kunduzgi ochiq dasht janglarida qo‘llaniladi",
      "Oxvat artilleriya tayyorgarligiga, Obxod esa havo razvedkasiga oid atamalardir",
      "Ikkala atama ham qanotlarni qoplagan holda orqaga chekinish usullarini bildiradi",
    ],
    rationales: [
      "Oxvatda manyovr guruhi asosiy kuchlar o‘t qo‘llab-quvvatlovi doirasida qoladi; Obxod esa chuqur orqa tomonga mustaqil jangovar harakatdir.",
      "Ikkala manyovr ham kunduzi ham, tunda ham vaziyatga ko‘ra bajariladi.",
      "Bular umumqo‘shin piyoda va mexanizatsiyalashgan bo‘linmalar manyovr turlaridir.",
      "Chekinish — «Otxod» deb ataladi; Oxvat va Obxod hujumkor manyovrlardir.",
    ],
    explanation:
      "To‘g‘ri tanlangan qanot manyovri mustahkamlangan dushmanni eng kam talafot bilan parokanda qiladi.",
  },
  {
    id: "extra-combat-7",
    cat: "combat",
    combatBranch: "taktik",
    difficulty: "advanced",
    principle: "Taktik · Piston va jangovar tartib (Guruh harakati)",
    q: "Ochiq dasht yoki siyrak butazor bo‘ylab dushman bilan kutilmagan uchrashuv ehtimoli yuqori bo‘lganda razvedka guruhi qaysi jangovar safda («Stroy») harakatlanishi ma’qul?",
    options: [
      "6–8 m oraliqli shaxmat zanjiri yoki «Klin» tartibida",
      "Yelka-yelka bitta zich kolonna safida, oraliq tashlamay",
      "Bir-birining izidan 1 m masofada bitta tor qator bo‘lib",
      "Barcha askarlar bir tekis chiziqda zich zanjir tortib",
    ],
    rationales: [
      "Oraliq va shaxmat/klin tartibi har tomonga (oldinga va qanotlarga) o‘t ochish sektorini to‘smaydi hamda bitta portlashda katta yo‘qotishning oldini oladi.",
      "Zich kolonna bitta pulemyot yoki mina zarbasi uchun qulay nishonga aylanadi.",
      "1 metrlik masofa darhol yonma-yon o‘t ochishda xalaqit beradi.",
      "Yaxlit tekis chiziq chuqur manevr va qanot nazoratini pasaytiradi.",
    ],
    explanation:
      "6–8 metrlik masofa bir granata yoki qisqa o‘q navbati butun guruhni ishdan chiqarishiga yo‘l qo‘ymaydi.",
  },
  {
    id: "extra-combat-8",
    cat: "combat",
    combatBranch: "taktik",
    difficulty: "advanced",
    principle: "Taktik · Shahar jangi (Bino ichida harakat)",
    q: "Shahar sharoitida bino ichiga kirgandan so‘ng yo‘lak (koridor) bo‘ylab harakatlanayotgan juftlikning asosiy harakat qoidasi qaysi?",
    options: [
      "Devordan 30–40 sm masofa saqlab, chorrahada sektor yopib yurish",
      "Yo‘lak markazidan tez yurib, oldindagi eshiklarni ovozli ogohlantirish bilan ochish",
      "Ikkala askar ham bir vaqtda oldindagi asosiy eshik chizig‘iga qurolni yo‘naltirishi",
      "Yorug‘lik yoqilgan xonada deraza yonida to‘xtab, ko‘cha tomonni uzoq kuzatish",
    ],
    rationales: [
      "Devorga yopishib yurilsa, devor bo‘ylab uchgan o‘q (rikoshet) askarni jarohatlaydi; 30–40 sm oraliq va sektorlarni taqsimlash buni kamaytiradi.",
      "Yo‘lak markazi ikkala tomondan o‘t ochish uchun eng zaif chiziqdir.",
      "Bir tomonga qaralganda orqa va qarama-qarshi eshik nazoratsiz qoladi.",
      "Yorug‘ xonada deraza oldida siluet ko‘rinib, tashqi merganga oson nishonga aylaniladi.",
    ],
    explanation:
      "«Devorlardan rikoshet masofasi» va «sektor mas’uliyati» shahar jangida tirik qolish asosidir.",
  },
  {
    id: "extra-combat-9",
    cat: "combat",
    combatBranch: "taktik",
    difficulty: "standard",
    principle: "Taktik · Sektorlarni taqsimlash",
    q: "Mudofaada turgan guruh pozitsiyasida o‘t ochish sektorlari nima uchun 15–20% ga bir-birini qoplagan (ustma-ust tushgan) holda belgilanadi?",
    options: [
      "«O‘lik zona» qoldirmaslik va xavfli yo‘nalishda kesishma o‘t zichligini yaratish uchun",
      "Asosiy va zaxira o‘q-dori zaxiralarini qisqa vaqt ichida sarflab bo‘lish uchun",
      "Askarlar o‘z shaxsiy sektori chegarasini eslab qolishiga hojat qoldirmaslik uchun",
      "Tungi mudofaa vaqtida qo‘shni guruhlar bilan aloqa signallarini kamaytirish uchun",
    ],
    rationales: [
      "Sektorlar kesishuvi dushmanning yorib kirish ehtimoli eng yuqori bo‘lgan yo‘nalishda ikki tomonlama o‘t zichligini yaratadi.",
      "O‘q-dori tejamkorligi komandirning nishon taqsimoti orqali boshqariladi.",
      "Har bir o‘qchi o‘z asosiy va qo‘shimcha sektorini aniq bilishi shart.",
      "O‘zaro kesishma nazorat tungi vaqtda ayniqsa muhim.",
    ],
    explanation:
      "Kesishuvchi o‘t sektorlari mudofaa chizig‘ida yoriqlar paydo bo‘lishiga yo‘l qo‘ymaydi.",
  },
  {
    id: "extra-combat-10",
    cat: "combat",
    combatBranch: "taktik",
    difficulty: "professor",
    principle: "Taktik · Tungi harakat va nur intizomi",
    q: "Tungi razvedka va marsh paytida yorug‘lik hamda tovush niqoblanishini saqlashda qaysi qoida eng muhim?",
    options: [
      "Qizil/IK filtrsiz chiroq yoqmaslik, jihozni bog‘lab tovushsiz va ehtiyot qadam tashlash",
      "Oddiy oq LED chiroq bilan oldindagi 50 metr masofani doimiy yoritib harakatlanish",
      "Guruh a’zolari orasida aloqani saqlash uchun qisqa hushtak signallaridan foydalanish",
      "O‘rmon yo‘lagida quruq shox-shabbalar ustidan imkon qadar tez yugurib o‘tib ketish",
    ],
    rationales: [
      "Kechasi oddiy oq chiroq bir necha kilometrdan, sigaret uchquni 500–800 m dan, metall jaranggi esa yuzlab metrdan eshitiladi.",
      "Oq chiroq nafaqat pozitsiyani fosh etadi, balki askarning o‘z tungi ko‘rish moslashuvini ham 20–30 daqiqaga buzadi.",
      "Hushtak razvedka maxfiyligini darhol yo‘qotadi.",
      "Quruq shoxlar sinishi tungi jimjitlikda uzoqdan eshitiladi.",
    ],
    explanation:
      "Tunda yorug‘lik va tovush intizomini buzish — butun razvedka guruhini xavf ostiga qo‘yish demakdir.",
  },
  {
    id: "extra-combat-11",
    cat: "combat",
    combatBranch: "muhandis",
    difficulty: "professor",
    principle: "Muhandis · Tankka qarshi ariq (Rov)",
    q: "Muhandislik to‘siqlari orasida oddiy tankka qarshi ariqning (Rov) standart chuqurligi va tepa kengligi odatda qanday olinadi?",
    options: [
      "Chuqurligi ~2,0 m, tepa kengligi 4,5–5,0 m, tubi ~1,5–2,0 m",
      "Chuqurligi ~0,5 m, tepa kengligi 1,0–1,2 m, tubi ~0,4–0,5 m",
      "Chuqurligi ~0,8 m, tepa kengligi 2,0–2,2 m, tubi ~0,8–1,0 m",
      "Chuqurligi ~6,0 m, tepa kengligi 2,5–3,0 m, tubi ~1,0–1,2 m",
    ],
    rationales: [
      "Zamonaviy tank bunday chuqurlik va kenglikdagi tik qirrali ariqdan sakrab o‘ta olmaydi va tubiga tushib qoladi.",
      "0,5×1,0 m ariq piyodalar uchun mo‘ljallangan oddiy aloqa xandaqiga ham yetmaydi.",
      "0,8×2,0 m ariqni og‘ir zanjirli texnika bemalol bosib o‘tib ketadi.",
      "6 m chuqurlik ortiqcha mehnat talab qiladi, standart mudofaa ariqun bunday emas.",
    ],
    explanation:
      "To‘siq parametrlari dushman texnikasining g‘ildirak/zanjir bazasi va klirensidan kelib chiqib hisoblanadi.",
  },
  {
    id: "extra-combat-12",
    cat: "combat",
    combatBranch: "muhandis",
    difficulty: "advanced",
    principle: "Muhandis · Mina maydoni ko‘rsatkichlari",
    q: "O‘rnatilgan muhandislik mina maydonlaridan o‘z bo‘linmalarining xavfsiz harakatlanishi uchun ochilgan o‘tish yo‘laklari (proxod) qanday kenglikda va belgilashda tayyorlanadi?",
    options: [
      "Piyodaga 6–8 m, texnikaga 8–12 m bo‘lib, oq lenta va bir tomonlama chiroq qo‘yiladi",
      "Kengligi 1,0–1,5 m qilib bitta tor iz ochiladi va belgilash lentalarisiz o‘tiladi",
      "Kengligi 40 m qilib ochilib, ikkala cheti dushman tomondan yoritib ko‘rsatiladi",
      "Zirhli texnika kolonnasining o‘tishi uchun 2 m kenglikdagi yo‘lak yetarli bo‘ladi",
    ],
    rationales: [
      "8–12 m kenglik zirhli texnikaning yo‘ldan chiqib ketmay burilishi uchun, ikki tomonlama maxfiy belgi (faqat o‘z tomonidan ko‘rinadigan) esa xavfsiz o‘tish uchun zarur.",
      "Belgisiz tor yo‘lakda tunda yoki tutun ichida shaxsiy tarkib adashib mina ustiga chiqishi mumkin.",
      "Chiroqlar faqat o‘z bo‘linmamiz tomonga qaratilgan bo‘lishi shart, dushmanga emas.",
      "Zirhli texnikaning kengligi 3,2–3,6 m ni tashkil etadi — 2 m ga sig‘maydi.",
    ],
    explanation:
      "Minalardan tozalangan yo‘lak chegarasi aniq belgilangan bo‘lishi o‘z qo‘shinimiz talafotining oldini oladi.",
  },
  {
    id: "extra-combat-13",
    cat: "combat",
    combatBranch: "muhandis",
    difficulty: "standard",
    principle: "Muhandis · Fortifikatsiya (Okop qazish tartibi)",
    q: "Yotib otish okopidan tizzada va tik turib otish okopiga bosqichma-bosqich chuqurlashtirish jarayoni qanday chuqurliklarni tashkil etadi?",
    options: [
      "Yotib — ~30 sm, tizzada — ~60 sm, tik turib — ~110 sm atrofida",
      "Yotib — ~10 sm, tizzada — ~25 sm, tik turib — ~40 sm atrofida",
      "Yotib — ~100 sm, tizzada — ~150 sm, tik turib — ~250 sm atrofida",
      "Barcha otish holatlari uchun bir xil ~50 sm chuqurlik olinadi",
    ],
    rationales: [
      "Askar dushman o‘ti ostida avval yotib (~30 sm), keyin tizzada (~60 sm) va nihoyat tik turib (~110 sm) chuqurlashtirib boradi.",
      "40 sm chuqurlik tik turgan odamning hatto tizzasini ham to‘liq yopmaydi.",
      "250 sm li chuqurlikdan askar tashqarini ko‘rib o‘t ocha olmaydi.",
      "Turli otish holatlari turlicha chuqurlik va ko‘rish balandligini talab etadi.",
    ],
    explanation:
      "Okop doimo brustver (tuproq ko‘tarma) bilan birga bosh va ko‘krakni o‘q hamda parchalardan himoyalaydi.",
  },
  {
    id: "extra-combat-14",
    cat: "combat",
    combatBranch: "muhandis",
    difficulty: "advanced",
    principle: "Muhandis · Ko‘prik va kechuv razvedkasi",
    q: "Daryo kechuvini (brod) razvedka qilishda tank va zirhli transportyorlar (BTR) uchun ruxsat etiladigan maksimal suv chuqurligi dastlab nimaga bog‘liq?",
    options: [
      "Texnikaning kechuv chuqurligi, daryo tubi qattiqligi va oqim tezligiga",
      "Mexanik filtrlashsiz suvning joriy mavsumiy harorat ko‘rsatkichlariga",
      "Qirg‘oq bo‘yidagi tabiiy o‘simlik va qamish qoplami balandligiga",
      "Daryo kechuvining umumiy kengligi 10 metrdan oshmaslik shartiga",
    ],
    rationales: [
      "Loyqa tubda texnika botib qoladi; kuchli oqim (>2 m/s) va chuqur o‘zan esa dvigatel havo olish tizimiga suv kirish xavfini tug‘diradi.",
      "Suv harorati muz bo‘lmasa texnika o‘tish chuqurligini belgilamaydi.",
      "Kechuvning asosiy fizik ko‘rsatkichlari tub qattiqligi, chuqurlik, oqim tezligi va qirg‘oq nishabligidir.",
      "Keng daryolar ham tubi qattiq va sayoz bo‘lsa kechuvga yaroqli bo‘ladi.",
    ],
    explanation:
      "Muhandislik razvedkasisiz suv to‘sig‘iga kirish texnikaning cho‘kishi yoki botib qolishiga sabab bo‘ladi.",
  },
  {
    id: "extra-combat-15",
    cat: "combat",
    combatBranch: "muhandis",
    difficulty: "standard",
    principle: "Muhandis · Niqoblanish (Maskirovka) qoidalari",
    q: "Zamonaviy drondan (UAV) va optik-termovizor razvedkasidan pozitsiyani niqoblashda qaysi omilga ko‘pincha e’tibor berilmaydi va bo‘linmani fosh etadi?",
    options: [
      "Yangi qazilgan tuproq rangi bilan fon kontrasti hamda to‘g‘ri geometrik chiziqlar",
      "Pozitsiyani tabiiy daraxt soyalari va zich butazorlar ichiga joylashtirish",
      "Issiqlik chiqaruvchi pech va generatorlarni maxsus ekran bilan yashirish",
      "Pozitsiya ustiga notekis konturli va fon rangidagi maskirovka to‘rini tortish",
    ],
    rationales: [
      "Tabiatda to‘g‘ri 90° burchaklar va och sariq yangi tuproq to‘plami kam uchraydi; havodan suratda bunday geometriya darhol seziladi.",
      "Tabiiy soyalar va butalar niqoblanishni kuchaytiradi.",
      "Issiqlik ekranlash termovizorlardan himoya qiladi.",
      "Notekis konturli to‘rlar obyektni relyefga singdiradi.",
    ],
    explanation:
      "Yaxshi niqoblangan pozitsiya yuqoridan qaraganda atrof fonning tabiiy davomi bo‘lib ko‘rinadi.",
  },
  {
    id: "extra-combat-16",
    cat: "combat",
    combatBranch: "tibbiy",
    difficulty: "professor",
    principle: "Taktik tibbiy · Tanglik pnevmotoraksi (Decompression)",
    q: "Ko‘krak qafasi jarohati tufayli plevra bo‘shlig‘ida havo yig‘ilib nafas va yurakni siqib qo‘yganda (tanglik pnevmotoraksi), shoshilinch igna dekompressiyasi odatda qaysi anatomik nuqtadan bajariladi?",
    options: [
      "2-qovurg‘a oralig‘i o‘rta-o‘mrov yoki 4–5-qovurg‘a oldingi qo‘ltiq chizig‘idan",
      "Qorin devorining kindik sohasidan taxminan 3 sm pastdagi o‘rta chizig‘idan",
      "Ko‘krak qafasining qoq markazidan, to‘g‘ridan-to‘g‘ri to‘sh suyagi orqali",
      "Bo‘yinning oldingi o‘rta chizig‘i va o‘mrov chuqurchasi o‘rtasidagi nuqtadan",
    ],
    rationales: [
      "TCCC protokoliga ko‘ra 2-qovurg‘a oralig‘i (o‘rta-o‘mrov chizig‘i) yoki 4–5-qovurg‘a oralig‘i (oldingi qo‘ltiq chizig‘i) da qovurg‘a ustki chetidan (tomir-nerv tutamiga tegmaslik uchun) bajariladi.",
      "Kindik sohasi qorin bo‘shlig‘i bo‘lib, plevraga aloqasi yo‘q.",
      "To‘sh suyagi ostida yurak va yirik tomirlar joylashgan.",
      "Bo‘yin sohasi havo yo‘llari va uyqu arteriyasiga xavfli.",
    ],
    explanation:
      "Qovurg‘aning pastki qirrasidan tomir-nerv o‘tgani sababli igna doimo pastki qovurg‘aning YUQORI chetidan kiritiladi.",
  },
  {
    id: "extra-combat-17",
    cat: "combat",
    combatBranch: "tibbiy",
    difficulty: "advanced",
    principle: "Taktik tibbiy · Kuyish maydonini baholash («To‘qqizlar qoidasi»)",
    q: "Katta yoshli yarador jangchida «To‘qqizlar qoidasi» (Rule of Nines) bo‘yicha bitta to‘liq qo‘l va bosh-bo‘yin sohasi kuygan bo‘lsa, umumiy tana yuzasining necha foizi shikastlangan hisoblanadi?",
    options: ["18%", "9%", "27%", "36%"],
    rationales: [
      "To‘qqizlar qoidasida: bosh-bo‘yin = 9%, har bir qo‘l = 9%, ko‘krak-qorin = 18%, orqa = 18%, har bir oyoq = 18%, oraliq = 1%.",
      "9% — faqat bitta qo‘l yoki faqat bosh-bo‘yin yuzasi.",
      "27% — masalan, bitta oyoq (18%) + bitta qo‘l (9%) kuyishi.",
      "36% — masalan, ikkala oyoq kuyishi (18% × 2).",
    ],
    explanation:
      "Kuyish maydonini tez baholash infuzion terapiya va evakuatsiya ustuvorligini aniqlashda qo‘llanadi.",
  },
  {
    id: "extra-combat-18",
    cat: "combat",
    combatBranch: "tibbiy",
    difficulty: "standard",
    principle: "Taktik tibbiy · MEDEVAC (9-bandli chaqiruv)",
    q: "Yaradorni evakuatsiya qilish uchun uzatiladigan xalqaro standartdagi 9-bandli MEDEVAC so‘rovida birinchi 5 ta eng shoshilinch band tarkibiga qaysilar kiradi?",
    options: [
      "Koordinata, chastota/pozivnoy, bemor ustuvorligi, maxsus jihoz va tashish holati",
      "Yaradorning pasport ma’lumoti, tug‘ilgan yili va shaxsiy qon guruhi kodi",
      "Yaradorning tibbiy sug‘urta raqami, qism shtat lavozimi va oylik ro‘yxati",
      "Bo‘linmaning joriy qurol-aslaha miqdori va o‘quv mashg‘ulotlari jadvali",
    ],
    rationales: [
      "MEDEVAC 1–5-bandlari (Location, Freq, Patients precedence, Special equipment, Number by type) vertolyot yoki sanitar mashina uchib chiqishi uchun darhol kerakli ma’lumotlardir.",
      "Shaxsiy arxiv ma’lumotlari shoshilinch evakuatsiya uchishini kechiktiradi.",
      "Evakuatsiya vaqtida faqat tibbiy va taktik xavfsizlik parametrlari uzatiladi.",
      "Uzoq muddatli rejalar ochiq radioefirda umuman berilmaydi.",
    ],
    explanation:
      "Tez va qisqa uzatilgan 9-line MEDEVAC «oltin soat» ichida hayotni saqlab qoladi.",
  },
  {
    id: "extra-combat-19",
    cat: "combat",
    combatBranch: "tibbiy",
    difficulty: "advanced",
    principle: "Taktik tibbiy · Tutanish joyi qon ketishi (Junctional/Tamponada)",
    q: "Chov yoki qo‘ltiq osti kabi jgut qo‘yib bo‘lmaydigan sohalardan kuchli arterial qon ketishini to‘xtatish uchun qaysi asosiy usul qo‘llaniladi?",
    options: [
      "Gemostatik bint bilan zich tamponada qilish va kamida 3 daqiqa uzluksiz bosish",
      "Yaraning ustiga oddiy bo‘sh doka matoni yopib, evakuatsiyani kutib turish",
      "Qon ketayotgan jarohatni toza iliq suv bilan uzoq yuvib bog‘lab qo‘yish",
      "Jarohat chetlariga spirtli yod surtib, yaradorni o‘tirgan holda ushlab turish",
    ],
    rationales: [
      "Chov, qo‘ltiq va bo‘yin sohalarida halqali jgut samarasiz; barmoq bilan qon ketayotgan tomir manbasiga bosib, gemostatik bintni zich to‘ldirish va 3 daqiqa bosish qonni to‘xtatadi.",
      "Bo‘sh yopish arterial bosimni to‘xtata olmaydi.",
      "Suv bilan yuvish hosil bo‘layotgan qon laxtasini yuvib yuboradi.",
      "Spirtli eritma to‘qimani kuydiradi va chuqur tomir qonashini to‘xtatmaydi.",
    ],
    explanation:
      "Tamponada + 3 daqiqalik kuchli bosim — jgut qo‘yib bo‘lmaydigan jarohatlarda hayotni saqlovchi standartdir.",
  },
  {
    id: "extra-combat-20",
    cat: "combat",
    combatBranch: "tibbiy",
    difficulty: "standard",
    principle: "Taktik tibbiy · Gipotermiya (Sovqotish) oldini olish",
    q: "Yoz faslida ham ko‘p qon yo‘qotgan yarador jangchini nima uchun zudlik bilan issiq adyol (termo-adyol) bilan o‘rash zarur?",
    options: [
      "Qon ketishda gipotermiya boshlanib, qon ivishi keskin buzilgani uchun",
      "Yarador terisini tashqi chang va quyosh nurlaridan vaqtincha himoyalash uchun",
      "Zambilga joylashtirishda bo‘shliqlarni to‘ldirib, ko‘tarishni muvozanatlash uchun",
      "Issiq havoda gipotermiya kuzatilmaydi — termo-adyol qishki mashqlargagina xos",
    ],
    rationales: [
      "Trauma + qon yo‘qotish + sovish qon ivish fermentlarini ishdan chiqaradi (gipotermiya–atsidoz–koagulopatiya uchligi); tana haroratini saqlash hayotiy shartdir.",
      "Asosiy sabab qon ivish tizimini (koagulyatsiyani) saqlab qolishdir.",
      "Gap issiqlik izolyatsiyasi va tomir spazmining oldini olish haqida ketmoqda.",
      "Hatto +25°C havoda ham og‘ir qon yo‘qotgan bemorda xavfli gipotermiya rivojlanadi.",
    ],
    explanation:
      "Yaradorning ho‘l kiyimini almashtirish, yer sovug‘idan ajratish va termo-adyolga o‘rash MARCH algoritmining «H» bosqichidir.",
  },
  {
    id: "extra-combat-21",
    cat: "combat",
    combatBranch: "mutaxasis",
    difficulty: "professor",
    principle: "Mutaxasis · Topografik nishablik hisobi",
    q: "1:50 000 masshtabli topografik xaritada qo‘shni gorizontallar oralig‘i 10 m, xaritada esa ular orasidagi gorizontal masofa 2 mm ni tashkil etsa, joydagi haqiqiy masofa va nishablik taxminan qancha?",
    options: [
      "Masofa 100 m; nishablik 10% (~6°)",
      "Masofa 50 m; nishablik 20% (~12°)",
      "Masofa 200 m; nishablik 5% (~3°)",
      "Masofa 1000 m; nishablik 1% (~0,6°)",
    ],
    rationales: [
      "1:50 000 masshtabda 1 mm = 50 m, demak 2 mm = 100 m. Balandlik farqi Δh = 10 m bo‘lgani uchun qiyalik 10/100 = 0,10 (10%), burchagi tg⁻¹(0,1) ≈ 5,7° (~6°).",
      "50 m masofa 1 mm ga to‘g‘ri keladi, 2 mm ga emas.",
      "200 m masofa 1:100 000 masshtabdagi 2 mm ga to‘g‘ri keladi.",
      "1000 m masofa 1:50 000 xaritada 20 mm (2 sm) bo‘ladi.",
    ],
    explanation:
      "Xaritadagi gorizontallar zichligi texnika va piyoda qo‘shinlar o‘ta oladigan qiyalik burchagini baholashda qo‘llaniladi.",
  },
  {
    id: "extra-combat-22",
    cat: "combat",
    combatBranch: "mutaxasis",
    difficulty: "advanced",
    principle: "Mutaxasis · Radioaloqa va relef ta’siri",
    q: "VHF/UHF diapazonidagi portativ taktik radiostansiyalar orasida tog‘ tizmasi yoki baland bino to‘siq bo‘lib qolganda aloqani tiklashning eng tezkor muhandislik-taktik chorasi qaysi?",
    options: [
      "Yuqori nuqtaga ko‘tarilish yoki oraliq retranslyator o‘rnatish",
      "Mikrofonga iloji boricha baland ovozda gapirib, uzatish modulatsiyasini oshirish",
      "Stansiyaning quvvatini o‘zgartirmay, boshqa chastota bandini sinab ko‘rish",
      "Radiostansiyani yer sathidan chuqur okop tubiga tushirib ekranlashdan saqlash",
    ],
    rationales: [
      "UKV (VHF/UHF) to‘lqinlari asosan to‘g‘ri ko‘rinish bo‘ylab tarqaladi; antenna balandligi va retranslyator masofani keskin oshiradi.",
      "Ovoz balandligi radiochastotaning to‘siqdan o‘tish qobiliyatini oshirmaydi, aksincha modulatsiyani buzadi.",
      "To‘g‘ri ko‘rinish yo‘q bo‘lganda diapazon almashtirish tog‘ to‘sig‘ini o‘zi yengib o‘tolmaydi.",
      "Chuqur okop to‘lqinlarni ekranlab, aloqa masofasini keskin qisqartiradi.",
    ],
    explanation:
      "«Balandlik + Retranslyatsiya» — ultra qisqa to‘lqinli taktik radioaloqaning oltin qoidasidir.",
  },
  {
    id: "extra-combat-23",
    cat: "combat",
    combatBranch: "mutaxasis",
    difficulty: "advanced",
    principle: "Mutaxasis · Kichik dronlar (UAV) va batareya rejimi",
    q: "Sovuq ob-havo (−10°C atrofida) sharoitida razvedka kvadrokopteri (LiPo akkumulyatorli UAV) uchishidan oldin operator qaysi majburiy tayyorgarlikni bajarishi shart?",
    options: [
      "Batareyani ~+20°C iliq saqlab uchirish va parvoz vaqti ~30% qisqarishini hisoblash",
      "Akkumulyatorni uchishdan oldin tashqi haroratga moslash uchun qorda sovitib olish",
      "Qishki sovuqda ham yozgi maksimal masofagacha batareya 5% qolguncha uchirish",
      "Sovuqda parraklar aylanishini tezlashtirish uchun qalin moy surtish",
    ],
    rationales: [
      "Sovuqda LiPo ichki qarshiligi oshadi, kuchlanish tez tushib ketadi («voltage sag»); iliq batareya va erta qaytish droni yo‘qotmaslikni ta’minlaydi.",
      "Muzlagan batareya yuklama ostida bir zumda o‘chib qoladi.",
      "5% zaxiragacha kutish droni qaytish yo‘lida qulatadi — sovuqda 30% dan qaytish ma’qul.",
      "Parraklarda moy chang va muz to‘playdi, muvozanatni buzadi.",
    ],
    explanation:
      "Batareya issiqligini saqlash va xavfsiz qaytish chegarasini ko‘tarish qishki UAV ekspluatatsiyasining bosh qoidasidir.",
  },
  {
    id: "extra-combat-24",
    cat: "combat",
    combatBranch: "mutaxasis",
    difficulty: "standard",
    principle: "Mutaxasis · Zirhli texnika va aloqa vositalari (Shlemofon)",
    q: "Zirhli texnika (tank/BMP) ekipajining shlemofoni tarkibiga kiruvchi laringofon nima vazifani bajaradi?",
    options: [
      "Shovqinsiz bo‘yin tebranishidan ichki aloqani tiniq uzatish",
      "Zirhli mashinaning lazer nishonlagich blokini sovitib turish",
      "Radiostansiya quvvat kuchlanishini avtomatik barqarorlash",
      "Tashqi radioto‘lqinlarni yo‘naltiruvchi antennani sozlash",
    ],
    rationales: [
      "Laringofon tovush tebranishini havodan emas, bo‘yin mushaklari kontaktidan olgani uchun dvigatel shovqini (~110 dB) ichida ham nutq aniq eshitiladi.",
      "Optik-lazer tizimlari alohida bloklarda joylashgan.",
      "Tibbiy telemetriya laringofon vazifasiga kirmaydi.",
      "Laringofon faqat akustik-elektrik mikrofon vazifasini bajaradi.",
    ],
    explanation:
      "Ekipaj ichki aloqasining (TPU) ishonchliligi jangovar harakatlar muvofiqligini belgilaydi.",
  },
  {
    id: "extra-combat-25",
    cat: "combat",
    combatBranch: "mutaxasis",
    difficulty: "standard",
    principle: "Mutaxasis · RKBM (Kimyoviy va radiatsion muhofaza)",
    q: "Shaxsiy kimyoviy himoya vositasi — gazniqob (protivogaz) kiyish me’yorini bajarishda harbiy xizmatchining eng birinchi refleks harakati nima bo‘lishi kerak?",
    options: [
      "Ko‘zni yumib nafasni ushlash, niqobni kiyish va chuqur nafas chiqarib tozalash",
      "Avval chuqur nafas olib, keyin shoshilmasdan gazniqob sumkasini ochib kiyish",
      "Niqobni yuzga taqqandan so‘ng darhol ko‘zoynak oynasini yechib artib tekshirish",
      "Niqobni to‘liq taqmasdan filtr klapani orqali og‘izdan nafas olib ko‘rish",
    ],
    rationales: [
      "Nafasni ushlash zaharli moddani o‘pkaga tortmaslik, kuchli nafas chiqarish (vydox) esa niqob ostidagi zararlangan havoni chiqarib yuborish uchun zarur.",
      "«Gaz!» komandasida nafas olish zaharlanishga olib keladi.",
      "Niqobning germetikligi yechilmasdan kaft bilan filtr teshigini berkitib tekshiriladi.",
      "Ko‘z va shilliq qavatlar ham himoya ostida bo‘lishi shart.",
    ],
    explanation:
      "Nafasni to‘xtatish → niqobni kiyish → keskin nafas chiqarish tartibi me’yorning hayotiy asosidir.",
  },

  // ===================== LOGIC (20 ta -> jami 150 ta) =====================
  {
    id: "extra-logic-1",
    cat: "logic",
    difficulty: "professor",
    principle: "De Morgan qonuni · Mantiqiy inkor",
    q: "«Loyiha hisoboti o‘z vaqtida topshirildi VA server barqaror ishladi» hukmining mantiqiy inkori (aynan teskari haqiqati) qaysi?",
    options: [
      "Loyiha hisoboti o‘z vaqtida topshirilmadi YOKI server barqaror ishlamadi.",
      "Loyiha hisoboti o‘z vaqtida topshirilmadi VA server ham barqaror ishlamadi.",
      "Agar hisobot topshirilsa, server barqaror ishlaydi.",
      "Server yaxshi ishladi, lekin hisobot kech qolmadi.",
    ],
    rationales: [
      "De Morgan qonuniga ko‘ra ¬(A ∧ B) ≡ (¬A ∨ ¬B): «va» bog‘lovchisining inkori «yoki» ga aylanadi — kamida bittasi bajarilmagan bo‘ladi.",
      "Faqat ¬A ∧ ¬B emas; bittasi buzilsa ham «va» hukmi yolg‘onga aylanadi.",
      "Bu implikatsiya, inkor emas.",
      "Bu asl hukmning o‘ziga teng.",
    ],
    explanation:
      "¬(A VA B) = (¬A YOKI ¬B) — ikki shartdan kamida bittasining buzilishi.",
  },
  {
    id: "extra-logic-2",
    cat: "logic",
    difficulty: "advanced",
    principle: "Sillogizm va to‘plam munosabati",
    q: "Berilgan: 1) Barcha astronomlar teleskop ishlatadi. 2) Ba’zi fiziklar astronom. Shu ikki fakt asosida qaysi xulosa 100% muqarrar?",
    options: [
      "Ba’zi fiziklar teleskop ishlatadi.",
      "Barcha fiziklar teleskop ishlatadi.",
      "Teleskop ishlatadiganlarning barchasi fizik.",
      "Hech bir fizik astronom emas.",
    ],
    rationales: [
      "Astronom bo‘lgan o‘sha fiziklar avtomatik ravishda «teleskop ishlatadiganlar» to‘plamiga kiradi.",
      "«Ba’zi»dan «barcha» xulosasini chiqarib bo‘lmaydi.",
      "Teskari kiritish (konversiya) xatosi.",
      "Ikkinchi shartga to‘g‘ridan-to‘g‘ri zid.",
    ],
    explanation: "Umumiy + qisman shartdan faqat qisman xulosa chiqariladi.",
  },
  {
    id: "extra-logic-3",
    cat: "logic",
    difficulty: "professor",
    principle: "Zaruriy va yetarli shart",
    q: "«Kompyuter dasturi ishga tushishi uchun elektr tokining bo‘lishi zarur, ammo yetarli emas» degan fikr nimani anglatadi?",
    options: [
      "Toksiz tizim ishlamaydi, ammo tok bo‘lsa ham kod yoki OS xatosi bo‘lsa tushmaydi",
      "Elektr toki mavjud bo‘lgan har qanday vaziyatda dastur xatosiz ishga tushaveradi",
      "Dastur ishga tushmasa, demak elektr tarmog‘ida albatta uzilish sodir bo‘lgan",
      "Elektr toki bo‘lmasa ham operatsion tizim to‘g‘ri yozilgan bo‘lsa ishga tushaveradi",
    ],
    rationales: [
      "Zaruriy shart bajarilmasa natija umuman bo‘lmaydi; ammo natija uchun boshqa shartlar ham (soz tizim, to‘g‘ri kod) lozim.",
      "Bu zaruriy shartni yetarli shart bilan almashtirib yuborish xatosidir.",
      "Dastur tok bor paytda ham boshqa sabablar (xotira, OS) tufayli ishga tushmasligi mumkin.",
      "Zaruriy shart inkor qilingan: toksiz tizim ishga tushmaydi.",
    ],
    explanation:
      "Mantiqiy tahlilda zaruriy shartni yetarli shartdan ajrata bilish xatolarning oldini oladi.",
  },
  {
    id: "extra-logic-4",
    cat: "logic",
    difficulty: "advanced",
    principle: "Rostgo‘y va yolg‘onchi mantiqiy masalasi",
    q: "Ikki mantiqiy robotdan biri faqat rost, ikkinchisi faqat yolg‘on gapiradi. 1-robot: «Ikkalamizdan kamida bittamiz yolg‘onchimiz» dedi. 1-robot va 2-robot kimlar?",
    options: [
      "1-robot rostgo‘y, 2-robot yolg‘onchi.",
      "1-robot yolg‘onchi, 2-robot rostgo‘y.",
      "Ikkalasi ham rostgo‘y.",
      "Ikkalasi ham yolg‘onchi.",
    ],
    rationales: [
      "Agar 1-robot yolg‘onchi bo‘lganida «kamida bittamiz yolg‘onchi» gapi rost bo‘lib qolar edi (ziddiyat!). Demak 1-robot rostgo‘y; gapi rost bo‘lishi uchun 2-robot yolg‘onchi.",
      "1-robot yolg‘onchi bo‘lsa, u o‘zining yolg‘onchiligini tasdiqlab rost gapirgan bo‘lardi.",
      "Shartga ko‘ra biri rost, biri yolg‘on.",
      "Yolg‘onchi rost xulosa bera olmaydi.",
    ],
    explanation:
      "Qarama-qarshilik usuli (reductio ad absurdum) bir zumda yechim beradi.",
  },
  {
    id: "extra-logic-5",
    cat: "logic",
    difficulty: "advanced",
    principle: "Tartib munosabati",
    q: "Alisher, Bekzod, Dilshod va Farrux olimpiada yakunida ketma-ket ball to‘plashdi. Bekzod Alisherdan yuqori, lekin Farruxdan past o‘rin oldi. Dilshod esa Alisherdan keyin keldi. Birinchi o‘rinni kim olgan?",
    options: ["Farrux.", "Bekzod.", "Alisher.", "Dilshod."],
    rationales: [
      "Shartlardan tartib tiklanadi: Farrux > Bekzod > Alisher > Dilshod. Demak birinchi — Farrux.",
      "Bekzod Farruxdan keyin turibdi.",
      "Alisher Bekzoddan keyin turibdi.",
      "Dilshod eng oxirida turibdi.",
    ],
    explanation:
      "Tengsizlik zanjirini tuzish (F > B > A > D) tartib masalalarini xatosiz yechadi.",
  },
  {
    id: "extra-logic-6",
    cat: "logic",
    difficulty: "professor",
    principle: "Kontrapozitsiya (P → Q ≡ ¬Q → ¬P)",
    q: "«Agar laboratoriyada qizil chiroq yongan bo‘lsa, u holda kirish eshigi yopiq». Ushbu hukm bilan mantiqan AYNAN TENG bo‘lgan hukm qaysi?",
    options: [
      "Agar kirish eshigi ochiq bo‘lsa, demak qizil chiroq yonmagan.",
      "Agar qizil chiroq yonmagan bo‘lsa, kirish eshigi albatta ochiq.",
      "Agar kirish eshigi yopiq bo‘lsa, qizil chiroq albatta yongan.",
      "Qizil chiroq yonishi eshik yopiqligiga bog‘liq emas.",
    ],
    rationales: [
      "P → Q hukmi faqat ¬Q → ¬P kontrapozitsiyasi bilan mantiqan ekvivalentdir.",
      "Bu teskari hukm (¬P → ¬Q) bo‘lib, majburiy to‘g‘ri emas (boshqa sabab bilan ham eshik yopiq bo‘lishi mumkin).",
      "Bu konversiya (Q → P) xatosidir.",
      "Berilgan asosiy shartni inkor qiladi.",
    ],
    explanation:
      "Faqat kontrapozitsiya asl shartli hukmning kuchini 100% saqlab qoladi.",
  },
  {
    id: "extra-logic-7",
    cat: "logic",
    difficulty: "standard",
    principle: "Sonli qonuniyat tahlili",
    q: "Ketma-ketlikni davom ettiring: 2, 6, 12, 20, 30, ?",
    options: ["42", "38", "40", "44"],
    rationales: [
      "Hadlar orasidagi farqlar +4, +6, +8, +10, +12 tarzida ortib bormoqda (yoki n·(n+1): 6×7 = 42).",
      "Farq +8 ga tushirilgan.",
      "Farq o‘zgarmas +10 deb olingan.",
      "Farq +14 deb oshirib yuborilgan.",
    ],
    explanation:
      "Birinchi ayirmalar qatorini tekshirish qonuniyatni darhol ochadi.",
  },
  {
    id: "extra-logic-8",
    cat: "logic",
    difficulty: "advanced",
    principle: "Dirixle (kabutarlar) prinsipi",
    q: "Qorong‘u javonda 10 ta qora, 10 ta yashil va 10 ta ko‘k rangli ruchka aralash yotibdi. Qaramasdan kamida BITTA bir xil rangli juftlik (2 ta bir xil) chiqishi uchun eng kamida nechta ruchka olish kerak?",
    options: ["4 ta", "3 ta", "11 ta", "21 ta"],
    rationales: [
      "3 ta xil rang bor; eng noqulay holda dastlabki 3 tasi uch xil rangda chiqadi. 4-chisi albatta oldingi uch rangdan birini takrorlab juftlik hosil qiladi.",
      "3 ta olinganda uchalasi har xil (1 qora, 1 yashil, 1 ko‘k) bo‘lib qolishi mumkin.",
      "11 ta — aniq bir xil rangdagi juftlik kafolati uchun emas.",
      "21 ta — aniq belgilangan bitta rangdan olish uchun kerak.",
    ],
    explanation:
      "Eng yomon holat (worst-case) tahlili: ranglar soni + 1 = 3 + 1 = 4.",
  },
  {
    id: "extra-logic-9",
    cat: "logic",
    difficulty: "advanced",
    principle: "Shartli istisno · «Yoki» tahlili",
    q: "«Kutubxona navbatchiligida yo Sardor, yo Jasur turibdi» va «Jasur hozir matematika seminarida (kutubxonada emas)» faktlaridan qaysi xulosa chiqadi?",
    options: [
      "Kutubxonada Sardor navbatchilik qilmoqda.",
      "Kutubxonada ikkalasi ham yo‘q.",
      "Sardor ham seminarda.",
      "Kim navbatchi ekanini aniqlab bo‘lmaydi.",
    ],
    rationales: [
      "Diz’yunktiv sillogizm (A ∨ B va ¬B ⇒ A): Jasur seminarda bo‘lgani uchun albatta Sardor kutubxonada.",
      "Birinchi shart kutubxona bo‘sh emasligini kafolatlaydi.",
      "Sardor kutubxonada bo‘lishi shart.",
      "Ikki shart birgalikda yagona yechimni beradi.",
    ],
    explanation:
      "Diz’yunktiv sillogizm: muqobil variantlardan biri inkor qilinsa, ikkinchisi tasdiqlanadi.",
  },
  {
    id: "extra-logic-10",
    cat: "logic",
    difficulty: "professor",
    principle: "Statistik tuzoq · Bazaviy nisbat",
    q: "Shahar yo‘l tahlilida jami 100 ta avtobusdan 90 tasi jadvalga aniq rioya qilgani aniqlandi. Shu bilan birga mikroavtobuslar soni avtobuslardan 10 barobar ko‘p edi. Qaysi xulosa NOTO‘G‘RI?",
    options: [
      "Mutlaq sonda ko‘proq kechikishlar avtobuslarda kuzatilgan",
      "Avtobuslarning 90% i belgilangan jadvalga amal qilgan",
      "Avtobuslarning 10 tasi belgilangan jadvaldan kechikkan",
      "Mikroavtobuslar ulushisiz umumiy foiz chiqarilmaydi",
    ],
    rationales: [
      "Mikroavtobuslar soni 1000 ta bo‘lsa, ularning atigi 2% kechikishi (20 ta) ham avtobuslardagi 10 tadan ko‘p bo‘ladi — bazalar farqi berilmagan.",
      "90/100 = 90% — matematik to‘g‘ri fakt.",
      "100 − 90 = 10 ta — to‘g‘ri fakt.",
      "Mikroavtobuslar kechikishi foizi berilmagani sababli bu fikr ham to‘g‘ri.",
    ],
    explanation:
      "Foiz va mutlaq sonlarni turli bazalarda aralashtirish — eng ko‘p uchraydigan tahlil xatosidir.",
  },
  {
    id: "extra-logic-11",
    cat: "logic",
    difficulty: "standard",
    principle: "Analogiya mantiqi",
    q: "«Termometr : Harorat» juftligiga ma’no va vazifa jihatdan eng mos keladigan juftlik qaysi?",
    options: [
      "Sekundomer : Vaqt",
      "Barometr : Tezlik",
      "Kompas : Balandlik",
      "Ampermetr : Kuchlanish",
    ],
    rationales: [
      "Termometr haroratni o‘lchovchi asbob bo‘lgani kabi, sekundomer vaqtni aniq o‘lchovchi asbobdir.",
      "Barometr tezlikni emas, atmosfera bosimini o‘lchaydi.",
      "Kompas balandlikni emas (u altimetr), ufq yo‘nalishini (azimutni) ko‘rsatadi.",
      "Ampermetr kuchlanishni emas (u voltmetr), tok kuchini o‘lchaydi.",
    ],
    explanation:
      "Asbob va uning o‘lchaydigan fizik kattaligi o‘rtasidagi aniq moslik saqlanishi kerak.",
  },
  {
    id: "extra-logic-12",
    cat: "logic",
    difficulty: "advanced",
    principle: "Qaror daraxti va cheklovlar",
    q: "3 ta quti (1, 2, 3) dan faqat bittasida laboratoriya kaliti bor. 1-quti yorlig‘ida «Kalit bu yerda emas», 2-qutida «Kalit 1-qutida», 3-qutida «Kalit 3-qutida emas» deb yozilgan. Agar yorliqlardan FAQAT BITTASI rost bo‘lsa, kalit qaysi qutida?",
    options: ["3-qutida.", "1-qutida.", "2-qutida.", "Yechim mavjud emas."],
    rationales: [
      "Kalit 3-qutida bo‘lganda: 1-yorliq («1-da emas») rost, 2-yorliq («1-da») yolg‘on, 3-yorliq («3-da emas») ham yolg‘on — shartga ko‘ra faqat 1 ta yorliq rost chiqadi.",
      "Agar kalit 1-qutida bo‘lsa, 2-yorliq ham, 3-yorliq ham rost bo‘lib qoladi (2 ta rost).",
      "Agar kalit 2-qutida bo‘lsa, 1-yorliq ham, 3-yorliq ham rost bo‘ladi (2 ta rost).",
      "Uch variantdan faqat 3-quti barcha mantiqiy shartlarni qanoatlantiradi.",
    ],
    explanation:
      "Har bir qutini gipoteza sifatida tekshirsak, faqat 3-qutida bitta rost yorliq qoladi.",
  },
  {
    id: "extra-logic-13",
    cat: "logic",
    difficulty: "standard",
    principle: "To‘plamlar kesishmasi (Eyler-Venn)",
    q: "40 nafar talabadan 26 tasi ingliz tilini, 18 tasi nemis tilini biladi, 4 nafari esa bu ikkala tildan birortasini ham bilmaydi. Necha nafar talaba IKKALA tilni ham biladi?",
    options: ["8 nafari", "4 nafari", "12 nafari", "6 nafari"],
    rationales: [
      "Kamida bitta tilni biluvchilar 40 − 4 = 36 kishi. Kesishma formulasi: 26 + 18 − 36 = 8 kishi.",
      "4 — ikkala tilni ham bilmaydiganlar soni, kesishma emas.",
      "Umumiy 40 dan ayirishda bilmaydigan 4 nafar hisobga olinmagan.",
      "Faqat bir to‘plamni ayirish xatosi.",
    ],
    explanation:
      "|A ∪ B| = |A| + |B| − |A ∩ B| formulasiga ko‘ra 36 = 26 + 18 − x ⇒ x = 8.",
  },
  {
    id: "extra-logic-14",
    cat: "logic",
    difficulty: "professor",
    principle: "Rostgo‘y va yolg‘onchi paradoksi",
    q: "Mantiqiy orolda rostgo‘ylar faqat rost, yolg‘onchilar faqat yolg‘on gapiradi. X shunday dedi: «Men ham, Y ham yolg‘onchimiz». X va Y kimlar?",
    options: [
      "X — yolg‘onchi, Y — rostgo‘y.",
      "Ikkalasi ham yolg‘onchi.",
      "X — rostgo‘y, Y — yolg‘onchi.",
      "Ikkalasi ham rostgo‘y.",
    ],
    rationales: [
      "Rostgo‘y o‘zini yolg‘onchi deyishi mumkin emas, demak X — yolg‘onchi. Uning «ikkalasi yolg‘onchi» gapi yolg‘on bo‘lishi uchun Y albatta rostgo‘y bo‘lishi shart.",
      "Agar ikkalasi yolg‘onchi bo‘lsa, X ning gapi rost bo‘lib qolar edi — bu ziddiyat.",
      "Rostgo‘y «men yolg‘onchiman» deya olmaydi.",
      "Agar X rostgo‘y bo‘lsa, o‘zini yolg‘onchi demas edi.",
    ],
    explanation:
      "«A va B» kon’yunksiyasi A rost bo‘la turib yolg‘on bo‘lishi uchun B albatta inkor qilinishi kerak.",
  },
  {
    id: "extra-logic-15",
    cat: "logic",
    difficulty: "standard",
    principle: "Sillogizm va qaytarish qoidasi",
    q: "«Barcha kimyogarlar laboratoriya qoidasiga rioya qiladi. Ba’zi qoidaga rioya qiluvchilar biologlardir» asoslaridan qaysi xulosa ALBATTA to‘g‘ri chiqadi?",
    options: [
      "Ba’zi biologlar qoidaga rioya qiladi",
      "Barcha biologlar kimyogarlardir",
      "Ba’zi kimyogarlar albatta biolog",
      "Hech bir biolog kimyogar emas",
    ],
    rationales: [
      "«Ba’zi A lar B» hukmidan mantiqan «Ba’zi B lar A» (ba’zi biologlar qoidaga rioya qiladi) xulosasi doimo to‘g‘ri kelib chiqadi.",
      "O‘rta tushuncha ikkala holda ham umumlashtirilmagani uchun bu xulosa chiqmaydi.",
      "Biologlar boshqa qoidaga rioya qiluvchilar guruhiga kirishi mumkin.",
      "Kimyogarlar va biologlar to‘plami kesishishi ham mumkin.",
    ],
    explanation:
      "I-turdagi juz’iy tasdiq hukmi (Ba’zi S — P) oddiy almashtirish orqali (Ba’zi P — S) natijasini kafolatlaydi.",
  },
  {
    id: "extra-logic-16",
    cat: "logic",
    difficulty: "standard",
    principle: "Tartib munosabatlari tizimi",
    q: "Beshta talaba (A, B, C, D, E) navbatda ketma-ket bitta qatorda turibdi. E eng oldinda (1-o‘rinda), D esa eng oxirida (5-o‘rinda) turibdi. Ma’lumki, B talaba C dan oldinroqda, C esa A dan oldinroqda turibdi. B nechanchi o‘rinda?",
    options: ["2-o‘rinda", "3-o‘rinda", "4-o‘rinda", "Aniqlab bo‘lmaydi"],
    rationales: [
      "1-o‘rin E va 5-o‘rin D band bo‘lgach, qolgan 2, 3, 4-o‘rinlar B → C → A tartibida joylashishi shart; demak B = 2, C = 3, A = 4.",
      "3-o‘rinda C turibdi, B undan oldin kelishi kerak.",
      "4-o‘rinda A turibdi.",
      "Barcha cheklovlar yagona aniq joylashuvni belgilaydi.",
    ],
    explanation:
      "Transitiv tartib (B < C < A) chekka nuqtalar orasidagi uchta o‘rinni bir qiymatli to‘ldiradi.",
  },
  {
    id: "extra-logic-17",
    cat: "logic",
    difficulty: "standard",
    principle: "Vaqt va kun siljishi",
    q: "Agar bugundan 3 kun keyingi kun shanba bo‘lsa, kechadan 2 kun oldingi kun haftaning qaysi kuni bo‘lgan?",
    options: ["Yakshanba", "Dushanba", "Seshanba", "Payshanba"],
    rationales: [
      "Bugun + 3 = Shanba ⇒ Bugun = Chorshanba. Kecha = Seshanba, undan 2 kun oldin = Yakshanba.",
      "Dushanba — kechadan 1 kun oldingi kun.",
      "Seshanba — kechagi kun.",
      "Payshanba — ertangi kun.",
    ],
    explanation:
      "Chorshanba asosiy nuqta qilib olinsa, orqaga 3 kun yurish Yakshanbani beradi.",
  },
  {
    id: "extra-logic-18",
    cat: "logic",
    difficulty: "advanced",
    principle: "Umumiy kvantifikatorni inkor qilish",
    q: "«Barcha talabalar laboratoriya ishini xatosiz bajardi» degan hukmning mantiqiy inkori qaysi?",
    options: [
      "Kamida bitta talaba laboratoriya ishini xato bilan bajardi.",
      "Hech bir talaba ishni xatosiz bajarmadi.",
      "Talabalarning ko‘pchiligi ishni xatosiz bajara olmadi.",
      "Ba’zi talabalar laboratoriya ishini muddatidan kech topshirdi.",
    ],
    rationales: [
      "«Barcha X lar P» hukmining aniq inkori «Kamida bitta X P emas» (¬(∀x P(x)) ≡ ∃x ¬P(x)) ko‘rinishida bo‘ladi.",
      "Bu «hech kim bajarmadi» degan kuchli qarama-qarshi da’vo bo‘lib, qat’iy mantiqiy inkor emas.",
      "«Ko‘pchiligi» sharti ortiqcha cheklov qo‘shadi (1 ta xato ham inkor uchun yetarli).",
      "Topshirish muddati xatosizlik haqidagi asl mulohazaga aloqador emas.",
    ],
    explanation:
      "Umumiylik kvantorining inkori mavjudlik kvantori bilan almashtiriladi.",
  },
  {
    id: "extra-logic-19",
    cat: "logic",
    difficulty: "professor",
    principle: "Axborot entropiyasi va tarozi mantiqi",
    q: "Tashqi ko‘rinishi bir xil 9 ta laboratoriya shariklaridan faqat bittasi ichi bo‘shligi sababli biroz yengilroq. Toshsiz ikki pallali tarozida eng kamida nechta o‘lchashda yengil sharikni 100% kafolat bilan topish mumkin?",
    options: [
      "2 ta o‘lchashda",
      "3 ta o‘lchashda",
      "4 ta o‘lchashda",
      "1 ta o‘lchashda",
    ],
    rationales: [
      "1-o‘lchashda 3 tadan 3 taga qo‘yiladi (3 ta teng guruhdan yengili aniqlanadi). 2-o‘lchashda o‘sha 3 tadan 1 tadan 1 taga qo‘yilib aniq sharik topiladi (3² = 9).",
      "3 ta o‘lchash 27 tagacha sharikni tekshirish uchun yetadi, 9 ta uchun 2 ta kifoya.",
      "Oddiy ketma-ket solishtirish samarali uchlik bo‘lish usulidan ko‘proq urinish talab qiladi.",
      "1 ta o‘lchash eng ko‘pi 3 ta holatni ajrata oladi, 9 tani emas.",
    ],
    explanation:
      "Ikki pallali tarozi har gal 3 ta teng ehtimolli natija beradi: log₃(9) = 2.",
  },
  {
    id: "extra-logic-20",
    cat: "logic",
    difficulty: "advanced",
    principle: "Kontrapozitsiya (Ekvivalent shart)",
    q: "«Agar svetofor yashil bo‘lmasa, poyezd harakatlanmaydi» hukmiga mantiqan teng kuchli (ekvivalent) hukm qaysi?",
    options: [
      "Agar poyezd harakatlanayotgan bo‘lsa, svetofor albatta yashildir.",
      "Agar svetofor yashil bo‘lsa, poyezd albatta harakatlanadi.",
      "Agar svetofor yashil bo‘lmasa, poyezd tezlashishi ham mumkin.",
      "Poyezd to‘xtab turgan bo‘lsa, svetofor albatta qizil yonib turibdi.",
    ],
    rationales: [
      "(¬Y ⇒ ¬H) implikatsiyasining kontrapozitsiyasi (H ⇒ Y) dir: poyezd harakatlanishi svetofor yashil ekanini kafolatlaydi.",
      "Teskari implikatsiya (Y ⇒ H) berilgan shartdan kelib chiqmaydi — boshqa sabab bilan to‘xtab turishi mumkin.",
      "Bu berilgan asosiy qoidaga bevosita ziddir.",
      "Teskari invers xato: poyezd yashil chiroqda ham bekatda to‘xtab turishi mumkin.",
    ],
    explanation:
      "Implikatsiya faqat o‘z kontrapozitsiyasi bilan to‘liq ekvivalentdir.",
  },

  // ===================== MATH (+10 -> jami 140 ta) =====================
  {
    id: "extra-math-1",
    cat: "math",
    difficulty: "standard",
    principle: "Ketma-ket foiz o‘zgarishi",
    q: "Kitob narxi avval 20% ga oshirildi, so‘ngra yangi narxdan 20% ga arzonlashtirildi. Dastlabki narxga nisbatan narx qanday o‘zgardi?",
    options: ["4% ga kamaydi", "O‘zgarmadi, 0%", "4% ga oshdi", "2% ga kamaydi"],
    rationales: [
      "1,00 · 1,20 · 0,80 = 0,96, ya’ni dastlabki narx 4% ga kamaydi.",
      "Foizlar turli bazalardan (100% va 120% dan) hisoblangani uchun bir-birini qoplamaydi.",
      "Kamayish kattaroq bazadan olingani uchun natija 100% dan past bo‘ladi.",
      "20% × 20% = 4% farq beradi, 2% emas.",
    ],
    explanation:
      "Ketma-ket +p% va −p% o‘zgarish har doim (p²/100)% kamayishga olib keladi.",
  },
  {
    id: "extra-math-2",
    cat: "math",
    difficulty: "advanced",
    principle: "Eritma va konsentratsiya tenglamasi",
    q: "300 g 20% li tuz eritmasiga necha gramm toza tuz qo‘shilsa, eritma konsentratsiyasi 25% ga yetadi?",
    options: ["20 g", "15 g", "25 g", "30 g"],
    rationales: [
      "Boshlang‘ich tuz: 300 · 0,20 = 60 g. (60 + x) / (300 + x) = 0,25 ⇒ 60 + x = 75 + 0,25x ⇒ 0,75x = 15 ⇒ x = 20 g.",
      "15 g qo‘shilganda umumiy massa 315 g ga oshgani unutilgan (75/315 ≈ 23,8%).",
      "25 g qo‘shilganda konsentratsiya 85/325 ≈ 26,15% bo‘lib ketadi.",
      "30 g qo‘shilganda 90/330 ≈ 27,3% bo‘ladi.",
    ],
    explanation:
      "Toza modda qo‘shilganda ham surat, ham umumiy eritma massasi (maxraj) bir xil x ga ortadi.",
  },
  {
    id: "extra-math-3",
    cat: "math",
    difficulty: "standard",
    principle: "Birgalikdagi ish unumdorligi",
    q: "Birinchi dasturchilar guruhi loyihani 12 soatda, ikkinchi guruh esa 6 soatda bajaradi. Ikkalasi birgalikda ishlasa, shu loyihani necha soatda yakunlaydi?",
    options: ["4 soatda", "9 soatda", "3 soatda", "6 soatda"],
    rationales: [
      "1 soatdagi umumiy ish: 1/12 + 1/6 = 3/12 = 1/4. Demak to‘liq ish 4 soatda tugaydi.",
      "O‘rtacha arifmetik (12+6)/2 noto‘g‘ri qo‘llanilgan — birgalikdagi ish tezroq bitadi.",
      "1/12 + 1/6 = 1/4 (1/3 emas).",
      "Ikkinchi guruhning bir o‘zi 6 soatda qiladi, yordam bilan albatta kamroq vaqt ketadi.",
    ],
    explanation: "Unumdorliklar qo‘shiladi: 1/T = 1/t₁ + 1/t₂.",
  },
  {
    id: "extra-math-4",
    cat: "math",
    difficulty: "standard",
    principle: "Geometrik nisbat · Silindr hajmi",
    q: "Silindr shaklidagi laboratoriya idishining radiusi 2 barobar oshirilib, balandligi 2 barobar kamaytirilsa, uning hajmi qanday o‘zgaradi?",
    options: [
      "2 barobar ortadi",
      "O‘zgarmaydi",
      "4 barobar ortadi",
      "2 barobar kamayadi",
    ],
    rationales: [
      "V = π·r²·h formulasida r² tufayli radius 2 barobar oshsa hajm 4 barobar ko‘payadi, h ni 2 ga bo‘lsak 4/2 = 2 barobar ortadi.",
      "Radius kvadrat darajada qatnashgani uchun o‘zgarishlar bir-birini tenglashtirmaydi.",
      "Balandlik 2 barobar kamaytirilgani e’tibordan chetda qolgan.",
      "Radius oshishi balandlik kamayishidan kuchliroq ta’sir ko‘rsatadi.",
    ],
    explanation: "V₂/V₁ = (2)² · (1/2) = 2.",
  },
  {
    id: "extra-math-5",
    cat: "math",
    difficulty: "advanced",
    principle: "Viyet teoremasi",
    q: "x² − 7x + 10 = 0 tenglamaning ildizlari x₁ va x₂ bo‘lsa, x₁² + x₂² ifodaning qiymatini toping.",
    options: ["29", "49", "19", "69"],
    rationales: [
      "x₁ + x₂ = 7 va x₁·x₂ = 10. Demak x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ = 49 − 20 = 29 (yoki ildizlar 2 va 5: 4 + 25 = 29).",
      "(x₁ + x₂)² dan 2x₁x₂ ayirilmay qolgan.",
      "49 − 30 xatosi.",
      "Minus o‘rniga +2x₁x₂ qo‘shib yuborilgan (49 + 20 = 69).",
    ],
    explanation:
      "Simmetrik ko‘phadlarni x₁+x₂ va x₁x₂ orqali ifodalash tezkor yechim beradi.",
  },
  {
    id: "extra-math-6",
    cat: "math",
    difficulty: "standard",
    principle: "Kombinatorika · Guruhlash",
    q: "6 nafar talabadan 2 kishilik olimpiada juftligini (tartib ahamiyatga ega emas) necha xil usulda tanlash mumkin?",
    options: ["15 xil", "30 xil", "12 xil", "36 xil"],
    rationales: [
      "C(6, 2) = (6 · 5) / 2! = 15 xil.",
      "O‘rinlashtirish A(6, 2) = 30 tartib muhim bo‘lgan juftliklar soni (bu yerda AB va BA bir xil juftlik).",
      "6 · 2 oddiy ko‘paytirish xatosi.",
      "6² takrorli tanlash xatosi.",
    ],
    explanation:
      "Tartib muhim bo‘lmaganda C(n, k) = n! / (k!(n−k)!) formulasi ishlatiladi.",
  },
  {
    id: "extra-math-7",
    cat: "math",
    difficulty: "advanced",
    principle: "Mustaqil hodisalar ehtimolligi",
    q: "Birinchi sportchining savatga to‘p tushirish ehtimoli 0,8 ga, ikkinchisiniki esa 0,7 ga teng. Ular bir vaqtda mustaqil ravishda bittadan to‘p otganda, savatga KAMIDA BITTASI tushish ehtimoli qancha?",
    options: ["0,94", "0,56", "0,75", "0,86"],
    rationales: [
      "Qarama-qarshi hodisa (ikkalasi ham tushmasligi): (1 − 0,8) · (1 − 0,7) = 0,2 · 0,3 = 0,06. Kamida bittasi tushishi = 1 − 0,06 = 0,94.",
      "0,8 · 0,7 = 0,56 — bu IKKALASI HAM tushish ehtimoli.",
      "O‘rtacha arifmetik (0,8 + 0,7)/2 mustaqil hodisalarning birlashma ehtimoli emas.",
      "Arifmetik ayirish xatosi (1 − 0,14).",
    ],
    explanation: "P(A ∪ B) = 1 − P(¬A)·P(¬B) eng ishonchli usuldir.",
  },
  {
    id: "extra-math-8",
    cat: "math",
    difficulty: "standard",
    principle: "Logarifmik tenglama",
    q: "log₂(x − 1) = 3 tenglamaning ildizini toping.",
    options: ["9", "7", "8", "10"],
    rationales: [
      "Logarifm ta’rifiga ko‘ra x − 1 = 2³ = 8 ⇒ x = 9.",
      "8 − 1 = 7 deb ishora teskari o‘tkazilgan.",
      "x − 1 o‘rniga bevosita x = 2³ = 8 olingan.",
      "3² + 1 = 10 deb asos va ko‘rsatkich almashtirib yuborilgan.",
    ],
    explanation: "logₐ(b) = c ⇔ b = aᶜ (bu yerda b = x − 1 > 0).",
  },
  {
    id: "extra-math-9",
    cat: "math",
    difficulty: "advanced",
    principle: "Arifmetik progressiya yig‘indisi",
    q: "Arifmetik progressiyada birinchi had a₁ = 5, ayirma d = 3 ga teng. Dastlabki 10 ta hadning yig‘indisi S₁₀ nechaga teng?",
    options: ["185", "160", "370", "215"],
    rationales: [
      "a₁₀ = 5 + 9·3 = 32. S₁₀ = ((a₁ + a₁₀)/2) · 10 = ((5 + 32)/2) · 10 = 37 · 5 = 185.",
      "(5 + 27)/2 · 10 = 160 (9·3=27 ga a₁=5 qo‘shilmay qolgan).",
      "2 ga bo‘lish unutilgan: (5 + 32) · 10 = 370.",
      "n = 10 o‘rniga 11 ta had olingandagi xato qiymat.",
    ],
    explanation: "Sₙ = (2a₁ + d(n − 1)) · n / 2.",
  },
  {
    id: "extra-math-10",
    cat: "math",
    difficulty: "standard",
    principle: "Pifagor teoremasi va yuz",
    q: "To‘g‘ri burchakli uchburchakning gipotenuzasi 13 sm, bitta kateti esa 5 sm ga teng. Uchburchakning yuzi necha sm²?",
    options: ["30 sm²", "60 sm²", "65 sm²", "24 sm²"],
    rationales: [
      "Ikkinchi katet = √(13² − 5²) = √144 = 12 sm. Yuz S = (5 · 12) / 2 = 30 sm².",
      "S = a · b formulada 2 ga bo‘lish unutilgan (5 · 12 = 60).",
      "Katetlar o‘rniga 5 · 13 = 65 olingan.",
      "6–8–10 Pifagor uchligi bilan adashtirib (6 · 8)/2 = 24 sm² olingan.",
    ],
    explanation:
      "5–12–13 Pifagor uchligidan ikkinchi katet 12 sm, yuzi esa ½·a·b = 30 sm².",
  },

  // ===================== PHYSICS (+10 -> jami 140 ta) =====================
  {
    id: "extra-physics-1",
    cat: "physics",
    difficulty: "standard",
    principle: "Nisbiy tezlik · Qarama-qarshi harakat",
    q: "Uzunligi 120 m bo‘lgan poyezd 10 m/s tezlik bilan, unga qarshi yo‘nalishda esa tezyurar elektrovoz 20 m/s tezlik bilan harakatlanmoqda. Elektrovoz poyezdning boshidan oxirigacha necha soniyada o‘tib ketadi?",
    options: ["4 soniyada", "12 soniyada", "6 soniyada", "3 soniyada"],
    rationales: [
      "Qarama-qarshi harakatda nisbiy tezlik v_nisb = 10 + 20 = 30 m/s. Vaqt t = L / v_nisb = 120 / 30 = 4 s.",
      "Bir tomonga quvish deb ayirib olingan: 120 / (20 − 10) = 12 s.",
      "Faqat elektrovoz tezligiga bo‘lingan: 120 / 20 = 6 s.",
      "120 / 40 noto‘g‘ri bo‘lish natijasi.",
    ],
    explanation:
      "Qarama-qarshi harakatda jismlarning yaqinlashish tezligi tezliklar yig‘indisiga teng.",
  },
  {
    id: "extra-physics-2",
    cat: "physics",
    difficulty: "advanced",
    principle: "Arximed kuchi va suzish sharti",
    q: "Zichligi 800 kg/m³ bo‘lgan yog‘och brusok toza suvda (zichligi 1000 kg/m³) suzmoqda. Brusok umumiy hajmining necha foizi suv sathidan YUQORIDA (chiqib) turadi?",
    options: ["20%", "80%", "25%", "50%"],
    rationales: [
      "Botgan qism ulushi ρ_jism / ρ_suyuqlik = 800 / 1000 = 80%. Demak suvdan chiqib turgan qism 100% − 80% = 20%.",
      "80% — suvga botgan qism, yuqorida qolgan qism emas.",
      "(1000 − 800)/800 = 25% deb maxraj noto‘g‘ri tanlangan.",
      "Faqat zichligi 500 kg/m³ bo‘lgan jismning yarmi suv ustida turadi.",
    ],
    explanation:
      "Suzish muvozanatida V_bot / V = ρ_jism / ρ_suyuqlik; chiqib turgan qism 1 − V_bot/V.",
  },
  {
    id: "extra-physics-3",
    cat: "physics",
    difficulty: "standard",
    principle: "Om qonuni va elektr quvvati",
    q: "220 V kuchlanishli tarmoqqa qarshiligi 44 Ω bo‘lgan elektr isitkich ulandi. Undan o‘tadigan tok kuchi I va quvvati P nimaga teng?",
    options: [
      "I = 5 A, P = 1100 Vt",
      "I = 10 A, P = 440 Vt",
      "I = 5 A, P = 220 Vt",
      "I = 4 A, P = 880 Vt",
    ],
    rationales: [
      "Om qonunidan I = U / R = 220 / 44 = 5 A. Quvvat P = U · I = 220 · 5 = 1100 Vt.",
      "Tok kuchi noto‘g‘ri ikkilangan: 10 A deb olinib quvvat xato hisoblangan.",
      "Quvvatni topishda I ga ko‘paytirish o‘rniga U ning o‘zi yozilgan.",
      "Bo‘lish xatosi: 220 / 44 = 5 A (4 A emas).",
    ],
    explanation: "I = U/R va P = U·I = U²/R.",
  },
  {
    id: "extra-physics-4",
    cat: "physics",
    difficulty: "advanced",
    principle: "Yupqa linza formulasi",
    q: "Fokus masofasi F = 20 sm bo‘lgan yig‘uvchi linzadan buyum d = 60 sm masofada joylashtirildi. Haqiqiy tasvir linzadan necha santimetr masofada hosil bo‘ladi?",
    options: ["30 sm", "40 sm", "15 sm", "60 sm"],
    rationales: [
      "1/F = 1/d + 1/f ⇒ 1/f = 1/20 − 1/60 = 2/60 = 1/30 ⇒ f = 30 sm.",
      "Oddiy ayirish xatosi: 60 − 20 = 40 sm.",
      "Qo‘shish xatosi: 1/20 + 1/60 = 4/60 ⇒ 15 sm (sochuvchi linza formulasi bilan adashtirilgan).",
      "Tasvir d = 2F = 40 sm bo‘lgandagina f = d bo‘ladi.",
    ],
    explanation:
      "Yig‘uvchi linzada d > 2F bo‘lsa, tasvir F va 2F oralig‘ida hosil bo‘ladi (20 < 30 < 40).",
  },
  {
    id: "extra-physics-5",
    cat: "physics",
    difficulty: "standard",
    principle: "Gidrostatik bosim",
    q: "Toza suv (ρ = 1000 kg/m³) havzasida 25 m chuqurlikda faqat suv ustuni hosil qiladigan gidrostatik bosim necha kPa ga teng? (g = 10 m/s²)",
    options: ["250 kPa", "25 kPa", "2500 kPa", "400 kPa"],
    rationales: [
      "p = ρ · g · h = 1000 · 10 · 25 = 250 000 Pa = 250 kPa.",
      "g = 10 m/s² ga ko‘paytirish unutilgan (25 kPa).",
      "1 kPa = 1000 Pa o‘tkazishda bir nol ortiqcha qo‘yilgan.",
      "Noto‘g‘ri koeffitsiyent bilan hisoblangan.",
    ],
    explanation:
      "Har 10 metr chuchuk suv chuqurligi taxminan 100 kPa (1 atm) qo‘shimcha bosim beradi.",
  },
  {
    id: "extra-physics-6",
    cat: "physics",
    difficulty: "standard",
    principle: "Issiqlik miqdori formulasi",
    q: "Massasi 2 kg bo‘lgan suvni (solishtirma issiqlik sig‘imi c = 4200 J/(kg·°C)) 20°C dan 70°C gacha isitish uchun qancha issiqlik miqdori kerak?",
    options: ["420 kJ", "588 kJ", "210 kJ", "840 kJ"],
    rationales: [
      "ΔT = 70 − 20 = 50°C. Q = c·m·ΔT = 4200 · 2 · 50 = 420 000 J = 420 kJ.",
      "ΔT o‘rniga oxirgi harorat 70°C qo‘yilgan: 4200 · 2 · 70 = 588 kJ.",
      "Massa m = 2 kg ga ko‘paytirilmay qolgan (210 kJ).",
      "Ortib ketgan koeffitsiyent bilan ikki barobar katta olingan.",
    ],
    explanation:
      "Isitishda faqat harorat o‘zgarishi ΔT = T₂ − T₁ hisobga olinadi.",
  },
  {
    id: "extra-physics-7",
    cat: "physics",
    difficulty: "standard",
    principle: "To‘lqin tezligi va uzunligi",
    q: "Tovush to‘lqini havoda 340 m/s tezlik bilan tarqalmoqda. Chastotasi 170 Hz bo‘lgan to‘lqinning uzunligi λ necha metrga teng?",
    options: ["2 m", "1 m", "4 m", "510 m"],
    rationales: [
      "λ = v / ν = 340 / 170 = 2 m.",
      "340 / 170 = 2 o‘rniga noto‘g‘ri qisqartirib 1 m olingan.",
      "Noto‘g‘ri ikkilangan natija.",
      "Tezlik va chastota o‘lchov birligiga qaramay qo‘shib yuborilgan.",
    ],
    explanation: "To‘lqin tezligi v = λ · ν bo‘lgani uchun λ = v / ν.",
  },
  {
    id: "extra-physics-8",
    cat: "physics",
    difficulty: "standard",
    principle: "Aylana bo‘ylab harakat tezlanishi",
    q: "Elektrokar radiusi R = 50 m bo‘lgan egri burilishdan v = 10 m/s tezlik bilan o‘tmoqda. Uning markazga intilma tezlanishi nechaga teng?",
    options: ["2 m/s²", "4 m/s²", "5 m/s²", "10 m/s²"],
    rationales: [
      "a = v² / R = 10² / 50 = 100 / 50 = 2 m/s².",
      "Tezlik va radius nisbati noto‘g‘ri ko‘paytirilib 4 m/s² deb topilgan.",
      "Teskari bo‘lish xatosi: 50 / 10 = 5 m/s².",
      "Tezlik qiymati bevosita tezlanish deb olingan.",
    ],
    explanation: "Markazga intilma tezlanish har doim a = v² / R bilan aniqlanadi.",
  },
  {
    id: "extra-physics-9",
    cat: "physics",
    difficulty: "advanced",
    principle: "Transformatorning o‘zgaruvchan tok nisbati",
    q: "Transformatorning birlamchi g‘altagida 400 ta, ikkilamchisida 100 ta o‘ram bor. Agar birlamchi g‘altakka 240 V o‘zgaruvchan kuchlanish berilsa, ikkilamchi g‘altakdan qancha kuchlanish olinadi (yo‘qotishlarsiz)?",
    options: ["60 V", "960 V", "120 V", "40 V"],
    rationales: [
      "U₁ / U₂ = N₁ / N₂ ⇒ U₂ = 240 · (100 / 400) = 60 V (pasaytiruvchi transformator).",
      "Teskari ko‘paytirish: 240 · 4 = 960 V (N₂ < N₁ bo‘lganda kuchlanish pasayadi, oshmaydi).",
      "Nisbat 1:2 deb noto‘g‘ri qisqartirilgan.",
      "240 / 6 noto‘g‘ri bo‘lish xatosi.",
    ],
    explanation:
      "O‘ramlar soni 4 barobar kam bo‘lsa, chiqish kuchlanishi ham 4 barobar kam bo‘ladi.",
  },
  {
    id: "extra-physics-10",
    cat: "physics",
    difficulty: "standard",
    principle: "Impulsning saqlanish qonuni",
    q: "Massasi 4 kg bo‘lgan aravacha 6 m/s tezlik bilan harakatlanib, tinch turgan 2 kg massali aravacha bilan mutlaq noelastik to‘qnashdi (birgalikda ketdi). To‘qnashuvdan keyingi umumiy tezlik qancha?",
    options: ["4 m/s", "3 m/s", "12 m/s", "6 m/s"],
    rationales: [
      "Impuls saqlanishidan: m₁v₁ = (m₁ + m₂)u ⇒ 4 · 6 = (4 + 2)u ⇒ u = 24 / 6 = 4 m/s.",
      "Ikkala massani teng deb o‘rtacha 6/2 = 3 m/s olingan.",
      "Faqat ikkinchi massaga bo‘lingan: 24 / 2 = 12 m/s.",
      "Tezlik o‘zgarmaydi deb hisoblangan — impuls saqlanishi e’tiborsiz qolgan.",
    ],
    explanation:
      "Mutlaq noelastik to‘qnashuvda jismlar umumiy (m₁+m₂) massa bilan harakatlanadi.",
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

export const EXTRA_CORE_QUESTIONS: Question[] = RAW_EXTRA_SEEDS.map(
  (seed, idx) => {
    const c = ((deterministicHash(seed.id) + idx) % 4) as 0 | 1 | 2 | 3;
    const aArr = seed.options.slice();
    const rArr = seed.rationales.slice();

    if (c !== 0) {
      [aArr[0], aArr[c]] = [aArr[c], aArr[0]];
      [rArr[0], rArr[c]] = [rArr[c], rArr[0]];
    }

    return {
      id: seed.id,
      cat: seed.cat,
      ...(seed.combatBranch ? { combatBranch: seed.combatBranch } : {}),
      difficulty: seed.difficulty,
      principle: seed.principle,
      q: seed.q,
      a: aArr as [string, string, string, string],
      c,
      explanation: seed.explanation,
      rationales: rArr as [string, string, string, string],
      source: "bank",
    };
  }
);
