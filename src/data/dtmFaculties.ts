export type DtmFacultyGroup = "texnika" | "tibbiyot" | "gumanitar";

export interface DtmFacultyTrack {
  id: string;
  code: string;
  group: DtmFacultyGroup;
  groupLabel: string;
  title: string;
  primarySubjectName: string;
  secondarySubjectName: string;
  primaryModuleId: string;
  secondaryModuleId: string;
  universities: string;
  description: string;
}

export const DTM_FACULTY_TRACKS: readonly DtmFacultyTrack[] = [
  {
    id: "dtm-mat-fiz",
    code: "OTM-01",
    group: "texnika",
    groupLabel: "Texnika & IT",
    title: "Matematika + Fizika",
    primarySubjectName: "Matematika (3.1 ball)",
    secondarySubjectName: "Fizika (2.1 ball)",
    primaryModuleId: "cert-sub-matematika",
    secondaryModuleId: "cert-sub-fizika",
    universities: "TDTU, TATU, O‘zMU, Toshkent Turin politexnika",
    description:
      "Muhandislik, energetika, qurilish va amaliy matematika fakultetlari uchun eng ko‘p tanlanadigan klassik blok.",
  },
  {
    id: "dtm-fiz-mat",
    code: "OTM-02",
    group: "texnika",
    groupLabel: "Texnika & IT",
    title: "Fizika + Matematika",
    primarySubjectName: "Fizika (3.1 ball)",
    secondarySubjectName: "Matematika (2.1 ball)",
    primaryModuleId: "cert-sub-fizika",
    secondaryModuleId: "cert-sub-matematika",
    universities: "Fizika-texnika, Energetika, Aviatsiya va Elektrotexnika",
    description:
      "Fizika asosiy fan (3.1 ball) bo‘lgan elektroenergetika, fizika-texnika va sanoat energetikasi yo‘nalishlari.",
  },
  {
    id: "dtm-bio-ona",
    code: "OTM-03",
    group: "tibbiyot",
    groupLabel: "Tibbiyot & Tabiiy",
    title: "Biologiya + Ona tili va adabiyot",
    primarySubjectName: "Biologiya (3.1 ball)",
    secondarySubjectName: "Ona tili va adabiyot (2.1 ball)",
    primaryModuleId: "cert-sub-biologiya",
    secondaryModuleId: "cert-sub-onatili",
    universities: "Pedagogika universitetlari, Ekologiya va Agrar OTMlar",
    description:
      "Biologiya o‘qitish metodikasi, agrar biologiya va tabiiy fanlar pedagogikasi fakultetlari uchun.",
  },
  {
    id: "dtm-bio-kim",
    code: "OTM-04",
    group: "tibbiyot",
    groupLabel: "Tibbiyot & Tabiiy",
    title: "Biologiya + Kimyo",
    primarySubjectName: "Biologiya (3.1 ball)",
    secondarySubjectName: "Kimyo (2.1 ball)",
    primaryModuleId: "cert-sub-biologiya",
    secondaryModuleId: "cert-sub-kimyo",
    universities: "Toshkent Tibbiyot Akademiyasi (TTA), SamDTU, BuxDTI",
    description:
      "Davolash ishi, pediatriya, stomatologiya va tibbiy profilaktika fakultetlari uchun asosiy imtihon bloki.",
  },
  {
    id: "dtm-kim-bio",
    code: "OTM-05",
    group: "tibbiyot",
    groupLabel: "Tibbiyot & Tabiiy",
    title: "Kimyo + Biologiya",
    primarySubjectName: "Kimyo (3.1 ball)",
    secondarySubjectName: "Biologiya (2.1 ball)",
    primaryModuleId: "cert-sub-kimyo",
    secondaryModuleId: "cert-sub-biologiya",
    universities: "Toshkent Farmatsevtika Instituti, Biotexnologiya markazlari",
    description:
      "Farmatsiya, sanoat farmatsiyasi, biokimyo va tibbiy-biologik laboratoriya yo‘nalishlari.",
  },
  {
    id: "dtm-mat-ing",
    code: "OTM-06",
    group: "gumanitar",
    groupLabel: "Iqtisod & Gumanitar",
    title: "Matematika + Ingliz tili",
    primarySubjectName: "Matematika (3.1 ball)",
    secondarySubjectName: "Ingliz tili (2.1 ball)",
    primaryModuleId: "cert-sub-matematika",
    secondaryModuleId: "cert-lang-english",
    universities: "TDIU, Toshkent Moliya instituti, Xalqaro Vestminster, JIDU",
    description:
      "Iqtisodiyot, moliya, buxgalteriya hisobi, bank ishi va xalqaro biznes menejmenti fakultetlari.",
  },
  {
    id: "dtm-mat-inf",
    code: "OTM-07",
    group: "texnika",
    groupLabel: "Texnika & IT",
    title: "Matematika + Informatika va AT",
    primarySubjectName: "Matematika (3.1 ball)",
    secondarySubjectName: "Informatika va AT (2.1 ball)",
    primaryModuleId: "cert-sub-matematika",
    secondaryModuleId: "cert-sub-informatika",
    universities: "TATU, INHA, Raqamli texnologiyalar va Sun’iy intellekt",
    description:
      "Dasturiy injiniring, kompyuter ilmlari, kiberxavfsizlik va sun’iy intellekt yo‘nalishlari.",
  },
  {
    id: "dtm-ona-tar",
    code: "OTM-08",
    group: "gumanitar",
    groupLabel: "Iqtisod & Gumanitar",
    title: "Ona tili va adabiyot + O‘zbekiston tarixi",
    primarySubjectName: "Ona tili va adabiyot (3.1 ball)",
    secondarySubjectName: "O‘zbekiston tarixi (2.1 ball)",
    primaryModuleId: "cert-sub-onatili",
    secondaryModuleId: "cert-sub-ozb-tarix",
    universities: "O‘zMU, Alisher Navoiy nomidagi TDO‘TAU, Jurnalistika",
    description:
      "O‘zbek filologiyasi, jurnalistika, noshirlik ishi va ijtimoiy-gumanitar fakultetlar uchun.",
  },
  {
    id: "dtm-tar-geo",
    code: "OTM-09",
    group: "gumanitar",
    groupLabel: "Iqtisod & Gumanitar",
    title: "O‘zbekiston tarixi + Geografiya",
    primarySubjectName: "O‘zbekiston tarixi (3.1 ball)",
    secondarySubjectName: "Geografiya (2.1 ball)",
    primaryModuleId: "cert-sub-ozb-tarix",
    secondaryModuleId: "cert-sub-geografiya",
    universities: "Tarix fakultetlari, Ipak yo‘li turizm universiteti, JIDU",
    description:
      "Tarix, arxeologiya, madaniy meros va xalqaro turizm menejmenti yo‘nalishlari.",
  },
  {
    id: "dtm-ing-ona",
    code: "OTM-10",
    group: "gumanitar",
    groupLabel: "Iqtisod & Gumanitar",
    title: "Ingliz tili + Ona tili va adabiyot",
    primarySubjectName: "Ingliz tili (3.1 ball)",
    secondarySubjectName: "Ona tili va adabiyot (2.1 ball)",
    primaryModuleId: "cert-lang-english",
    secondaryModuleId: "cert-sub-onatili",
    universities: "O‘zDJTU (Jahon tillari), SamDChTI, Tarjimonlik fakultetlari",
    description:
      "Xorijiy filologiya, tarjima nazariyasi va amaliyoti hamda lingvistika yo‘nalishlari.",
  },
  {
    id: "dtm-geo-mat",
    code: "OTM-11",
    group: "tibbiyot",
    groupLabel: "Tibbiyot & Tabiiy",
    title: "Geografiya + Matematika",
    primarySubjectName: "Geografiya (3.1 ball)",
    secondarySubjectName: "Matematika (2.1 ball)",
    primaryModuleId: "cert-sub-geografiya",
    secondaryModuleId: "cert-sub-matematika",
    universities: "O‘zMU Geografiya, TIQXMMI Geodeziya va Kadastr",
    description:
      "Gidrometeorologiya, yer kadastri, kartografiya va mintaqaviy iqtisodiyot fakultetlari.",
  },
  {
    id: "dtm-kim-mat",
    code: "OTM-12",
    group: "texnika",
    groupLabel: "Texnika & IT",
    title: "Kimyo + Matematika",
    primarySubjectName: "Kimyo (3.1 ball)",
    secondarySubjectName: "Matematika (2.1 ball)",
    primaryModuleId: "cert-sub-kimyo",
    secondaryModuleId: "cert-sub-matematika",
    universities: "Toshkent Kimyo-texnologiya instituti (TKTI), Neft-gaz",
    description:
      "Kimyoviy texnologiya, neft va gazni qayta ishlash hamda materialshunoslik fakultetlari.",
  },
];
