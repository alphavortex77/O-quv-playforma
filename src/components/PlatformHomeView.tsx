import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  Compass,
  Cpu,
  FileText,
  Flame,
  GraduationCap,
  Headphones,
  Heart,
  Layers,
  ListChecks,
  Medal,
  MessageSquare,
  Minus,
  Orbit,
  Plus,
  RefreshCw,
  RotateCcw,
  Shield,
  SlidersHorizontal,
  Sparkles,
  Target,
  Trophy,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import { usePlatformConfig } from "../contexts/PlatformConfigContext";
import { DTM_FACULTY_TRACKS } from "../data/dtmFaculties";
import { STUDY_LESSONS } from "../data/learningModules";
import { MILLIY_SERTIFIKAT_MODULES } from "../data/milliySertifikat";
import { QUESTION_BANK } from "../data/questions";
import type { CommunityPost, SessionUserDto } from "../types/platform";
import type {
  AppView,
  AttemptRecord,
  NeonAccent,
  Question,
  ThemeMode,
} from "../types/quiz";
import type { DailyStreakStats } from "../utils/dailyMission";
import { computeCadetProfile } from "../utils/gamificationEngine";
import { getRecommendedNextLesson } from "../utils/learningPathEngine";
import { computePlatformSummary } from "../utils/platformProgress";
import {
  MAX_DAILY_QUESTION_TARGET,
  MIN_DAILY_QUESTION_TARGET,
  computeWeeklyGoalProgress,
  loadDailyQuestionTarget,
  saveDailyQuestionTarget,
} from "../utils/weeklyGoal";
import { AnimatedCounter } from "./AnimatedCounter";
import { InteractiveStudyDeck } from "./InteractiveStudyDeck";
import { IosStudyWidget } from "./IosStudyWidget";
import { ThemeCustomizer } from "./ThemeCustomizer";
import { ThreeCosmicScene } from "./ThreeCosmicScene";
import { Button } from "./ui/Button";
import { DropdownMenu } from "./ui/DropdownMenu";
import { Popover } from "./ui/Popover";
import { Sticker } from "./ui/Sticker";
import { Toolbar, ToolbarDivider, ToolbarGroup } from "./ui/Toolbar";
import { Tooltip } from "./ui/Tooltip";
import { WeeklyEngagementHeatmap } from "./WeeklyEngagementHeatmap";

const AIRLY_FEATURED_IMG =
  "/src/assets/images/airly_platform_sunlit_hero_1795853631725.jpg";
const ACADEMY_CARD_IMG =
  "/src/assets/images/airly_card_modullar_1795687251536.jpg";
const DTM_CARD_IMG =
  "/src/assets/images/airly_card_dtm_1795687252042.jpg";
const SERTIFIKAT_CARD_IMG =
  "/src/assets/images/airly_card_sertifikat_1795687252143.jpg";
const ANALYTICS_CARD_IMG =
  "/src/assets/images/airly_card_analitika_1795687253549.jpg";
const AUDIOBOOK_CARD_IMG =
  "/src/assets/images/airly_audiobook_studio_1795853630869.jpg";

const TARGET_PRESETS = [10, 15, 25, 40] as const;

interface PlatformHomeViewProps {
  totalQuestions: number;
  sessionUser: SessionUserDto | null;
  theme: ThemeMode;
  accent: NeonAccent;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onToggleTheme: () => void;
  onChangeAccent: (accent: NeonAccent) => void;
  history: AttemptRecord[];
  dailyCompletedDates?: readonly string[];
  completedLessonIds: readonly string[];
  dailyQuestions: readonly Question[];
  dailyStreak: DailyStreakStats;
  onStartDailyMission: () => void;
  onRerollDailyMission: () => void;
  hasActiveSession: boolean;
  onResumeSession: () => void;
  onOpenDocLesson?: (lessonId: string) => void;
  onNavigate: (view: AppView) => void;
}

function getInitials(name: string): string {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() ?? "")
      .join("") || "O"
  );
}

