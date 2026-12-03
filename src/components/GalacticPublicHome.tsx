import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Calculator,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Compass,
  Cpu,
  FileText,
  Flame,
  GraduationCap,
  Headphones,
  Heart,
  HelpCircle,
  Languages,
  Layers,
  ListChecks,
  LogIn,
  Medal,
  Menu,
  MessageSquare,
  Moon,
  Scale,
  Search,
  Shield,
  Sparkles,
  Sun,
  Target,
  UserPlus,
  WifiOff,
  X,
} from "lucide-react";
import { usePlatformConfig } from "../contexts/PlatformConfigContext";
import { DTM_FACULTY_TRACKS } from "../data/dtmFaculties";
import { MILLIY_SERTIFIKAT_MODULES } from "../data/milliySertifikat";
import { QUESTION_BANK } from "../data/questions";
import type { CommunityPost } from "../types/platform";
import type { AppView, ThemeMode } from "../types/quiz";
import { searchPlatformEntities } from "../utils/platformSearch";
import { DynamicBackdrop } from "./DynamicBackdrop";
import { InteractiveStudyDeck } from "./InteractiveStudyDeck";
import { IosStudyWidget } from "./IosStudyWidget";
import { AccordionGroup, type AccordionEntry } from "./ui/Accordion";
import { DropdownMenu } from "./ui/DropdownMenu";
import { Sticker } from "./ui/Sticker";
import { Tooltip } from "./ui/Tooltip";

const ACADEMY_CARD_IMG =
  "/src/assets/images/airly_card_modullar_1795687251536.jpg";
const DTM_CARD_IMG =
  "/src/assets/images/airly_card_dtm_1795687252042.jpg";
const SERTIFIKAT_CARD_IMG =
  "/src/assets/images/airly_card_sertifikat_1795687252143.jpg";
const AUDIOBOOK_CARD_IMG =
  "/src/assets/images/airly_audiobook_studio_1795853630869.jpg";

interface GalacticPublicHomeProps {
  totalQuestions: number;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (view: AppView) => void;
  onOpenAuth: (tab: "login" | "register" | "owner-setup") => void;
}

interface OrbitSubjectTile {
  id: string;
  short: string;
  label: string;
  targetView: AppView;
  gradient: string;
  positionClass: string;
  icon: typeof Calculator;
}

const ORBIT_SUBJECT_TILES: readonly OrbitSubjectTile[] = [
  {
    id: "law",
    short: "Huquq",
    label: "Huquq va Ta’lim Qonunchiligi · Konstitutsiya",
    targetView: "academy-docs",
    gradient: "from-[#f59e0b] to-[#d97706] text-white",
    positionClass: "top-[8%] left-[4%]",
    icon: Scale,
  },
  {
    id: "stem",
    short: "STEM",
    label: "Fan va Texnologiya · 15 ta amaliy bilet",
    targetView: "qurollar",
    gradient: "from-[#0ea5e9] to-[#2563eb] text-white",
    positionClass: "top-[38%] left-[1%]",
    icon: Cpu,
  },
  {
    id: "math",
    short: "Mat",
    label: "Matematika · DTM va Milliy Sertifikat",
    targetView: "dtm",
    gradient: "from-[#ff9f0a] to-[#ea580c] text-white",
    positionClass: "bottom-[12%] left-[5%]",
    icon: Calculator,
  },
  {
    id: "audio",
    short: "Audio",
    label: "Audio Kitoblar · PDF dan tabiiy insoniy ovoz",
    targetView: "audiobooks",
    gradient: "from-[#06b6d4] to-[#0284c7] text-white",
    positionClass: "top-[8%] right-[4%]",
    icon: Headphones,
  },
  {
    id: "history",
    short: "Tarix",
    label: "O‘zbekiston Tarixi & Allomalar Merosi",
    targetView: "academy-docs",
    gradient: "from-[#34c759] to-[#059669] text-white",
    positionClass: "top-[38%] right-[1%]",
    icon: BookOpen,
  },
  {
    id: "lang",
    short: "Til",
    label: "Ona tili va Xorijiy tillar",
    targetView: "sertifikat",
    gradient: "from-[#60a5fa] to-[#4f46e5] text-white",
    positionClass: "bottom-[12%] right-[5%]",
    icon: Languages,
  },
];

