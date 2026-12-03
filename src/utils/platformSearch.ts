import { DTM_FACULTY_TRACKS } from "../data/dtmFaculties";
import { DTM_SUBJECT_META } from "../data/dtmQuestions";
import { MILLIY_SERTIFIKAT_MODULES } from "../data/milliySertifikat";
import { CATEGORY_META } from "../data/questions";
import type { ProfileSubTab } from "../types/platform";
import type { AppView } from "../types/quiz";

export interface PlatformSearchResult {
  id: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  targetView: AppView;
  profileTab?: ProfileSubTab;
  anchorId?: string;
}

interface SearchIndexEntry extends PlatformSearchResult {
  keywords: string;
}

const CORE_SECTION_ENTRIES: readonly SearchIndexEntry[] = [
  {
    id: "nav-platform",
    title: "Asosiy sahifa",
    subtitle: "Umumiy o‘quv paneli, haftalik maqsad va faollik xaritasi",
    categoryLabel: "Asosiy",
    targetView: "platform",
    keywords: "asosiy bosh sahifa platforma dashboard goal",
  },
  {
    id: "nav-dashboard",
    title: "Samaradorlik va Reyting",
    subtitle: "So‘nggi 10 ta urinish trendi, fanlar tahlili va reyting",
    categoryLabel: "Analitika",
    targetView: "dashboard",
    keywords: "samaradorlik reyting tahlil grafika recharts analytics",
  },
  {
    id: "nav-community",
    title: "Hamjamiyat",
    subtitle: "Talabalar muhokamalari, savol-javob va maslahatlar",
    categoryLabel: "Hamjamiyat",
    targetView: "community",
    keywords: "hamjamiyat forum chat muhokama savollar community",
  },
  {
    id: "nav-home",
    title: "Akademik Modullar",
    subtitle: "Jangovor tayyorgarlik (5 yo‘nalish), Ma’naviyat, Mantiq, Matematika va Fizika",
    categoryLabel: "Ta’lim",
    targetView: "home",
    keywords: "akademik modullar jangovor otish taktik muhandis tibbiy mutaxasis manaviyat mantiq matematika fizika",
  },
  {
    id: "nav-tickets",
    title: "10 Kompleks Bilet (1000 savol)",
    subtitle: "40 jangovor · 20 ma’naviyat · 20 mantiq · 10 matematika · 10 fizika",
    categoryLabel: "Akademik Modullar",
    targetView: "tickets",
    keywords: "bilet bileti 10 bilet 1000 savol imtihon jangovor otish taktik",
  },
  {
    id: "nav-qurollar",
    title: "15 Fan va Texnologiya bileti",
    subtitle: "1800 ta fizika, matematika, AI va tabiiy fanlar testlari",
    categoryLabel: "Akademik Modullar",
    targetView: "qurollar",
    keywords: "fan va texnologiya stem fizika matematika informatika kimyo biologiya modullar",
  },
  {
    id: "nav-academy-docs",
    title: "Huquq va Konspektlar",
    subtitle: "Konstitutsiya, Ta’lim qonuni, tarixiy meros va nazariy konspektlar",
    categoryLabel: "Akademik Modullar",
    targetView: "academy-docs",
    keywords: "huquq konstitutsiya qonun konspekt meros",
  },
  {
    id: "nav-catalog",
    title: "2500 Savollar Katalogi",
    subtitle: "Mavzular bo‘yicha savollar va tahliliy izohlar bazasi",
    categoryLabel: "Akademik Modullar",
    targetView: "catalog",
    keywords: "katalog savollar bazasi qidiruv saqlangan",
  },
  {
    id: "nav-dtm",
    title: "DTM Trening Markazi",
    subtitle: "12 ta OTM fakultet yo‘nalishlari va majburiy fanlar bloki",
    categoryLabel: "Ta’lim",
    targetView: "dtm",
    keywords: "dtm otm kirish imtihon fakultet abituriyent",
  },
  {
    id: "nav-sertifikat",
    title: "Milliy Sertifikat",
    subtitle: "25 ta fan va til modullari · 12 500 ta test bazasi",
    categoryLabel: "Ta’lim",
    targetView: "sertifikat",
    keywords: "milliy sertifikat til fan cefr ielts",
  },
  {
    id: "nav-audiobooks",
    title: "Audio Kitoblar Studiyasi",
    subtitle: "PDF kitoblarni AI yordamida tozalash va tabiiy inson ovozida tinglash",
    categoryLabel: "Audio Ta’lim",
    targetView: "audiobooks",
    keywords: "audio kitob audiokitob pdf ovoz tinglash tts oqish",
  },
  {
    id: "nav-profile",
    title: "Mening profilim",
    subtitle: "Shaxsiy ma’lumotlar, o‘zlashtirish darajasi va xavfsizlik",
    categoryLabel: "Mening o‘qishim",
    targetView: "profile",
    profileTab: "overview",
    keywords: "profil shaxsiy kabinet hisob parol",
  },
];

