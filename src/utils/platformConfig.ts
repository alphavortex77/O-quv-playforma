import type {
  AdminPermissions,
  BackgroundOrderMode,
  BackgroundSettings,
  CmsContentMap,
  DesignPresetId,
  DesignSettings,
  FeatureFlags,
  HeroBannerConfig,
  HeroConfigMap,
  HeroSectionId,
  MediaAsset,
  NavigationItemConfig,
  PageMetaConfig,
  PermissionKey,
  PlatformConfigSnapshot,
  PlatformConfigState,
  SiteStyleId,
  UserRole,
} from "../types/platform";

export const ALL_PERMISSION_KEYS: readonly PermissionKey[] = [
  "manage_design",
  "manage_backgrounds",
  "manage_media",
  "manage_content",
  "manage_sections",
  "manage_navigation",
  "manage_users",
  "manage_admins",
  "manage_permissions",
  "manage_subjects",
  "manage_questions",
  "view_analytics",
  "manage_security",
];

export const PERMISSION_LABELS: Record<PermissionKey, { title: string; description: string }> = {
  manage_design: {
    title: "Dizayn va RGB ranglarni boshqarish",
    description: "Shablonlar, RGB aksentlar, radius, soyalar va shrift masshtabi",
  },
  manage_backgrounds: {
    title: "Orqa fon va dekoratsiyalarni boshqarish",
    description: "Slayd-shou, tezlik, o‘tishlar, 3D sahna va bo‘lim fonlari",
  },
  manage_media: {
    title: "Rasmlar kutubxonasi va yuklash",
    description: "Yangi rasm yuklash, almashtirish, fokus va o‘chirish",
  },
  manage_content: {
    title: "Matnlar va kontent muharriri",
    description: "Sarlavhalar, tavsiflar, e’lonlar va xavfsiz kontent tahriri",
  },
  manage_sections: {
    title: "Sahifalar va hero bannerlar",
    description: "Bo‘lim kartalari, tartibi va ko‘rinish holatini sozlash",
  },
  manage_navigation: {
    title: "Menyu va navigatsiya boshqaruvi",
    description: "Asosiy menyu yorliqlari, tartibi va faolligi",
  },
  manage_users: {
    title: "Foydalanuvchilar hisoblari",
    description: "Ro‘yxatni ko‘rish, muzlatish, yoqish va ma’lumot tahriri",
  },
  manage_admins: {
    title: "Administratorlarni tayinlash",
    description: "Oddiy foydalanuvchilarga ADMIN rolini berish yoki olish",
  },
  manage_permissions: {
    title: "Ruxsatlar matritsasini sozlash",
    description: "Har bir admin uchun alohida huquqlarni yoqish/o‘chirish",
  },
  manage_subjects: {
    title: "Fanlar, DTM va Sertifikat modullari",
    description: "Yo‘nalishlar va modullar holatini boshqarish",
  },
  manage_questions: {
    title: "Savollar bazasi tahlili",
    description: "21,000+ savol fondi statistikasi va qidiruv",
  },
  view_analytics: {
    title: "Natijalar va analitika paneli",
    description: "Platforma bo‘ylab urinishlar, faollik va reytinglar",
  },
  manage_security: {
    title: "Xavfsizlik va audit jurnali",
    description: "Tizim harakatlari tarixi, sessiyalar va himoya nazorati",
  },
};

export function createFullPermissions(): AdminPermissions {
  return {
    manage_design: true,
    manage_backgrounds: true,
    manage_media: true,
    manage_content: true,
    manage_sections: true,
    manage_navigation: true,
    manage_users: true,
    manage_admins: true,
    manage_permissions: true,
    manage_subjects: true,
    manage_questions: true,
    view_analytics: true,
    manage_security: true,
  };
}

export function createDefaultUserPermissions(): AdminPermissions {
  return {
    manage_design: false,
    manage_backgrounds: false,
    manage_media: false,
    manage_content: false,
    manage_sections: false,
    manage_navigation: false,
    manage_users: false,
    manage_admins: false,
    manage_permissions: false,
    manage_subjects: false,
    manage_questions: false,
    view_analytics: false,
    manage_security: false,
  };
}

export function createDefaultAdminPermissions(): AdminPermissions {
  return {
    manage_design: true,
    manage_backgrounds: true,
    manage_media: true,
    manage_content: true,
    manage_sections: true,
    manage_navigation: false,
    manage_users: true,
    manage_admins: false,
    manage_permissions: false,
    manage_subjects: true,
    manage_questions: true,
    view_analytics: true,
    manage_security: false,
  };
}

export function hasAdminPermission(
  user: { role: UserRole; permissions: Partial<AdminPermissions> } | null | undefined,
  permission?: PermissionKey
): boolean {
  if (!user) return false;
  if (user.role === "OWNER") return true;
  if (user.role !== "ADMIN") return false;
  if (!permission) {
    return ALL_PERMISSION_KEYS.some((key) => Boolean(user.permissions[key]));
  }
  return Boolean(user.permissions[permission]);
}

