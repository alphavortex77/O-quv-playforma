import type { AppView } from "../types/quiz";

export interface StorageLike {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
}

export const SIDEBAR_STORAGE_KEYS = {
  collapsed: "oquv_platforma_sidebar_collapsed_v1",
  pinned: "oquv_platforma_sidebar_pinned_v1",
  recent: "oquv_platforma_sidebar_recent_v1",
} as const;

export interface SubmenuItem {
  id: string;
  label: string;
  targetView: AppView;
  anchorId?: string;
}

export interface SidebarViewMeta {
  title: string;
  groupLabel: string;
  parentView?: AppView;
}

const PINNABLE_VIEWS: ReadonlyArray<AppView> = [
  "platform",
  "dashboard",
  "community",
  "home",
  "dtm",
  "sertifikat",
  "audiobooks",
  "tickets",
  "qurollar",
  "academy-docs",
  "catalog",
  "profile",
  "owner",
];

export const VIEW_DISPLAY_META: Record<AppView, SidebarViewMeta> = {
  platform: { title: "Asosiy sahifa", groupLabel: "Asosiy" },
  dashboard: { title: "Samaradorlik va Reyting", groupLabel: "Asosiy" },
  community: { title: "Hamjamiyat", groupLabel: "Asosiy" },
  home: { title: "Akademik Modullar", groupLabel: "Ta’lim bo‘limlari" },
  tickets: {
    title: "10 Kompleks Bilet",
    groupLabel: "Akademik Modullar",
    parentView: "home",
  },
  qurollar: {
    title: "Fan va Texnologiya (15 Bilet)",
    groupLabel: "Akademik Modullar",
    parentView: "home",
  },
  "academy-docs": {
    title: "Huquq va Konspektlar",
    groupLabel: "Akademik Modullar",
    parentView: "home",
  },
  catalog: {
    title: "2500 Savollar Katalogi",
    groupLabel: "Akademik Modullar",
    parentView: "home",
  },
  dtm: { title: "DTM Trening Markazi", groupLabel: "Ta’lim bo‘limlari" },
  sertifikat: { title: "Milliy Sertifikat", groupLabel: "Ta’lim bo‘limlari" },
  audiobooks: { title: "Audio Kitoblar", groupLabel: "Ta’lim bo‘limlari" },
  profile: { title: "Shaxsiy Profil", groupLabel: "Mening o‘qishim" },
  owner: { title: "Boshqaruv paneli", groupLabel: "Qo‘shimcha" },
  quiz: { title: "O‘quv / Imtihon mashg‘uloti", groupLabel: "Faol sessiya" },
  result: { title: "Test natijalari", groupLabel: "Tahlil" },
};

const ACADEMY_CLUSTER = new Set<AppView>([
  "home",
  "tickets",
  "qurollar",
  "academy-docs",
  "catalog",
]);

export function isMilitarySectionView(view: AppView): boolean {
  return ACADEMY_CLUSTER.has(view);
}

export function getContextualSubmenu(view: AppView): SubmenuItem[] {
  if (isMilitarySectionView(view)) {
    return [
      { id: "sub-academy-home", label: "O‘quv yo‘l xaritasi", targetView: "home" },
      { id: "sub-academy-tickets", label: "10 Kompleks Bilet", targetView: "tickets" },
      { id: "sub-academy-weapons", label: "15 Fan va Texnologiya Bileti", targetView: "qurollar" },
      { id: "sub-academy-docs", label: "Huquq va Konspektlar", targetView: "academy-docs" },
      { id: "sub-academy-catalog", label: "2500 Katalog", targetView: "catalog" },
      {
        id: "sub-academy-calendar",
        label: "Kalendar va Tahlil",
        targetView: "home",
        anchorId: "academy-calendar-section",
      },
    ];
  }
  if (view === "dtm") {
    return [
      { id: "sub-dtm-faculties", label: "12 OTM Fakulteti", targetView: "dtm", anchorId: "dtm-faculties-section" },
      { id: "sub-dtm-subjects", label: "Fanlar & Majburiy blok", targetView: "dtm", anchorId: "dtm-subjects-section" },
      { id: "sub-dtm-lessons", label: "Simulator va Darslar", targetView: "dtm", anchorId: "dtm-workspace-section" },
    ];
  }
  if (view === "sertifikat") {
    return [
      { id: "sub-cert-modules", label: "25 Fan va Til modullari", targetView: "sertifikat" },
    ];
  }
  if (view === "audiobooks") {
    return [
      { id: "sub-audio-upload", label: "PDF yuklash & AI Tahrir", targetView: "audiobooks" },
    ];
  }
  return [];
}

export function getViewDisplayMeta(view: AppView): SidebarViewMeta {
  return VIEW_DISPLAY_META[view] ?? VIEW_DISPLAY_META.platform;
}

export function loadSidebarCollapsed(storage?: StorageLike | null): boolean {
  try {
    return storage?.getItem(SIDEBAR_STORAGE_KEYS.collapsed) === "1";
  } catch {
    return false;
  }
}

export function saveSidebarCollapsed(
  storage: StorageLike | null | undefined,
  collapsed: boolean
): void {
  try {
    storage?.setItem(SIDEBAR_STORAGE_KEYS.collapsed, collapsed ? "1" : "0");
  } catch {
    // ignore storage write failures
  }
}

export function loadPinnedViews(storage?: StorageLike | null): AppView[] {
  try {
    const raw = storage?.getItem(SIDEBAR_STORAGE_KEYS.pinned);
    if (!raw) return ["platform", "home"];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return ["platform", "home"];
    return parsed
      .filter((v): v is AppView => typeof v === "string" && PINNABLE_VIEWS.includes(v as AppView))
      .slice(0, 5);
  } catch {
    return ["platform", "home"];
  }
}

export function togglePinnedView(current: readonly AppView[], view: AppView): AppView[] {
  if (!PINNABLE_VIEWS.includes(view)) return [...current];
  if (current.includes(view)) {
    return current.filter((v) => v !== view);
  }
  return [view, ...current].slice(0, 5);
}

export function savePinnedViews(
  storage: StorageLike | null | undefined,
  pinned: readonly AppView[]
): void {
  try {
    storage?.setItem(SIDEBAR_STORAGE_KEYS.pinned, JSON.stringify(pinned));
  } catch {
    // ignore storage errors
  }
}

export function loadRecentViews(storage?: StorageLike | null): AppView[] {
  try {
    const raw = storage?.getItem(SIDEBAR_STORAGE_KEYS.recent);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((v): v is AppView => typeof v === "string" && PINNABLE_VIEWS.includes(v as AppView))
      .slice(0, 3);
  } catch {
    return [];
  }
}

export function recordRecentView(current: readonly AppView[], view: AppView): AppView[] {
  if (!PINNABLE_VIEWS.includes(view) || view === "platform") return [...current];
  return [view, ...current.filter((v) => v !== view)].slice(0, 3);
}

export function saveRecentViews(
  storage: StorageLike | null | undefined,
  recent: readonly AppView[]
): void {
  try {
    storage?.setItem(SIDEBAR_STORAGE_KEYS.recent, JSON.stringify(recent));
  } catch {
    // ignore storage errors
  }
}