export function GalacticPublicHome({
  totalQuestions,
  theme,
  onToggleTheme,
  onNavigate,
  onOpenAuth,
}: GalacticPublicHomeProps) {
  const { effectiveConfig } = usePlatformConfig();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [cardImgErrors, setCardImgErrors] = useState<Record<string, boolean>>({});
  const [communityPosts, setCommunityPosts] = useState<CommunityPost[]>([]);
  const [communityLoading, setCommunityLoading] = useState(true);

  // Real interactive subject search state (wired to searchPlatformEntities)
  const [heroQuery, setHeroQuery] = useState("");
  const [heroSearchFocused, setHeroSearchFocused] = useState(false);
  const [activeResultIdx, setActiveResultIdx] = useState(0);
  const searchWrapperRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const cms = effectiveConfig.content;
  const features = effectiveConfig.features;
  const grandTotalQuestions = totalQuestions + 1800 + 6000 + 12500;

  const heroSearchResults = useMemo(
    () => searchPlatformEntities(heroQuery, 6),
    [heroQuery]
  );

  useEffect(() => {
    setActiveResultIdx(0);
  }, [heroQuery, heroSearchFocused]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        searchWrapperRef.current &&
        !searchWrapperRef.current.contains(e.target as Node)
      ) {
        setHeroSearchFocused(false);
      }
    };
    const handleGlobalKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTypingField =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMobileNavOpen(false);
        setHeroSearchFocused(true);
        searchInputRef.current?.focus();
      } else if (!isTypingField && e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setMobileNavOpen(false);
        setHeroSearchFocused(true);
        searchInputRef.current?.focus();
      } else if (e.key === "Escape") {
        setHeroSearchFocused(false);
        setMobileNavOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleGlobalKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleGlobalKey);
    };
  }, []);

  useEffect(() => {
    let active = true;
    const loadPosts = async () => {
      try {
        const resp = await fetch("/api/community/posts");
        if (resp.ok && active) {
          const data = (await resp.json()) as { posts?: CommunityPost[] };
          setCommunityPosts(Array.isArray(data.posts) ? data.posts.slice(0, 3) : []);
        }
      } catch {
        // offline fallback empty state
      } finally {
        if (active) setCommunityLoading(false);
      }
    };
    void loadPosts();
    return () => {
      active = false;
    };
  }, []);

  const scrollToTracks = () => {
    const el = document.getElementById("public-talim-yonalishlari");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroSearchResults.length > 0) {
      const picked = heroSearchResults[activeResultIdx] ?? heroSearchResults[0];
      setHeroSearchFocused(false);
      onNavigate(picked.targetView);
    } else {
      scrollToTracks();
    }
  };

  const focusHeroSearch = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setHeroSearchFocused(true);
    window.setTimeout(() => searchInputRef.current?.focus(), 140);
  };

  const educationalTracks = [
    features.academyEnabled && {
      id: "home" as AppView,
      kicker: "Kompleks Tayyorgarlik",
      title: "Akademik Modullar",
      description:
        "10 ta 100 savolli kompleks bilet (5 jangovor yo‘nalish), 15 ta Fan va Texnologiya bileti (1800 savol), Konstitutsiya va huquqiy konspektlar.",
      imageUrl: ACADEMY_CARD_IMG,
      icon: Shield,
      stat: "10×100 bilet · 1800 STEM",
      cta: "Modullarga o‘tish",
    },
    features.dtmEnabled && {
      id: "dtm" as AppView,
      kicker: "OTM Kirish Imtihoni",
      title: "DTM Trening",
      description:
        "12 ta OTM fakultet bloki, majburiy fanlar va 6 000 ta tizimli DTM test savollari.",
      imageUrl: DTM_CARD_IMG,
      icon: GraduationCap,
      stat: `${DTM_FACULTY_TRACKS.length} fakultet · 6 000 savol`,
      cta: "DTM Treningni ochish",
    },
    features.sertifikatEnabled && {
      id: "sertifikat" as AppView,
      kicker: "Sertifikatlash Markazi",
      title: "Milliy Sertifikat",
      description:
        "25 ta fan va xorijiy til modullari bo‘yicha 12 500 ta chuqurlashtirilgan test topshiriqlari.",
      imageUrl: SERTIFIKAT_CARD_IMG,
      icon: Medal,
      stat: `${MILLIY_SERTIFIKAT_MODULES.length} modul · 12 500 savol`,
      cta: "Sertifikat bo‘limi",
    },
    {
      id: "audiobooks" as AppView,
      kicker: "AI Audio Studiya",
      title: "Audio Kitoblar",
      description:
        "PDF kitoblarni sun’iy intellekt xatolardan tozalab, 6 ta tabiiy insoniy ovozda audiokitobga aylantiradi.",
      imageUrl: AUDIOBOOK_CARD_IMG,
      icon: Headphones,
      stat: "6 ta insoniy ovoz · PDF → WAV",
      cta: "Studiyani ochish",
    },
  ].filter((item): item is Exclude<typeof item, false> => Boolean(item));

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[var(--royal-bg)] text-[var(--royal-ink)] transition-colors duration-300">
      {/* Live Multi-Layered Campus Photography, Aura Orbs & Architectural Backdrop */}
      <DynamicBackdrop scene="platform" quietMode={false} />

      {/* Centered Style-Aware Academic Frame */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 py-3 sm:py-5">
        <div
          className="border border-[var(--royal-border)] bg-[var(--royal-surface)]/86 backdrop-blur-2xl shadow-[0_26px_80px_-28px_rgba(15,23,42,0.22)] dark:shadow-[0_40px_110px_-22px_rgba(0,0,0,0.88)] overflow-hidden transition-colors duration-300"
          style={{ borderRadius: "calc(var(--platform-card-radius, 24px) + 6px)" }}
        >
          {/* 1. AIRLY iOS SINGLE-ROW TOP NAVIGATION BAR */}
          <header className="sticky top-0 z-40 border-b border-[var(--royal-border)]/80 bg-[var(--royal-surface)]/84 backdrop-blur-2xl">
            <div className="px-4 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-3">
              {/* Brand */}
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="flex items-center gap-2 text-left cursor-pointer shrink-0 group whitespace-nowrap"
              >
                <span
                  className="w-9 h-9 rounded-[11px] flex items-center justify-center shadow-[0_6px_18px_-4px_var(--royal-neon-glow)] shrink-0"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--btn-grad-from) 0%, var(--btn-grad-to) 100%)",
                  }}
                >
                  <GraduationCap className="w-4.5 h-4.5 text-white" aria-hidden="true" />
                </span>
                <span className="font-display text-sm sm:text-[15px] font-bold tracking-tight text-[#0f172a] dark:text-white group-hover:text-[#007aff] dark:group-hover:text-[#60a5fa] whitespace-nowrap">
                  {cms.siteBrandTitle}
                </span>
              </button>

              {/* Center Airly Single-Line Links (4 core tracks) */}
              <nav
                aria-label="Asosiy ommaviy navigatsiya"
                className="hidden lg:flex items-center gap-5 text-[13px] font-medium min-w-0"
              >
                <button
                  type="button"
                  onClick={scrollToTracks}
                  className="text-[#007aff] dark:text-[#60a5fa] font-semibold whitespace-nowrap shrink-0 cursor-pointer border-b-2 border-[#007aff] dark:border-[#60a5fa] py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007aff] rounded-sm"
                >
                  Asosiy
                </button>
                {features.academyEnabled && (
                  <button
                    type="button"
                    onClick={() => onNavigate("home")}
                    className="text-[var(--royal-muted)] dark:text-slate-300 hover:text-[var(--royal-ink)] dark:hover:text-white py-1 border-b-2 border-transparent hover:border-[#007aff]/40 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Akademik Modullar
                  </button>
                )}
                {features.dtmEnabled && (
                  <button
                    type="button"
                    onClick={() => onNavigate("dtm")}
                    className="text-[var(--royal-muted)] dark:text-slate-300 hover:text-[var(--royal-ink)] dark:hover:text-white py-1 border-b-2 border-transparent hover:border-[#007aff]/40 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    DTM Trening
                  </button>
                )}
                {features.sertifikatEnabled && (
                  <button
                    type="button"
                    onClick={() => onNavigate("sertifikat")}
                    className="text-[var(--royal-muted)] dark:text-slate-300 hover:text-[var(--royal-ink)] dark:hover:text-white py-1 border-b-2 border-transparent hover:border-[#007aff]/40 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Milliy Sertifikat
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onNavigate("community")}
                  className="text-[var(--royal-muted)] dark:text-slate-300 hover:text-[var(--royal-ink)] dark:hover:text-white py-1 border-b-2 border-transparent hover:border-[#007aff]/40 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Hamjamiyat
                </button>
              </nav>

              {/* Right Interactive Utilities & Auth */}
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <div className="hidden xl:inline-flex">
                  <DropdownMenu
                    align="right"
                    widthClass="w-72"
                    label="Platforma modullari"
                    trigger={(open) => (
                      <button
                        type="button"
                        aria-expanded={open}
                        data-testid="public-modules-dropdown"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 dark:border-white/12 bg-slate-100/80 dark:bg-white/[0.05] text-xs font-semibold text-[#0f172a] dark:text-slate-200 hover:border-[#007aff] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <Layers className="w-3.5 h-3.5 text-[#007aff] dark:text-[#60a5fa]" aria-hidden="true" />
                        <span>Modullar</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 opacity-70 transition-transform duration-150 ${
                            open ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    )}
                    items={[
                      {
                        id: "pub-mod-academy",
                        label: "Akademik Modullar",
                        description: "10×100 savolli bilet · 5 jangovor yo‘nalish",
                        icon: <Shield className="w-4 h-4 text-[#007aff]" aria-hidden="true" />,
                        badge: "10×100",
                        onSelect: () => onNavigate("home"),
                      },
                      {
                        id: "pub-mod-audiobooks",
                        label: "Audio Kitoblar",
                        description: "PDF → tabiiy insoniy ovoz studiyasi",
                        icon: <Headphones className="w-4 h-4 text-[#06b6d4]" aria-hidden="true" />,
                        badge: "AI",
                        onSelect: () => onNavigate("audiobooks"),
                      },
                      {
                        id: "pub-mod-dtm",
                        label: "DTM Trening",
                        description: "12 ta fakultet · 6 000 ta savol",
                        icon: <GraduationCap className="w-4 h-4 text-[#2563eb]" aria-hidden="true" />,
                        badge: "6000",
                        onSelect: () => onNavigate("dtm"),
                      },
                      {
                        id: "pub-mod-sertifikat",
                        label: "Milliy Sertifikat",
                        description: "25 ta fan va til modullari",
                        icon: <Medal className="w-4 h-4 text-[#f59e0b]" aria-hidden="true" />,
                        badge: "12.5k",
                        onSelect: () => onNavigate("sertifikat"),
                      },
                      {
                        id: "pub-mod-weapons",
                        label: "Fan va Texnologiya",
                        description: "15 ta STEM bileti · 1800 savol",
                        icon: <Cpu className="w-4 h-4 text-[#0ea5e9]" aria-hidden="true" />,
                        badge: "15",
                        onSelect: () => onNavigate("qurollar"),
                      },
                      {
                        id: "pub-mod-catalog",
                        label: "Savollar Katalogi",
                        description: "2500+ filtrlangan savollar",
                        icon: <Layers className="w-4 h-4 text-[#6366f1]" aria-hidden="true" />,
                        badge: "Katalog",
                        onSelect: () => onNavigate("catalog"),
                      },
                      {
                        id: "pub-mod-docs",
                        label: "Huquq & Konspektlar",
                        description: "Konstitutsiya va o‘quv qo‘llanmalar",
                        icon: <FileText className="w-4 h-4 text-[#10b981]" aria-hidden="true" />,
                        badge: "6 dars",
                        onSelect: () => onNavigate("academy-docs"),
                      },
                    ]}
                  />
                </div>

                <Tooltip placement="bottom" content="Fanlarni qidirish (Ctrl+K)">
                  <button
                    type="button"
                    onClick={focusHeroSearch}
                    aria-label="Fanlarni qidirish"
                    className="hidden md:inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-200 dark:border-white/12 bg-slate-100/80 dark:bg-white/[0.05] text-slate-600 dark:text-slate-300 hover:text-[#0f172a] dark:hover:text-white hover:border-[#007aff] active:scale-[0.96] transition-transform cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007aff]"
                  >
                    <Search className="w-4 h-4" aria-hidden="true" />
                  </button>
                </Tooltip>

                <Tooltip
                  placement="bottom"
                  content={theme === "dark" ? "Kunduzgi rejimga o‘tish" : "Tungi rejimga o‘tish"}
                >
                  <button
                    type="button"
                    onClick={onToggleTheme}
                    data-testid="public-theme-toggle"
                    aria-label="Tezkor mavzu: Tungi va kunduzgi rejim"
                    className="w-9 h-9 rounded-full border border-slate-200 dark:border-white/12 bg-slate-100/80 dark:bg-white/[0.05] flex items-center justify-center text-[#4f46e5] dark:text-[#a5b4fc] hover:border-[#007aff] active:scale-[0.96] transition-transform cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007aff]"
                  >
                    {theme === "dark" ? (
                      <Sun className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Moon className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </Tooltip>

                <button
                  type="button"
                  onClick={() => onOpenAuth("login")}
                  data-testid="public-login-btn"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-200 dark:border-white/15 bg-slate-100/90 dark:bg-white/[0.07] hover:border-[#007aff] hover:bg-white dark:hover:bg-white/[0.12] text-xs font-semibold text-[#0f172a] dark:text-white active:scale-[0.985] transition-transform whitespace-nowrap cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007aff]"
                >
                  <LogIn className="w-3.5 h-3.5 text-[#007aff] dark:text-[#38bdf8]" aria-hidden="true" />
                  <span>Kirish</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenAuth("register")}
                  data-testid="public-register-btn"
                  className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#007aff] to-[#5e5ce6] text-white text-xs font-semibold shadow-[0_10px_24px_-8px_rgba(0,122,255,0.58)] hover:brightness-110 active:scale-[0.985] transition-all whitespace-nowrap cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa]"
                >
                  <UserPlus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Ro‘yxatdan o‘tish</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMobileNavOpen((o) => !o)}
                  aria-label="Ommaviy menyu"
                  aria-expanded={mobileNavOpen}
                  className="lg:hidden w-9 h-9 rounded-full border border-[var(--royal-border)] dark:border-white/15 bg-[var(--royal-surface-2)] dark:bg-white/[0.05] flex items-center justify-center text-[var(--royal-ink)] cursor-pointer shrink-0 active:scale-[0.96] transition-transform"
                >
                  {mobileNavOpen ? (
                    <X className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Menu className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* Responsive Mobile Public Menu */}
            <AnimatePresence>
            {mobileNavOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="lg:hidden border-t border-[var(--royal-border)] bg-[var(--royal-surface)] px-4 py-4 space-y-2.5"
              >
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileNavOpen(false);
                      scrollToTracks();
                    }}
                    className="px-3 py-2.5 rounded-xl bg-[var(--royal-surface-2)] text-left text-xs font-semibold text-[var(--royal-ink)] cursor-pointer"
                  >
                    Yo‘nalishlar
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileNavOpen(false);
                      onNavigate("home");
                    }}
                    className="px-3 py-2.5 rounded-xl bg-[var(--royal-surface-2)] text-left text-xs font-semibold text-[var(--royal-ink)] cursor-pointer"
                  >
                    Akademik Modullar
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileNavOpen(false);
                      onNavigate("audiobooks");
                    }}
                    className="px-3 py-2.5 rounded-xl bg-[var(--royal-surface-2)] text-left text-xs font-semibold text-[var(--royal-ink)] cursor-pointer"
                  >
                    Audio Kitoblar
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileNavOpen(false);
                      onNavigate("dtm");
                    }}
                    className="px-3 py-2.5 rounded-xl bg-[var(--royal-surface-2)] text-left text-xs font-semibold text-[var(--royal-ink)] cursor-pointer"
                  >
                    DTM Trening
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileNavOpen(false);
                      onNavigate("sertifikat");
                    }}
                    className="px-3 py-2.5 rounded-xl bg-[var(--royal-surface-2)] text-left text-xs font-semibold text-[var(--royal-ink)] cursor-pointer"
                  >
                    Milliy Sertifikat
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileNavOpen(false);
                      onNavigate("community");
                    }}
                    className="px-3 py-2.5 rounded-xl bg-[var(--royal-surface-2)] text-left text-xs font-semibold text-[var(--royal-ink)] cursor-pointer"
                  >
                    Hamjamiyat
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileNavOpen(false);
                      onNavigate("dashboard");
                    }}
                    className="px-3 py-2.5 rounded-xl bg-[var(--royal-surface-2)] text-left text-xs font-semibold text-[var(--royal-ink)] cursor-pointer"
                  >
                    Samaradorlik
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[var(--royal-border)]/70 sm:hidden">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileNavOpen(false);
                      onOpenAuth("login");
                    }}
                    className="py-2.5 rounded-full border border-[var(--royal-border)] text-xs font-semibold text-[var(--royal-ink)] cursor-pointer"
                  >
                    Kirish
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileNavOpen(false);
                      onOpenAuth("register");
                    }}
                    className="py-2.5 rounded-full bg-gradient-to-r from-[#007aff] to-[#4f46e5] text-white text-xs font-semibold cursor-pointer"
                  >
                    Ro‘yxatdan o‘tish
                  </button>
                </div>
              </motion.div>
            )}
            </AnimatePresence>
          </header>

          {/* 2. AIRLY EDUCATIONAL HERO SPLIT + IPHONE STUDY COMPANION */}
          <section
            data-testid="public-hero-section"
            className="relative px-4 sm:px-8 lg:px-12 pt-8 sm:pt-12 pb-8 sm:pb-12 overflow-hidden"
          >
            <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* LEFT COLUMN: Editorial Headline, CTAs, Interactive Subject Search & Cohort Proof */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6 space-y-5 text-left"
              >
                <p className="text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase text-[#007aff] dark:text-[#60a5fa]">
                  O‘quv platformasi · Raqamli Ta’lim Ekotizimi · {grandTotalQuestions.toLocaleString("en-US")}+ Savol
                </p>

                <h1 className="font-display text-[clamp(2.15rem,4.3vw,3.55rem)] font-extrabold tracking-[-0.03em] leading-[1.07] text-[var(--royal-ink)] dark:text-white [text-wrap:balance]">
                  O‘quv platformasi — tizimli bilim va yuksak natija!
                </h1>

                <p className="text-sm sm:text-base font-medium text-[var(--royal-muted)] dark:text-slate-300/90 max-w-[50ch] leading-[1.65]">
                  DTM Trening, Milliy Sertifikat, Akademik Modullar, konspektlar va
                  real vaqt samaradorlik tahlilini yagona zamonaviy o‘quv platformasida o‘zlashtiring.
                </p>

                {/* Primary & Secondary Pill CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={scrollToTracks}
                    data-testid="galactic-start-cta"
                    className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full royal-btn-primary text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer"
                  >
                    <span>Yo‘nalishlarni kashf etish</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenAuth("register")}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-900 text-white dark:bg-white dark:text-[#0b0f1d] hover:opacity-95 hover:-translate-y-0.5 active:scale-[0.985] text-xs sm:text-sm font-semibold shadow-md transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007aff]"
                  >
                    <span>Bepul boshlash</span>
                  </button>
                </div>

                {/* Working Interactive Academic Subject Search Bar */}
                <div ref={searchWrapperRef} className="relative max-w-[500px] pt-1">
                  <form
                    onSubmit={handleHeroSearchSubmit}
                    className="flex items-center gap-2 p-1.5 rounded-full border border-[var(--royal-border)] dark:border-white/15 bg-white dark:bg-white/[0.04] backdrop-blur-md shadow-sm focus-within:border-[#6366f1] focus-within:ring-2 focus-within:ring-[#6366f1]/20 transition-all"
                  >
                    <Search
                      className="w-4 h-4 text-[var(--royal-muted)] ml-3 shrink-0"
                      aria-hidden="true"
                    />
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={heroQuery}
                      onFocus={() => setHeroSearchFocused(true)}
                      onChange={(e) => {
                        setHeroQuery(e.target.value);
                        setHeroSearchFocused(true);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "ArrowDown" && heroSearchResults.length > 0) {
                          e.preventDefault();
                          setActiveResultIdx((i) => (i + 1) % heroSearchResults.length);
                        } else if (e.key === "ArrowUp" && heroSearchResults.length > 0) {
                          e.preventDefault();
                          setActiveResultIdx(
                            (i) => (i - 1 + heroSearchResults.length) % heroSearchResults.length
                          );
                        } else if (e.key === "Escape") {
                          setHeroSearchFocused(false);
                          searchInputRef.current?.blur();
                        }
                      }}
                      placeholder="Qaysi fanni o‘rganmoqchisiz?"
                      aria-label="Fan yoki ta’lim yo‘nalishini qidirish"
                      data-testid="hero-subject-search"
                      className="flex-1 min-w-0 bg-transparent text-xs sm:text-sm font-medium text-[var(--royal-ink)] dark:text-white placeholder:text-[var(--royal-muted)] focus:outline-none py-1.5"
                    />
                    {heroQuery ? (
                      <button
                        type="button"
                        onClick={() => {
                          setHeroQuery("");
                          searchInputRef.current?.focus();
                        }}
                        aria-label="Qidiruvni tozalash"
                        className="w-7 h-7 rounded-full flex items-center justify-center text-[var(--royal-muted)] hover:text-[var(--royal-ink)] hover:bg-[var(--royal-surface-2)] dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                      >
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    ) : (
                      <kbd
                        aria-hidden="true"
                        className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full border border-[var(--royal-border)] dark:border-white/15 bg-[var(--royal-surface-2)] dark:bg-white/[0.06] text-[10px] font-mono-num text-[var(--royal-muted)] shrink-0"
                      >
                        Ctrl K
                      </kbd>
                    )}
                    <button
                      type="submit"
                      data-testid="hero-search-submit"
                      className="px-5 py-2 rounded-full bg-[#14243a] text-white dark:bg-white dark:text-[#0b0f1d] text-xs font-semibold hover:opacity-90 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Qidirish
                    </button>
                  </form>

                  {/* Live Search Results Dropdown */}
                  {heroSearchFocused && (
                    <div
                      data-testid="hero-search-results"
                      className="custom-scrollbar absolute left-0 right-0 top-full mt-2 z-50 rounded-2xl border border-[var(--royal-border)] dark:border-white/15 bg-white dark:bg-[#0d1326] shadow-[0_24px_60px_-14px_rgba(2,6,23,0.65)] p-1.5 max-h-64 overflow-y-auto"
                    >
                      {heroSearchResults.length === 0 ? (
                        <div className="px-3.5 py-3 text-xs text-[var(--royal-muted)]">
                          “{heroQuery}” bo‘yicha fan topilmadi.
                        </div>
                      ) : (
                        heroSearchResults.map((res, idx) => {
                          const isActive = idx === activeResultIdx;
                          return (
                            <button
                              key={res.id}
                              type="button"
                              onMouseEnter={() => setActiveResultIdx(idx)}
                              onClick={() => {
                                setHeroSearchFocused(false);
                                onNavigate(res.targetView);
                              }}
                              className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left transition-colors cursor-pointer ${
                                isActive
                                  ? "bg-[var(--royal-surface-2)] dark:bg-white/[0.09]"
                                  : "hover:bg-[var(--royal-surface-2)] dark:hover:bg-white/[0.06]"
                              }`}
                            >
                              <div className="min-w-0">
                                <div className="text-xs font-semibold text-[var(--royal-ink)] dark:text-white truncate">
                                  {res.title}
                                </div>
                                <div className="text-[11px] text-[var(--royal-muted)] truncate">
                                  {res.subtitle}
                                </div>
                              </div>
                              <span className="text-[10.5px] font-medium text-[var(--royal-neon-accent)] shrink-0">
                                {res.categoryLabel}
                              </span>
                            </button>
                          );
                        })
                      )}
                    </div>
                  )}
                </div>

                {/* Authentic Platform Metrics & Monogram Stack */}
                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <div className="flex -space-x-2" aria-hidden="true">
                    {[
                      { label: "AM", bg: "bg-[#007aff]" },
                      { label: "FT", bg: "bg-[#34c759]" },
                      { label: "DT", bg: "bg-[#5e5ce6]" },
                      { label: "AK", bg: "bg-[#0ea5e9]" },
                    ].map((badge) => (
                      <span
                        key={badge.label}
                        className={`w-8 h-8 rounded-full ${badge.bg} border-2 border-white dark:border-[#080b18] text-[10px] font-bold text-white flex items-center justify-center`}
                      >
                        {badge.label}
                      </span>
                    ))}
                  </div>
                  <div className="text-xs leading-snug">
                    <div className="font-semibold text-[var(--royal-ink)] dark:text-white font-mono-num">
                      {grandTotalQuestions.toLocaleString("en-US")}+ savollar fondi · Audio Kitoblar
                    </div>
                    <div className="text-[11px] text-[var(--royal-muted)] dark:text-slate-400">
                      Akademik Modullar · Fan va Texnologiya · DTM Trening · Milliy Sertifikat
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* RIGHT COLUMN: Orbital Subject iOS Squircles + Interactive iPhone Study Companion */}
              <div className="lg:col-span-6 relative min-h-[380px] sm:min-h-[450px] flex items-center justify-center select-none">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center"
                >
                  <div className="w-[240px] h-[240px] sm:w-[290px] sm:h-[290px] rounded-full border border-sky-400/30 dark:border-white/[0.1]" />
                  <div className="animate-orbit-slow absolute w-[340px] h-[340px] sm:w-[410px] sm:h-[410px] rounded-full border border-dashed border-blue-400/35 dark:border-sky-400/20" />
                  <div className="hidden sm:block absolute w-[480px] h-[480px] rounded-full border border-slate-300/45 dark:border-white/[0.06]" />
                </div>

                {ORBIT_SUBJECT_TILES.map((tile, idx) => {
                  const Icon = tile.icon;
                  return (
                    <motion.button
                      key={tile.id}
                      type="button"
                      initial={{ opacity: 0, scale: 0.86 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.35, delay: 0.08 + idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                      whileHover={{ scale: 1.12, y: -3 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => onNavigate(tile.targetView)}
                      title={tile.label}
                      aria-label={tile.label}
                      className={`hidden lg:flex absolute ${tile.positionClass} w-12 h-12 rounded-[14px] bg-gradient-to-br ${tile.gradient} shadow-[0_14px_30px_-8px_rgba(2,6,23,0.35)] border border-white/35 flex-col items-center justify-center cursor-pointer z-30`}
                    >
                      <Icon className="w-4.5 h-4.5 mb-0.5" aria-hidden="true" />
                      <span className="text-[9.5px] font-extrabold leading-none tracking-tight">
                        {tile.short}
                      </span>
                    </motion.button>
                  );
                })}

                <motion.div
                  initial={{ opacity: 0, y: 14, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-20 pointer-events-none w-full animate-float-gentle"
                >
                  <div className="pointer-events-auto w-fit mx-auto">
                    <IosStudyWidget
                      totalQuestions={grandTotalQuestions}
                      streakDays={7}
                      xpTotal={1240}
                      rankTitle="Bilimdon"
                      theme={theme}
                      compact
                      publicPreview
                      onNavigate={onNavigate}
                      onOpenAuth={onOpenAuth}
                    />
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* 3. INTERACTIVE TRY-IT STUDY STUDIO & EDUCATIONAL TRACKS */}
          <div className="px-4 sm:px-8 lg:px-12 pb-12 pt-6 space-y-12 border-t border-[var(--royal-border)]/65 dark:border-white/[0.06]">
            <InteractiveStudyDeck
              questions={QUESTION_BANK.slice(0, 12)}
              soundEnabled={true}
              onStartDailyMission={() => onOpenAuth("register")}
              onNavigate={onNavigate}
            />
            {/* Section 1: Ta'lim yo'nalishlari */}
            <section
              id="public-talim-yonalishlari"
              aria-labelledby="public-tracks-heading"
              className="space-y-5 scroll-mt-20"
            >
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--royal-gold)]">
                    Asosiy Yo‘nalishlar
                  </div>
                  <h2
                    id="public-tracks-heading"
                    className="font-display text-2xl sm:text-3xl font-bold text-[var(--royal-ink)] mt-1"
                  >
                    Ta’lim yo‘nalishlari
                  </h2>
                </div>
                <span className="font-mono-num text-xs text-[var(--royal-muted)]">
                  {educationalTracks.length} ta tizimli bo‘lim
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {educationalTracks.map((track, idx) => {
                  const Icon = track.icon;
                  const broken = Boolean(cardImgErrors[track.id]);
                  return (
                    <motion.button
                      key={track.id}
                      type="button"
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{ duration: 0.28, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                      onClick={() => onNavigate(track.id)}
                      className="modern-bento-card airly-sheen group text-left rounded-3xl overflow-hidden flex flex-col justify-between cursor-pointer h-full"
                    >
                      <div>
                        <div className="relative h-44 sm:h-48 w-full bg-[#eef4fc] dark:bg-[#131d33] overflow-hidden">
                          {!broken ? (
                            <img
                              src={track.imageUrl}
                              alt={track.title}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setCardImgErrors((p) => ({ ...p, [track.id]: true }))
                              }
                              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-[#eef4fc] dark:bg-[#131d33]">
                              <Icon className="w-10 h-10 text-[var(--royal-gold)] opacity-50" />
                            </div>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-900/20 to-transparent" />
                          <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between text-white">
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#e0f2fe]">
                              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{track.kicker}</span>
                            </span>
                            <span className="font-mono-num text-[11px] text-[#7dd3fc]">
                              {track.stat}
                            </span>
                          </div>
                        </div>

                        <div className="p-5 space-y-2">
                          <h3 className="font-display text-lg font-bold text-[var(--royal-ink)]">
                            {track.title}
                          </h3>
                          <p className="text-xs sm:text-[13.5px] text-[var(--royal-muted)] leading-relaxed">
                            {track.description}
                          </p>
                        </div>
                      </div>

                      <div className="px-5 pb-5 pt-3 border-t border-[var(--royal-border)]/70 flex items-center justify-between text-xs font-semibold text-[var(--royal-gold)]">
                        <span>{track.cta}</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Unified Ecosystem Quick-Access Tools Strip */}
              <div className="pt-2 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-[0.14em] text-[var(--royal-neon-accent)]">
                    Platforma bo‘limlari va vositalari
                  </span>
                  <span className="font-mono-num text-[var(--royal-muted)]">
                    Barcha modullar 1 bosishda
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                  {[
                    {
                      view: "academy-docs" as AppView,
                      label: "Huquq & Konspekt",
                      sub: "6 ta asosiy dars",
                      icon: FileText,
                      accent: "from-[#f59e0b] to-[#d97706]",
                    },
                    {
                      view: "tickets" as AppView,
                      label: "10 Kompleks Bilet",
                      sub: "100 savolli · 5 jangovor",
                      icon: ListChecks,
                      accent: "from-[#007aff] to-[#2563eb]",
                    },
                    {
                      view: "qurollar" as AppView,
                      label: "Fan va Texnologiya",
                      sub: "15 bilet · 1800 Q",
                      icon: Cpu,
                      accent: "from-[#0ea5e9] to-[#0284c7]",
                    },
                    {
                      view: "audiobooks" as AppView,
                      label: "Audio Kitoblar",
                      sub: "PDF → AI ovoz",
                      icon: Headphones,
                      accent: "from-[#06b6d4] to-[#2563eb]",
                    },
                    {
                      view: "catalog" as AppView,
                      label: "Savollar Katalogi",
                      sub: "2500+ filtr",
                      icon: Layers,
                      accent: "from-[#6366f1] to-[#4f46e5]",
                    },
                    {
                      view: "dashboard" as AppView,
                      label: "Samaradorlik",
                      sub: "Grafik & Reyting",
                      icon: BarChart3,
                      accent: "from-[#10b981] to-[#059669]",
                    },
                  ].map((tool) => {
                    const ToolIcon = tool.icon;
                    return (
                      <button
                        key={tool.view}
                        type="button"
                        onClick={() => onNavigate(tool.view)}
                        className="modern-bento-card airly-sheen group rounded-2xl p-3.5 text-left flex flex-col gap-2 cursor-pointer"
                      >
                        <span
                          className={`w-8 h-8 rounded-xl bg-gradient-to-br ${tool.accent} text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform`}
                        >
                          <ToolIcon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[var(--royal-ink)] truncate">
                            {tool.label}
                          </div>
                          <div className="text-[10.5px] font-mono-num text-[var(--royal-muted)] truncate">
                            {tool.sub}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Section 2: Nega bizning platforma? */}
            <section aria-labelledby="why-platform-heading" className="space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--royal-neon-accent)]">
                    Akademik Ustunliklar
                  </div>
                  <h2
                    id="why-platform-heading"
                    className="font-display text-2xl sm:text-3xl font-bold text-[var(--royal-ink)] mt-1"
                  >
                    Nega O‘quv platformasi?
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <Sticker
                    label="21,000+ Savol"
                    sublabel="Tasdiqlangan baza"
                    icon={Sparkles}
                    tone="blue"
                    rotateDeg={-2}
                    onClick={() => onNavigate("catalog")}
                  />
                  <Sticker
                    label="Airly iOS 18"
                    sublabel="Tezkor tayyorgarlik"
                    icon={Award}
                    tone="indigo"
                    rotateDeg={2}
                    onClick={() => onOpenAuth("register")}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    icon: Layers,
                    title: "21 000+ Savollar bazasi",
                    desc: "Akademik Modullar, 60 ta STEM texnik pasporti, DTM va Milliy Sertifikat standartlari asosida tuzilgan tahliliy savollar.",
                  },
                  {
                    icon: Target,
                    title: "Chalg‘ituvchi tahlil",
                    desc: "Har bir test savoli chuqur ilmiy izoh va mantiqiy variantlar bilan mustahkamlangan.",
                  },
                  {
                    icon: BarChart3,
                    title: "Real vaqt analitikasi",
                    desc: "Recharts grafiklari va D3 haftalik faollik xaritasi natijalaringizni aniq ko‘rsatadi.",
                  },
                  {
                    icon: WifiOff,
                    title: "Oflayn va Bulut sinxron",
                    desc: "Internet uzilganda ham test topshiring — aloqa tiklanishi bilan natijalar sinxronlanadi.",
                  },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.26, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                      className="modern-bento-card airly-sheen rounded-2xl p-5 space-y-2.5"
                    >
                      <span className="w-10 h-10 rounded-xl bg-[var(--btn-grad-from)]/15 border border-[var(--btn-grad-from)]/35 flex items-center justify-center text-[var(--royal-gold)]">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-base font-bold text-[var(--royal-ink)]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[var(--royal-muted)] leading-relaxed">
                        {item.desc}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </section>

            {/* Section 3: Learning Effectiveness & Capabilities Split */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7 royal-card rounded-3xl p-6 sm:p-7 space-y-4">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--royal-neon-accent)]">
                  <Flame className="w-4 h-4" aria-hidden="true" />
                  <span>O‘rganish Samaradorligi</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-[var(--royal-ink)]">
                  Shaxsiy o‘sishingizni aniq raqamlarda kuzating
                </h2>
                <p className="text-xs sm:text-sm text-[var(--royal-muted)] leading-relaxed">
                  Tizim har bir topshirilgan testni tahlil qilib, so‘nggi 10 ta urinish
                  dinamikasini, fanlar kesimidagi kuchli va zaif tomonlaringizni hamda
                  haftalik faollik xaritasini avtomatik shakllantiradi.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {[
                    "So‘nggi 10 ta urinish trend grafigi",
                    "Haftalik maqsad va kunlik seriya",
                    "Xatolar ustida qayta ishlash mashqi",
                    "D3 haftalik faollik issiqlik xaritasi",
                  ].map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-2 text-xs font-medium text-[var(--royal-ink)]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[var(--royal-ok)] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 royal-card rounded-3xl p-6 sm:p-7 space-y-4">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--royal-gold)]">
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  <span>Platforma Imkoniyatlari</span>
                </div>
                <h2 className="font-display text-xl font-bold text-[var(--royal-ink)]">
                  Tayyorgarlik uchun barcha vositalar bir joyda
                </h2>
                <ul className="space-y-3 text-xs sm:text-[13px] text-[var(--royal-muted)]">
                  <li className="flex items-start gap-2.5">
                    <BookOpen className="w-4 h-4 text-[var(--royal-gold)] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[var(--royal-ink)]">Tezkor va Imtihon rejimi:</strong>{" "}
                      xatolarni darhol o‘rganing yoki taymer bilan imtihon topshiring.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CalendarDays className="w-4 h-4 text-[var(--royal-neon-accent)] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[var(--royal-ink)]">Darslar taqvimi:</strong>{" "}
                      yaqinlashayotgan mashg‘ulotlar jadvalini kuzatib boring.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <MessageSquare className="w-4 h-4 text-[var(--royal-ok)] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[var(--royal-ink)]">Talabalar hamjamiyati:</strong>{" "}
                      murakkab savollar yuzasidan fikr almashing.
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Section 4: Hamjamiyat Live Preview */}
            <section aria-labelledby="public-community-heading" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--royal-neon-accent)]">
                    Talabalar Hamjamiyati
                  </div>
                  <h2
                    id="public-community-heading"
                    className="font-display text-2xl font-bold text-[var(--royal-ink)] mt-0.5"
                  >
                    Hamjamiyat muhokamalari
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate("community")}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full royal-btn-tactile text-xs font-semibold text-[var(--royal-ink)] cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[var(--royal-neon-accent)]" />
                  <span>Hamjamiyatga o‘tish</span>
                </button>
              </div>

              {communityLoading ? (
                <p className="text-xs text-[var(--royal-muted)]">Muhokamalar yuklanmoqda...</p>
              ) : communityPosts.length === 0 ? (
                <div className="royal-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs sm:text-sm text-[var(--royal-muted)]">
                    Hamjamiyat bo‘limida o‘z savolingiz yoki tayyorgarlik bo‘yicha
                    maslahatingiz bilan birinchi muhokamani boshlashingiz mumkin.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate("community")}
                    className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#007aff] to-[#4f46e5] text-white text-xs font-semibold shrink-0 cursor-pointer"
                  >
                    Muhokama boshlash
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {communityPosts.map((post) => (
                    <button
                      key={post.id}
                      type="button"
                      onClick={() => onNavigate("community")}
                      className="royal-card-interactive text-left rounded-2xl p-5 space-y-2.5 cursor-pointer flex flex-col justify-between"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-[11px] text-[var(--royal-muted)]">
                          <span className="font-semibold text-[var(--royal-ink)] truncate">
                            {post.authorName}
                          </span>
                          <span className="font-mono-num">@{post.authorUsername}</span>
                        </div>
                        <h3 className="font-display text-sm font-bold text-[var(--royal-ink)] line-clamp-1">
                          {post.title}
                        </h3>
                        <p className="text-xs text-[var(--royal-muted)] line-clamp-2 leading-relaxed">
                          {post.content}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-[var(--royal-border)]/60 flex items-center gap-3 text-[11px] font-mono-num text-[var(--royal-muted)]">
                        <span className="inline-flex items-center gap-1">
                          <Heart className="w-3 h-3 text-[var(--royal-neon-accent)]" />
                          {post.likedByIds.length}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MessageSquare className="w-3 h-3 text-[var(--royal-gold)]" />
                          {post.replies.length}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </section>

            {/* Section 4B: Ko'p so'raladigan savollar (Accordion) */}
            <section
              aria-labelledby="public-faq-heading"
              data-testid="public-faq-section"
              className="space-y-4"
            >
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--royal-gold)]">
                    <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Platforma Qo‘llanmasi</span>
                  </div>
                  <h2
                    id="public-faq-heading"
                    className="font-display text-2xl font-bold text-[var(--royal-ink)] mt-0.5"
                  >
                    Ko‘p so‘raladigan savollar
                  </h2>
                </div>
                <span className="font-mono-num text-xs text-[var(--royal-muted)]">
                  4 ta asosiy javob
                </span>
              </div>

              <AccordionGroup
                allowMultiple={false}
                defaultOpenIds={["faq-1"]}
                items={
                  [
                    {
                      id: "faq-1",
                      title: "O‘quv platformasi qaysi yo‘nalishlarni qamrab oladi?",
                      subtitle: "DTM Trening, Milliy Sertifikat, Akademik Modullar va Audio Kitoblar",
                      icon: <GraduationCap className="w-4 h-4" aria-hidden="true" />,
                      content:
                        "Platformada 12 ta OTM fakulteti uchun 6 000 ta DTM testlari, 25 ta fan va til modullari bo‘yicha 12 500 ta Milliy Sertifikat savollari, Akademik Modullar hamda Fan va Texnologiya bo‘limi uchun 2 500 ta tahliliy savol, shuningdek PDF darsliklarni tabiiy insoniy ovozga aylantiruvchi Audio Kitoblar studiyasi jamlangan.",
                    },
                    {
                      id: "faq-2",
                      title: "Internet o‘chib qolsa, test topshirish davom etadimi?",
                      subtitle: "Oflayn kesh va avtomatik sinxronizatsiya",
                      icon: <WifiOff className="w-4 h-4" aria-hidden="true" />,
                      content:
                        "Ha. Joriy test sessiyasi va savollar bazasi brauzerda mahalliy saqlanadi. Internet aloqasi tiklanishi bilan barcha urinishlaringiz, XP ballaringiz va kunlik seriyangiz avtomatik tarzda server bilan sinxronlanadi.",
                    },
                    {
                      id: "faq-3",
                      title: "Kunlik vazifa va XP reyting qanday ishlaydi?",
                      subtitle: "Kunlik 5 savol va haftalik maqsad halqasi",
                      icon: <Flame className="w-4 h-4" aria-hidden="true" />,
                      content:
                        "Har kuni 5 ta saralangan savoldan iborat kunlik mashq yangilanadi. Uni yakunlaganingizda kunlik seriyangiz uzluksiz oshib boradi, XP to‘planadi va akademik stikerlaringiz hamda samaradorlik grafiklaringiz real vaqtda yangilanadi.",
                    },
                    {
                      id: "faq-4",
                      title: "Xato qilgan savollarimni qayta o‘rganish mumkinmi?",
                      subtitle: "Chalg‘ituvchi tahlil va xatolar mashqi",
                      icon: <Target className="w-4 h-4" aria-hidden="true" />,
                      content:
                        "Har bir savol ostida to‘g‘ri javob izohi va 4 ta chalg‘ituvchi variant mantiqiy tahlili keltirilgan. Bundan tashqari, Savollar Katalogi va Xatolar mashqi orqali noto‘g‘ri ishlangan savollarni alohida qayta yechishingiz mumkin.",
                    },
                  ] satisfies AccordionEntry[]
                }
              />
            </section>

            {/* Section 5: Final Registration Call-to-Action */}
            <section className="relative rounded-[28px] border border-[#007aff]/25 bg-gradient-to-br from-[#007aff] via-[#2563eb] to-[#4f46e5] dark:from-[#0c1428] dark:via-[#121e3f] dark:to-[#080d1d] p-7 sm:p-10 text-center space-y-5 overflow-hidden text-white">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[220px] rounded-full blur-3xl opacity-30 bg-white dark:bg-[#007aff]"
              />
              <div className="relative z-10 max-w-2xl mx-auto space-y-3">
                <h2 className="font-display text-2xl sm:text-3xl font-bold">
                  Shaxsiy o‘quv kabinetingizni hoziroq yarating
                </h2>
                <p className="text-xs sm:text-sm text-white/85 dark:text-[#9eb0c9] leading-relaxed">
                  Natijalaringizni saqlang, kunlik savol maqsadingizni belgilang va
                  shaxsiy akademik boshqaruv panelida o‘sishingizni kuzatib boring.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenAuth("register")}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#007aff] dark:bg-[#007aff] dark:text-white text-xs sm:text-sm font-semibold shadow-lg hover:opacity-95 transition-opacity cursor-pointer"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Ro‘yxatdan o‘tish</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenAuth("login")}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/15 border border-white/30 text-white text-xs sm:text-sm font-semibold hover:bg-white/25 transition-colors cursor-pointer"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Tizimga kirish</span>
                  </button>
                </div>
              </div>
            </section>
          </div>

          {/* Footer */}
          <footer className="border-t border-[var(--royal-border)]/75 dark:border-white/[0.08] bg-[var(--royal-surface)]/75 px-4 sm:px-8 py-6 text-xs text-[var(--royal-muted)]">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
                <span className="font-semibold text-[var(--royal-ink)]">
                  {cms.siteBrandTitle}
                </span>
                <span aria-hidden="true">·</span>
                <span>{cms.footerSummary}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num">
                  {grandTotalQuestions.toLocaleString("en-US")}+ savollar fondi
                </span>
              </div>
              <span className="font-semibold text-[var(--royal-gold)]">
                {cms.footerCreator}
              </span>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