export function isSafeMediaOrHttpUrl(raw: unknown): raw is string {
  if (typeof raw !== "string") return false;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 2048) return false;
  if (trimmed.startsWith("/src/assets/images/") || trimmed.startsWith("/api/media/file/")) {
    return !trimmed.includes("..") && !trimmed.includes("\\");
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export const BUILTIN_MEDIA_ASSETS: readonly MediaAsset[] = [
  {
    id: "airly-sunlit-hero",
    title: "Airly Yorug‘ Akademik Kampus Atriumi",
    url: "/src/assets/images/airly_platform_sunlit_hero_1795853631725.jpg",
    alt: "Quyoshli zamonaviy universitet atriumida planshet va daftar bilan o‘qiyotgan talabalar",
    category: "campus",
    width: 1920,
    height: 1080,
    focalX: 50,
    focalY: 42,
    createdAt: 1730000000041,
    assignedSections: ["platform"],
  },
  {
    id: "airly-audiobook-studio",
    title: "Audio Kitoblar Akustik Studiyasi",
    url: "/src/assets/images/airly_audiobook_studio_1795853630869.jpg",
    alt: "Minimalist studiyada quloqchin va ochiq akademik kitob",
    category: "hero",
    width: 1920,
    height: 1080,
    focalX: 50,
    focalY: 50,
    createdAt: 1730000000042,
    assignedSections: ["audiobooks"],
  },
  {
    id: "airly-academic-modules",
    title: "Akademik Modullar va O‘quv Zali",
    url: "/src/assets/images/airly_card_modullar_1795687251536.jpg",
    alt: "Akademik qo‘llanmalar, konspektlar va o‘quv stoli",
    category: "hero",
    width: 1408,
    height: 768,
    focalX: 50,
    focalY: 46,
    createdAt: 1730000000043,
    assignedSections: ["home", "tickets", "academy-docs", "catalog"],
  },
  {
    id: "airly-stem-engineering",
    title: "STEM Fizika va Muhandislik Laboratoriyasi",
    url: "/src/assets/images/airly_stem_engineering_hero_1795853631326.jpg",
    alt: "Yorug‘ laboratoriyada optik prizma, ossillograf va fizika darsligi",
    category: "hero",
    width: 1920,
    height: 1080,
    focalX: 50,
    focalY: 48,
    createdAt: 1730000000044,
    assignedSections: ["qurollar"],
  },
  {
    id: "airly-stem-dtm",
    title: "DTM Matematika va Fan Laboratoriyasi",
    url: "/src/assets/images/airly_card_dtm_1795687252042.jpg",
    alt: "Yorug‘ akademiya studiyasida matematika va fizika darsliklari",
    category: "hero",
    width: 1408,
    height: 768,
    focalX: 50,
    focalY: 46,
    createdAt: 1730000000045,
    assignedSections: ["dtm", "dashboard"],
  },
  {
    id: "airly-certificate-studio",
    title: "Milliy Sertifikat va Diplom Studiyasi",
    url: "/src/assets/images/airly_card_sertifikat_1795687252143.jpg",
    alt: "Milliy sertifikat medali va rasmiy til hamda fan imtihoni jildi",
    category: "hero",
    width: 1408,
    height: 768,
    focalX: 50,
    focalY: 46,
    createdAt: 1730000000046,
    assignedSections: ["sertifikat", "profile"],
  },
  {
    id: "airly-campus-atrium",
    title: "Yorug‘ Akademik Kutubxona va Atrium",
    url: "/src/assets/images/airly_campus_atrium_bg_1795686044334.jpg",
    alt: "Quyoshli zamonaviy universitet kutubxonasi va o‘quv zali",
    category: "campus",
    width: 1920,
    height: 1080,
    focalX: 50,
    focalY: 48,
    createdAt: 1730000000031,
    assignedSections: ["platform", "home"],
  },
  {
    id: "airly-science-studio",
    title: "Matematika va Fan Studiyasi",
    url: "/src/assets/images/airly_science_studio_bg_1795686044866.jpg",
    alt: "Shisha doskalar va formulalar bilan jihozlangan zamonaviy fan studiyasi",
    category: "campus",
    width: 1920,
    height: 1080,
    focalX: 50,
    focalY: 46,
    createdAt: 1730000000032,
    assignedSections: ["dtm", "dashboard"],
  },
  {
    id: "airly-midnight-study",
    title: "Kechki Sokin Kutubxona Zali",
    url: "/src/assets/images/airly_midnight_study_bg_1795686045490.jpg",
    alt: "Kechki sokin o‘quv zali va konsentratsiya muhiti",
    category: "campus",
    width: 1920,
    height: 1080,
    focalX: 50,
    focalY: 48,
    createdAt: 1730000000033,
    assignedSections: ["sertifikat", "profile", "tickets"],
  },
  {
    id: "airly-academic-cover",
    title: "Airly Akademik Kitob va Prizma",
    url: "/src/assets/images/airly_academic_hero_cover_1795686045178.jpg",
    alt: "Ochiq akademik kitob, stilus va shisha prizma studiya surati",
    category: "hero",
    width: 1920,
    height: 1080,
    focalX: 50,
    focalY: 50,
    createdAt: 1730000000034,
    assignedSections: ["platform"],
  },
  {
    id: "galaxy-blackhole-accretion",
    title: "Koinot va Fizika Abstraksiyasi",
    url: "/src/assets/images/galaxy_blackhole_accretion_1795411737499.jpg",
    alt: "Astrofizika va yorug‘lik halqasi illyustratsiyasi",
    category: "galaxy",
    width: 1920,
    height: 1080,
    focalX: 50,
    focalY: 48,
    createdAt: 1730000000001,
    assignedSections: [],
  },
  {
    id: "galaxy-quasar-horizon",
    title: "Kvazar va Nur Oqimi",
    url: "/src/assets/images/galaxy_quasar_horizon_1795414074383.jpg",
    alt: "Astrofizika nur oqimi illyustratsiyasi",
    category: "galaxy",
    width: 1920,
    height: 1080,
    focalX: 50,
    focalY: 50,
    createdAt: 1730000000002,
    assignedSections: [],
  },
  {
    id: "galaxy-spiral-nebula",
    title: "Spiral Galaktika Illyustratsiyasi",
    url: "/src/assets/images/galaxy_spiral_nebula_1795411737389.jpg",
    alt: "Moviy spiral galaktika surati",
    category: "galaxy",
    width: 1920,
    height: 1080,
    focalX: 50,
    focalY: 45,
    createdAt: 1730000000003,
    assignedSections: [],
  },
  {
    id: "galaxy-crimson-nebula",
    title: "Sapfir va Indigo Abstrakt",
    url: "/src/assets/images/galaxy_crimson_nebula_1795414075213.jpg",
    alt: "Sapfir va indigo abstrakt fon",
    category: "galaxy",
    width: 1920,
    height: 1080,
    focalX: 50,
    focalY: 50,
    createdAt: 1730000000004,
    assignedSections: [],
  },
  {
    id: "galaxy-deep-starfield",
    title: "Zumrad Akademik Abstrakt",
    url: "/src/assets/images/galaxy_deep_starfield_1795411737484.jpg",
    alt: "Zumrad tusli abstrakt fon",
    category: "galaxy",
    width: 1920,
    height: 1080,
    focalX: 50,
    focalY: 50,
    createdAt: 1730000000005,
    assignedSections: [],
  },
  {
    id: "galaxy-neutron-pulsar",
    title: "Aurora Yoylari Illyustratsiyasi",
    url: "/src/assets/images/galaxy_neutron_pulsar_1795414075337.jpg",
    alt: "Aurora yoylari illyustratsiyasi",
    category: "galaxy",
    width: 1920,
    height: 1080,
    focalX: 50,
    focalY: 46,
    createdAt: 1730000000006,
    assignedSections: [],
  },
  {
    id: "galaxy-wormhole-cosmos",
    title: "Yorug‘lik Halqasi Abstraksiyasi",
    url: "/src/assets/images/galaxy_wormhole_cosmos_1795411737555.jpg",
    alt: "Gravitatsion linza halqasi illyustratsiyasi",
    category: "galaxy",
    width: 1920,
    height: 1080,
    focalX: 50,
    focalY: 50,
    createdAt: 1730000000007,
    assignedSections: [],
  },
  {
    id: "galaxy-andromeda-core",
    title: "Andromeda Astronomiya Illyustratsiyasi",
    url: "/src/assets/images/galaxy_andromeda_core_1795414073709.jpg",
    alt: "Astronomiya darsi uchun illyustratsiya",
    category: "galaxy",
    width: 1920,
    height: 1080,
    focalX: 50,
    focalY: 50,
    createdAt: 1730000000008,
    assignedSections: [],
  },
  {
    id: "galaxy-observatory-cluster",
    title: "Observatoriya Katalogi Foni",
    url: "/src/assets/images/galaxy_observatory_cluster_1795411738222.jpg",
    alt: "Observatoriya astronomik to‘plam foni",
    category: "galaxy",
    width: 1920,
    height: 1080,
    focalX: 50,
    focalY: 50,
    createdAt: 1730000000009,
    assignedSections: [],
  },
  {
    id: "hero-platform-study",
    title: "Asosiy Akademik Kampus",
    url: "/src/assets/images/platform_study_hero_1795164330425.jpg",
    alt: "Zamonaviy raqamli o‘quv platformasi bosh sahifa illyustratsiyasi",
    category: "hero",
    width: 1408,
    height: 768,
    focalX: 50,
    focalY: 45,
    createdAt: 1730000000010,
    assignedSections: ["platform"],
  },
  {
    id: "hero-academy-emblem",
    title: "Akademik Modullar va Huquqiy Qo‘llanmalar",
    url: "/src/assets/images/academy_study_emblem_1795414683674.jpg",
    alt: "Konstitutsiyaviy huquq va akademik qo‘llanmalar",
    category: "hero",
    width: 1408,
    height: 768,
    focalX: 50,
    focalY: 45,
    createdAt: 1730000000011,
    assignedSections: ["home", "tickets", "academy-docs"],
  },
  {
    id: "hero-samaradorlik-analytics",
    title: "Samaradorlik va Analitika Markazi",
    url: "/src/assets/images/airly_card_analitika_1795687253549.jpg",
    alt: "Grafiklar va o‘zlashtirish ko‘rsatkichlari tahlil markazi",
    category: "hero",
    width: 1408,
    height: 768,
    focalX: 50,
    focalY: 48,
    createdAt: 1730000000012,
    assignedSections: ["dashboard"],
  },
  {
    id: "hero-dtm-university",
    title: "DTM OTM Kirish Tayyorgarligi",
    url: "/src/assets/images/airly_card_dtm_1795687252042.jpg",
    alt: "Matematika, fizika, biologiya va OTM imtihonlariga tayyorgarlik markazi",
    category: "hero",
    width: 1408,
    height: 768,
    focalX: 50,
    focalY: 46,
    createdAt: 1730000000013,
    assignedSections: ["dtm"],
  },
  {
    id: "hero-milliy-sertifikat",
    title: "Milliy Sertifikat Medali",
    url: "/src/assets/images/airly_card_sertifikat_1795687252143.jpg",
    alt: "Rasmiy sertifikatlash markazi, til va fan diplomi emblemasi",
    category: "hero",
    width: 1408,
    height: 768,
    focalX: 50,
    focalY: 46,
    createdAt: 1730000000014,
    assignedSections: ["sertifikat"],
  },
  {
    id: "hero-profil-cabinet",
    title: "Shaxsiy Kabinet va Yutuqlar",
    url: "/src/assets/images/airly_card_kutubxona_1795687253510.jpg",
    alt: "Talaba shaxsiy kabineti, nishonlar va radial o‘zlashtirish paneli",
    category: "hero",
    width: 1408,
    height: 768,
    focalX: 50,
    focalY: 48,
    createdAt: 1730000000015,
    assignedSections: ["profile"],
  },
  {
    id: "hero-weapons-armory",
    title: "Texnik Modullar Pasportlari",
    url: "/src/assets/images/airly_card_kutubxona_1795687253510.jpg",
    alt: "Texnik modullar va maxsus fanlar qo‘llanmasi",
    category: "hero",
    width: 1408,
    height: 768,
    focalX: 50,
    focalY: 50,
    createdAt: 1730000000016,
    assignedSections: ["qurollar"],
  },
  {
    id: "hero-tactical-optics",
    title: "Katalog va Tahlil Bazasi",
    url: "/src/assets/images/airly_card_kutubxona_1795687253510.jpg",
    alt: "Bilimlar xazinasi va tahliliy katalog",
    category: "hero",
    width: 1408,
    height: 768,
    focalX: 50,
    focalY: 50,
    createdAt: 1730000000017,
    assignedSections: ["catalog"],
  },
  {
    id: "campus-platform-bg",
    title: "Akademik Kutubxona Foni",
    url: "/src/assets/images/bg_platform_campus_1795164330229.jpg",
    alt: "Akademik kampus va kutubxona panoramasi",
    category: "campus",
    width: 1920,
    height: 1080,
    focalX: 50,
    focalY: 50,
    createdAt: 1730000000018,
    assignedSections: [],
  },
  {
    id: "campus-dtm-bg",
    title: "DTM Laboratoriya Foni",
    url: "/src/assets/images/bg_dtm_trening_1795165943224.jpg",
    alt: "DTM matematika va fizika laboratoriyasi foni",
    category: "campus",
    width: 1920,
    height: 1080,
    focalX: 50,
    focalY: 50,
    createdAt: 1730000000019,
    assignedSections: [],
  },
  {
    id: "campus-cert-bg",
    title: "Sertifikat Zali Foni",
    url: "/src/assets/images/bg_milliy_sertifikat_1795165941079.jpg",
    alt: "Milliy sertifikat imtihon markazi foni",
    category: "campus",
    width: 1920,
    height: 1080,
    focalX: 50,
    focalY: 50,
    createdAt: 1730000000020,
    assignedSections: [],
  },
  {
    id: "campus-profile-bg",
    title: "Profil Studiyasi Foni",
    url: "/src/assets/images/bg_profil_studio_1795165942717.jpg",
    alt: "Shaxsiy kabinet o‘quv studiyasi foni",
    category: "campus",
    width: 1920,
    height: 1080,
    focalX: 50,
    focalY: 50,
    createdAt: 1730000000021,
    assignedSections: [],
  },
  {
    id: "hero-academy-showcase",
    title: "Akademik Modullar · O‘quv Zali",
    url: "/src/assets/images/airly_card_modullar_1795687251536.jpg",
    alt: "Akademik o‘quv zali va kompleks qo‘llanma",
    category: "hero",
    width: 1408,
    height: 768,
    focalX: 50,
    focalY: 46,
    createdAt: 1730000000022,
    assignedSections: ["home", "platform"],
  },
  {
    id: "hero-dtm-trening-clean",
    title: "DTM Trening · Geometriya va Tahlil Studiyasi",
    url: "/src/assets/images/airly_card_dtm_1795687252042.jpg",
    alt: "DTM Trening matematika va fizika ish stoli",
    category: "hero",
    width: 1408,
    height: 768,
    focalX: 50,
    focalY: 46,
    createdAt: 1730000000023,
    assignedSections: ["dtm"],
  },
  {
    id: "hero-qurollar-tactical",
    title: "Texnik Modullar · O‘quv Qo‘llanmalari",
    url: "/src/assets/images/airly_card_kutubxona_1795687253510.jpg",
    alt: "Texnik modullar va chizma stoli",
    category: "hero",
    width: 1408,
    height: 768,
    focalX: 50,
    focalY: 48,
    createdAt: 1730000000024,
    assignedSections: ["qurollar"],
  },
  {
    id: "hero-library-catalog",
    title: "Bilimlar Katalogi va Normativ Arxiv",
    url: "/src/assets/images/airly_card_kutubxona_1795687253510.jpg",
    alt: "Bilimlar xazinasi va normativ qo‘llanmalar kutubxonasi",
    category: "hero",
    width: 1408,
    height: 768,
    focalX: 50,
    focalY: 48,
    createdAt: 1730000000025,
    assignedSections: ["catalog", "academy-docs"],
  },
  {
    id: "hero-sapphire-observatory",
    title: "Akademik Ta’lim Observatoriyasi",
    url: "/src/assets/images/sapphire_featured_academy_1795510678460.jpg",
    alt: "Akademik o‘quv observatoriyasi va raqamli ta’lim muhiti",
    category: "hero",
    width: 1408,
    height: 768,
    focalX: 50,
    focalY: 48,
    createdAt: 1730000000026,
    assignedSections: ["platform"],
  },
  {
    id: "hero-galactic-planet",
    title: "Galactic Ta’lim Sayyorasi",
    url: "/src/assets/images/galactic_education_planet_1795510678212.jpg",
    alt: "Koinotdagi yorug‘ Yer sayyorasi va ta’lim meridianlari",
    category: "galaxy",
    width: 1024,
    height: 1024,
    focalX: 50,
    focalY: 50,
    createdAt: 1730000000027,
    assignedSections: [],
  },
];

export const DESIGN_PRESETS: Record<
  Exclude<DesignPresetId, "custom">,
  {
    label: string;
    primaryRgb: string;
    secondaryRgb: string;
    accentGold: string;
    glowIntensity: number;
  }
> = {
  "cyber-blue": {
    label: "Cyber Blue",
    primaryRgb: "#0ea5e9",
    secondaryRgb: "#3b82f6",
    accentGold: "#f6c961",
    glowIntensity: 100,
  },
  "purple-night": {
    label: "Purple Night",
    primaryRgb: "#8b5cf6",
    secondaryRgb: "#ec4899",
    accentGold: "#c084fc",
    glowIntensity: 112,
  },
  "rgb-spectrum": {
    label: "RGB Spectrum",
    primaryRgb: "#22d3ee",
    secondaryRgb: "#ec4899",
    accentGold: "#a855f7",
    glowIntensity: 120,
  },
  emerald: {
    label: "Emerald",
    primaryRgb: "#10b981",
    secondaryRgb: "#06b6d4",
    accentGold: "#34d399",
    glowIntensity: 95,
  },
  midnight: {
    label: "Midnight",
    primaryRgb: "#38bdf8",
    secondaryRgb: "#6366f1",
    accentGold: "#94a3b8",
    glowIntensity: 85,
  },
  gold: {
    label: "Gold",
    primaryRgb: "#f59e0b",
    secondaryRgb: "#3b82f6",
    accentGold: "#f7cd6b",
    glowIntensity: 105,
  },
};

export type SiteSurfaceStyle =
  | "frosted"
  | "fluid"
  | "paper"
  | "noir"
  | "iridescent"
  | "crisp"
  | "warm"
  | "kinetic"
  | "organic"
  | "grid";

export interface SiteStylePreset {
  id: SiteStyleId;
  label: string;
  tagline: string;
  description: string;
  surfaceStyle: SiteSurfaceStyle;
  fontDisplay: string;
  motionMs: number;
  preset: DesignPresetId;
  primaryRgb: string;
  secondaryRgb: string;
  accentGold: string;
  cardRadiusPx: number;
  glowIntensity: number;
  elevationStrength: number;
  swatches: [string, string, string];
}

export const SITE_STYLES: readonly SiteStylePreset[] = [
  {
    id: "airy",
    label: "Airy",
    tagline: "Yorug‘ shaffof akademiya",
    description: "Toza chinni-oq sirtlar, mayin havorang shaffoflik va ko‘zni charchatmaydigan muvozanatli akademiya uslubi.",
    surfaceStyle: "frosted",
    fontDisplay: '"Plus Jakarta Sans", sans-serif',
    motionMs: 260,
    preset: "cyber-blue",
    primaryRgb: "#2563eb",
    secondaryRgb: "#4f46e5",
    accentGold: "#0284c7",
    cardRadiusPx: 24,
    glowIntensity: 90,
    elevationStrength: 95,
    swatches: ["#f6f9ff", "#2563eb", "#4f46e5"],
  },
  {
    id: "danse",
    label: "Danse",
    tagline: "Ritmli va harakatchan studiya",
    description: "Yumshoq plastik shakllar, marjon-binafsha aksentlar va jonli sahifalararo raqs ritmi.",
    surfaceStyle: "fluid",
    fontDisplay: '"Outfit", "Plus Jakarta Sans", sans-serif',
    motionMs: 320,
    preset: "purple-night",
    primaryRgb: "#e11d48",
    secondaryRgb: "#7c3aed",
    accentGold: "#f43f5e",
    cardRadiusPx: 28,
    glowIntensity: 112,
    elevationStrength: 108,
    swatches: ["#fff5f7", "#e11d48", "#7c3aed"],
  },
  {
    id: "editorial",
    label: "Editorial",
    tagline: "Klassik nashriyot jurnali",
    description: "Fraunces kitobiy sarlavhalari, issiq pergament sirtlar va yuqori aniqlikdagi akademiya jurnali estetikasida.",
    surfaceStyle: "paper",
    fontDisplay: '"Fraunces", Georgia, serif',
    motionMs: 240,
    preset: "gold",
    primaryRgb: "#9a3412",
    secondaryRgb: "#1e293b",
    accentGold: "#b45309",
    cardRadiusPx: 16,
    glowIntensity: 48,
    elevationStrength: 72,
    swatches: ["#fbf8f3", "#9a3412", "#b45309"],
  },
  {
    id: "obsidian",
    label: "Obsidian",
    tagline: "Minimalistik arxitektura",
    description: "Qat’iy grafit qirralar, tiniq zumrad-firuza chiziqlar va ortiqcha bezaksiz muhandislik aniqligi.",
    surfaceStyle: "noir",
    fontDisplay: '"Plus Jakarta Sans", sans-serif',
    motionMs: 200,
    preset: "midnight",
    primaryRgb: "#0f766e",
    secondaryRgb: "#0284c7",
    accentGold: "#14b8a6",
    cardRadiusPx: 14,
    glowIntensity: 78,
    elevationStrength: 85,
    swatches: ["#0b0f17", "#0f766e", "#14b8a6"],
  },
  {
    id: "aurora",
    label: "Aurora",
    tagline: "Shimoliy yog‘du shaffofligi",
    description: "Zumrad, moviy va binafsha ranglarning mayin uyg‘unligi hamda chuqur nurli shisha kartalar.",
    surfaceStyle: "iridescent",
    fontDisplay: '"Outfit", "Plus Jakarta Sans", sans-serif',
    motionMs: 290,
    preset: "rgb-spectrum",
    primaryRgb: "#0891b2",
    secondaryRgb: "#6366f1",
    accentGold: "#2dd4bf",
    cardRadiusPx: 26,
    glowIntensity: 118,
    elevationStrength: 105,
    swatches: ["#ecfeff", "#0891b2", "#6366f1"],
  },
  {
    id: "nordic",
    label: "Nordic",
    tagline: "Skandinavcha sokinlik",
    description: "Sovuq fyord ohanglari, keng havo bo‘shlig‘i va diqqatni jamlash uchun maksimal tiniqlik.",
    surfaceStyle: "crisp",
    fontDisplay: '"Plus Jakarta Sans", sans-serif',
    motionMs: 230,
    preset: "midnight",
    primaryRgb: "#334155",
    secondaryRgb: "#0284c7",
    accentGold: "#38bdf8",
    cardRadiusPx: 18,
    glowIntensity: 55,
    elevationStrength: 68,
    swatches: ["#f1f5f9", "#334155", "#0284c7"],
  },
  {
    id: "atelier",
    label: "Atelier",
    tagline: "Ijodiy ustaxona hashamati",
    description: "Issiq qumtosh va kofe ranglari, nozik oltin chiziqlar va Fraunces tipografik urg‘usi.",
    surfaceStyle: "warm",
    fontDisplay: '"Fraunces", Georgia, serif',
    motionMs: 270,
    preset: "gold",
    primaryRgb: "#b45309",
    secondaryRgb: "#92400e",
    accentGold: "#d97706",
    cardRadiusPx: 20,
    glowIntensity: 74,
    elevationStrength: 86,
    swatches: ["#faf6f0", "#b45309", "#d97706"],
  },
  {
    id: "kinetic",
    label: "Kinetic",
    tagline: "Tezkor STEM dinamikasi",
    description: "Energiyali kobalt va zarg‘aldoq uchqunlar, tezkor taktil javob va dadil sportiv geometriya.",
    surfaceStyle: "kinetic",
    fontDisplay: '"Outfit", "Plus Jakarta Sans", sans-serif',
    motionMs: 180,
    preset: "cyber-blue",
    primaryRgb: "#1d4ed8",
    secondaryRgb: "#ea580c",
    accentGold: "#f97316",
    cardRadiusPx: 16,
    glowIntensity: 106,
    elevationStrength: 100,
    swatches: ["#eff6ff", "#1d4ed8", "#ea580c"],
  },
  {
    id: "botanical",
    label: "Botanical",
    tagline: "Tabiiy kutubxona bog‘i",
    description: "Yashil barg, zaytun va iliq tabiiy qog‘oz ranglari — uzoq muddatli mutolaa va audio kitoblar uchun ideal.",
    surfaceStyle: "organic",
    fontDisplay: '"Plus Jakarta Sans", sans-serif',
    motionMs: 280,
    preset: "emerald",
    primaryRgb: "#047857",
    secondaryRgb: "#0f766e",
    accentGold: "#10b981",
    cardRadiusPx: 22,
    glowIntensity: 72,
    elevationStrength: 82,
    swatches: ["#f3faf6", "#047857", "#10b981"],
  },
  {
    id: "quantum",
    label: "Quantum",
    tagline: "Ilmiy laboratoriya tizimi",
    description: "Aniq modulli panjara, ultrabinafsha-sian spektri va ma’lumotlarga boy texnik interfeys.",
    surfaceStyle: "grid",
    fontDisplay: '"Outfit", "Plus Jakarta Sans", sans-serif',
    motionMs: 210,
    preset: "purple-night",
    primaryRgb: "#6d28d9",
    secondaryRgb: "#06b6d4",
    accentGold: "#22d3ee",
    cardRadiusPx: 12,
    glowIntensity: 104,
    elevationStrength: 92,
    swatches: ["#f5f3ff", "#6d28d9", "#06b6d4"],
  },
];

export function isValidSiteStyleId(raw: unknown): raw is SiteStyleId {
  return typeof raw === "string" && SITE_STYLES.some((s) => s.id === raw);
}

export function getSiteStyleById(styleId?: SiteStyleId | string): SiteStylePreset {
  return SITE_STYLES.find((s) => s.id === styleId) ?? SITE_STYLES[0];
}

export const DEFAULT_DESIGN_SETTINGS: DesignSettings = {
  siteStyle: "airy",
  preset: "cyber-blue",
  primaryRgb: "#2563eb",
  secondaryRgb: "#4f46e5",
  accentGold: "#0284c7",
  glowIntensity: 90,
  cardRadiusPx: 24,
  elevationStrength: 95,
  fontScalePct: 100,
  spacingScalePct: 100,
  enableTilt3D: true,
};

export const DEFAULT_BACKGROUND_SETTINGS: BackgroundSettings = {
  mode: "slideshow",
  activeImageId: "airly-campus-atrium",
  slideshowIds: [
    "airly-campus-atrium",
    "airly-science-studio",
    "airly-midnight-study",
    "campus-platform-bg",
    "campus-dtm-bg",
    "campus-cert-bg",
  ],
  intervalSeconds: 45,
  transition: "crossfade",
  orderMode: "sequential",
  appearance: {
    brightness: 100,
    contrast: 103,
    saturation: 98,
    blur: 0,
    darkOverlay: 24,
    gradientOverlay: 26,
    opacity: 100,
    scale: 102,
    focalX: 50,
    focalY: 48,
    gradientFrom: "#f5f9ff",
    gradientVia: "#eef5ff",
    gradientTo: "#f8faff",
    solidColor: "#f6f9ff",
  },
  schedule: {
    enabled: false,
    dayStartHour: 7,
    nightStartHour: 19,
    dayAppearanceOpacity: 88,
    nightAppearanceOpacity: 100,
  },
  sectionOverrides: {},
};

export const DEFAULT_HERO_CONFIGS: HeroConfigMap = {
  platform: {
    id: "platform",
    badge: "O‘quv platformasi · Airly Ta’lim Ekotizimi",
    title: "Tizimli bilim, audio darsliklar va yuksak imtihon natijasi.",
    description:
      "DTM Trening (12 fakultet), Milliy Sertifikat (25 fan va til), Akademik Modullar, PDF Audio Kitoblar studiyasi hamda shaxsiy samaradorlik analitikasi yagona Airly o‘quv platformada.",
    primaryCtaLabel: "O‘qishni boshlash",
    imageUrl: "/src/assets/images/airly_platform_sunlit_hero_1795853631725.jpg",
    imageAlt: "O‘quv platformasi zamonaviy kampus atriumi va tayyorgarlik stoli",
    imageTitle: "O‘quv platformasi · Ekotizim",
    imageSubtitle: "Nazariy konspektlar, Audio Kitoblar va imtihon tahlili",
    focalX: 50,
    focalY: 42,
    imageScale: 100,
    overlayOpacity: 36,
    visible: true,
  },
  dashboard: {
    id: "dashboard",
    badge: "O‘quv platformasi · Analitika va Reyting",
    title: "Samaradorlik va O‘zlashtirish Tahlili",
    description:
      "Recharts grafiklari, fanlararo muvozanat radari, xronologik o‘sish dinamikasi va real faollik reytingi asosida tayyorgarligingizni aniq boshqaring.",
    primaryCtaLabel: "Yo‘nalishlarga o‘tish",
    imageUrl: "/src/assets/images/airly_card_analitika_1795687253549.jpg",
    imageAlt: "Talaba STEM laboratoriya va tahlil studiyasida",
    imageTitle: "O‘zlashtirish Analitikasi",
    imageSubtitle: "Fanlar kesimidagi aniqlik, vaqt dinamikasi va reyting",
    focalX: 50,
    focalY: 48,
    imageScale: 100,
    overlayOpacity: 36,
    visible: true,
  },
  home: {
    id: "home",
    badge: "Akademik Modullar · 25 Bilet · 5 Jangovor Yo‘nalish",
    title: "Akademik Modullar O‘quv va Imtihon Markazi",
    description:
      "40 ta Jangovor tayyorgarlik (Otish, Taktik, Muhandis, Taktik tibbiy, Mutaxasis), 20 ta Ma’naviy-ma’rifiy, 20 ta Mantiqiy, 10 ta Matematika va 10 ta Fizika savollaridan iborat 10 ta kompleks bilet.",
    primaryCtaLabel: "1-biletni boshlash",
    imageUrl: "/src/assets/images/airly_card_modullar_1795687251536.jpg",
    imageAlt: "Akademik modullar qo‘llanmasi va ochiq darsliklar",
    imageTitle: "Akademik Nazariya va Tahlil",
    imageSubtitle: "Har bir mavzu bo‘yicha konspekt, mini-test va tahlil",
    focalX: 50,
    focalY: 46,
    imageScale: 102,
    overlayOpacity: 36,
    visible: true,
  },
  dtm: {
    id: "dtm",
    badge: "OTM Kirish Imtihoni · 189.0 ball",
    title: "DTM Trening — 12 ta Fakultet va Interaktiv Laboratoriya",
    description:
      "Matematika+Fizika, Biologiya+Kimyo, Tarix+Huquq kabi 12 ta yo‘nalish, 6 000 ta savol, kinematika parabolasi va Om qonuni laboratoriya simulyatori.",
    primaryCtaLabel: "90 talik DTM imtihonni boshlash",
    imageUrl: "/src/assets/images/airly_card_dtm_1795687252042.jpg",
    imageAlt: "STEM va DTM laboratoriya mashg‘uloti darsliklari",
    imageTitle: "DTM 2026 · STEM Studiyasi",
    imageSubtitle: "12 ta yo‘nalish · 500 tadan mavzulashtirilgan savol",
    focalX: 50,
    focalY: 46,
    imageScale: 100,
    overlayOpacity: 36,
    visible: true,
  },
  sertifikat: {
    id: "sertifikat",
    badge: "Sertifikatlash Markazi · 25 Yo‘nalish",
    title: "Milliy Sertifikat — 12 500 ta Mavzulashtirilgan Savol",
    description:
      "20 ta fan va 5 ta chet tili bo‘yicha nazariy qo‘llanmalar va 500 tadan maxsus savollar fondi. Har bir blokda 100 talik sertifikat sinovi.",
    primaryCtaLabel: "Tasodifiy 100 talik test",
    imageUrl: "/src/assets/images/airly_card_sertifikat_1795687252143.jpg",
    imageAlt: "Rasmiy Milliy Sertifikat medali va imtihon materiallari",
    imageTitle: "Milliy Sertifikat · A+ Standart",
    imageSubtitle: "20 ta fan va 5 ta til × 500 tadan savol bazasi",
    focalX: 50,
    focalY: 46,
    imageScale: 100,
    overlayOpacity: 36,
    visible: true,
  },
  audiobooks: {
    id: "audiobooks",
    badge: "Audio Kitoblar Studiyasi · PDF -> Tabiiy Inson Ovozi",
    title: "PDF Kitoblarni Tabiiy Audio Kitobga Aylantiring",
    description:
      "Istalgan PDF darslik yoki konspektni yuklang: sun’iy intellekt imlo, OCR va satr uzilish xatolarini tuzatadi va boblarni jonli inson ovozida o‘qib beradi.",
    primaryCtaLabel: "PDF yuklash",
    imageUrl: "/src/assets/images/airly_audiobook_studio_1795853630869.jpg",
    imageAlt: "Minimalist studiyada quloqchin va ochiq kitob",
    imageTitle: "Jonli Ovozli Audio Kitoblar",
    imageSubtitle: "AI matn tahriri · Tabiiy talaffuz · Boblar pleeri",
    focalX: 50,
    focalY: 50,
    imageScale: 100,
    overlayOpacity: 34,
    visible: true,
  },
  profile: {
    id: "profile",
    badge: "Shaxsiy Kabinet va Yutuqlar",
    title: "Mening Profilim va O‘zlashtirish Studiyasi",
    description:
      "Avatar va banneringizni sozlang, har bir fan bo‘yicha radial o‘zlashtirish ko‘rsatkichlarini kuzating, hisob xavfsizligini boshqaring va natijalarni HTML shaklda saqlang.",
    primaryCtaLabel: "Profilni tahrirlash",
    imageUrl: "/src/assets/images/airly_card_kutubxona_1795687253510.jpg",
    imageAlt: "Talaba shaxsiy kabineti va yutuqlar kutubxonasi",
    imageTitle: "Shaxsiy O‘zlashtirish Kabineti",
    imageSubtitle: "Radial progress, XP daraja va xavfsizlik boshqaruvi",
    focalX: 50,
    focalY: 48,
    imageScale: 100,
    overlayOpacity: 36,
    visible: true,
  },
  tickets: {
    id: "tickets",
    badge: "100 Savol · 110 Ball · 90 Daqiqa",
    title: "Kompleks Imtihon Biletlari (1–10)",
    description:
      "Har bir biletda 40 ta Jangovor tayyorgarlik (8 tadan Otish, Taktik, Muhandis, Taktik tibbiy va Mutaxasis), 20 ta Ma’naviy-ma’rifiy, 20 ta Mantiqiy, 10 ta Matematika va 10 ta Fizika savollari jamlangan.",
    primaryCtaLabel: "1-biletni boshlash",
    imageUrl: "/src/assets/images/airly_card_modullar_1795687251536.jpg",
    imageAlt: "Akademik modullar kompleks imtihon biletlari",
    imageTitle: "10 ta Kompleks Bilet",
    imageSubtitle: "O‘quv rejimi va 90 daqiqalik rasmiy nazorat",
    focalX: 50,
    focalY: 46,
    imageScale: 102,
    overlayOpacity: 36,
    visible: true,
  },
  qurollar: {
    id: "qurollar",
    badge: "Fan va Texnologiya · 15 Bilet",
    title: "Fan va Texnologiya Modullari (1 800 Savol)",
    description:
      "60 ta fundamental fan va texnologiya modulining (fizika, matematika, informatika, kimyo, biologiya, iqtisodiyot) rasmiy o‘quv pasporti, qiyosiy tahlili va 15 ta bilet.",
    primaryCtaLabel: "Tanlangan biletni boshlash",
    imageUrl: "/src/assets/images/airly_stem_engineering_hero_1795853631326.jpg",
    imageAlt: "Yorug‘ laboratoriyada optik prizma, ossillograf va fizika darsligi",
    imageTitle: "15 Bilet · 60 STEM Moduli",
    imageSubtitle: "Fizika, AI, algoritmlar va 120 savollik sinov",
    focalX: 50,
    focalY: 48,
    imageScale: 102,
    overlayOpacity: 36,
    visible: true,
  },
  catalog: {
    id: "catalog",
    badge: "Bilimlar Xazinasi · To‘liq Katalog",
    title: "2 500 ta Tahliliy Savol Bazasi",
    description:
      "700 ta akademik fanlar va 1 800 ta Fan va Texnologiya savollari bo‘yicha tezkor qidiruv hamda har bir variant uchun professor izohi.",
    primaryCtaLabel: "Akademik Modullarga qaytish",
    imageUrl: "/src/assets/images/airly_card_kutubxona_1795687253510.jpg",
    imageAlt: "Savollar katalogi va akademik kutubxona",
    imageTitle: "Mantiqiy Tuzoq va Izohlar",
    imageSubtitle: "Har bir savol uchun 4 variantli batafsil tahlil",
    focalX: 50,
    focalY: 46,
    imageScale: 102,
    overlayOpacity: 36,
    visible: true,
  },
  "academy-docs": {
    id: "academy-docs",
    badge: "Huquq, Konspektlar va 60 STEM Moduli",
    title: "Huquq, Nazariya va O‘quv Konspektlari",
    description:
      "Konstitutsiya va Ta’lim to‘g‘risidagi qonun, axborot xavfsizligi, Markaziy Osiyo allomalari merosi va 60 ta STEM moduli pasporti interaktiv mini-testlar bilan.",
    primaryCtaLabel: "Modullarga qaytish",
    imageUrl: "/src/assets/images/airly_card_modullar_1795687251536.jpg",
    imageAlt: "Konstitutsiya, ta’lim qonunlari va STEM konspektlari",
    imageTitle: "Interaktiv O‘quv Studiyasi",
    imageSubtitle: "Konspekt, modda, mini-test va o‘zlashtirish nazorati",
    focalX: 50,
    focalY: 46,
    imageScale: 102,
    overlayOpacity: 36,
    visible: true,
  },
};

export const DEFAULT_NAVIGATION_ITEMS: NavigationItemConfig[] = [
  { id: "platform", label: "Asosiy", mobileLabel: "Asosiy", visible: true, order: 1 },
  { id: "dashboard", label: "Samaradorlik", mobileLabel: "Tahlil", visible: true, order: 2 },
  { id: "home", label: "Akademik Modullar", mobileLabel: "Modullar", visible: true, order: 3 },
  { id: "dtm", label: "DTM Trening", mobileLabel: "DTM", visible: true, order: 4 },
  { id: "sertifikat", label: "Milliy Sertifikat", mobileLabel: "Sertifikat", visible: true, order: 5 },
  { id: "audiobooks", label: "Audio Kitoblar", mobileLabel: "Audio", visible: true, order: 6 },
];

export const DEFAULT_PAGES_META: PageMetaConfig[] = [
  { id: "platform", title: "Asosiy sahifa", subtitle: "O‘quv yo‘li va kunlik vazifa", enabled: true, order: 1 },
  { id: "dashboard", title: "Samaradorlik", subtitle: "Recharts analitika va reyting", enabled: true, order: 2 },
  { id: "home", title: "Akademik Modullar", subtitle: "700 asosiy + 1800 STEM fan", enabled: true, order: 3 },
  { id: "dtm", title: "DTM Trening", subtitle: "12 OTM fakulteti × 500 savol", enabled: true, order: 4 },
  { id: "sertifikat", title: "Milliy Sertifikat", subtitle: "25 fan va til × 500 savol", enabled: true, order: 5 },
  { id: "audiobooks", title: "Audio Kitoblar", subtitle: "PDF tahriri va jonli inson ovozi", enabled: true, order: 6 },
  { id: "profile", title: "Mening Profilim", subtitle: "Shaxsiy kabinet va radial tahlil", enabled: true, order: 7 },
];

export const DEFAULT_FEATURE_FLAGS: FeatureFlags = {
  academyEnabled: true,
  dtmEnabled: true,
  sertifikatEnabled: true,
  dashboardEnabled: true,
  dailyMissionEnabled: true,
  leaderboardEnabled: true,
  achievementsEnabled: true,
  announcementsEnabled: false,
  htmlExportEnabled: true,
  threeSceneEnabled: true,
};

export const DEFAULT_CMS_CONTENT: CmsContentMap = {
  siteBrandTitle: "O‘quv platformasi",
  siteBrandSubtitle: "Raqamli Ta’lim Ekotizimi · Airly Studio",
  announcementBanner: "O‘quv platformasi: DTM Trening, Milliy Sertifikat, Akademik Modullar va Audio Kitoblar studiyasi faol!",
  footerSummary: "O‘quv platformasi · DTM Trening, Milliy Sertifikat, Akademik Modullar & Audio Kitoblar",
  footerCreator: "created by xurramov",
  academyDescription:
    "Jangovor tayyorgarlik (5 yo‘nalish), Ma’naviy-ma’rifiy tayyorgarlik, Mantiqiy fikrlash, Matematika va Fizika bo‘yicha 10 ta kompleks imtihon bileti.",
  dtmDescription:
    "Matematika+Fizika, Biologiya+Kimyo, Tarix+Huquq kabi 12 ta yo‘nalish va 189.0 ballik 90 talik imtihon.",
  sertifikatDescription:
    "20 ta fan va 5 ta tilning har birida 500 tadan mavzulashtirilgan test — har kirganda 100 talik test bloki.",
  dailyMissionHeading: "Kunlik Vazifa (Daily Mission · 5 ta savol)",
};

export function createDefaultSnapshot(updatedBy = "system"): PlatformConfigSnapshot {
  return {
    version: 1,
    updatedAt: Date.now(),
    updatedBy,
    note: "Boshlang‘ich standart konfiguratsiya",
    design: { ...DEFAULT_DESIGN_SETTINGS },
    background: {
      ...DEFAULT_BACKGROUND_SETTINGS,
      slideshowIds: [...DEFAULT_BACKGROUND_SETTINGS.slideshowIds],
      appearance: { ...DEFAULT_BACKGROUND_SETTINGS.appearance },
      schedule: { ...DEFAULT_BACKGROUND_SETTINGS.schedule },
      sectionOverrides: {},
    },
    heroes: Object.fromEntries(
      (Object.keys(DEFAULT_HERO_CONFIGS) as HeroSectionId[]).map((k) => [
        k,
        { ...DEFAULT_HERO_CONFIGS[k] },
      ])
    ) as HeroConfigMap,
    navigation: DEFAULT_NAVIGATION_ITEMS.map((item) => ({ ...item })),
    pages: DEFAULT_PAGES_META.map((page) => ({ ...page })),
    features: { ...DEFAULT_FEATURE_FLAGS },
    content: { ...DEFAULT_CMS_CONTENT },
  };
}

export function createDefaultPlatformConfigState(): PlatformConfigState {
  const initial = createDefaultSnapshot("system");
  return {
    published: initial,
    draft: structuredCloneSnapshot(initial),
    previousSnapshots: [],
  };
}

export function structuredCloneSnapshot(snap: PlatformConfigSnapshot): PlatformConfigSnapshot {
  return JSON.parse(JSON.stringify(snap)) as PlatformConfigSnapshot;
}

export function applyDraftPatch(
  state: PlatformConfigState,
  patch: Partial<
    Pick<
      PlatformConfigSnapshot,
      "design" | "background" | "heroes" | "navigation" | "pages" | "features" | "content" | "note"
    >
  >,
  actorUsername: string
): PlatformConfigState {
  const nextDraft: PlatformConfigSnapshot = {
    ...structuredCloneSnapshot(state.draft),
    ...patch,
    updatedAt: Date.now(),
    updatedBy: actorUsername,
  };
  return {
    ...state,
    draft: nextDraft,
  };
}

export function publishDraftSnapshot(
  state: PlatformConfigState,
  actorUsername: string,
  note?: string
): PlatformConfigState {
  const prevPublished = structuredCloneSnapshot(state.published);
  const nextVersion = state.published.version + 1;
  const nextPublished: PlatformConfigSnapshot = {
    ...structuredCloneSnapshot(state.draft),
    version: nextVersion,
    updatedAt: Date.now(),
    updatedBy: actorUsername,
    note: note?.trim() || state.draft.note || `Nashr #${nextVersion}`,
  };
  return {
    published: nextPublished,
    draft: structuredCloneSnapshot(nextPublished),
    previousSnapshots: [prevPublished, ...state.previousSnapshots].slice(0, 12),
  };
}

export function restoreVersionSnapshot(
  state: PlatformConfigState,
  targetVersion: number,
  actorUsername: string
): PlatformConfigState {
  const found = state.previousSnapshots.find((s) => s.version === targetVersion);
  if (!found) return state;
  const prevPublished = structuredCloneSnapshot(state.published);
  const nextVersion = state.published.version + 1;
  const restored: PlatformConfigSnapshot = {
    ...structuredCloneSnapshot(found),
    version: nextVersion,
    updatedAt: Date.now(),
    updatedBy: actorUsername,
    note: `v${targetVersion} versiyadan tiklandi`,
  };
  return {
    published: restored,
    draft: structuredCloneSnapshot(restored),
    previousSnapshots: [prevPublished, ...state.previousSnapshots].slice(0, 12),
  };
}

export function resolveNavigationItems(
  items: readonly NavigationItemConfig[],
  features: FeatureFlags
): NavigationItemConfig[] {
  return [...items]
    .filter((item) => {
      if (!item.visible) return false;
      if (item.id === "home" && !features.academyEnabled) return false;
      if (item.id === "dtm" && !features.dtmEnabled) return false;
      if (item.id === "sertifikat" && !features.sertifikatEnabled) return false;
      if (item.id === "dashboard" && !features.dashboardEnabled) return false;
      return true;
    })
    .sort((a, b) => a.order - b.order);
}

export function computeSlideIndex(
  total: number,
  tick: number,
  orderMode: BackgroundOrderMode,
  seed = 0
): number {
  if (total <= 0) return 0;
  if (orderMode === "manual") return Math.abs(seed) % total;
  if (orderMode === "random") {
    // Deterministic pseudo-random step so each tick visits a distinct slide smoothly
    const hashed = Math.abs((tick * 7 + seed * 13 + 3) * 2654435761) % total;
    return hashed;
  }
  return Math.abs(tick + seed) % total;
}

export function isDaytimeHour(
  hour: number,
  dayStartHour: number,
  nightStartHour: number
): boolean {
  if (dayStartHour === nightStartHour) return true;
  if (dayStartHour < nightStartHour) {
    return hour >= dayStartHour && hour < nightStartHour;
  }
  return hour >= dayStartHour || hour < nightStartHour;
}

export function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "").trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
    return `rgba(14, 165, 233, ${alpha})`;
  }
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha)).toFixed(2)})`;
}

function hexLuminance(hex: string): number {
  const clean = hex.replace("#", "").trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return 0.5;
  const toLinear = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const r = toLinear(parseInt(clean.slice(0, 2), 16));
  const g = toLinear(parseInt(clean.slice(2, 4), 16));
  const b = toLinear(parseInt(clean.slice(4, 6), 16));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function darkenHexForLight(hex: string, factor = 0.56): string {
  const clean = hex.replace("#", "").trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return "#2563eb";
  const scale = (idx: number) =>
    Math.max(0, Math.min(255, Math.round(parseInt(clean.slice(idx, idx + 2), 16) * factor)))
      .toString(16)
      .padStart(2, "0");
  return `#${scale(0)}${scale(2)}${scale(4)}`;
}