export function PlatformHomeView({
  totalQuestions,
  sessionUser,
  theme,
  accent,
  soundEnabled,
  onToggleSound,
  onToggleTheme,
  onChangeAccent,
  history,
  dailyCompletedDates = [],
  completedLessonIds,
  dailyQuestions,
  dailyStreak,
  onStartDailyMission,
  onRerollDailyMission,
  hasActiveSession,
  onResumeSession,
  onOpenDocLesson,
  onNavigate,
}: PlatformHomeViewProps) {
  const { effectiveConfig, authHeaders } = usePlatformConfig();
  const [showObservatory, setShowObservatory] = useState(false);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [dailyTarget, setDailyTarget] = useState<number>(() =>
    typeof window !== "undefined" ? loadDailyQuestionTarget(window.localStorage) : 15
  );
  const [communityPreview, setCommunityPreview] = useState<CommunityPost[]>([]);
  const [communityLoading, setCommunityLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const loadCommunity = async () => {
      try {
        const resp = await fetch("/api/community/posts", {
          credentials: "include",
          headers: authHeaders(),
        });
        if (resp.ok && active) {
          const data = (await resp.json()) as { posts?: CommunityPost[] };
          setCommunityPreview(Array.isArray(data.posts) ? data.posts.slice(0, 3) : []);
        }
      } catch {
        // leave empty if offline
      } finally {
        if (active) setCommunityLoading(false);
      }
    };
    void loadCommunity();
    return () => {
      active = false;
    };
  }, [authHeaders]);

  const features = effectiveConfig.features;
  const cms = effectiveConfig.content;
  const featuredHero = effectiveConfig.heroes.platform;
  const profile = useMemo(() => computeCadetProfile(history), [history]);
  const platformSummary = useMemo(
    () => computePlatformSummary(STUDY_LESSONS, completedLessonIds, history),
    [completedLessonIds, history]
  );
  const recommendedLesson = useMemo(
    () => getRecommendedNextLesson(STUDY_LESSONS, completedLessonIds, history),
    [completedLessonIds, history]
  );
  const weeklyGoal = useMemo(
    () => computeWeeklyGoalProgress(history, dailyTarget),
    [history, dailyTarget]
  );

  // Real metrics derived strictly from user history (never invented)
  const overallStats = useMemo(() => {
    const totalAttempts = history.length;
    const avgPct =
      totalAttempts > 0
        ? Math.round(history.reduce((s, r) => s + (r.percentage || 0), 0) / totalAttempts)
        : 0;
    const bestPct =
      totalAttempts > 0
        ? Math.max(...history.map((r) => Math.round(r.percentage || 0)))
        : 0;
    const academyAttempts = history.filter(
      (h) => h.kind !== "dtm" && h.kind !== "sertifikat"
    );
    const dtmAttempts = history.filter((h) => h.kind === "dtm");
    const certAttempts = history.filter((h) => h.kind === "sertifikat");
    const recentAttempt = history[0] ?? null;

    const avgOf = (list: AttemptRecord[]) =>
      list.length > 0
        ? Math.round(list.reduce((s, r) => s + (r.percentage || 0), 0) / list.length)
        : null;

    return {
      totalAttempts,
      avgPct,
      bestPct,
      recentAttempt,
      academyCount: academyAttempts.length,
      academyAvg: avgOf(academyAttempts),
      dtmCount: dtmAttempts.length,
      dtmAvg: avgOf(dtmAttempts),
      certCount: certAttempts.length,
      certAvg: avgOf(certAttempts),
    };
  }, [history]);

  const handleUpdateTarget = (nextVal: number) => {
    const saved = saveDailyQuestionTarget(
      nextVal,
      typeof window !== "undefined" ? window.localStorage : null
    );
    setDailyTarget(saved);
  };

  const handleContinueLearning = () => {
    if (hasActiveSession) {
      onResumeSession();
      return;
    }
    if (overallStats.recentAttempt?.kind === "dtm") {
      onNavigate("dtm");
      return;
    }
    if (overallStats.recentAttempt?.kind === "sertifikat") {
      onNavigate("sertifikat");
      return;
    }
    onNavigate("home");
  };

  const scrollToTracks = () => {
    const el = document.getElementById("talim-yonalishlari");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const ringRadius = 46;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringDashOffset =
    ringCircumference - (weeklyGoal.todayProgressPct / 100) * ringCircumference;

  const moduleCards = [
    features.academyEnabled && {
      id: "home" as AppView,
      kicker: "Kompleks Tayyorgarlik",
      title: "Akademik Modullar",
      description:
        "10 ta 100 savolli kompleks bilet (5 jangovor yo‘nalish), 1800 ta Fan va Texnologiya testi, Konstitutsiya va huquqiy konspektlar.",
      imageUrl: ACADEMY_CARD_IMG,
      imageAlt: "Akademik modullar va kutubxona tayyorgarlik markazi",
      icon: Shield,
      accentText: "text-[var(--royal-gold)]",
      statPrimary: "10×100 bilet · 1800 STEM · 25 bilet",
      progressLabel:
        overallStats.academyAvg !== null
          ? `${overallStats.academyCount} urinish · o‘rtacha ${overallStats.academyAvg}%`
          : `${profile.rank.title}`,
      ctaLabel: "Modullarga kirish",
    },
    features.dtmEnabled && {
      id: "dtm" as AppView,
      kicker: "OTM Kirish Imtihoni",
      title: "DTM Trening",
      description:
        "12 ta OTM fakulteti yo‘nalishlari, majburiy fanlar bloki va 6 000 ta DTM darajasidagi tizimli testlar.",
      imageUrl: DTM_CARD_IMG,
      imageAlt: "DTM Trening va abituriyentlar tayyorgarlik muhiti",
      icon: GraduationCap,
      accentText: "text-[var(--royal-neon-accent)]",
      statPrimary: `${DTM_FACULTY_TRACKS.length} fakultet · 6 000 savol`,
      progressLabel:
        overallStats.dtmAvg !== null
          ? `${overallStats.dtmCount} urinish · o‘rtacha ${overallStats.dtmAvg}%`
          : `${platformSummary.completedLessons}/${platformSummary.totalLessons} dars o‘zlashtirildi`,
      ctaLabel: "DTM Treningni ochish",
    },
    features.sertifikatEnabled && {
      id: "sertifikat" as AppView,
      kicker: "Sertifikatlash Markazi",
      title: "Milliy Sertifikat",
      description:
        "25 ta fan va til modullari bo‘yicha 500 tadan jami 12 500 ta sertifikat darajasidagi murakkab testlar.",
      imageUrl: SERTIFIKAT_CARD_IMG,
      imageAlt: "Milliy Sertifikat akademik imtihon tayyorgarligi",
      icon: Medal,
      accentText: "text-[var(--royal-gold)]",
      statPrimary: `${MILLIY_SERTIFIKAT_MODULES.length} yo‘nalish · 12 500 savol`,
      progressLabel:
        overallStats.certAvg !== null
          ? `${overallStats.certCount} urinish · o‘rtacha ${overallStats.certAvg}%`
          : "5 ta blokli sertifikat formati",
      ctaLabel: "Sertifikat bo‘limi",
    },
    {
      id: "audiobooks" as AppView,
      kicker: "AI Audio Studiya",
      title: "Audio Kitoblar",
      description:
        "PDF darsliklarni yuklang — sun’iy intellekt xatolarni tuzatib, 6 ta tabiiy insoniy ovozda o‘qib beradi.",
      imageUrl: AUDIOBOOK_CARD_IMG,
      imageAlt: "Yorug‘ studiyada PDF va Audio Kitoblar tinglash muhiti",
      icon: Headphones,
      accentText: "text-[var(--royal-neon-accent)]",
      statPrimary: "6 ta tabiiy ovoz · PDF → MP3",
      progressLabel: "OCR va imlo xatolarini AI tuzatadi",
      ctaLabel: "Studiyani ochish",
    },
    features.dashboardEnabled && {
      id: "dashboard" as AppView,
      kicker: "O‘sish Analitikasi",
      title: "Samaradorlik",
      description:
        "So‘nggi 10 ta urinish trendi, fanlar kesimida aniqlik grafiklari, bilim muvozanati va reyting jadvali.",
      imageUrl: ANALYTICS_CARD_IMG,
      imageAlt: "O‘quv natijalari va samaradorlik analitikasi",
      icon: BarChart3,
      accentText: "text-[var(--royal-neon-accent)]",
      statPrimary:
        overallStats.totalAttempts > 0
          ? `${overallStats.totalAttempts} urinish · ${overallStats.avgPct}% aniqlik`
          : "Real vaqt tahlil paneli",
      progressLabel:
        overallStats.recentAttempt
          ? `Oxirgi: ${overallStats.recentAttempt.percentage}%`
          : "Birinchi testdan so‘ng faollashadi",
      ctaLabel: "Tahlilni ko‘rish",
    },
  ].filter((c): c is Exclude<typeof c, false> => Boolean(c));

  const studentDisplayName = sessionUser?.fullName || "Hurmatli o‘quvchi";
  const quickDeckPool = useMemo(() => {
    const usedIds = new Set(dailyQuestions.map((dq) => dq.id));
    return [
      ...dailyQuestions,
      ...QUESTION_BANK.filter((q) => !usedIds.has(q.id)).slice(0, 20),
    ];
  }, [dailyQuestions]);
  const featuredImageUrl =
    featuredHero.imageUrl && !featuredHero.imageUrl.includes("airly_male_") && !featuredHero.imageUrl.includes("airly_military_")
      ? featuredHero.imageUrl
      : AIRLY_FEATURED_IMG;
  const featuredBadge =
    featuredHero.badge || "O‘quv platformasi · Raqamli Ta’lim Ekotizimi";
  const featuredTitle =
    featuredHero.title || "O‘quv platformasi — Tizimli Bilim va Yuksak Natija.";
  const featuredDescription =
    featuredHero.description ||
    "DTM Trening, Milliy Sertifikat, Akademik Modullar, Audio Kitoblar va samaradorlik tahlilini yagona o‘quv platformasida tizimli o‘zlashtiring.";

  return (
    <div className="space-y-5 sm:space-y-8">
      {/* Announcement Banner */}
      {features.announcementsEnabled && cms.announcementBanner && (
        <div className="rounded-2xl border border-[var(--royal-gold-line)]/55 bg-[var(--royal-gold-line)]/12 px-4 py-3 text-xs sm:text-sm font-medium text-[var(--royal-ink)] flex items-center justify-between gap-3">
          <span>{cms.announcementBanner}</span>
          <span className="font-mono-num text-[11px] font-semibold text-[var(--royal-gold)] shrink-0">
            E’lon
          </span>
        </div>
      )}

      {/* 1. SAPPHIRE WELCOME HEADER & PERSONALIZED STATUS */}
      <div className="flex flex-col gap-3.5">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-12 h-12 rounded-2xl royal-btn-icon overflow-hidden shrink-0">
            {sessionUser?.avatarUrl ? (
              <img
                src={sessionUser.avatarUrl}
                alt={studentDisplayName}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="font-display text-sm font-bold text-[var(--royal-ink)]">
                {getInitials(studentDisplayName)}
              </span>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--royal-gold)]">
              Xush kelibsiz! · {profile.rank.title}
            </div>
            <h1 className="font-display text-2xl sm:text-[28px] font-bold tracking-[-0.02em] text-[var(--royal-ink)] truncate">
              {studentDisplayName}
            </h1>
            <p className="text-xs sm:text-sm text-[var(--royal-muted)]">
              Bugun o‘rganishni qaysi yo‘nalishda davom ettirasiz?
            </p>
          </div>
        </div>

        <Toolbar aria-label="Tezkor platforma boshqaruv paneli">
          <ToolbarGroup>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Zap className="w-3.5 h-3.5" aria-hidden="true" />}
              onClick={onStartDailyMission}
              data-testid="platform-quick-quiz-btn"
            >
              Tezkor mashq (5 savol)
            </Button>

            <Button
              variant="secondary"
              size="sm"
              leftIcon={<Headphones className="w-3.5 h-3.5 text-[#0284c7]" aria-hidden="true" />}
              onClick={() => onNavigate("audiobooks")}
              data-testid="platform-audiobooks-quick-btn"
            >
              Audio Kitoblar
            </Button>

            <Button
              variant="secondary"
              size="sm"
              leftIcon={<Layers className="w-3.5 h-3.5 text-[#6366f1]" aria-hidden="true" />}
              onClick={() => onNavigate("catalog")}
            >
              Savollar katalogi
            </Button>

            <DropdownMenu
              align="left"
              widthClass="w-72"
              label="Tezkor bo‘limga o‘tish"
              trigger={(open) => (
                <Button
                  variant="secondary"
                  size="sm"
                  aria-expanded={open}
                  leftIcon={<Compass className="w-3.5 h-3.5 text-[#007aff]" aria-hidden="true" />}
                  rightIcon={
                    <ChevronDown
                      className={`w-3.5 h-3.5 opacity-70 transition-transform duration-150 ${
                        open ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  }
                >
                  Tezkor o‘tish
                </Button>
              )}
              items={[
                {
                  id: "go-academy",
                  label: "Akademik Modullar",
                  description: "10×100 savolli kompleks tizim · 5 yo‘nalish",
                  icon: <Shield className="w-4 h-4 text-[#007aff]" aria-hidden="true" />,
                  badge: "10×100",
                  onSelect: () => onNavigate("home"),
                },
                {
                  id: "go-audiobooks",
                  label: "Audio Kitoblar (PDF → AI)",
                  description: "Tabiiy insoniy ovozli studiya",
                  icon: <Headphones className="w-4 h-4 text-[#06b6d4]" aria-hidden="true" />,
                  badge: "AI",
                  onSelect: () => onNavigate("audiobooks"),
                },
                {
                  id: "go-dtm",
                  label: "DTM Trening",
                  description: "12 ta OTM fakultet yo‘nalishlari",
                  icon: <GraduationCap className="w-4 h-4 text-[#2563eb]" aria-hidden="true" />,
                  badge: "6000",
                  onSelect: () => onNavigate("dtm"),
                },
                {
                  id: "go-sertifikat",
                  label: "Milliy Sertifikat",
                  description: "25 ta fan va til modullari",
                  icon: <Medal className="w-4 h-4 text-[#f59e0b]" aria-hidden="true" />,
                  badge: "12.5k",
                  onSelect: () => onNavigate("sertifikat"),
                },
                {
                  id: "go-tickets",
                  label: "10 Kompleks Bilet",
                  description: "100 savolli kompleks imtihon bilet tizimi",
                  icon: <ListChecks className="w-4 h-4 text-[#10b981]" aria-hidden="true" />,
                  badge: "100",
                  onSelect: () => onNavigate("tickets"),
                },
                {
                  id: "go-weapons",
                  label: "Fan va Texnologiya",
                  description: "15 ta STEM bileti · 1800 ta savol",
                  icon: <Cpu className="w-4 h-4 text-[#0ea5e9]" aria-hidden="true" />,
                  badge: "15",
                  onSelect: () => onNavigate("qurollar"),
                },
                {
                  id: "go-docs",
                  label: "Huquq & Konspektlar",
                  description: "Konstitutsiya va o‘quv qo‘llanmalar",
                  icon: <FileText className="w-4 h-4 text-[#6366f1]" aria-hidden="true" />,
                  badge: "6",
                  onSelect: () => onNavigate("academy-docs"),
                },
              ]}
            />
          </ToolbarGroup>

          <ToolbarDivider />

          <ToolbarGroup>
            <Popover
              align="left"
              widthClass="w-80 sm:w-[360px]"
              title="Ko‘rinish va kunlik maqsad"
              trigger={(open) => (
                <Button
                  variant="secondary"
                  size="sm"
                  aria-expanded={open}
                  data-testid="platform-appearance-popover-btn"
                  leftIcon={<SlidersHorizontal className="w-3.5 h-3.5 text-[#007aff]" aria-hidden="true" />}
                >
                  Ko‘rinish
                </Button>
              )}
            >
              {(close) => (
                <div className="space-y-3.5">
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--royal-muted)]">
                      Mavzu va rang palitrasi
                    </div>
                    <ThemeCustomizer
                      theme={theme}
                      accent={accent}
                      onToggleTheme={onToggleTheme}
                      onChangeAccent={onChangeAccent}
                    />
                  </div>
                  <div className="pt-2.5 border-t border-[var(--royal-border)]/70 space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--royal-muted)]">
                      <span>Kunlik savol maqsadi</span>
                      <span className="font-mono-num text-[var(--royal-ink)]">{dailyTarget} savol</span>
                    </div>
                    <div className="grid grid-cols-4 gap-1.5">
                      {TARGET_PRESETS.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => {
                            handleUpdateTarget(preset);
                            close();
                          }}
                          className={`py-1.5 rounded-lg font-mono-num text-[11px] font-semibold cursor-pointer transition-colors ${
                            dailyTarget === preset
                              ? "royal-btn-primary !min-h-0"
                              : "border border-[var(--royal-border)] bg-[var(--royal-surface-2)] text-[var(--royal-muted)] hover:text-[var(--royal-ink)]"
                          }`}
                        >
                          {preset} ta
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </Popover>

            {features.threeSceneEnabled && (
              <Tooltip
                placement="bottom"
                content={showObservatory ? "3D modelni yopish" : "Interaktiv 3D akademik model"}
              >
                <Button
                  variant="secondary"
                  size="sm"
                  leftIcon={<Orbit className="w-3.5 h-3.5 text-[var(--royal-neon-accent)]" aria-hidden="true" />}
                  onClick={() => setShowObservatory((s) => !s)}
                >
                  {showObservatory ? "3D yopish" : "3D Observatoriya"}
                </Button>
              </Tooltip>
            )}

            <Tooltip
              placement="bottom"
              content={soundEnabled ? "Tovushli effektlarni o‘chirish" : "Tovushli effektlarni yoqish"}
            >
              <Button
                variant="secondary"
                size="sm"
                aria-pressed={soundEnabled}
                aria-label={
                  soundEnabled
                    ? "Tovushli effektlarni o‘chirish (Jim rejimi)"
                    : "Tovushli effektlarni yoqish"
                }
                leftIcon={
                  soundEnabled ? (
                    <Volume2 className="w-3.5 h-3.5 text-[var(--royal-neon-accent)]" aria-hidden="true" />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5 text-[var(--royal-muted)]" aria-hidden="true" />
                  )
                }
                onClick={onToggleSound}
              >
                {soundEnabled ? "Tovush" : "Jim"}
              </Button>
            </Tooltip>
          </ToolbarGroup>
        </Toolbar>
      </div>

      {/* 2. 4-METRIC AIRLY REAL-DATA KPI STRIP + COLD-START STARTER GUIDE */}
      <section
        aria-label="Shaxsiy o‘quv ko‘rsatkichlari"
        className="space-y-3"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5">
          {[
            {
              label: "Topshirilgan testlar",
              icon: Layers,
              iconBg: "bg-[#007aff]/12 dark:bg-[#3b82f6]/18",
              iconColor: "text-[#007aff] dark:text-[#60a5fa]",
              valueNode: <AnimatedCounter value={overallStats.totalAttempts} suffix=" ta" />,
              valueColor: "text-[var(--royal-ink)]",
            },
            {
              label: "O‘rtacha aniqlik",
              icon: Target,
              iconBg: "bg-sky-500/12 dark:bg-sky-400/16",
              iconColor: "text-[var(--royal-neon-accent)]",
              valueNode: <AnimatedCounter value={overallStats.avgPct} suffix="%" />,
              valueColor: "text-[var(--royal-neon-accent)]",
            },
            {
              label: "Davomiy o‘qish",
              icon: Flame,
              iconBg: "bg-orange-500/12 dark:bg-orange-400/16",
              iconColor: "text-[#f97316]",
              valueNode: `${dailyStreak.currentStreakDays} kun`,
              valueColor: "text-[var(--royal-ink)]",
            },
            {
              label: "To‘plangan tajriba",
              icon: Sparkles,
              iconBg: "bg-emerald-500/12 dark:bg-emerald-400/16",
              iconColor: "text-[var(--royal-ok)]",
              valueNode: `${profile.xp} XP`,
              valueColor: "text-[var(--royal-ok)]",
            },
          ].map((kpi, idx) => {
            const KpiIcon = kpi.icon;
            return (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.24, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="modern-bento-card airly-sheen rounded-2xl p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--royal-muted)]">
                  <span>{kpi.label}</span>
                  <span className={`w-7 h-7 rounded-xl ${kpi.iconBg} flex items-center justify-center`}>
                    <KpiIcon className={`w-3.5 h-3.5 ${kpi.iconColor}`} aria-hidden="true" />
                  </span>
                </div>
                <div className={`font-mono-num text-xl sm:text-2xl font-bold ${kpi.valueColor}`}>
                  {kpi.valueNode}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Academic Achievement Stickers Strip */}
        <div
          aria-label="Akademik stikerlar"
          className="relative z-20 airly-glass rounded-2xl p-3.5 sm:p-4 space-y-2.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--royal-neon-accent)]">
              <Award className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Akademik Stikerlar</span>
            </span>
            <span className="font-mono-num text-[11px] text-[var(--royal-muted)]">
              {[
                overallStats.totalAttempts >= 1,
                overallStats.avgPct >= 80,
                dailyStreak.currentStreakDays >= 3,
                profile.xp >= 500,
                platformSummary.completedLessons >= 3,
              ].filter(Boolean).length}
              /5 ochilgan
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Tooltip content="Kamida 1 ta test topshiring — Akademiyaga o‘tish">
              <Sticker
                label="Ilk qadam"
                sublabel={overallStats.totalAttempts >= 1 ? "Ochilgan" : "0/1 test"}
                icon={Zap}
                tone="blue"
                rotateDeg={-1.5}
                unlocked={overallStats.totalAttempts >= 1}
                onClick={onStartDailyMission}
              />
            </Tooltip>

            <Tooltip content="O‘rtacha aniqlikni 80%+ darajasiga ko‘taring">
              <Sticker
                label="80%+ Aniqlik"
                sublabel={`${overallStats.avgPct}% o‘rtacha`}
                icon={Target}
                tone="emerald"
                rotateDeg={1}
                unlocked={overallStats.avgPct >= 80}
                onClick={() => onNavigate("dashboard")}
              />
            </Tooltip>

            <Tooltip content="Ketma-ket 3 kun kunlik vazifani bajaring">
              <Sticker
                label="3+ Kun seriya"
                sublabel={`${dailyStreak.currentStreakDays}/3 kun`}
                icon={Flame}
                tone="amber"
                rotateDeg={-1}
                unlocked={dailyStreak.currentStreakDays >= 3}
                onClick={onStartDailyMission}
              />
            </Tooltip>

            <Tooltip content="Platformada 500 XP jamg‘aring">
              <Sticker
                label="500+ XP Ustasi"
                sublabel={`${profile.xp} XP`}
                icon={Trophy}
                tone="indigo"
                rotateDeg={1.5}
                unlocked={profile.xp >= 500}
                onClick={() => onNavigate("dashboard")}
              />
            </Tooltip>

            <Tooltip content="Konspektlar bo‘limidan 3 ta darsni yakunlang">
              <Sticker
                label="Nazariya ustasi"
                sublabel={`${platformSummary.completedLessons}/3 dars`}
                icon={BookOpen}
                tone="rose"
                rotateDeg={-1}
                unlocked={platformSummary.completedLessons >= 3}
                onClick={() => onNavigate("academy-docs")}
              />
            </Tooltip>
          </div>
        </div>

        {overallStats.totalAttempts === 0 && (
          <div className="airly-glass rounded-2xl p-3.5 sm:p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="text-xs sm:text-sm font-semibold text-[var(--royal-ink)]">
              Boshlash uchun 3 tezkor qadam — birinchi natijangizni 1 daqiqada yarating:
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById("interaktiv-mashq-studiyasi");
                  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#007aff]/12 text-[#007aff] dark:text-[#60a5fa] border border-[#007aff]/25 text-xs font-semibold hover:bg-[#007aff]/20 transition-colors cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                <span>1. Tezkor savol</span>
              </button>
              <button
                type="button"
                onClick={onStartDailyMission}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 text-xs font-semibold hover:bg-emerald-500/20 transition-colors cursor-pointer"
              >
                <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                <span>2. Kunlik 5 savol</span>
              </button>
              <button
                type="button"
                onClick={scrollToTracks}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full royal-btn-tactile !min-h-0 text-xs font-semibold text-[var(--royal-ink)] cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#4f46e5]" aria-hidden="true" />
                <span>3. Yo‘nalish tanlash</span>
              </button>
            </div>
          </div>
        )}
      </section>

      {/* 3. AIRLY FEATURED BANNER + INTERACTIVE IPHONE STUDY COMPANION */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 min-[1240px]:grid-cols-12 gap-5 items-center"
      >
        <div className="min-[1240px]:col-span-7 airly-glass airly-sheen rounded-[28px] overflow-hidden p-6 sm:p-8 flex flex-col justify-between gap-6 h-full">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
            <div className="space-y-3.5 flex-1 min-w-0">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#007aff] dark:text-[#60a5fa]">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{featuredBadge}</span>
              </div>

              <h2 className="font-display text-2xl sm:text-[32px] font-bold tracking-[-0.025em] text-[var(--royal-ink)] leading-[1.15] [text-wrap:balance]">
                {featuredTitle}
              </h2>

              <p className="text-sm sm:text-[15px] font-medium text-[var(--royal-muted)] max-w-[56ch] leading-[1.65]">
                {featuredDescription}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleContinueLearning}
                  className="group inline-flex items-center gap-2 px-5 py-3 rounded-full royal-btn-primary text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer"
                >
                  <span>
                    {hasActiveSession
                      ? "Testni davom ettirish"
                      : "O‘qishni boshlash"}
                  </span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={scrollToTracks}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full royal-btn-tactile text-xs sm:text-sm font-semibold text-[var(--royal-ink)] whitespace-nowrap cursor-pointer"
                >
                  <span>Yo‘nalishlarni ko‘rish</span>
                </button>
              </div>
            </div>

            {featuredHero.visible && (
              <div className="hidden 2xl:block w-40 aspect-[4/5] rounded-2xl overflow-hidden border border-[var(--royal-border)] shadow-sm shrink-0">
                <img
                  src={featuredImageUrl}
                  alt={featuredHero.imageAlt}
                  className="w-full h-full object-cover object-[50%_28%]"
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[var(--royal-border)]/75">
            <div>
              <div className="font-mono-num text-lg sm:text-xl font-bold text-[var(--royal-ink)]">
                <AnimatedCounter value={totalQuestions + 1800 + 6000 + 12500} />+
              </div>
              <div className="text-[11px] text-[var(--royal-muted)]">
                Savollar fondi
              </div>
            </div>
            <div>
              <div className="font-mono-num text-lg sm:text-xl font-bold text-[#007aff] dark:text-[#60a5fa]">
                {DTM_FACULTY_TRACKS.length + MILLIY_SERTIFIKAT_MODULES.length}
              </div>
              <div className="text-[11px] text-[var(--royal-muted)]">
                Fakultet va modullar
              </div>
            </div>
            <div>
              <div className="font-mono-num text-lg sm:text-xl font-bold text-[var(--royal-neon-accent)]">
                {platformSummary.completedLessons}/{platformSummary.totalLessons}
              </div>
              <div className="text-[11px] text-[var(--royal-muted)]">
                O‘zlashtirilgan dars
              </div>
            </div>
          </div>
        </div>

        <div className="min-[1240px]:col-span-5 flex items-center justify-center animate-float-gentle">
          <IosStudyWidget
            totalQuestions={totalQuestions + 1800 + 6000 + 12500}
            streakDays={dailyStreak.currentStreakDays}
            xpTotal={profile.xp}
            rankTitle={profile.rank.title}
            dailyMissionDone={dailyStreak.dailyMissionDoneToday}
            theme={theme}
            onStartDailyMission={onStartDailyMission}
            onNavigate={onNavigate}
          />
        </div>
      </motion.section>

      {/* 3A. TAVSIYA ETILGAN KEYINGI DARS (ADAPTIVE STUDY RECOMMENDATION) */}
      {recommendedLesson && (
        <section
          aria-label="Tavsiya etilgan keyingi dars"
          className="airly-glass rounded-[24px] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border border-[#007aff]/20"
        >
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#007aff] dark:text-[#60a5fa]">
              <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Tavsiya etilgan keyingi dars · {recommendedLesson.durationMinutes} daq</span>
              <span aria-hidden="true">·</span>
              <span className="text-[var(--royal-muted)]">
                {recommendedLesson.faculty === "military"
                  ? "Akademik Modullar"
                  : "DTM Trening"}
              </span>
            </div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[var(--royal-ink)]">
              {recommendedLesson.title}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--royal-muted)] max-w-[66ch]">
              {recommendedLesson.studyTip || recommendedLesson.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              if (
                recommendedLesson.faculty === "military" &&
                !recommendedLesson.relatedWeaponTicketNumber &&
                onOpenDocLesson
              ) {
                onOpenDocLesson(recommendedLesson.id);
              } else {
                onNavigate(
                  recommendedLesson.relatedWeaponTicketNumber
                    ? "qurollar"
                    : recommendedLesson.faculty === "military"
                      ? "academy-docs"
                      : "dtm"
                );
              }
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl royal-btn-primary text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Darsni o‘qish</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </section>
      )}

      {/* 3B. INTERACTIVE STUDY DECK (LIVE QUESTION + FLASHCARDS + POMODORO) */}
      <div id="interaktiv-mashq-studiyasi" className="scroll-mt-20">
        <InteractiveStudyDeck
          questions={quickDeckPool}
          soundEnabled={soundEnabled}
          onStartDailyMission={onStartDailyMission}
          onNavigate={onNavigate}
        />
      </div>

      {/* Optional Interactive 3D Academic Model */}
      {showObservatory && features.threeSceneEnabled && (
        <section className="airly-glass rounded-[26px] overflow-hidden">
          <div className="px-5 py-3 border-b border-[var(--royal-border)] bg-[var(--royal-surface-2)]/95 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--royal-neon-accent)]">
              <Orbit className="w-4 h-4" aria-hidden="true" />
              <span>Interaktiv 3D Akademik Model</span>
            </span>
            <button
              type="button"
              onClick={() => setShowObservatory(false)}
              className="text-xs font-semibold text-[var(--royal-muted)] hover:text-[var(--royal-ink)] cursor-pointer"
            >
              Yopish
            </button>
          </div>
          <div className="h-[320px] sm:h-[380px] w-full bg-[#0b1120]">
            <ThreeCosmicScene
              primaryColor={effectiveConfig.design.primaryRgb}
              secondaryColor={effectiveConfig.design.secondaryRgb}
              accentColor={effectiveConfig.design.accentGold}
              quietMode={!soundEnabled}
              interactive
            />
          </div>
        </section>
      )}

      {/* Active Quiz Resume Banner */}
      {hasActiveSession && (
        <div className="royal-card rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
          <span className="text-sm font-medium text-[var(--royal-ink)]">
            Yakunlanmagan mashq sessiyasi mavjud — to‘xtagan joyingizdan davom ettiring.
          </span>
          <button
            type="button"
            onClick={onResumeSession}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl royal-btn-primary text-xs font-semibold cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Joriy testni davom ettirish</span>
          </button>
        </div>
      )}

      {/* 4. WEEKLY ENGAGEMENT HEATMAP (D3) + WEEKLY GOAL RING */}
      <section className="grid grid-cols-1 min-[1400px]:grid-cols-12 gap-5 items-stretch">
        <div className="min-[1400px]:col-span-7 flex flex-col">
          <WeeklyEngagementHeatmap
            history={history}
            dailyCompletedDates={dailyCompletedDates}
            weeks={14}
          />
        </div>

        {/* Weekly Goal Circular Progress Ring */}
        <section
          aria-labelledby="weekly-goal-heading"
          data-testid="weekly-goal-card"
          className="min-[1400px]:col-span-5 royal-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--royal-neon-accent)]">
                <Target className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Kunlik va haftalik nazorat</span>
              </div>
              <h2
                id="weekly-goal-heading"
                className="font-display text-xl font-bold text-[var(--royal-ink)] mt-0.5"
              >
                Haftalik maqsad
              </h2>
            </div>
            <span className="font-mono-num text-xs font-semibold text-[var(--royal-gold)] whitespace-nowrap">
              {weeklyGoal.completedDaysCount}/7 kun bajarildi
            </span>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-4">
            {/* Circular SVG Progress Ring */}
            <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
              <svg
                viewBox="0 0 112 112"
                className="w-28 h-28 -rotate-90"
                aria-hidden="true"
              >
                <circle
                  cx="56"
                  cy="56"
                  r={ringRadius}
                  fill="none"
                  stroke="var(--royal-border)"
                  strokeWidth="9"
                  strokeOpacity="0.45"
                />
                <circle
                  cx="56"
                  cy="56"
                  r={ringRadius}
                  fill="none"
                  stroke="url(#weeklyGoalRingGrad)"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringDashOffset}
                  className="transition-[stroke-dashoffset] duration-500 ease-out"
                />
                <defs>
                  <linearGradient id="weeklyGoalRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--btn-grad-from)" />
                    <stop offset="100%" stopColor="var(--royal-neon-accent)" />
                  </linearGradient>
                </defs>
              </svg>
              <div
                data-testid="weekly-goal-ring-value"
                className="absolute inset-0 flex flex-col items-center justify-center text-center"
              >
                <span className="font-mono-num text-xl font-bold text-[var(--royal-ink)]">
                  {weeklyGoal.todayProgressPct}%
                </span>
                <span className="font-mono-num text-[10.5px] font-medium text-[var(--royal-muted)]">
                  {weeklyGoal.todaySolved}/{weeklyGoal.dailyTarget} savol
                </span>
              </div>
            </div>

            {/* Daily Question Target Controls */}
            <div className="flex-1 min-w-0 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="daily-question-target-input"
                  className="text-xs font-semibold text-[var(--royal-ink)]"
                >
                  Kunlik savol maqsadi
                </label>
                <div className="inline-flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Kunlik maqsadni 5 taga kamaytirish"
                    onClick={() => handleUpdateTarget(dailyTarget - 5)}
                    className="w-7 h-7 rounded-lg royal-btn-tactile !min-h-0 flex items-center justify-center text-[var(--royal-ink)] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <input
                    id="daily-question-target-input"
                    data-testid="weekly-goal-target-input"
                    type="number"
                    min={MIN_DAILY_QUESTION_TARGET}
                    max={MAX_DAILY_QUESTION_TARGET}
                    value={dailyTarget}
                    onChange={(e) => handleUpdateTarget(Number(e.target.value))}
                    className="w-14 h-7 text-center font-mono-num text-xs font-bold rounded-lg border border-[var(--royal-border)] bg-[var(--royal-surface-2)] text-[var(--royal-ink)] focus:outline-none focus:border-[var(--royal-gold-line)]"
                  />
                  <button
                    type="button"
                    aria-label="Kunlik maqsadni 5 taga oshirish"
                    onClick={() => handleUpdateTarget(dailyTarget + 5)}
                    className="w-7 h-7 rounded-lg royal-btn-tactile !min-h-0 flex items-center justify-center text-[var(--royal-ink)] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <p className="text-[11px] font-medium text-[var(--royal-muted)] leading-snug">
                {weeklyGoal.todayCompleted
                  ? `Bugungi ${weeklyGoal.dailyTarget} ta savol rejasi to‘liq bajarildi!`
                  : `Bugungi maqsadgacha yana ${weeklyGoal.todayRemaining} ta savol qoldi.`}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {TARGET_PRESETS.map((preset) => {
              const selected = dailyTarget === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handleUpdateTarget(preset)}
                  className={`py-1.5 rounded-lg font-mono-num text-[11px] font-semibold cursor-pointer transition-colors ${
                    selected
                      ? "royal-btn-primary !min-h-0"
                      : "border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/80 text-[var(--royal-muted)] hover:text-[var(--royal-ink)]"
                  }`}
                >
                  {preset} ta
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[var(--royal-border)]/70">
            <div className="grid grid-cols-7 gap-2 items-end">
              {weeklyGoal.weekDays.map((day) => (
                <div key={day.dateKey} className="flex flex-col items-center gap-1.5">
                  <div className="w-full h-11 rounded-lg bg-[var(--royal-surface-2)] border border-[var(--royal-border)]/60 flex items-end overflow-hidden p-0.5">
                    <div
                      className={`w-full rounded-md transition-all duration-300 ${
                        day.metTarget
                          ? "bg-[var(--royal-ok)]"
                          : day.solvedQuestions > 0
                            ? "bg-[var(--royal-neon-accent)]"
                            : "bg-transparent"
                      }`}
                      style={{
                        height: `${day.solvedQuestions > 0 ? Math.max(18, day.progressPct) : 0}%`,
                      }}
                    />
                  </div>
                  <span
                    className={`font-mono-num text-[10px] ${
                      day.isToday
                        ? "font-bold text-[var(--royal-gold)]"
                        : "text-[var(--royal-muted)]"
                    }`}
                  >
                    {day.shortLabel}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </section>

      {/* 5. TA'LIM YO'NALISHLARI (4 UNIFIED MODULE CARDS) */}
      <section id="talim-yonalishlari" aria-labelledby="tracks-heading" className="space-y-4 scroll-mt-20">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--royal-gold)]">
              Asosiy Yo‘nalishlar
            </div>
            <h2
              id="tracks-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-[var(--royal-ink)] mt-0.5"
            >
              Ta’lim yo‘nalishlari
            </h2>
          </div>
          <span className="font-mono-num text-xs text-[var(--royal-muted)]">
            {moduleCards.length} ta asosiy modul
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {moduleCards.map((card, idx) => {
            const Icon = card.icon;
            const broken = Boolean(imgErrors[card.id]);
            return (
              <motion.button
                key={card.id}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.26, delay: idx * 0.045, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => onNavigate(card.id)}
                className="modern-bento-card airly-sheen group text-left rounded-3xl overflow-hidden flex flex-col justify-between cursor-pointer h-full"
              >
                <div>
                  <div className="relative h-44 sm:h-48 w-full bg-[#eef4fc] dark:bg-[#131d33] overflow-hidden">
                    {!broken ? (
                      <img
                        src={card.imageUrl}
                        alt={card.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() => setImgErrors((p) => ({ ...p, [card.id]: true }))}
                        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#eef4fc] dark:bg-[#131d33]">
                        <Icon className="w-10 h-10 text-[var(--royal-gold)] opacity-45" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/78 via-slate-900/20 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-white">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#e0f2fe]">
                        <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{card.kicker}</span>
                      </span>
                    </div>
                  </div>

                  <div className="p-5 space-y-2">
                    <h3 className="font-display text-lg font-bold text-[var(--royal-ink)]">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] font-medium text-[var(--royal-muted)] leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-[var(--royal-border)]/70 space-y-2.5 w-full">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono-num text-[var(--royal-muted)]">
                    <span className="font-semibold text-[var(--royal-ink)]">{card.statPrimary}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className="text-[11px] font-mono-num text-[var(--royal-muted)] truncate">
                      {card.progressLabel}
                    </span>
                    <span className={`inline-flex items-center gap-1 shrink-0 ${card.accentText} transition-transform duration-200 group-hover:translate-x-1`}>
                      <span>{card.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* 5B. UNIFIED PLATFORM TOOLS ECOSYSTEM STRIP */}
        <div className="pt-2 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold uppercase tracking-[0.14em] text-[var(--royal-neon-accent)]">
              O‘quv vositalari va bo‘limlar
            </span>
            <span className="font-mono-num text-[var(--royal-muted)]">
              O‘quv platformasi ekotizimi
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              {
                view: "academy-docs" as AppView,
                label: "Huquq & Konspektlar",
                sub: "6 ta me’yoriy dars",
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
                sub: "15 bilet · 1800 savol",
                icon: Cpu,
                accent: "from-[#0ea5e9] to-[#0284c7]",
              },
              {
                view: "audiobooks" as AppView,
                label: "Audio Kitoblar",
                sub: "PDF → AI tabiiy ovoz",
                icon: Headphones,
                accent: "from-[#06b6d4] to-[#2563eb]",
              },
              {
                view: "catalog" as AppView,
                label: "Savollar Katalogi",
                sub: "2500+ tezkor qidiruv",
                icon: Layers,
                accent: "from-[#6366f1] to-[#4f46e5]",
              },
              {
                view: "dashboard" as AppView,
                label: "Samaradorlik",
                sub: "Tahlil va Reyting",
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
                  className="modern-bento-card airly-sheen group rounded-2xl p-3.5 text-left flex items-center gap-3 cursor-pointer"
                >
                  <span
                    className={`w-9 h-9 rounded-xl bg-gradient-to-br ${tool.accent} text-white flex items-center justify-center shadow-sm shrink-0 group-hover:scale-105 transition-transform`}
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

      {/* 6. DAILY MISSION (KUNLIK VAZIFA) */}
      {features.dailyMissionEnabled && (
        <section aria-labelledby="daily-mission-heading" className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2
              id="daily-mission-heading"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--royal-neon-accent)] flex items-center gap-1.5"
            >
              <CalendarCheck className="w-4 h-4" aria-hidden="true" />
              <span>{cms.dailyMissionHeading}</span>
            </h2>
            <span className="font-mono-num text-xs text-[var(--royal-muted)]">
              Sana: {dailyStreak.todayDateKey} · Faol kunlar: {dailyStreak.totalActiveDays}
            </span>
          </div>

          <div className="royal-card rounded-3xl p-5 sm:p-7 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono-num">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[var(--royal-gold)]">
                    <Flame className="w-4 h-4 text-[#f97316]" aria-hidden="true" />
                    <span>Seriya: {dailyStreak.currentStreakDays} kun</span>
                  </span>
                  <span aria-hidden="true" className="text-[var(--royal-muted)]">·</span>
                  <span className="text-[var(--royal-muted)]">
                    Rekord: {dailyStreak.bestStreakDays} kun
                  </span>
                  <span aria-hidden="true" className="text-[var(--royal-muted)]">·</span>
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      dailyStreak.dailyMissionDoneToday
                        ? "text-[var(--royal-ok)]"
                        : "text-[var(--royal-neon-accent)]"
                    }`}
                  >
                    {dailyStreak.dailyMissionDoneToday && (
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {dailyStreak.dailyMissionDoneToday
                        ? "Bugungi vazifa bajarildi"
                        : "Bugungi 5 ta savol tayyor"}
                    </span>
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[var(--royal-ink)]">
                  Har kuni 5 ta saralangan savolni yechib bilimingizni mustahkamlang
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={onStartDailyMission}
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl royal-btn-primary text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer"
                >
                  <Flame className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {dailyStreak.dailyMissionDoneToday
                      ? "Qayta mashq (5 savol)"
                      : "5 ta savolni boshlash"}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onRerollDailyMission}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl royal-btn-tactile text-xs font-semibold text-[var(--royal-ink)] whitespace-nowrap cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-[var(--royal-neon-accent)]" aria-hidden="true" />
                  <span>Yangilash</span>
                </button>
              </div>
            </div>

            {dailyQuestions.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-5 gap-2.5 pt-1">
                {dailyQuestions.map((dq, i) => (
                  <div
                    key={dq.id}
                    className="rounded-xl border border-[var(--royal-border)]/80 bg-[var(--royal-surface-2)]/70 p-3 space-y-1"
                  >
                    <div className="font-mono-num text-[10px] font-semibold text-[var(--royal-gold)]">
                      #{i + 1} · {dq.cat.toUpperCase()}
                    </div>
                    <p className="text-[11.5px] font-medium text-[var(--royal-ink)] line-clamp-2 leading-snug">
                      {dq.q}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 7. HAMJAMIYAT LIVE PREVIEW */}
      <section aria-labelledby="home-community-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--royal-neon-accent)]">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Talabalar Hamjamiyati</span>
            </div>
            <h2
              id="home-community-heading"
              className="font-display text-xl sm:text-2xl font-bold text-[var(--royal-ink)] mt-0.5"
            >
              Hamjamiyat muhokamalari
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate("community")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl royal-btn-tactile text-xs font-semibold text-[var(--royal-neon-accent)] whitespace-nowrap cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Hamjamiyatga o‘tish</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {communityLoading ? (
          <p className="text-xs text-[var(--royal-muted)]">Muhokamalar yuklanmoqda...</p>
        ) : communityPreview.length === 0 ? (
          <div className="rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/70 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs sm:text-sm font-medium text-[var(--royal-muted)]">
              Hozircha hamjamiyatda muhokamalar yo‘q — o‘quv savolingiz yoki foydali
              maslahatingiz bilan birinchi mavzuni boshlang.
            </p>
            <button
              type="button"
              onClick={() => onNavigate("community")}
              className="px-4 py-2 rounded-xl royal-btn-primary text-xs font-semibold whitespace-nowrap cursor-pointer shrink-0"
            >
              Mavzu ochish
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {communityPreview.map((post) => (
              <button
                key={post.id}
                type="button"
                onClick={() => onNavigate("community")}
                className="royal-card-interactive text-left rounded-2xl p-4 space-y-2 cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[var(--royal-muted)]">
                    <span className="truncate font-semibold text-[var(--royal-ink)]">
                      {post.authorName}
                    </span>
                    <span className="font-mono-num shrink-0">@{post.authorUsername}</span>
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
                    <Heart className="w-3 h-3 text-[var(--royal-neon-accent)]" aria-hidden="true" />
                    {post.likedByIds.length}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MessageSquare className="w-3 h-3 text-[var(--royal-gold)]" aria-hidden="true" />
                    {post.replies.length}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