function buildSearchIndex(): SearchIndexEntry[] {
  const entries: SearchIndexEntry[] = [...CORE_SECTION_ENTRIES];

  for (const [key, meta] of Object.entries(CATEGORY_META)) {
    entries.push({
      id: `cat-${key}`,
      title: meta.label,
      subtitle: "Akademik modullar fan yo‘nalishi",
      categoryLabel: "Yo‘nalish",
      targetView: "catalog",
      keywords: `${meta.label} ${meta.shortLabel} ${key} oquv modullar`.toLowerCase(),
    });
  }

  for (const [key, subj] of Object.entries(DTM_SUBJECT_META)) {
    entries.push({
      id: `dtm-subj-${key}`,
      title: subj.label,
      subtitle: "DTM asosiy va majburiy fanlar tayyorgarligi",
      categoryLabel: "DTM Fan",
      targetView: "dtm",
      anchorId: "dtm-subjects-section",
      keywords: `${subj.label} ${subj.shortLabel} ${key} dtm fan`.toLowerCase(),
    });
  }

  for (const track of DTM_FACULTY_TRACKS) {
    entries.push({
      id: `dtm-track-${track.id}`,
      title: `${track.code}: ${track.title}`,
      subtitle: track.universities,
      categoryLabel: track.groupLabel,
      targetView: "dtm",
      anchorId: "dtm-faculties-section",
      keywords: `${track.code} ${track.title} ${track.universities} ${track.description} ${track.groupLabel}`.toLowerCase(),
    });
  }

  for (const mod of MILLIY_SERTIFIKAT_MODULES) {
    entries.push({
      id: `cert-${mod.id}`,
      title: mod.title,
      subtitle: mod.subtitle,
      categoryLabel: mod.categoryLabel,
      targetView: "sertifikat",
      keywords: `${mod.code} ${mod.title} ${mod.subtitle} ${mod.categoryLabel} sertifikat`.toLowerCase(),
    });
  }

  return entries;
}

const SEARCH_INDEX: readonly SearchIndexEntry[] = buildSearchIndex();

export function searchPlatformEntities(
  query: string,
  limit = 8
): PlatformSearchResult[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return CORE_SECTION_ENTRIES.slice(0, limit).map(({ keywords: _k, ...rest }) => rest);
  }

  const tokens = normalized.split(/\s+/).filter(Boolean);
  const scored: Array<{ score: number; item: SearchIndexEntry }> = [];

  for (const item of SEARCH_INDEX) {
    const titleLower = item.title.toLowerCase();
    const subtitleLower = item.subtitle.toLowerCase();
    const combined = `${titleLower} ${subtitleLower} ${item.keywords}`;

    let matchesAll = true;
    for (const token of tokens) {
      if (!combined.includes(token)) {
        matchesAll = false;
        break;
      }
    }
    if (!matchesAll) continue;

    let score = 1;
    if (titleLower === normalized) score += 100;
    else if (titleLower.startsWith(normalized)) score += 60;
    else if (titleLower.includes(normalized)) score += 35;
    if (item.id.startsWith("nav-")) score += 12;

    scored.push({ score, item });
  }

  scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
  return scored
    .slice(0, limit)
    .map(({ item: { keywords: _k, ...rest } }) => rest);
}