export function compileDesignCssVariables(
  design: DesignSettings,
  isDark = true
): Record<string, string> {
  const glowFactor = Math.max(0, Math.min(1.5, design.glowIntensity / 100));
  const elevFactor = Math.max(0, Math.min(1.5, design.elevationStrength / 100));
  const radius = Math.max(10, Math.min(34, design.cardRadiusPx));
  const fontScale = Math.max(0.88, Math.min(1.18, design.fontScalePct / 100));

  const lightPrimary =
    design.primaryRgb.toLowerCase() === "#0ea5e9"
      ? "#2563eb"
      : hexLuminance(design.primaryRgb) > 0.24
        ? darkenHexForLight(design.primaryRgb, 0.58)
        : design.primaryRgb;

  const lightGold =
    design.accentGold.toLowerCase() === "#f6c961"
      ? "#4f46e5"
      : hexLuminance(design.accentGold) > 0.28
        ? darkenHexForLight(design.accentGold, 0.52)
        : design.accentGold;

  const effectivePrimary = isDark ? design.primaryRgb : lightPrimary;
  const effectiveGold = isDark ? design.accentGold : lightGold;
  const effectiveGoldLine = isDark ? design.accentGold : "#6d28d9";
  const stylePreset = getSiteStyleById(design.siteStyle);

  return {
    "--btn-grad-from": effectivePrimary,
    "--btn-grad-via": effectivePrimary,
    "--btn-grad-to": design.secondaryRgb,
    "--royal-neon-accent": effectivePrimary,
    "--royal-gold": effectiveGold,
    "--royal-gold-line": effectiveGoldLine,
    "--royal-neon-glow": hexToRgba(effectivePrimary, (isDark ? 0.34 : 0.16) * glowFactor),
    "--royal-neon-secondary-glow": hexToRgba(
      design.secondaryRgb,
      (isDark ? 0.28 : 0.14) * glowFactor
    ),
    "--platform-card-radius": `${radius}px`,
    "--platform-shadow-alpha": ((isDark ? 0.58 : 0.22) * elevFactor).toFixed(2),
    "--platform-font-scale": fontScale.toFixed(3),
    "--site-style-display-font": stylePreset.fontDisplay,
    "--site-style-motion-ms": `${stylePreset.motionMs}ms`,
  };
}
