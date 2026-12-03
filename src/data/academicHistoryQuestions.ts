import type { DifficultyLevel, Question } from "../types/quiz";

interface CoreSeed {
  id: string;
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

function buildMoralQuestions(seeds: CoreSeed[]): Question[] {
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
      cat: "moral",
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

const HISTORY_SEEDS: CoreSeed[] = [
  {
    id: "hist-1",
    difficulty: "standard",
    principle: "Muhammad ibn Muso al-Xorazmiy · Algebra",
    q: "Muhammad ibn Muso al-Xorazmiyning qaysi asari «algebra» fanining mustaqil ilmiy yo‘nalish sifatida shakllanishiga asos bo‘lgan?",
    options: [
      "«Hisob al-jabr val-muqobala» asari",
      "«Kitob al-qonun al-Mas’udiy» asari",
      "«Ziji jadidi Ko‘ragoniy» jadvali",
      "«Kitob al-manozir» asari",
    ],
    rationales: [
      "«Al-jabr» so‘zi algebra atamasining, olim nomining lotincha shakli esa «algoritm» tushunchasining manbaidir.",
      "«Qonuni Mas’udiy» Abu Rayhon Beruniyning astronomik-geografik asaridir.",
      "«Ziji jadidi Ko‘ragoniy» Mirzo Ulug‘bek va Samarqand rasadxonasi olimlari tomonidan yaratilgan.",
      "«Kitob al-manozir» (Optika) Ibn al-Haysam qalamiga mansub.",
    ],
    explanation:
      "Al-Xorazmiy IX asrda «Al-kitob al-muxtasar fi hisob al-jabr val-muqobala» asarida chiziqli va kvadrat tenglamalarni tizimli yechish usullarini asoslab bergan.",
  },
  {
    id: "hist-2",
    difficulty: "standard",
    principle: "Ahmad al-Farg‘oniy · Gidrologiya",
    q: "Buyuk alloma Ahmad al-Farg‘oniy tomonidan IX asrda Roda orolida ta’mirlangan va takomillashtirilgan «Miqyos an-Nil» inshootining asosiy vazifasi nima edi?",
    options: [
      "Nil daryosi suv sathini aniq o‘lchab toshqin va sug‘orish mavsumini hisoblash",
      "Qohira va Iskandariya o‘rtasida optik mayoq signallarini uzluksiz uzatish",
      "O‘rta yer dengizi kemalari uchun shamol yo‘nalishi va bo‘ron jadvalini tuzish",
      "Qishloq xo‘jaligi yerlariga suv haydaydigan charxpalak tizimini boshqarish",
    ],
    rationales: [
      "Nilometr suv sathi ko‘tarilishini millimetrigacha qayd etib, dehqonchilik va soliq hisobini aniqlashtirgan.",
      "Dengiz mayoqi Iskandariya bandargohida qadimdan mavjud bo‘lgan.",
      "Miqyos an-Nil dengiz navigatsiyasi uchun emas, daryo gidrologiyasi uchun xizmat qilgan.",
      "Inshoot suv haydash nasosi emas, suv sathini o‘lchash shkalasi bo‘lgan.",
    ],
    explanation:
      "Al-Farg‘oniy muhandislik loyihasi asrlar davomida Nil vodiysi iqtisodiy xavfsizligini ta’minlagan.",
  },
  {
    id: "hist-3",
    difficulty: "standard",
    principle: "Abu Rayhon Beruniy · Yer radiusi",
    q: "Abu Rayhon Beruniy XI asrda Yer radiusini o‘lchashda qaysi matematik-geodezik usuldan foydalangan?",
    options: [
      "Tog‘ balandligi va ufq pasayish burchagi orqali trigonometrik hisob chiqarish",
      "Ikkita shaharda quyosh tutilishi davomiyligini qum soati yordamida taqqoslash",
      "Ekvator bo‘ylab piyoda yurib, kunduzgi soya uzunligini 360 bo‘lakka ko‘paytirish",
      "Oyning Yerga tushadigan soyasi egri radiusini optik linzalar bilan aniqlash",
    ],
    rationales: [
      "Beruniy Hindistonning Nandna qal’asi yaqinidagi tog‘dan ufqning pasayish burchagini (34′) o‘lchab, hozirgi qiymatga 1% dan kam xatolik bilan natija olgan.",
      "Quyosh tutilishi usuli ko‘proq geografik uzunlik farqini topishda qo‘llangan.",
      "Piyoda meridian yoyini o‘lchash Ma’mun davridagi cho‘l ekspeditsiyasiga xos bo‘lib, Beruniy buni bitta tog‘dan osonlashtirgan.",
      "Teleskopik linzalar Beruniy davrida (XI asrda) hali ixtiro qilinmagan edi.",
    ],
    explanation:
      "Beruniyning trigonometrik ufq usuli geodeziya fanidagi eng ixcham va aniq tajribalardan biridir.",
  },
  {
    id: "hist-4",
    difficulty: "standard",
    principle: "Abu Ali ibn Sino · «Tib qonunlari»",
    q: "Abu Ali ibn Sinoning «Al-Qonun fit-tib» asari nechta mustaqil kitobdan (jilddan) iborat bo‘lgan?",
    options: [
      "5 ta kitobdan",
      "3 ta kitobdan",
      "7 ta kitobdan",
      "12 ta kitobdan",
    ],
    rationales: [
      "«Tib qonunlari» 5 kitobdan iborat: umumiy tibbiyot, oddiy dorilar, xususiy kasalliklar, umumiy kasalliklar va murakkab dorilar.",
      "3 ta kitoblik tuzilma «Kitob ush-shifo»ning barcha bo‘limlariga mos kelmaydi (u 4 bo‘limli).",
      "7 ta emas, 5 ta asosiy kitob shaklida tizimlashtirilgan.",
      "12 ta jildlik qomus Ibn Sino asari uchun xato raqam.",
    ],
    explanation:
      "«Tib qonunlari» XVII asrgacha Yevropa va Sharq universitetlarida asosiy tibbiy darslik bo‘lib kelgan.",
  },
  {
    id: "hist-5",
    difficulty: "standard",
    principle: "Abu Nasr Forobiy · Davlat falsafasi",
    q: "«Muallimi soniy» (Ikkinchi muallim) unvoniga sazovor bo‘lgan Abu Nasr Forobiy «Fozil odamlar shahri» asarida barkamol jamiyat boshqaruvini nimaga bog‘laydi?",
    options: [
      "Rahbar donishmandligi, qonun adolati va fuqarolarning hamkorligiga",
      "Shahar devorlari balandligi va qo‘riqlash minoralarining harbiy zichligiga",
      "Savdogarlar toifasining harbiy va sud hokimiyatini to‘liq egallashiga",
      "Jamiyatning qat’iy tabaqalararo yopiq merosiy tizimda ushlab turilishiga",
    ],
    rationales: [
      "Forobiy fozil jamiyatning asosi sifatida ilm-ma’rifat, adolat va aqliy yetuklikni ko‘rsatgan.",
      "Mudofaa zarur bo‘lsa-da, shahar fozilligi ma’naviy-axloqiy va huquqiy asos bilan belgilanadi.",
      "Forobiy moddiy manfaatni mutlaqlashtiruvchi boshqaruvni «johil shahar» turiga kiritgan.",
      "Fozil shaharda har bir fuqaro o‘z qobiliyati va bilimi bilan baxt-saodatga intiladi.",
    ],
    explanation:
      "Forobiy ijtimoiy-siyosiy tafakkurda adolatli davlat nazariyasining asoschilaridan biridir.",
  },
  {
    id: "hist-6",
    difficulty: "standard",
    principle: "Imom al-Buxoriy · Hadis ilmi",
    q: "Imom al-Buxoriyning «Al-Jome’ as-sahih» to‘plamini yaratishdagi ilmiy mezonini qaysi xususiyat belgilaydi?",
    options: [
      "Roviy xotirasi, halolligi va uchrashuv ishonchliligini qat’iy tekshirish",
      "Barcha eshitilgan rivoyatlarni tekshirmasdan xronologik tartibda yozib to‘plash",
      "Buxoro va Samarqand maktablari doirasidagi rivoyatlarni bir to‘plamga jamlash",
      "Matnlarni tanqidiy ishlovsiz adabiy hikoyalar shaklida tizimlashtirib chiqish",
    ],
    rationales: [
      "Imom al-Buxoriy 600 mingga yaqin hadis ichidan eng qat’iy ilmiy tanqid (isnod tekshiruvi) asosida takrorsiz ~2600 sahih hadisni ajratib olgan.",
      "Tekshirilmagan rivoyatlar sahih to‘plamga kiritilmagan.",
      "Alloma Makka, Madina, Bag‘dod, Basra, Damashq va Nishopurda yillar davomida safar qilgan.",
      "Asosiy e’tibor tarixiy haqiqat va isnod aniqligiga qaratilgan.",
    ],
    explanation:
      "Isnod tanqidi tarixiy manbashunoslikda faktlarni verifikatsiya qilishning mukammal metodologiyasidir.",
  },
  {
    id: "hist-7",
    difficulty: "standard",
    principle: "Mahmud az-Zamaxshariy · Tilshunoslik",
    q: "«Jorulloh» (Allohning qo‘shnisi) faxrli nomini olgan xorazmlik buyuk alloma Mahmud az-Zamaxshariy qaysi fan rivojiga beqiyos hissa qo‘shgan?",
    options: [
      "Arab tili grammatikasi, lug‘atshunoslik va Qur’on tafsiri ilmiga",
      "Astronomik jadvallar tuzish, usturlob chizmalari va sayyoralar harakatiga",
      "Tibbiy anatomiya, jarrohlik amaliyoti va dorivor giyohlar tasnifiga",
      "Minerallar solishtirma og‘irligi, geodeziya va yer radiusini o‘lchashga",
    ],
    rationales: [
      "Zamaxshariyning arab tili nahvi («Al-Mufassal») va lug‘atchiligiga («Muqaddimat ul-adab») oid asarlari ko‘plab Sharq va G‘arb tilshunoslari uchun tayanch manba bo‘lgan.",
      "Astronomiya va usturlob sohasida al-Farg‘oniy va Ulug‘bek asar yaratgan.",
      "Tibbiyot va jarrohlik sohasining cho‘qqisi Abu Ali ibn Sinodir.",
      "Minerallar solishtirma og‘irligini Abu Rayhon Beruniy tadqiq etgan.",
    ],
    explanation:
      "Mahmud az-Zamaxshariy tilshunoslik va gumanitar fanlar tarixida o‘chmas iz qoldirgan.",
  },
  {
    id: "hist-8",
    difficulty: "standard",
    principle: "Yusuf Xos Hojib · «Qutadg‘u bilig»",
    q: "XI asrda yaratilgan Yusuf Xos Hojibning «Qutadg‘u bilig» (Saodatga boshlovchi bilim) asarida «Kuntug‘di» obrazi qaysi oliy fazilatni ifodalaydi?",
    options: [
      "Adolat va to‘g‘ri qonunni",
      "Boylik va davlat omadini",
      "Aql va chuqur zakovatni",
      "Qanoat va sabr-toqatni",
    ],
    rationales: [
      "«Qutadg‘u bilig»da to‘rt ramz mavjud: Kuntug‘di — Adolat, Oyto‘ldi — Baxt-davlat, O‘gdulmish — Aql, O‘zg‘urmish — Qanoat.",
      "Baxt-davlat timsoli — Oyto‘ldi obrazidir.",
      "Aql va bilim timsoli — O‘gdulmish obrazidir.",
      "Qanoat va oxirat timsoli — O‘zg‘urmish obrazidir.",
    ],
    explanation:
      "«Qutadg‘u bilig»da davlatning barqarorligi birinchi navbatda podshoh va qonunning adolatiga bog‘liq ekani uqtiriladi.",
  },
  {
    id: "hist-9",
    difficulty: "standard",
    principle: "Ahmad Yassaviy · Ma’naviy poklik",
    q: "Xoja Ahmad Yassaviyning «Devoni hikmat» asarida inson kamoloti va Vatan oldidagi burchning bosh mezoni sifatida nimalar targ‘ib etiladi?",
    options: [
      "Halol mehnat, kamtarlik, nafsi tiyish, adolat va muruvvat",
      "Jamiyat faoliyatidan chetlashib, uzlatdagi tarkidunyochilikni tanlash",
      "Savdo va boylik jamg‘arish orqali ijtimoiy nufuzni oshirish",
      "Ijtimoiy mavqeni himoyalash uchun raqiblardan ustun turish",
    ],
    rationales: [
      "Yassaviya ta’limoti «Dil ba yoru, dast ba kor» tamoyiliga hamohang ravishda halol kasb va pok niyatni ulug‘laydi.",
      "Yassaviy yog‘och qoshiq va chulpich yasab halol mehnat bilan kun kechirgan.",
      "Moddiyatga qul bo‘lish va kibr «Devoni hikmat»da qattiq qoralanadi.",
      "Hikmatlarda barcha insonlarga mehr-oqibat va sabr bilan munosabatda bo‘lish targ‘ib etilgan.",
    ],
    explanation:
      "Ahmad Yassaviy hikmatlari turkiy xalqlarning ma’naviy-axloqiy kodeksini shakllantirishda muhim o‘rin tutgan.",
  },
  {
    id: "hist-10",
    difficulty: "standard",
    principle: "Najmiddin Kubro · Vatanparvarlik jasorati",
    q: "1221-yilda Mo‘g‘ul bosqini chog‘ida Urganch mudofaasida Najmiddin Kubro ko‘rsatgan tarixiy jasorat nimada namoyon bo‘lgan?",
    options: [
      "Xavfsiz chiqish taklifini rad etib, xalq bilan shaharni oxirigacha himoya qilgan",
      "Shahar mudofaasidan chetlashib, shaxsiy xavfsizlik uchun o‘zga yurtga ko‘chib ketgan",
      "Urganch aholisini tog‘li hududlarga ko‘chirib, mudofaadan vaqtincha voz kechgan",
      "Shahardagi kutubxonalarni saqlash sharti bilan dushman bilan tinch sulh tuzgan",
    ],
    rationales: [
      "Chingizxon shayxga shahardan eson-omon chiqib ketishni taklif qilganda, Kubro «Yurtdoshlarim boshiga kulfat tushganda ularni tashlab ketmayman» deya qurol ko‘targan.",
      "Najmiddin Kubro taslim bo‘lishni or bilib, jang maydonida halok bo‘lgan.",
      "U shogirdlarini (jumladan, Sa’diddin Hamaviyni) ketishga undagan, ammo o‘zi vatan tuprog‘ida qolgan.",
      "Shayx Kubro ham ma’naviy ustoz, ham haqiqiy vatan himoyachisi timsoliga aylangan.",
    ],
    explanation:
      "«Vatan — bu or-nomus» g‘oyasining eng yorqin namunalaridan biri Shayx Najmiddin Kubro jasoratidir.",
  },
  {
    id: "hist-11",
    difficulty: "standard",
    principle: "Jaloliddin Manguberdi · Harbiy strategiya",
    q: "Xorazmshohlar sarkardasi Jaloliddin Manguberdi 1221-yilda Parvon jangida qaysi harbiy ustunlik evaziga mo‘g‘ul qo‘shinini mag‘lubiyatga uchratgan?",
    options: [
      "Tog‘li tor darada dushman manyovrini cheklab, piyoda kamonchilar va qarshi hujum bilan",
      "Tunda dushman qarorgohi joylashgan vodiy tomon daryo toshqinini burib yuborish bilan",
      "Hindistondan olib kelingan zaxira jangovar fillar otryadini ishga solib zarba berish bilan",
      "Uzoq masofali qal’a to‘plaridan raqib otliq safini masofadan turib parokanda qilish bilan",
    ],
    rationales: [
      "Parvon darasida Jaloliddin mo‘g‘ul otliqlarining manevr imkoniyatini tor hudud bilan cheklab, piyoda kamonchilar va qarshi zarba orqali zafar qozongan.",
      "Suv toshqini taktikasi emas, tog‘ relyefidan oqilona foydalanish hal qiluvchi omil bo‘lgan.",
      "Parvon jangida fil qo‘shinlari qatnashmagan.",
      "XIII asr boshida poroxli qal’a artilleriyasi hali keng qo‘llanilmas edi.",
    ],
    explanation:
      "Parvon g‘alabasi mo‘g‘ullarning «yengilmaslik» afsonasini yo‘qqa chiqargan yirik taktik zafar bo‘lgan.",
  },
  {
    id: "hist-12",
    difficulty: "standard",
    principle: "Amir Temur · «Temur tuzuklari»",
    q: "Sohibqiron Amir Temurning «Kuch — adolatdadir» shiori uning davlat va armiya boshqaruvida qanday amaliy mazmun kasb etgan?",
    options: [
      "Kuch qonun, intizom, soliq adolati va xalq oldidagi mas’uliyatga tayanishini",
      "Barcha fuqarolik va jinoiy sud ishlari bevosita harbiy qo‘mondonlarga o‘tishini",
      "Qudratli qo‘shin mavjud bo‘lsa, iqtisodiy qoidalar ikkinchi darajada turishini",
      "Soliq yukini viloyat hokimlarining shaxsiy qaroriga ko‘ra erkin belgilashni",
    ],
    rationales: [
      "«Temur tuzuklari»da «Mamlakat zulmga emas, adl va insofga tayanib idora qilinadi» degan tamoyil bosh g‘oya hisoblanadi.",
      "Tuzuklarda qozilar va diniy-huquqiy kengashning mustaqil o‘rni aniq belgilangan.",
      "Sohibqiron obodonchilik, savdo xavfsizligi va adolatli soliq undirishni davlat tayanchi deb bilgan.",
      "Amir Temur hokimlarning ortiqcha soliq yig‘ishini qat’iyan taqiqlagan.",
    ],
    explanation:
      "Adolat va qat’iy tartib-intizom uyg‘unligi Amir Temur saltanatining asosiy ustuni bo‘lgan.",
  },
  {
    id: "hist-13",
    difficulty: "standard",
    principle: "Amir Temur · Qo‘shin tuzilishi",
    q: "Amir Temur qo‘shinida jangovar bo‘linmalarni boshqarishda qo‘llangan o‘nlik sanoqqa asoslangan an’anaviy iyerarxiya qanday nomlangan?",
    options: [
      "O‘nlik, yuzlik, minglik va tuman",
      "Xorugvi, legion, kogorta va manipula",
      "Polk, diviziya, korpus va armiya",
      "Batalon, rota, vzvod va otdeleniye",
    ],
    rationales: [
      "Temur qo‘shinida bo‘linmalar o‘nboshi, yuzboshi, mingboshi va tumanboshi (10 000 kishilik tuman) boshqaruvida aniq tartibda bo‘lgan.",
      "Legion va kogorta Qadimgi Rim armiyasiga xos tuzilmalardir.",
      "Polk-diviziya-korpus tizimi yangi davr Yevropa harbiy tizimiga tegishli.",
      "Rota-batalon atamalari zamonaviy muntazam armiya terminologiyasidir.",
    ],
    explanation:
      "Aniq o‘nlik iyerarxiyasi jang maydonida tezkor buyruq uzatish va javobgarlikni ta’minlagan.",
  },
  {
    id: "hist-14",
    difficulty: "standard",
    principle: "Amir Temur · Kengash tamoyili",
    q: "«Temur tuzuklari»da keltirilgan «Davlat ishlarining to‘qqiz ulushini kengash, tadbir va mashvarat bilan, qolgan bir ulushini esa qilich bilan bajo keltirdim» hikmatining ma’nosi nima?",
    options: [
      "Kuch ishlatishdan avval razvedka, diplomatiya va kengash hal qiluvchi bo‘lishi",
      "Mamlakat xarajatlari uchun qo‘shin sonini to‘qqiz barobar qisqartirish zarurligi",
      "Diplomatik muzokaralar harbiy tayyorgarlik zaruratini to‘liq o‘rnini bosishi",
      "Sarkardalar kengashi yilda bir marta tinchlik bayramlarida chaqirib turilishi",
    ],
    rationales: [
      "Sohibqiron strategik qaror qabul qilishda tahlil, maslahat va siyosiy uzoqni ko‘ra bilishni kuchdan ustun qo‘ygan.",
      "Qo‘shin doimo shay holatda saqlangan, ammo aql bilan boshqarilgan.",
      "Harbiy qudrat diplomatiyaning ishonchli tayanchi bo‘lib xizmat qilgan.",
      "Harbiy va davlat kengashlari (qurultoylar) har bir yirik yurishdan oldin o‘tkazilgan.",
    ],
    explanation:
      "Aqlli boshqaruv va puxta reja jangovar xavfni kamaytirishning bosh omilidir.",
  },
  {
    id: "hist-15",
    difficulty: "standard",
    principle: "Mirzo Ulug‘bek · Ilm-fan rahnamosi",
    q: "Mirzo Ulug‘bek Samarqandda barpo etgan ilmiy maktab va rasadxona faoliyatining bosh natijasi qaysi fundamental asar bo‘lgan?",
    options: [
      "«Ziji jadidi Ko‘ragoniy» astronomik jadvali",
      "«Boburnoma» tarixiy-memuar solnomasi",
      "«Xamsa» besh dostondan iborat majmuasi",
      "«Tavorixi guzida» sulolaviy tarix asari",
    ],
    rationales: [
      "Mirzo Ulug‘bek, Qozizoda Rumiy, G‘iyosiddin Jamshid Koshiy va Ali Qushchi yaratgan «Zij»da 1018 ta yulduz koordinatalari berilgan.",
      "«Boburnoma» Zahiriddin Muhammad Bobur qalamiga mansub.",
      "«Xamsa» Alisher Navoiy tomonidan turkiy tilda yaratilgan.",
      "«Ziji jadidi Ko‘ragoniy» Ulug‘bek ilmiy maktabining shoh asaridir.",
    ],
    explanation:
      "Ulug‘bekning yillik quyosh davomiyligi hisobi (365 kun 6 soat 10 daqiqa 8 soniya) hozirgi qiymatdan atigi bir daqiqa farq qiladi.",
  },
  {
    id: "hist-16",
    difficulty: "standard",
    principle: "Alisher Navoiy · Milliy ma’naviyat",
    q: "Buyuk mutafakkir Alisher Navoiy «Muhokamat ul-lug‘atayn» asarida qaysi muhim madaniy-ilmiy haqiqatni isbotlab bergan?",
    options: [
      "Turkiy til boyligi va ifoda imkoniyati mumtoz tillardan kam emasligini",
      "Fors tilining she’riy vaznlari turkiy adabiyot uchun asosiy qolip ekanini",
      "She’riyatda xalq og‘zaki ijodi unsurlaridan foydalanmaslik kerakligini",
      "Rasmiy devon hujjatlari uch tilda qat’iy qolipda yuritilishi shartligini",
    ],
    rationales: [
      "Navoiy turkiy tildagi yuzlab nozik fe’llar va ma’no qirralarini misollar bilan ko‘rsatib, ona tilining qudratini ilmiy asoslagan.",
      "Aksincha, u forsiyzabon ijodkorlar qatorida turkiy tilda ham «Xamsa» yozish mumkinligini amalda isbotlagan.",
      "Navoiy xalq maqollari va jonli til boyligidan keng foydalangan.",
      "Asar aynan ona tili nufuzini ilmiy himoya qilishga bag‘ishlangan.",
    ],
    explanation:
      "Ona tiliga hurmat va unda mukammal ijod qilish milliy o‘zlikning tayanchidir.",
  },
  {
    id: "hist-17",
    difficulty: "standard",
    principle: "Alisher Navoiy · Insonparvarlik",
    q: "Alisher Navoiyning «Odamiy ersang, demagil odami, Onikim yo‘q xalq g‘amidin g‘ami» bayti davlat xizmatchisi va harbiy xizmatchining qaysi fazilatini anglatadi?",
    options: [
      "Xalq dardiga hamdardlik, fidoyilik va ijtimoiy mas’uliyat hissini",
      "Shaxsiy xavfsizlikni umumiy jamoat burchidan ustun qo‘yishni",
      "Xizmat faoliyatida his-tuyg‘ulardan uzilib, quruq rasmiyatchilik tutishni",
      "Birinchi navbatda o‘z oilasi va yaqin qarindoshlari manfaatini o‘ylashni",
    ],
    rationales: [
      "Navoiy fikricha, haqiqiy insoniylik el-yurt farovonligi va tinchligi uchun qayg‘urishda namoyon bo‘ladi.",
      "Vatan va xalq xizmati shaxsiy rohatdan yuqori qo‘yiladi.",
      "Qonuniy qat’iylik xalqqa g‘amxo‘rlik va adolat bilan uyg‘un bo‘lishi kerak.",
      "«Xalq g‘ami» keng jamoatchilik va Vatan manfaatini anglatadi.",
    ],
    explanation:
      "Navoiy merosi milliy davlat xizmati etikasi uchun boqiy ma’naviy poydevordir.",
  },
  {
    id: "hist-18",
    difficulty: "standard",
    principle: "Zahiriddin Muhammad Bobur · Shaxsiy namuna",
    q: "Zahiriddin Muhammad Boburning «Boburnoma» asari jahon tarixshunosligida qanday noyob xususiyati bilan yuksak qadrlanadi?",
    options: [
      "Voqealar, geografiya va hatto o‘z xatolarini xolis dalil bilan yoritgani",
      "Saroy shoirlari uslubidagi mubolag‘ali madhiya shaklida yozilgani",
      "Rasmiy devon uchun arab tilida maxfiy hisobot tarzida yozilgani",
      "Asosan afsonaviy qahramonlar haqidagi badiiy rivoyatlardan tuzilgani",
    ],
    rationales: [
      "«Boburnoma» — O‘rta Osiyo, Afg‘oniston va Hindiston tarixi, etnografiyasi va tabiatiga oid eng ishonchli qomusiy memuardir.",
      "Bobur mubolag‘adan qochib, mag‘lubiyatlarini ham ochiq tahlil qilgan.",
      "Asar jonli eski o‘zbek (chig‘atoy) tilida yozilgan.",
      "Kitob real tarixiy kundalik va geografik kuzatuvlarga asoslangan.",
    ],
    explanation:
      "O‘z xatolarini xolis tan olish va undan saboq chiqarish yetuk sarkarda va rahbar belgisidir.",
  },
  {
    id: "hist-19",
    difficulty: "standard",
    principle: "Jadidchilik harakati · Ma’rifatparvarlik",
    q: "XIX asr oxiri — XX asr boshlarida Turkistonda vujudga kelgan Jadidchilik harakatining bosh shiori va asosiy maqsadi nima edi?",
    options: [
      "Yangi usul maktablari, zamonaviy fanlar va matbuot orqali xalqni ma’rifatli qilish",
      "Eski usul maktablarida an’anaviy arab-fors nazmi va yodlash tizimini saqlash",
      "O‘quv tizimini tabiiy fanlarsiz asosan adabiyot va diniy nazm bilan cheklash",
      "Matbuot va nashrlarni cheklab, ta’limni eski xususiy madrasalarda olib borish",
    ],
    rationales: [
      "Mahmudxo‘ja Behbudiy, Munavvarqori, Abdulla Avloniy va Fitrat boshchiligidagi jadidlar najotni ta’lim islohotida ko‘rganlar.",
      "Aksincha, jadidlar matematika, geografiya, fizika va tarix darslarini kiritganlar.",
      "Jadidlar «ikki emas, to‘rt til lozim» (Behbudiy) deya zamonaviy fan va tillarni qo‘llab-quvvatlaganlar.",
      "Jadidchilik milliy matbuot, teatr va ochiq zamonaviy maktablar rivojining bosh tashabbuskori bo‘lgan.",
    ],
    explanation:
      "Jadidlar «Najot — ma’rifatda» g‘oyasi bilan milliy uyg‘onish davrini boshlab berganlar.",
  },
  {
    id: "hist-20",
    difficulty: "standard",
    principle: "Abdulla Avloniy · Tarbiya falsafasi",
    q: "Abdulla Avloniy «Turkiy guliston yoxud axloq» asarida «Tarbiya biz uchun yo hayot — yo mamot, yo najot — yo halokat... masalasidir» deya nimani nazarda tutgan?",
    options: [
      "Millat taqdiri va xavfsizligi yosh avlodning bilimi hamda axloqiy tarbiyasiga bog‘liqligini",
      "Tizimli tarbiya jarayoni harbiy xizmat yoshiga yetgandan keyingina boshlanishini",
      "Jismoniy tarbiya aqliy va axloqiy tarbiyadan mustaqil ravishda yetarli bo‘lishini",
      "Ta’lim-tarbiyada quruq yodlash va matnni takrorlash usulining o‘zi kifoya qilishini",
    ],
    rationales: [
      "Avloniy fikricha, bilimsiz va axloqsiz jamiyat mustaqillik hamda taraqqiyotni saqlab qola olmaydi.",
      "Tarbiya bolalikdan va uzluksiz tarzda olib borilishi kerak.",
      "Avloniy badan tarbiyasi, fikr tarbiyasi va axloq tarbiyasini ajralmas uchlik deb hisoblagan.",
      "Tafakkur va anglab o‘rganish Avloniy pedagogikasining markazidadir.",
    ],
    explanation:
      "Fikr, badan va axloq tarbiyasining birligi barkamol harbiy va fuqaro shaxsini shakllantiradi.",
  },
  {
    id: "hist-21",
    difficulty: "standard",
    principle: "Mahmudxo‘ja Behbudiy · Til va bilim",
    q: "Turkiston jadidchiligining yetakchisi Mahmudxo‘ja Behbudiy yoshlarga murojaat qilib, «Ikki emas, to‘rt til lozim» deganida nimani ko‘zda tutgan?",
    options: [
      "Ilm-fan va diplomatiya uchun ona tili bilan birga mintaqa va jahon tillarini bilishni",
      "Zamonaviy ta’limda ona tilini chet tillar hisobiga bosqichma-bosqich qisqartirishni",
      "Har bir fuqaro o‘z hayotida to‘rtta turli hunar va kasbni baravar egallashini",
      "Harbiy va davlat xizmatchilari birinchi navbatda tarjimonlik kasbini tanlashini",
    ],
    rationales: [
      "Behbudiy turkiy, forsiy, rus va yevropa (fransuz/nemis) tillarini bilish orqali milliy kadrlar raqobatbardosh bo‘lishini ta’kidlagan.",
      "Jadidlar ona tili asosiy tayanch bo‘lishini doimo ta’kidlagan.",
      "Gap aynan zamonaviy dunyoga ochilish vositasi sifatida tillar haqida borgan.",
      "Har qanday soha mutaxassisi — muhandis, shifokor, ofitser — til bilishi kerak edi.",
    ],
    explanation:
      "Xorijiy tillarni bilish jahon ilmiy va harbiy-texnik yutuqlaridan tezkor foydalanish kalitidir.",
  },
  {
    id: "hist-22",
    difficulty: "standard",
    principle: "Ikkinchi jahon urushi · O‘zbekiston hissasi",
    q: "1941–1945-yillar urushi davrida O‘zbekiston frontga qanday keng ko‘lamli hissa qo‘shgan?",
    options: [
      "1,9 milliondan ziyod jangchi, 100+ zavod va 1,5 million evakuatsiya aholisini qabul qilgan",
      "Respublika asosan front orti oziq-ovqat ta’minoti bilan cheklanib, safarbarlikdan ozod bo‘lgan",
      "Tinchlik davri sanoat korxonalari to‘xtatilib, harbiy ishlab chiqarish cheklangan",
      "Evakuatsiya qilingan aholi respublikadan tranzit o‘tib, boshqa hududlarga yo‘naltirilgan",
    ],
    rationales: [
      "O‘zbekiston ham jang maydonlarida qahramonlik ko‘rsatdi, ham front uchun samolyot, snaryad, kiyim-kechak hamda minglab yetim bolalarga boshpana berdi.",
      "Respublika aholisining qariyb uchdan bir qismi frontga jo‘nab ketgan.",
      "Toshkent aviatsiya zavodi va o‘nlab mudofaa korxonalari tun-u kun ishlagan.",
      "Shomahmudovlar oilasi kabi minglab xonadonlar yetim bolalarni asrab olgan.",
    ],
    explanation:
      "O‘zbekiston xalqining urush yillaridagi matonati va bag‘rikengligi tarixda yuksak insonparvarlik namunasi bo‘lib qolgan.",
  },
  {
    id: "hist-23",
    difficulty: "standard",
    principle: "Sobir Rahimov · Harbiy jasorat",
    q: "Ikkinchi jahon urushi yillarida «Temir general» nomi bilan shuhrat qozongan birinchi o‘zbek generali kim?",
    options: [
      "General-mayor Sobir Rahimov",
      "Qahramon Botir Boboyev",
      "Qahramon Ahmadjon Shukurov",
      "Polkovnik Mamasharif Fayziyev",
    ],
    rationales: [
      "Sobir Rahimov 395- va 37-gvardiya o‘qchi diviziyalariga qo‘mondonlik qilib, Kavkazdan Sharqiy Prussiyagacha bo‘lgan janglarda shaxsiy matonat ko‘rsatgan.",
      "Botir Boboyev ham Ikkinchi jahon urushi qahramonlaridan, lekin general emas.",
      "Ahmadjon Shukurov Qahramon unvoniga sazovor bo‘lgan jasur jangchi edi.",
      "«Temir general» unvoni aynan Sobir Rahimovga nisbatan qo‘llanilgan.",
    ],
    explanation:
      "Sobir Rahimovning qo‘mondonlik mahorati va askarlarga g‘amxo‘rligi zamonaviy ofitserlar uchun ibrat maktabidir.",
  },
  {
    id: "hist-24",
    difficulty: "standard",
    principle: "O‘zbekiston mustaqilligi · Tarixiy sana",
    q: "O‘zbekiston Respublikasining davlat mustaqilligi qaysi sanada rasman e’lon qilingan?",
    options: [
      "1991-yil 31-avgustda",
      "1992-yil 8-dekabrda",
      "1991-yil 18-noyabrda",
      "1992-yil 2-iyulda",
    ],
    rationales: [
      "1991-yil 31-avgustda Oliy Kengashning navbatdan tashqari sessiyasida Mustaqillik deklaratsiyasi va qonuni qabul qilindi, 1-sentabr Mustaqillik kuni deb belgilandi.",
      "1992-yil 8-dekabr — O‘zbekiston Respublikasi Konstitutsiyasi qabul qilingan kun.",
      "1991-yil 18-noyabr — Davlat bayrog‘i qabul qilingan kun.",
      "1992-yil 2-iyul — Davlat gerbi qabul qilingan kun.",
    ],
    explanation:
      "Mustaqillik (1991-yil 31-avgust / 1-sentabr), bayroq, gerb, madhiya va Konstitutsiya sanalari davlatchiligimizning bosh tayanch sanalaridir.",
  },
  {
    id: "hist-25",
    difficulty: "standard",
    principle: "Davlat ramzlari · Bayroq va Gerb",
    q: "O‘zbekiston Respublikasining Davlat bayrog‘idagi oq, moviy va yashil ranglar orasidagi ikki qizil chiziq nimani ifodalaydi?",
    options: [
      "Inson vujudida jo‘sh urib turgan hayotiy qudrat va tiriklikni",
      "Mamlakatdagi ikkita yirik sanoat va iqtisodiy markazni",
      "Yilning issiq va sovuq fasllari almashinuvi hamda iqlimni",
      "Respublikaning tarixiy davlat chegaralari uzunligini",
    ],
    rationales: [
      "Qizil hoshiyalar vujudimizda oqayotgan hayotiy qudrat va abadiy tiriklik timsolidir; moviy — musaffo osmon va suv, oq — tinchlik va poklik, yashil — tabiat va yangilanish.",
      "Bayroq ranglari hududiy bo‘linishni emas, umuminsoniy va milliy qadriyatlarni aks ettiradi.",
      "Fasllar bilan bog‘liq talqin mavjud emas.",
      "Davlat chegaralari bayroqdagi chiziqlar ma’nosiga kirmaydi.",
    ],
    explanation:
      "Davlat ramzlarining ma’nosini chuqur anglash vatanparvarlik va harbiy qasamyodga sadoqat belgisidir.",
  },
  {
    id: "hist-26",
    difficulty: "standard",
    principle: "Qurolli Kuchlar tashkil topishi",
    q: "O‘zbekiston Respublikasi Qurolli Kuchlari tashkil topgan kun hamda «Vatan himoyachilari kuni» qaysi sana bilan nishonlanadi?",
    options: [
      "14-yanvar (1992-yil)",
      "9-may (1945-yil)",
      "8-dekabr (1992-yil)",
      "10-dekabr (1992-yil)",
    ],
    rationales: [
      "1992-yil 14-yanvarda O‘zbekiston hududidagi barcha harbiy tuzilmalar respublika yurisdiksiyasiga o‘tkazilgan.",
      "9-may — Xotira va Qadrlash kuni.",
      "8-dekabr — Konstitutsiya kuni.",
      "10-dekabr — Davlat madhiyasi qabul qilingan kun (1992).",
    ],
    explanation:
      "14-yanvar — milliy armiyamiz suvereniteti va mudofaa salohiyati ramzidir.",
  },
  {
    id: "hist-27",
    difficulty: "standard",
    principle: "Harbiy qasamyod · Huquqiy-ma’naviy burch",
    q: "Harbiy xizmatchining Harbiy qasamyod qabul qilishi nima uchun nafaqat tantanali marosim, balki qat’iy ma’naviy va huquqiy akt hisoblanadi?",
    options: [
      "Vatan, xalq va Prezidentga sadoqat hamda qonuniy burch majburiyatini yuklaydi",
      "Birinchi o‘quv oyini yakunlaganlik haqidagi ma’muriy ma’lumotnoma o‘rnini bosadi",
      "Qasamyod marosimidan keyin boshlang‘ich harbiy nizom talablarini yengillashtiradi",
      "Jangovar harakatlar e’lon qilingandagina kuchga kiradigan vaqtinchalik ahdnomadir",
    ],
    rationales: [
      "Qasamyod qabul qilingan paytdan boshlab harbiy xizmatchining barcha xizmat vazifalari va harbiy javobgarligi to‘liq kuchga kiradi.",
      "U guvohnoma emas, Vatan oldidagi muqaddas ahdnomadir.",
      "Aksincha, harbiy intizom va mas’uliyat talablari to‘liq darajada qo‘llanadi.",
      "Qasamyod tinchlik davrida ham, favqulodda holatlarda ham doimiy amal qiladi.",
    ],
    explanation:
      "Harbiy qasamyodga sodiqlik askar va ofitser sha’nining oliy mezonidir.",
  },
  {
    id: "hist-28",
    difficulty: "standard",
    principle: "Konstitutsiya · Vatanni himoya qilish burchi",
    q: "Yangi tahrirdagi O‘zbekiston Respublikasi Konstitutsiyasining 64-moddasiga muvofiq O‘zbekiston Respublikasini himoya qilish har bir fuqaro uchun qanday maqomga ega?",
    options: [
      "O‘zbekiston Respublikasi har bir fuqarosining burchidir",
      "Shartnoma asosida xizmatga kiruvchi shaxslarning ixtiyoriy tanlovidir",
      "Davlat boshqaruv organlari va kuch tuzilmalari rahbarlarining vazifasidir",
      "Chegaraoldi tumanlarda istiqomat qiluvchi fuqarolarning mahalliy burchidir",
    ],
    rationales: [
      "Konstitutsiya Vatanni himoya qilishni barcha fuqarolarning muqaddas burchi sifatida belgilab, qonunda belgilangan tartibda harbiy yoki muqobil xizmatni nazarda tutadi.",
      "Mudofaa burchi umumiy konstitutsiyaviy burchdir.",
      "Har bir fuqaro qonunga muvofiq o‘z hissasini qo‘shishga burchlidir.",
      "Hududiy cheklov yo‘q — barcha fuqarolar teng mas’uliyatga ega.",
    ],
    explanation:
      "Vatanni himoya qilish huquqiy majburiyat hamda yuksak fuqarolik sharafidir.",
  },
  {
    id: "hist-29",
    difficulty: "standard",
    principle: "Harbiy intizom · Asosiy mohiyati",
    q: "Qurolli Kuchlarda harbiy intizomning bosh maqsadi va tayanchi nimadan iborat?",
    options: [
      "Qonun, nizom va buyruqlarga ongli va aniq rioya etishga asoslangan birdamlik",
      "Bo‘linma ichida kichik komandirlar tashabbuskorligi va mustaqil qarorlarini cheklash",
      "Qattiq jazo choralari qo‘llash orqali doimiy hadiksirash muhitini saqlash",
      "Kundalik xizmatda tartibni asosan jismoniy mashg‘ulotlar nazorati bilan cheklash",
    ],
    rationales: [
      "Haqiqiy harbiy intizom harbiy xizmatchining ongli burchi, yuksak ma’naviyati va qonunga hurmatiga tayanadi.",
      "Nizom doirasidagi sog‘lom tashabbus va kasbiy mahorat komandirlar tomonidan rag‘batlantiriladi.",
      "Tarbiyaviy ish va adolatli rag‘bat bilan birga intizom barqaror bo‘ladi.",
      "Nizomlar kun tartibi va hordiq huquqini aniq kafolatlaydi.",
    ],
    explanation:
      "Ongli intizom jangovar vazifani minimal yo‘qotish bilan bajarishning bosh shartidir.",
  },
  {
    id: "hist-30",
    difficulty: "standard",
    principle: "Komandir va bo‘ysunuvchi munosabati",
    q: "Harbiy etika va Nizomlarga ko‘ra, komandirning o‘z qo‘l ostidagilarga nisbatan munosabatida qaysi ikki sifat uyg‘un bo‘lishi shart?",
    options: [
      "Qat’iy talabchanlik hamda insoniy hurmat, adolat va g‘amxo‘rlik",
      "Shaxsiy do‘stlik sababli talablarni yumshatish va begonalarga qattiqqo‘llik",
      "Bo‘linma muammolaridan chetda turib, boshqaruvni yozma buyruq bilan cheklash",
      "Xato qilgan askarga safdoshlar oldida keskin haqoratli munosabatda bo‘lish",
    ],
    rationales: [
      "Talabchanlik adolatsiz bo‘lsa ishonchni, adolat talabchanliksiz bo‘lsa tartibni buzadi; ikkalasining birligi haqiqiy liderlikni beradi.",
      "Tanish-bilishchilik va ikki xil standart jamoa ruhiyatini yemiradi.",
      "Komandir askarlarning ta’minoti, sog‘lig‘i va ruhiy holatidan doimo xabardor bo‘lishi kerak.",
      "Harbiy nizom shaxs sha’ni va qadr-qimmatini kamsitishni qat’iyan taqiqlaydi.",
    ],
    explanation:
      "«Qat’iyatda adolat, g‘amxo‘rlikda mas’uliyat» harbiy rahbarlikning oltin qoidasidir.",
  },
  {
    id: "hist-31",
    difficulty: "standard",
    principle: "Harbiy birodarlik · Jamoaviylik",
    q: "Harbiy jamoalarda «jangovar birodarlik» va o‘zaro yordam tushunchasi qanday amaliy ahamiyatga ega?",
    options: [
      "Og‘ir vaziyatda safdoshga yelkadosh bo‘lib, jamoa xavfsizligi va ruhini mustahkamlash",
      "Xizmatdagi xatolar va nizom buzilishlarini komandirdan o‘zaro berkitib yashirish",
      "Bir viloyatdan chaqirilgan askarlar o‘zaro tor guruh bo‘lib ajralib olishini yoqlash",
      "Individual natija ko‘rsatish uchun safdoshlar vazifasiga befarq munosabatda bo‘lish",
    ],
    rationales: [
      "Bo‘linmaning jangovar qudrati uning a’zolari o‘rtasidagi ishonch va yelka-yelka turish qobiliyatiga bog‘liq.",
      "Xatolarni yashirish kelgusida halokatli oqibatlarga olib keladi; birodarlik halollikka asoslanadi.",
      "Harbiy jamoada mahalliychilik va guruhbozlikka o‘rin yo‘q.",
      "Jangovar vazifa jamoaviy muvofiqlik bilan muvaffaqiyatli bajariladi.",
    ],
    explanation:
      "Ishonchli safdosh jang maydonida har qanday texnikadan ham qimmatli tayanchdir.",
  },
  {
    id: "hist-32",
    difficulty: "standard",
    principle: "Stress boshqaruvi · Ekstremal psixologiya",
    q: "Ekstremal va xavfli vaziyatlarda harbiy xizmatchining tezkor va to‘g‘ri qaror qabul qilishiga xalaqit beruvchi o‘tkir vahimani pasaytirish uchun qaysi psixofiziologik usul eng samarali?",
    options: [
      "4–4–4–4 «kvadrat nafas» bilan nafasni me’yorlab, vaziyatni bosqichma-bosqich tahlil qilish",
      "Vaziyatni to‘liq baholamasdan darhol harakatga tushib, dastlabki impulsga bo‘ysunish",
      "Nafasni iloji boricha tez va sayoz olib chiqarish orqali giperventilyatsiya hosil qilish",
      "Tashqi ta’sirdan uzilish uchun ko‘zni yumib, vaziyat o‘zgarguncha sukutda kutib turish",
    ],
    rationales: [
      "Ritmga solingan chuqur nafas parasimpatik asab tizimini faollashtirib, yurak urishini me’yorlashtiradi va kognitiv nazoratni tiklaydi.",
      "Vahima ostida shoshma-shosharlik bilan qilingan harakat xavfni bir necha barobar oshiradi.",
      "Tez-tez sayoz nafas olish qonda CO₂ ni kamaytirib bosh aylanishi va vahimani kuchaytiradi.",
      "Atrofdan uzilish vaziyat ustidan boshqaruvni yo‘qotishga olib keladi.",
    ],
    explanation:
      "Nafas ritmini boshqarish taktik vaziyatda sovuqqonlikni saqlashning birinchi vositasidir.",
  },
  {
    id: "hist-33",
    difficulty: "standard",
    principle: "Axborot xavfsizligi · Ma’naviy immunitet",
    q: "Zamonaviy gibrid tahdidlar sharoitida harbiy xizmatchi va yoshlar uchun «axborot-psixologik immunitet» deganda nima tushuniladi?",
    options: [
      "Soxta xabar va manipulyatsiyani tanqidiy tahlil qilib, rasmiy manbaga tayanish",
      "Raqamli manbalardan cheklanib, asosan an’anaviy bosma nashrlar bilan kifoyalanish",
      "Tezkorlik uchun tarmoqdagi shov-shuvli xabarlarni tekshiruvsiz darhol ulashib borish",
      "Norasmiy manbalardagi tezkor ma’lumotlarni rasmiy dalillar bilan teng darajada ko‘rish",
    ],
    rationales: [
      "Faktlarni tekshirish, manbani aniqlash va ruhiy barqarorlik zamonaviy axborot urushidan himoyalanishning bosh vositasidir.",
      "Axborotdan voz kechish emas, undan ongli va xavfsiz foydalanish talab etiladi.",
      "Tekshirilmagan xabarni ulashish vahima va dezinformatsiya tarqalishiga xizmat qiladi.",
      "Rasmiy va ishonchli dalillar bilan taqqoslash doimo zarur.",
    ],
    explanation:
      "Tanqidiy tafakkur va ma’naviy hushyorlik axborot makonidagi asosiy qalqondir.",
  },
  {
    id: "hist-34",
    difficulty: "standard",
    principle: "Davlat sirini saqlash madaniyati",
    q: "Harbiy xizmatchi xizmatdan tashqari vaqtda ijtimoiy tarmoqlar va yaqinlari bilan muloqotda qaysi axborot gigiyenasi qoidasiga qat’iy amal qilishi lozim?",
    options: [
      "Bo‘linma joylashuvi, texnika tarkibi va xizmat hujjatlarini foto/matnda e’lon qilmaslik",
      "Geolokatsiya yoqilgan rasmlarni yopiq profil orqali do‘stlarga joylashga ruxsat berish",
      "Xizmat joyi haqidagi fotosuratlarni yopiq oilaviy guruh chatiga yuborib saqlab qo‘yish",
      "Formadagi harbiy texnika oldidagi suratda yuz ko‘rinmasa xavfsiz deb hisoblayverish",
    ],
    rationales: [
      "Foto EXIF metama’lumotlari, fon belgilari va tasodifiy tafsilotlar razvedka uchun qimmatli ochiq manba (OSINT) bo‘lib xizmat qiladi.",
      "Yopiq profil yoki guruh chatlari ma’lumot sizib chiqishidan kafolat bermaydi.",
      "Messenjerlardagi xabarlar ham himoyalanmagan bo‘lishi yoki boshqalarga uzatilishi mumkin.",
      "Texnika turi, seriya raqami va atrofdagi relef ham maxfiy ma’lumotni oshkor qiladi.",
    ],
    explanation:
      "Raqamli ehtiyotkorlik — zamonaviy jangovar tayyorgarlikning ajralmas qismidir.",
  },
  {
    id: "hist-35",
    difficulty: "standard",
    principle: "Xalqaro gumanitar huquq · Jeneva konvensiyalari",
    q: "Qurolli mojarolar paytida qo‘llaniladigan Xalqaro gumanitar huquq (Jeneva konvensiyalari) qaysi asosiy tamoyilga tayanadi?",
    options: [
      "Tinch aholi, yarador va asirlarni asrab, zaruratsiz vayronagarchilikka yo‘l qo‘ymaslik",
      "Jangovar harakatlar paytida turli vosita va usullarni cheklanmagan holda qo‘llash",
      "Tibbiyot xodimlarining jangovar qurol ko‘tarib hujum safida qatnashishini belgilash",
      "Fuqarolik shifoxonalari va maktablardan yashirin harbiy shtab sifatida foydalanish",
    ],
    rationales: [
      "Jeneva konvensiyalari jangda qatnashmayotgan yoki safdan chiqqan shaxslarni himoya qilishni majburiy xalqaro me’yor etib belgilagan.",
      "Harbiy vositalarni tanlash xalqaro huquq bilan qat’iy chegaralangan.",
      "Tibbiyot xodimlari neytral gumanitar himoya ostida bo‘ladi.",
      "Tinch obyektlardan niqob sifatida foydalanish harbiy jinoyat sanaladi.",
    ],
    explanation:
      "Qurolli kurashda ham qonun va insoniylik me’yorlariga amal qilish madaniy armiyaning belgisidir.",
  },
  {
    id: "hist-36",
    difficulty: "standard",
    principle: "Millatlararo totuvlik · Bag‘rikenglik",
    q: "O‘zbekiston xavfsizligi va barqaror taraqqiyotida «millatlararo totuvlik va diniy bag‘rikenglik» tamoyili qanday rol o‘ynaydi?",
    options: [
      "130 dan ortiq millat vakillarini yagona Vatan va tinchlik atrofida birlashtiradi",
      "Asosan yirik sanoat shaharlaridagi aholiga nisbatan qo‘llaniladigan vaqtinchalik dastur",
      "Milliy madaniyatlarni yagona standart shaklga keltirib, hududiy tafovutni yo‘qotadi",
      "Harbiy jamoada boshqa millat vakillarining xizmat o‘tash doirasini chegaralaydi",
    ],
    rationales: [
      "Ichki birlik va o‘zaro hurmat davlat mudofaa qudratining eng muhim ma’naviy-ijtimoiy poydevoridir.",
      "Bag‘rikenglik butun respublika bo‘ylab Konstitutsiya bilan kafolatlangan doimiy qadriyatdir.",
      "Madaniyatlararo muloqot milliy markazlar va umumiy bayramlar orqali boyib boradi.",
      "Barcha fuqarolar millatidan qat’i nazar teng huquq va burchlarga ega.",
    ],
    explanation:
      "Turfa xillikdagi birlik O‘zbekiston jamiyatining strategik ustunligidir.",
  },
  {
    id: "hist-37",
    difficulty: "standard",
    principle: "To‘maris va Shiroq · Qadimgi jasorat",
    q: "Qadimgi tariximizdagi To‘maris va Shiroq siymolari o‘zbek xalqi ma’naviy xotirasida qaysi fazilatlarning timsoli sifatida e’zozlanadi?",
    options: [
      "Vatanni bosqinchilardan himoya qilishdagi bukilmas iroda, fidoyilik va aql-zakovat",
      "Bosqinchilar bilan o‘zaro foydali savdo bitimlari tuzish va shartnoma mahorati",
      "Qadimgi sug‘orish kanallari va cho‘l suv omborlarini qurish muhandislik san’ati",
      "Qadimgi So‘g‘d va Xorazm yozuv alifbolarini yaratishdagi ulkan ilmiy xizmat",
    ],
    rationales: [
      "Massagetlar malikasi To‘marisning Kir II ga qarshi kurashi va cho‘pon Shiroqning Doro qo‘shinini cho‘lga adashtirishi Vatan ozodligi yo‘lidagi mislsiz jasoratdir.",
      "Ular taslimchilik va manfaatli kelishuvni rad etganlar.",
      "Bu tarixiy siymolar aynan vatanparvarlik qahramonlari sifatida mashhur.",
      "Yozuv va sug‘orish tizimlari boshqa tarixiy davrlar bilan bog‘liq.",
    ],
    explanation:
      "Asrlar osha yetib kelgan qahramonlik an’anasi yosh avlod ruhini chiniqtiradi.",
  },
  {
    id: "hist-38",
    difficulty: "standard",
    principle: "Spitamen · Ozodlik kurashi",
    q: "Miloddan avvalgi 329–327-yillarda Aleksandr Makedonskiy qo‘shinlariga qarshi So‘g‘diyona va Baqtriyada qo‘zg‘olonga boshchilik qilgan sarkarda kim?",
    options: [
      "Spitamen",
      "Muqanna",
      "Temur Malik",
      "Mahmud Torobiy",
    ],
    rationales: [
      "Spitamen partizanlik va tezkor otliq hujumlari bilan Polimet (Zarafshon) bo‘yida Aleksandr otryadlariga jiddiy talafot yetkazgan.",
      "Muqanna VIII asrda arab xalifaligiga qarshi qo‘zg‘olonga rahbarlik qilgan.",
      "Temur Malik XIII asrda Xo‘jand mudofaasida mo‘g‘ullarga qarshi kurashgan.",
      "Mahmud Torobiy 1238-yilda Buxoroda mo‘g‘ullar zulmiga qarshi ko‘tarilgan.",
    ],
    explanation:
      "Spitamen taktikasi harakatlanuvchanlik va mahalliy relyefni bilish qudratini ko‘rsatgan.",
  },
  {
    id: "hist-39",
    difficulty: "standard",
    principle: "Temur Malik · Xo‘jand mudofaasi",
    q: "1220-yilda Xo‘jand hokimi Temur Malik mo‘g‘ul qamalidan shaharni himoya qilishda qanday noyob muhandislik-taktik yechimni qo‘llagan?",
    options: [
      "Sirdaryo o‘rtasidagi orolda qal’a qurib, loy-sirkali yong‘inga chidamli kemalarda jang qilgan",
      "Qal’a devorlari sirtini qishda suv quyib muzlatish orqali sirpanchiq to‘siq yaratgan",
      "Shahardan to‘g‘ridan-to‘g‘ri Urganchgacha yerosti maxfiy yo‘lak qazib chekingan",
      "Barcha otliq qo‘shinni baland tog‘ cho‘qqisiga olib chiqib bahorgacha qishlagan",
    ],
    rationales: [
      "Temur Malikning Sirdaryo orolidagi mudofaasi va suv usti janglari mo‘g‘ul qo‘shinini uzoq vaqt to‘xtatib qolgan.",
      "Muzlatish usuli emas, suv qal’asi va himoyalangan qayiqlar qo‘llangan.",
      "Urganchgacha yuzlab kilometrlik tunnel tarixan imkonsiz edi.",
      "U daryo o‘zanidan mudofaa chizig‘i sifatida foydalangan.",
    ],
    explanation:
      "Temur Malikning ixtirochilik va jasorati muhandislik tafakkuri bilan mardlikning uyg‘unligidir.",
  },
  {
    id: "hist-40",
    difficulty: "standard",
    principle: "Bahouddin Naqshband · «Dil ba yoru, dast ba kor»",
    q: "Buyuk alloma Xoja Bahouddin Naqshband ilgari surgan «Dil ba yoru, dast ba kor» hikmatining zamonaviy hayot va xizmatdagi ma’nosi qanday?",
    options: [
      "Qalb va niyatni pok tutgan holda qo‘lni foydali mehnat va xizmatda band etish",
      "Jamiyat ishlaridan chetlanib, tarkidunyo holatida yolg‘iz ibodat bilan yashash",
      "Ma’naviy poklikni chetga surib, birinchi navbatda moddiy boylik orttirish",
      "Ko‘pchilik ishni jamoa yordamisiz, o‘zgalardan ajralgan yakka tartibda bajarish",
    ],
    rationales: [
      "Naqshbandiya tariqati tarkidunyochilikni rad etib, jamiyat ichida halol mehnat va ruhiy poklikni birlashtiradi.",
      "Tarkidunyochilik aynan shu hikmat bilan inkor qilingan.",
      "«Dil ba yor» — ma’naviy uyg‘oqlik va pok niyatni anglatadi.",
      "Jamiyatga foyda keltirish halol kasbning bosh mezonidir.",
    ],
    explanation:
      "Ma’naviy poklik va amaliy mehnat birlashganda inson ham o‘ziga, ham eliga naf keltiradi.",
  },
  {
    id: "hist-41",
    difficulty: "standard",
    principle: "Kibermakon va yoshlar etikasi",
    q: "Raqamli muhitda hamkasblar va fuqarolar bilan muloqotda «raqamli etika» (netiket)ning asosiy talabi nima?",
    options: [
      "Shaxsiy ma’lumotlarni asrash, asosli dalil bilan madaniyatli muloqot qilish",
      "Anonim taxalluslar ortiga yashirinib keskin va hissiyotli tanqidlar yozish",
      "Xizmat yozishmalarida norasmiy va tekshirilmagan mish-mishlarni ulashish",
      "Boshqa foydalanuvchilar roziligisiz ularning shaxsiy suratlarini tarqatish",
    ],
    rationales: [
      "Internetdagi mas’uliyat real hayotdagi axloqiy va huquqiy me’yorlardan aslo farq qilmaydi.",
      "Anonimlik haqorat va tuhmat uchun huquqiy javobgarlikdan ozod qilmaydi.",
      "Rasmiy yozishmalarda aniqlik va dalilga tayangan uslub zarur.",
      "Shaxsiy tasvir va ma’lumotlar qonun bilan himoyalangan.",
    ],
    explanation:
      "Zamonaviy mutaxassis va harbiy xizmatchi real hayotda ham, raqamli makonda ham madaniyat namunasidir.",
  },
  {
    id: "hist-42",
    difficulty: "standard",
    principle: "Liderlik va qaror qabul qilish",
    q: "Jamoa oldida mas’uliyatli qaror qabul qilgan rahbar yoki komandir natija kutilganidan past chiqqanda qanday yo‘l tutishi to‘g‘ri?",
    options: [
      "Mas’uliyatni zimmasiga olib, sababni xolis tahlil qilish va tuzatish rejasi tuzish",
      "Barcha aybni eng quyi lavozimdagi ijrochilarga yuklab, o‘zi chetda turish",
      "Muammoni yashirish maqsadida yakuniy hisobot raqamlarini o‘zgartirib ko‘rsatish",
      "Keyingi topshiriqlarda tashabbusli qarorlar qabul qilishdan tiyilib kutib turish",
    ],
    rationales: [
      "Mas’uliyatni bo‘yniga olish jamoa ishonchini saqlaydi va tizimli xatolarni bartaraf etish imkonini beradi.",
      "Aybni pastga ag‘darish jamoadagi tashabbus va ishonchni o‘ldiradi.",
      "Yolg‘on hisobot xavfsizlik va boshqaruv uchun eng katta tahdiddir.",
      "Qarorsizlik inqiroz sharoitida xatodan ham og‘irroq oqibatga olib keladi.",
    ],
    explanation:
      "«Muvaffaqiyat — jamoaniki, mas’uliyat — rahbarniki» yetakchilikning oliy tamoyilidir.",
  },
  {
    id: "hist-43",
    difficulty: "standard",
    principle: "Vaqtni boshqarish · Intizom",
    q: "Harbiy va akademik tayyorgarlikda kun tartibi hamda rejalashtirishga rioya qilish shaxsiyatda qaysi muhim sifatni shakllantiradi?",
    options: [
      "O‘z-o‘zini boshqarish, stressga chidamlilik va vazifani o‘z vaqtida bajarish",
      "Bir xil mexanik harakatlarga o‘rganib, ijodiy tashabbusni ikkinchi o‘ringa surish",
      "Tashqi nazorat bo‘lmagan paytlarda ishni keyinga qoldirib to‘xtatib qo‘yish",
      "Reja tig‘izligi sababli kundalik dam olish va tungi uyqu vaqtini qisqartirish",
    ],
    rationales: [
      "Tizimli reja resurslarni (energiya va vaqtni) tejab, yuqori yuklamada ham unumdorlikni saqlaydi.",
      "Tartib ijodiy va strategik fikrlash uchun bo‘sh aqliy resurs yaratadi.",
      "Kun tartibi tashqi nazoratsiz ham ichki intizomni tarbiyalaydi.",
      "To‘liq tiklanish va uyqu jangovar hamda aqliy qobiliyatning zarur shartidir.",
    ],
    explanation:
      "Vaqt intizomi barcha kasbiy yutuqlarning ko‘rinmas poydevoridir.",
  },
  {
    id: "hist-44",
    difficulty: "standard",
    principle: "O‘zbekiston Respublikasi Konstitutsiyasi · Inson qadri",
    q: "2023-yilda umumxalq referendumi orqali qabul qilingan yangi tahrirdagi Konstitutsiyaning bosh g‘oyasi qaysi tamoyilda mujassam?",
    options: [
      "«Inson — jamiyat — davlat» tamoyili asosida inson qadri va huquqlarini e’zozlash",
      "«Davlat — jamiyat — inson» iyerarxiyasini barcha sohalarda qat’iy mustahkamlash",
      "Yirik sanoat korporatsiyalari manfaatini ijtimoiy himoyadan ustun qo‘yish",
      "Hududiy boshqaruv organlarini markaziy parlament nazoratidan yuqori qo‘yish",
    ],
    rationales: [
      "Yangi tahrirdagi Konstitutsiya davlat organlari faoliyatini inson sha’ni va farovonligini ta’minlashga qaratadi.",
      "Yangi tahrir aynan eski «davlat markazli» modeldan «inson markazli» modelga o‘tishni mustahkamladi.",
      "Ijtimoiy davlat tamoyili barcha fuqarolar himoyasini nazarda tutadi.",
      "Hokimiyatlar bo‘linishi va yagona konstitutsiyaviy tizim saqlanib qolgan.",
    ],
    explanation:
      "«Inson qadri uchun» tamoyili har bir harbiy va davlat xizmatchisi faoliyatining bosh mezonidir.",
  },
  {
    id: "hist-45",
    difficulty: "standard",
    principle: "Samarqand Registon ansambli · Me’morchilik",
    q: "Samarqanddagi mashhur Registon maydonini tashkil etuvchi uchta ulug‘vor madrasa qaysilar?",
    options: [
      "Ulug‘bek, Sherdor va Tillakori madrasalari",
      "Mir Arab, Ko‘kaldosh va Baroqxon madrasalari",
      "Kalon minorasi, Poyi Kalon va Chor Minor",
      "Oqsaroy, Ko‘kgumbaz va Dorut-Tilovat majmuasi",
    ],
    rationales: [
      "Registon ansambli XV asrda Ulug‘bek madrasasi va XVII asrda Yalangto‘sh Bahodir qurdirgan Sherdor hamda Tillakori madrasalaridan iborat.",
      "Mir Arab — Buxoroda, Ko‘kaldosh va Baroqxon — Toshkentda joylashgan.",
      "Poyi Kalon va Chor Minor Buxoro me’moriy obidalaridir.",
      "Oqsaroy va Ko‘kgumbaz Shahrisabz tarixiy markazida joylashgan.",
    ],
    explanation:
      "Registon ansambli Markaziy Osiyo ilm-fan, muhandislik va me’morchilik san’atining durdonasidir.",
  },
  {
    id: "hist-46",
    difficulty: "standard",
    principle: "Xiva «Ichan qal’a» · Shaharsozlik",
    q: "Markaziy Osiyoda YUNESKO Butunjahon merosi ro‘yxatiga eng birinchi bo‘lib (1990-yilda) kiritilgan noyob shaharsozlik yodgorligi qaysi?",
    options: [
      "Xivadagi «Ichan qal’a» tarixiy-me’moriy majmuasi",
      "Toshkentdagi «Hazrati Imom» tarixiy-diniy majmuasi",
      "Samarqanddagi «Registon» me’moriy ansambli",
      "Buxorodagi «Poyi Kalon» markaziy me’moriy majmuasi",
    ],
    rationales: [
      "Xiva shahrining ichki qal’asi — Ichan qal’a yaxlit o‘rta asr shahri sifatida 1990-yilda YUNESKO ro‘yxatiga kiritilgan.",
      "Hazrati Imom Toshkentdagi yirik ma’naviy-me’moriy majmuadir.",
      "Samarqand tarixiy markazi 2001-yilda ro‘yxatga kiritilgan.",
      "Buxoro tarixiy markazi 1993-yilda ro‘yxatga kiritilgan.",
    ],
    explanation:
      "Tarixiy obidalarni asrab-avaylash milliy xotira va madaniy suverenitetni himoya qilish demakdir.",
  },
  {
    id: "hist-47",
    difficulty: "standard",
    principle: "«Avesto» · Qadimgi axloqiy triadasi",
    q: "Xorazm zaminida shakllangan eng qadimgi yozma yodgorlik — «Avesto»da ilgari surilgan uch asosiy axloqiy tamoyil qaysilar?",
    options: [
      "Ezgulik fikr, ezgulik so‘z va ezgulik amal",
      "Kuch-qudrat, boylik va shon-shuhrat",
      "Sukut saqlash, chekinish va so‘zsiz itoat",
      "Shaxsiy raqobat, ustunlik va yakkalik",
    ],
    rationales: [
      "Insonning o‘y-fikri, aytgan so‘zi va qilgan ishi o‘rtasidagi birlik (Humata, Huxta, Huvarshta) «Avesto» falsafasining o‘zagidir.",
      "«Avesto»da moddiy kuch emas, ezgulik va adolat ulug‘lanadi.",
      "Aksincha, faol bunyodkorlik va haqiqatni himoya qilish targ‘ib etilgan.",
      "Halol mehnat, yerni asrash va hamjihatlik asosiy qadriyat sifatida ko‘rsatilgan.",
    ],
    explanation:
      "Fikr, so‘z va amal uyg‘unligi halol xizmat va ma’naviy yetuklikning azaliy mezonidir.",
  },
  {
    id: "hist-48",
    difficulty: "standard",
    principle: "O‘zbekiston xavfsizlik siyosati · Tinchlikparvarlik",
    q: "O‘zbekiston Respublikasining tashqi va mudofaa siyosatidagi «harbiy-siyosiy bloklarga qo‘shilmaslik» maqomi nimani anglatadi?",
    options: [
      "Xorijiy harbiy baza joylashtirmaslik va nizoni tinch muzokara bilan hal etishni",
      "O‘z Qurolli Kuchlari hamda milliy mudofaa sanoatini rivojlantirishdan voz kechishni",
      "Qo‘shni va xorijiy davlatlar bilan xavfsizlik bo‘yicha ikki tomonlama kelishuvlardan tiyilishni",
      "Xalqaro tinchlikparvar, gumanitar va qutqaruv loyihalarida qatnashishni man etishni",
    ],
    rationales: [
      "O‘zbekiston barcha davlatlar bilan o‘zaro manfaatli hamkorlikni saqlab, milliy mudofaa qudratini mustaqil ravishda mustahkamlaydi.",
      "Bloklarga qo‘shilmaslik aksincha yuqori darajada tayyor va zamonaviy milliy armiyani talab qiladi.",
      "O‘zbekiston ko‘p tomonlama va faol diplomatik siyosat yuritadi.",
      "Gumanitar va xavfsizlik bo‘yicha xalqaro hamkorlik faol olib boriladi.",
    ],
    explanation:
      "Mustaqil tinchlikparvar siyosat mustahkam mudofaa qobiliyati bilan kafolatlanadi.",
  },
  {
    id: "hist-49",
    difficulty: "standard",
    principle: "Mudofaa doktrinasi · Xususiyati",
    q: "O‘zbekiston Respublikasining Mudofaa doktrinasi o‘z mohiyatiga ko‘ra qanday xarakterga ega?",
    options: [
      "Mudofaa xarakteriga ega bo‘lib, suverenitetga tahdidlarga qat’iy javob qaytaradi",
      "Hududiy kengayish va hujumkor harbiy yurishlarni rejalashtirishga yo‘naltirilgan",
      "Chegara qo‘shinlari faoliyati bilan chegaralangan tor idoraviy nizom hujjatidir",
      "Xalqaro huquq me’yorlaridan ustun turuvchi yopiq harbiy boshqaruv reglamentidir",
    ],
    rationales: [
      "O‘zbekiston hech bir davlatni dushman deb hisoblamaydi, mojarolarning oldini olishga intiladi, ammo hududiy yaxlitlikni himoya qilishda murosa qilmaydi.",
      "Doktrina tajovuzkor maqsadlarni qat’iyan rad etadi.",
      "Mudofaa doktrinasi butun Qurolli Kuchlar va davlat mudofaa tizimini qamrab oladi.",
      "Hujjat BMT Nizomi va xalqaro huquq tamoyillariga to‘liq mos keladi.",
    ],
    explanation:
      "Mudofaa xarakteri O‘zbekistonning tinchliksevar va shu bilan birga qat’iyatli strategiyasini belgilaydi.",
  },
  {
    id: "hist-50",
    difficulty: "standard",
    principle: "Kasbiy rivojlanish · O‘z ustida ishlash",
    q: "Harbiy va davlat xizmatida «o‘z ustida muntazam ishlash» (Self-development) nima uchun strategik zarurat sanaladi?",
    options: [
      "Texnologiya va taktika tez yangilanganda bilim zamonaviy tahdidga mos bo‘lishi uchun",
      "Navbatdagi yillik mehnat ta’tilida qo‘shimcha imtiyoz va sertifikat olish uchun",
      "Boshlang‘ich ta’limda olingan bilim o‘zgarmas bo‘lsa-da, shunchaki rasm-rusum sifatida",
      "Komandir yoki bo‘lim rahbarining yillik nazorat daftarini chiroyli to‘ldirish uchun",
    ],
    rationales: [
      "Bugungi jangovar muhit droni, raqamli aloqasi, kiberxavfsizligi va aniqligi bilan kechagidan tubdan farq qiladi — bilim doimiy yangilanishi shart.",
      "Maqsad imtiyoz emas, vazifani yuqori professionallik bilan bajarishdir.",
      "Ilm-fan va harbiy ish har 3–5 yilda sezilarli yangilanadi.",
      "Haqiqiy malaka faqat qog‘oz hisobot bilan emas, amaliy tayyorgarlik bilan o‘lchanadi.",
    ],
    explanation:
      "Muntazam mutolaa va amaliy mashg‘ulot ofitser va mutaxassisning eng ishonchli ustunligidir.",
  },
  {
    id: "hist-51",
    difficulty: "advanced",
    principle: "Kamoliddin Behzod · Sharq miniatyura san’ati",
    q: "XV–XVI asrlarda Hirot va Tabrizda ijod qilgan «Sharq Rafaeli» — Kamoliddin Behzod san’ati tarixda qaysi yangiligi bilan burilish yasagan?",
    options: [
      "Miniatyuralarga realistik manzaralar, ruhiyat va mehnatkashlar obrazini olib kirgani",
      "Qadimiy kanonik uslubni saqlab, fon manzaralarisiz bir tekis rang qatlamini qo‘llagani",
      "Geometrik islimiy naqshlarga ustuvorlik berib, jonli portret janrini tark etgani",
      "Yevropa yog‘bo‘yoq uslubida qal’a devorlariga ulkan mahobatli suratlar yaratgani",
    ],
    rationales: [
      "Alisher Navoiy homiyligida kamol topgan Behzod miniatyuralarga jonli psixologik portret va kompozitsion uyg‘unlik olib kirgan.",
      "Behzod maktabi aynan nozik ranglar uyg‘unligi va chuqur fon manzaralari bilan ajralib turadi.",
      "U inson xarakteri va hissiyotini mahorat bilan aks ettirgan.",
      "Uning merosi qo‘lyozma kitob miniatyurasi san’atining cho‘qqisi sanaladi.",
    ],
    explanation:
      "Kamoliddin Behzod maktabi o‘zbek tasviriy san’atining jahon miqyosidagi shon-sharafidir.",
  },
  {
    id: "hist-52",
    difficulty: "advanced",
    principle: "Ali Qushchi · Ilmiy jasorat",
    q: "Mirzo Ulug‘bekning sadoqatli shogirdi Ali Qushchi ustozining vafotidan so‘ng jahon ilm-fani oldida qanday buyuk tarixiy xizmatni ado etgan?",
    options: [
      "«Zij» qo‘lyozmalari va rasadxona natijalarini asrab, dunyo ilm markazlariga yetkazgan",
      "Samarqand rasadxonasidagi kuzatuvlarni to‘xtatib, qo‘lyozmalarni maxfiy arxivda qoldirgan",
      "Kuzatuv jadvallarini saroy munajjimlari doirasida yopiq holda saqlab turgan",
      "Ulug‘bekning barcha matematik jadvallarini qayta yozib, eski nusxalarni chetga surgan",
    ],
    rationales: [
      "Ali Qushchi qiyin davrlarda ustozining bebaho ilmiy merosini avaylab saqlab qolgan va Istanbulda astronomiya-matematika maktabini rivojlantirgan.",
      "Aksincha, u ilmiy maktab an’analarini davom ettirishga harakat qilgan.",
      "U shogirdlar tarbiyalab, Ulug‘bek ilmiy maktabini keng targ‘ib qilgan.",
      "Ali Qushchi ustozining «Zij»iga sharhlar yozib, uni butun dunyoga tanitgan.",
    ],
    explanation:
      "Ilmga sadoqat va ustoz merosini asrash madaniy vorisiylikning eng oliy namunasidir.",
  },
  {
    id: "hist-53",
    difficulty: "advanced",
    principle: "Munavvarqori Abdurashidxonov · Milliy ta’lim",
    q: "Toshkent jadidchiligining otasi Munavvarqori Abdurashidxonov XX asr boshida qaysi tashabbuslari bilan milliy kadrlar tayyorlashga asos solgan?",
    options: [
      "«Adibi avval» kabi darsliklar yozib, «Nashriyot» va «Ko‘mak» harakatiga bosh bo‘lgan",
      "An’anaviy qadimiy maktablarning eski o‘quv dasturini o‘zgarishsiz saqlab qolgan",
      "Toshkentda milliy gazeta va jurnallar nashr etilishini vaqtincha to‘xtatib qo‘ygan",
      "Mahalliy yoshlarning Germaniya va Yevropa oliygohlarida o‘qishiga qarshi chiqqan",
    ],
    rationales: [
      "Munavvarqori zamonaviy darsliklar («Yer yuzi», «Adibi avval»), «Turon» jamiyati va Germaniyaga talabalar yuborish tashabbusi bilan milliy ziyolilar qatlamini yetishtirgan.",
      "U eskirgan yodlash tizimini tanqid qilib, tovush usulida o‘qitishni joriy etgan.",
      "Munavvarqori «Xurshid» va «Sadoyi Turkiston» kabi matbuot nashrlarida faol ishlagan.",
      "Aksincha, «Ko‘mak» jamiyati orqali yoshlarni ilg‘or xorijiy oliygohlarga yuborgan.",
    ],
    explanation:
      "Ilm-fan homiylari millat kelajagi uchun o‘z hayotini fido qilganlar.",
  },
  {
    id: "hist-54",
    difficulty: "advanced",
    principle: "Abdulla Qodiriy · Milliy uyg‘onish adabiyoti",
    q: "O‘zbek romanchiligining asoschisi Abdulla Qodiriy «O‘tkan kunlar» romanida tarixiy fojialarning bosh sababi sifatida qaysi illatlarni ochib bergan?",
    options: [
      "Xonliklararo tarqoqlik, mahalliy nizolar, ilmsizlik, mansabparastlik va birdamlik yo‘qligi",
      "Mahalliy hunarmandchilik va qo‘shni o‘lkalar bilan savdo aloqalarining o‘sib ketgani",
      "Aholi orasida kitobxonlik, maktabdorlik va adabiy munozaralarning haddan ortiq ko‘paygani",
      "XIX asrda mintaqada iqlim sharoiti hamda yirik daryolar suv oqimining keskin o‘zgargani",
    ],
    rationales: [
      "Qodiriy «Moziyga qaytib ish ko‘rish xayrlidir» deya xalqni birlikka, adolatga va ma’rifatga chorlagan.",
      "Savdo va hunarmandchilik yurt obodligining tayanchi sifatida tasvirlangan.",
      "Ilmsizlik va jaholat tanazzul omili sifatida ko‘rsatilgan.",
      "Asarning bosh muammosi ijtimoiy-siyosiy va ma’naviy tanazzuldir.",
    ],
    explanation:
      "Tarixdan to‘g‘ri xulosa chiqarish xalqning mustaqillikni saqlash qobiliyatini oshiradi.",
  },
  {
    id: "hist-55",
    difficulty: "advanced",
    principle: "Cho‘lpon va Fitrat · Milliy ruh",
    q: "XX asr boshidagi «Uyg‘onish» she’riyatida Abdulhamid Cho‘lpon va Abdurauf Fitrat ijodining asosiy g‘oyaviy yo‘nalishi nima bo‘lgan?",
    options: [
      "Milliy g‘ururni uyg‘otish, qaramlikdan xalos bo‘lish, erk va zamonaviy taraqqiyot",
      "Jamiyat muammolaridan chetlashib, sof lirik tabiat manzaralarinigina kuylash",
      "Ona tilini chetga surib, ijodkorlarni boshqa tilda asar yozishga da’vat etish",
      "Eski feodal tartib va an’analarni zamonaviy islohotlarsiz saqlab qolishga chaqirish",
    ],
    rationales: [
      "«Xalq dengizdir, xalq to‘lqindir, xalq kuchdir» (Cho‘lpon) satrlari milliy ozodlik ruhining yorqin ifodasidir.",
      "Tabiat tasvirlari ham erk va uyg‘onish ramzi sifatida xizmat qilgan.",
      "Fitrat va Cho‘lpon o‘zbek adabiy tilini yangi bosqichga olib chiqqanlar.",
      "Ular ijtimoiy islohotlar, ayollar tengligi va zamonaviy maktablar tarafdori edi.",
    ],
    explanation:
      "Milliy g‘urur va ozodlik ruhi ma’naviy matonatning eng kuchli manbaidir.",
  },
  {
    id: "hist-56",
    difficulty: "advanced",
    principle: "Axloqiy tanlov va harbiy sha’n",
    q: "Harbiy xizmatchining shaxsiy hayoti va xizmat faoliyatida «ofitser/askar sha’ni» tushunchasi nimani anglatadi?",
    options: [
      "Halollik, so‘ziga sadoqat, qo‘rqoqlikdan yiroqlik va forma nufuzini pok saqlash",
      "Boshliqlar nazorati bor paytda tartib saqlab, xizmatdan tashqarida uni yumshatish",
      "Xizmat lavozimi va vakolatlaridan shaxsiy moddiy manfaat yo‘lida foydalanish",
      "Ko‘pgina xolis tanqid va maslahatni shaxsiy sha’niga tajovuz deb qabul qilish",
    ],
    rationales: [
      "Harbiy sha’n — hech kim ko‘rmayotganda ham vijdon va qasamyodga muvofiq to‘g‘ri ish tutishdir.",
      "Ikki yuzlamachilik harbiy obro‘ga ziddir.",
      "Korrupsiya va lavozimni suiiste’mol qilish qasamyodga xiyonat bilan barobardir.",
      "Xolis tanqidni qabul qilib o‘zini tuzatish kuchli shaxs belgisidir.",
    ],
    explanation:
      "Sha’n va vijdon harbiy xizmatning ma’naviy qalqonidir.",
  },
  {
    id: "hist-57",
    difficulty: "advanced",
    principle: "Jamoada nizolarni boshqarish",
    q: "Harbiy yoki o‘quv jamoasida ikki xizmatchi o‘rtasida kelishmovchilik yuzaga kelganda, vaziyatni keskinlashtirmasdan hal qilishning eng maqbul yo‘li qaysi?",
    options: [
      "Haqoratsiz xolis muloqot o‘tkazib, komandir yoki psixolog ko‘magida yarashtirish",
      "Muammoni jismoniy kuch orqali xizmatchilarning «o‘zaro hal qilishiga» qo‘yib berish",
      "Nizo sababini o‘rganmasdan va faktlarni tekshirmasdan ikkalasini bir xil jazolash",
      "Jamoani ikki raqib guruhga bo‘lib, qaysi tomon kuchli ekanini amalda sinab ko‘rish",
    ],
    rationales: [
      "Konstruktiv muloqot va adolatli vositachilik jamoadagi sog‘lom muhitni saqlab qoladi.",
      "Nizomdan tashqari munosabatlar («dedovshina» yoki mushtlashuv) qonun bilan qat’iy taqiqlangan.",
      "Sababni aniqlamasdan jazolash adolatsizlik hissini kuchaytiradi.",
      "Guruhbozlik jangovar birlikka bevosita tahdid soladi.",
    ],
    explanation:
      "Sog‘lom psixologik muhit jamoaning jipsligi va vazifa samaradorligini belgilaydi.",
  },
  {
    id: "hist-58",
    difficulty: "advanced",
    principle: "Qatag‘on qurbonlari xotirasi",
    q: "1937–1938-yillardagi ommaviy siyosiy qatag‘onlar O‘zbekiston jamiyatiga qanday og‘ir tarixiy zarar yetkazgan?",
    options: [
      "Minglab yetuk ziyolilar, olimlar va davlat arboblari asossiz ayblov bilan yo‘q qilingan",
      "Mamlakatda og‘ir sanoat ishlab chiqarishi bir zumda ikki barobar o‘sishiga olib kelgan",
      "Mahalliy tillardagi nashriyotlar hamda oliy o‘quv yurtlari sonini kengaytirib bergan",
      "Xorijiy mamlakatlar bilan erkin ilmiy almashinuv dasturlarini keng yo‘lga qo‘yib bergan",
    ],
    rationales: [
      "Behbudiy, Fitrat, Qodiriy, Cho‘lpon, Fayzulla Xo‘jayev, Akmal Ikromov kabi yirik arboblar va minglab fidoyilar qatag‘on qurboni bo‘lishgan.",
      "Yetuk mutaxassislarning yo‘q qilinishi barcha sohalarda og‘ir kadrlar tanqisligini keltirib chiqargan.",
      "Milliy o‘zlik va mustaqil fikr qattiq ta’qib ostiga olingan.",
      "Qatag‘on davrida xorij bilan aloqalar shubha ostiga olinib yopilgan.",
    ],
    explanation:
      "Qatag‘on qurbonlarini xotirlash qonun ustuvorligi va adolat qadrini anglashga o‘rgatadi.",
  },
  {
    id: "hist-59",
    difficulty: "advanced",
    principle: "Xotira va Qadrlash kuni · Falsafasi",
    q: "O‘zbekistonda 9-may sanasining «Xotira va Qadrlash kuni» deb nomlanishi qanday chuqur insonparvar g‘oyani ifodalaydi?",
    options: [
      "Vatan tinchligi uchun jon berganlarni xotirlash hamda faxriy va keksalarni e’zozlash",
      "Har yili poytaxt ko‘chalarida keng ko‘lamli harbiy texnika paradi an’anasini o‘tkazish",
      "O‘tmish urush fojialarini unutib, ularni o‘quv va tarix darsliklaridan chiqarib tashlash",
      "Sanoat, qurilish va iqtisodiy yutuqlarni nishonlash kuniga aylantirib hisobot berish",
    ],
    rationales: [
      "Xotira — o‘tganlarga hurmat, qadrlash — tiriklarning mehnatiga va tinchlikka shukronalik hamda g‘amxo‘rlikdir.",
      "Bayramning mohiyati harbiy ko‘rgazma emas, tinchlik qadri va insoniy ehtiromdir.",
      "Xotira — tinchlikni asrash uchun tarixdan saboq olish demakdir.",
      "Bu kun ma’naviy-axloqiy va umumxalq hamjihatlik kunidir.",
    ],
    explanation:
      "«Inson qadri aziz, xotirasi muqaddas» tamoyili tinchlikni asrash mas’uliyatini oshiradi.",
  },
  {
    id: "hist-60",
    difficulty: "advanced",
    principle: "G‘oya va mafkura · Mafkuraviy immunitet",
    q: "Yoshlarda destruktiv va ekstremistik g‘oyalarga qarshi «mafkuraviy immunitet»ni shakllantirishning eng ta’sirchan yo‘li qaysi?",
    options: [
      "Chuqur bilim, huquqiy savodxonlik, milliy qadriyat va tanqidiy tahlilni rivojlantirish",
      "Yoshlarning axborot oqimi va ommaviy madaniy tadbirlarga kirishini cheklab turish",
      "Ochiq muloqot va tushuntirishsiz quruq ma’muriy taqiq va jarimalar bilan cheklanish",
      "Gumanitar fanlar o‘rniga ko‘proq amaliy texnik ko‘nikmalarni o‘qitish bilan cheklanish",
    ],
    rationales: [
      "Bilimli, ma’naviyatli va maqsadi aniq inson soxta va’dalar va buzg‘unchi targ‘ibot ta’siriga tushmaydi.",
      "Ijtimoiy faollik va sport-madaniyat muhiti aksincha himoya qiladi.",
      "Ochiq muloqot va ilmiy asosli tushuntirish quruq taqiqdan ko‘ra ancha samaralidir.",
      "Tarix va ma’naviy meros o‘zlik va vatanparvarlikning bosh manbaidir.",
    ],
    explanation:
      "«Fikrga qarshi fikr, g‘oyaga qarshi g‘oya, jaholatga qarshi ma’rifat» bilan kurashish eng to‘g‘ri yo‘ldir.",
  },
  {
    id: "hist-61",
    difficulty: "advanced",
    principle: "Imom al-Moturidiy · Aql va e’tiqod muvozanati",
    q: "Samarqandda yashab ijod qilgan buyuk mutafakkir Imom Abu Mansur al-Moturidiy ta’limotining jahon madaniyati uchun bosh ahamiyati nimada?",
    options: [
      "Mutaassiblikka qarshi aql, ilm, mo‘tadillik va bag‘rikenglik muvozanatini asoslashda",
      "Tabiiy va aniq fanlarni o‘rganishni falsafiy tadqiqotlardan ajratib cheklab qo‘yishda",
      "Movarounnahr aholisi uchun tashqi dunyodan ajralgan yopiq qoidalarni joriy etishda",
      "Ijtimoiy-huquqiy me’yorlarni aqliy tahlildan ajratib, alohida qoidalar joriy etishda",
    ],
    rationales: [
      "Moturidiya maktabi Markaziy Osiyo tamaddunida aqliy tafakkur, tinchlik va o‘zaro hurmat an’analarini mustahkamlagan.",
      "Aksincha, Moturidiy inson aqlini haqiqatni anglashdagi muhim vosita deb e’tirof etgan.",
      "Uning «Kitob at-tavhid» asari keng ilmiy-falsafiy muloqotga tayangan.",
      "Moturidiya ta’limoti jamiyat barqarorligi va qonuniy tartibni qo‘llab-quvvatlaydi.",
    ],
    explanation:
      "Mo‘tadillik va aqlga tayanish diniy-ma’naviy xavfsizlikning asriy tayanchidir.",
  },
  {
    id: "hist-62",
    difficulty: "advanced",
    principle: "Burhoniddin al-Marg‘inoniy · «Hidoya»",
    q: "Farg‘ona vodiysidan yetishib chiqqan buyuk huquqshunos Burhoniddin al-Marg‘inoniyning «Al-Hidoya» asari qaysi sohaning shoh asari hisoblanadi?",
    options: [
      "Huquqshunoslik, shartnoma, oila va odil sudlov tizimining",
      "Koinot jismlari harakati, yulduzlar jadvali va astronomik kuzatuvlarning",
      "Tibbiyotdagi jarrohlik asboblari chizmalari va tashxis qoidalarining",
      "Harbiy qal’alar, mudofaa devorlari va ko‘priklar qurish muhandisligining",
    ],
    rationales: [
      "«Hidoya» islom huquqshunosligi (fiqh) bo‘yicha asrlar davomida Markaziy Osiyo va ko‘plab Sharq mamlakatlarida asosiy huquqiy kodeks va darslik vazifasini o‘tagan.",
      "Astronomiya sohasidagi asarlar Farg‘oniy va Ulug‘bekka tegishli.",
      "Jarrohlik va tibbiyot bo‘yicha Ibn Sino shoh asar yaratgan.",
      "Al-Marg‘inoniy aynan huquq nazariyasi va amaliyotining yirik namoyandasidir.",
    ],
    explanation:
      "Marg‘inoniy merosi yurtimizda huquqiy tafakkur va adolat an’analari ming yillik ildizga ega ekanini ko‘rsatadi.",
  },
  {
    id: "hist-63",
    difficulty: "advanced",
    principle: "Ekologik madaniyat · Orol fojiasi saboqlari",
    q: "Orol dengizi fojiasi va suv tanqisligi sharoitida zamonaviy mutaxassis va harbiy xizmatchining ekologik madaniyati nimada namoyon bo‘ladi?",
    options: [
      "Suv va energiyani tejash, chiqindini kamaytirish va yashil hududni ko‘paytirishda",
      "Qisqa muddatli natija uchun tabiat resurslarini tiklanmas darajada tez sarflashda",
      "Ekologik muammolarni mahalliy emas, birgina xalqaro tashkilotlar vazifasi deyishda",
      "Poligon va dala o‘quv maydonlarida atrof-muhit tozaligiga e’tibor bermay ketishda",
    ],
    rationales: [
      "Ekologik xavfsizlik milliy xavfsizlikning ajralmas qismi bo‘lib, har bir kishining kundalik tejamkorligidan boshlanadi.",
      "Isrofgarchilik suv va tuproq tanqisligini yanada chuqurlashtiradi.",
      "Orolbo‘yida o‘rmonzorlar barpo etish kabi umummilliy ishlar barcha fuqarolar ishtirokini talab etadi.",
      "Harbiy bo‘linmalar ham atrof-muhitni muhofaza qilish qoidalariga qat’iy rioya qiladi.",
    ],
    explanation:
      "Tabiatni asrash — kelajak avlodlar va Vatan zaminiga bo‘lgan sadoqatning amaliy ifodasidir.",
  },
  {
    id: "hist-64",
    difficulty: "advanced",
    principle: "Emotsional intellekt (EQ) · Muloqot",
    q: "Harbiy va kasbiy jamoalarda «emotsional intellekt» (EQ) tushunchasi qaysi amaliy qobiliyatni anglatadi?",
    options: [
      "O‘z his-tuyg‘usini boshqarib, suhbatdosh holatini anglash va hamkorlik qilishni",
      "Kuchli his-tuyg‘uni nazoratsiz tarzda atrofdagilarga namoyish etishni",
      "Mantiqiy testlardan yuqori ball olib, jamoada ochiq muloqotdan o‘zini tortishni",
      "Xizmat vazifalarini xolis tahlil o‘rniga tezkor hissiyotlarga berilib bajarishni",
    ],
    rationales: [
      "O‘zini tuta bilish (self-regulation) va empatiya liderlik hamda jamoada ishonchli aloqa o‘rnatishning asosidir.",
      "Impulsiv reaktsiya nizolar va xato qarorlarga olib keladi.",
      "Yuqori IQ ham jamoada ishlay olmaslik sababli samaradorlikni yo‘qotishi mumkin.",
      "Professional vazifada sovuqqonlik va vazminlik hal qiluvchi rol o‘ynaydi.",
    ],
    explanation:
      "O‘z emotsiyasini boshqara olgan kishi eng murakkab vaziyatda ham jamoani boshqara oladi.",
  },
  {
    id: "hist-65",
    difficulty: "standard",
    principle: "Xalq og‘zaki ijodi · «Alpomish» dostoni",
    q: "«Alpomish» qahramonlik eposi o‘zbek xalqining ma’naviy dunyosida qaysi g‘oyalarni bosh o‘ringa qo‘yadi?",
    options: [
      "Vatan birligi, totuvlik, vafo, mardlik va adolatli kurashni",
      "Shaxsiy boylik jamg‘arish uchun yaqin qarindoshlardan voz kechishni",
      "Jamoa manfaatidan ko‘ra shaxsiy shuhrat va yakka ustunlikni",
      "An’anaviy qadriyatlar o‘rniga tashqi urf-odatlarni ko‘r-ko‘rona olishni",
    ],
    rationales: [
      "Doston parchalangan elni birlashtirish, sadoqat va ona zaminni himoya qilish ruhiyatini tarbiyalaydi.",
      "Aksincha, Hakimbek (Alpomish) oila, do‘stlik va el sha’nini barcha boylikdan ustun qo‘yadi.",
      "Alpomish faqat elini va oilasini ozod etish uchun kurashadi.",
      "Vatan sog‘inchi va ona yurtga qaytish dostonning markaziy g‘oyasidir.",
    ],
    explanation:
      "Baxshichilik va dostonlar xalqimizning jonli ma’naviy xotirasi va qahramonlik maktabidir.",
  },
  {
    id: "hist-66",
    difficulty: "standard",
    principle: "Umrbod ta’lim · «Lifelong Learning»",
    q: "Zamonaviy harbiy va fuqarolik mutaxassislari uchun «umrbod ta’lim» tamoyili nimani anglatadi?",
    options: [
      "Diplomdan keyin ham yangi texnologiya, til va bilimlarni muntazam o‘zlashtirishni",
      "Diplom olgach asosiy o‘qishni tugallab, kundalik amaliy ko‘nikma bilan cheklanishni",
      "Eski tajribani yetarli hisoblab, yangi reglament va uskunalarni qabul qilmaslikni",
      "Imtihon va attestatsiya arafasidagina qisqa muddatli tayyorgarlik ko‘rib qo‘yishni",
    ],
    rationales: [
      "Tez o‘zgarayotgan dunyoda uzluksiz o‘qish va malaka oshirish mutaxassisning eng barqaror ustunligidir.",
      "O‘qishdan to‘xtash tez orada kasbiy orqada qolishga olib keladi.",
      "Tajriba yangi bilim bilan boyitilgandagina qudratli kuchga aylanadi.",
      "Barqaror mahorat tizimli va kundalik o‘zlashtirish orqali shakllanadi.",
    ],
    explanation:
      "Doimiy o‘rganishdan to‘xtamagan mutaxassis har qanday zamonaviy sinovga tayyor bo‘ladi.",
  },
];

export const ACADEMIC_HISTORY_QUESTIONS: Question[] =
  buildMoralQuestions(HISTORY_SEEDS);
