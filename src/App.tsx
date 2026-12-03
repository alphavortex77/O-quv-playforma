import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from "react";
import { onAuthStateChanged, signOut, type User as FirebaseUser } from "firebase/auth";
import { MotionConfig, motion } from "motion/react";
import { AppSidebar } from "./components/AppSidebar";
import { AuthModal } from "./components/AuthModal";
import { DynamicBackdrop, type BackdropScene } from "./components/DynamicBackdrop";
import { GalacticPublicHome } from "./components/GalacticPublicHome";
import { Header } from "./components/Header";
import { HomeView } from "./components/HomeView";
import { MobileIosTabBar } from "./components/MobileIosTabBar";
import { PlatformHomeView } from "./components/PlatformHomeView";
import { OfflineIndicator } from "./components/PWAInstallButton";
import { QuizView } from "./components/QuizView";
import { ThemeCustomizer } from "./components/ThemeCustomizer";
import { UpcomingClassesCalendar } from "./components/UpcomingClassesCalendar";
import { PageRouteSkeleton } from "./components/ui/Skeleton";
import { ToastProvider } from "./components/ui/Toast";
import { DTM_FACULTY_TRACKS } from "./data/dtmFaculties";
import { DTM_QUESTION_BANK, DTM_SUBJECT_META } from "./data/dtmQuestions";
import { MILLIY_SERTIFIKAT_MODULES } from "./data/milliySertifikat";
import { CATEGORY_META, QUESTION_BANK } from "./data/questions";
import { WEAPON_TICKETS } from "./data/weapons";
import { auth } from "./lib/firebase";
import {
  ensureCloudUserProfile,
  saveAttemptToFirestore,
  subscribeUserAttempts,
} from "./lib/firestoreStore";
import { PlatformConfigProvider, usePlatformConfig } from "./contexts/PlatformConfigContext";
import type { ProfileSubTab } from "./types/platform";
import type {
  AppView,
  AttemptRecord,
  CategoryId,
  DtmSubjectId,
  NeonAccent,
  QuizMode,
  QuizSession,
  ThemeMode,
} from "./types/quiz";
import { hasAdminPermission } from "./utils/platformConfig";
import {
  computeDailyStreakStats,
  getLocalDateKey,
  pickDailyMissionQuestions,
} from "./utils/dailyMission";
import {
  buildDtmFacultySessionQuestions,
  resolveDynamicBankQuestionsByIds,
  type DtmFacultySessionMode,
} from "./utils/dtmFacultyGenerator";
import { computeQuizStreak } from "./utils/gamificationEngine";
import { buildCertificate100Questions } from "./utils/milliySertifikatBankGenerator";
import { toggleLessonCompletion } from "./utils/platformProgress";
import {
  buildCategoryPracticeQuestions,
  buildDtmBlockQuestions,
  buildDtmMandatoryQuestions,
  buildDtmSubjectQuestions,
  buildMistakeDrillQuestions,
  buildRandomSubjectQuickQuiz,
  buildTicketQuestions,
  computeFiftyFiftyEliminations,
  createQuizSession,
  extractWrongQuestionIds,
  getCategoryCounts,
  getRemainingFiftyFifty,
  scoreQuizSession,
} from "./utils/quizEngine";
import {
  playAnswerFeedback,
  playFiftyFiftyScan,
  playMissionComplete,
  playTacticalClick,
} from "./utils/soundFx";
import type { CalendarStore } from "./utils/trainingCalendar";
import {
  buildWeaponTicketQuestionsByNumber,
  getAllWeaponQuestions,
} from "./utils/weaponBankGenerator";
import {
  enqueueOfflineAttempt,
  flushOfflineAttempts,
} from "./utils/offlineSync";
import {
  loadPinnedViews,
  loadRecentViews,
  loadSidebarCollapsed,
  recordRecentView,
  savePinnedViews,
  saveRecentViews,
  saveSidebarCollapsed,
  togglePinnedView,
} from "./utils/sidebarState";

// Route-level code splitting for secondary/heavy views
const AcademyDocsView = lazy(() =>
  import("./components/AcademyDocsView").then((m) => ({ default: m.AcademyDocsView }))
);
const AudiobooksView = lazy(() =>
  import("./components/AudiobooksView").then((m) => ({ default: m.AudiobooksView }))
);
const CatalogView = lazy(() =>
  import("./components/CatalogView").then((m) => ({ default: m.CatalogView }))
);
const CommunityView = lazy(() =>
  import("./components/CommunityView").then((m) => ({ default: m.CommunityView }))
);
const DtmTreningView = lazy(() =>
  import("./components/DtmTreningView").then((m) => ({ default: m.DtmTreningView }))
);
const MilliySertifikatView = lazy(() =>
  import("./components/MilliySertifikatView").then((m) => ({
    default: m.MilliySertifikatView,
  }))
);
const OwnerControlCenterView = lazy(() =>
  import("./components/OwnerControlCenterView").then((m) => ({
    default: m.OwnerControlCenterView,
  }))
);
const PerformanceDashboardView = lazy(() =>
  import("./components/PerformanceDashboardView").then((m) => ({
    default: m.PerformanceDashboardView,
  }))
);
const ProfileView = lazy(() =>
  import("./components/ProfileView").then((m) => ({ default: m.ProfileView }))
);
const QurollarView = lazy(() =>
  import("./components/QurollarView").then((m) => ({ default: m.QurollarView }))
);
const ResultView = lazy(() =>
  import("./components/ResultView").then((m) => ({ default: m.ResultView }))
);
const TicketsView = lazy(() =>
  import("./components/TicketsView").then((m) => ({ default: m.TicketsView }))
);

const STORAGE_KEYS = {
  theme: "oquv_platforma_theme_v1",
  accent: "oquv_platforma_accent_v1",
  history: "oquv_platforma_history_v1",
  wrongIds: "oquv_platforma_wrong_ids_v1",
  savedIds: "oquv_platforma_saved_ids_v1",
  completedLessons: "oquv_platforma_completed_lessons_v1",
  soundEnabled: "oquv_platforma_sound_v1",
  calendar: "oquv_platforma_calendar_v1",
  dailyCompletedDates: "oquv_platforma_daily_dates_v1",
} as const;

const LEGACY_KEYS = {
  theme: "harbiy_royal_theme_v1",
  accent: "harbiy_royal_accent_v1",
  history: "harbiy_royal_history_v1",
  wrongIds: "harbiy_royal_wrong_ids_v1",
  savedIds: "harbiy_royal_saved_ids_v1",
  soundEnabled: "harbiy_royal_sound_v1",
  calendar: "harbiy_royal_calendar_v1",
} as const;

function readStorageWithLegacy(key: string, legacyKey?: string): string | null {
  try {
    const val = localStorage.getItem(key);
    if (val !== null) return val;
    if (legacyKey) return localStorage.getItem(legacyKey);
  } catch {
    // ignore storage errors
  }
  return null;
}

const AUTO_ADVANCE_DELAY_MS = 900;

function loadStoredTheme(): ThemeMode {
  const val = readStorageWithLegacy(STORAGE_KEYS.theme, LEGACY_KEYS.theme);
  if (val === "light" || val === "dark") return val;
  return "light";
}

function loadStoredAccent(): NeonAccent {
  const val = readStorageWithLegacy(STORAGE_KEYS.accent, LEGACY_KEYS.accent);
  if (val === "gold" || val === "cyan" || val === "emerald" || val === "rgb") {
    return val;
  }
  return "cyan";
}

function loadStoredHistory(): AttemptRecord[] {
  try {
    const raw = readStorageWithLegacy(STORAGE_KEYS.history, LEGACY_KEYS.history);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return [];
}

function loadStoredWrongIds(): string[] {
  try {
    const raw = readStorageWithLegacy(STORAGE_KEYS.wrongIds, LEGACY_KEYS.wrongIds);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return [];
}

function loadStoredSavedIds(): string[] {
  try {
    const raw = readStorageWithLegacy(STORAGE_KEYS.savedIds, LEGACY_KEYS.savedIds);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return [];
}

function loadStoredSoundEnabled(): boolean {
  const val = readStorageWithLegacy(STORAGE_KEYS.soundEnabled, LEGACY_KEYS.soundEnabled);
  if (val === "0") return false;
  return true;
}

function loadStoredCompletedLessons(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.completedLessons);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return [];
}

function loadStoredCalendar(): CalendarStore {
  try {
    const raw = readStorageWithLegacy(STORAGE_KEYS.calendar, LEGACY_KEYS.calendar);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed as CalendarStore;
      }
    }
  } catch {
    // ignore storage errors
  }
  return {};
}

function loadStoredDailyDates(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.dailyCompletedDates);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return [];
}

const CATEGORY_COUNTS = getCategoryCounts(QUESTION_BANK);

export default function App() {
  return (
    <PlatformConfigProvider>
      <ToastProvider>
        <AppInner />
      </ToastProvider>
    </PlatformConfigProvider>
  );
}

function AppInner() {
  const {
    sessionUser,
    needsOwnerSetup,
    effectiveConfig,
    bootstrapOwner,
    registerAccount,
    loginAccount,
    syncGoogleAccount,
    logoutAccount,
    authHeaders,
    recordAttemptTelemetry,
  } = usePlatformConfig();

  const [authModal, setAuthModal] = useState<{
    open: boolean;
    tab: "login" | "register" | "owner-setup";
  }>({ open: false, tab: "register" });
  const [profileSubTab, setProfileSubTab] = useState<ProfileSubTab>("overview");
  const [ownerSectionTarget, setOwnerSectionTarget] = useState<string>("overview");
  const [theme, setTheme] = useState<ThemeMode>(loadStoredTheme);
  const [accent, setAccent] = useState<NeonAccent>(loadStoredAccent);
  const [view, setView] = useState<AppView>(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("autostart") === "1") return "quiz";
    }
    return "platform";
  });
  const [session, setSession] = useState<QuizSession | null>(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("autostart") === "1") {
        const picked = buildTicketQuestions(QUESTION_BANK, 1);
        return createQuizSession({
          kind: "ticket",
          ticketNumber: 1,
          title: "Bilet #1 (100 savol · 110 ball)",
          questions: picked,
          mode: "instant",
        });
      }
    }
    return null;
  });
  const [pendingAutoAdvance, setPendingAutoAdvance] = useState<{
    sessionId: string;
    idx: number;
  } | null>(null);
  const [history, setHistory] = useState<AttemptRecord[]>(loadStoredHistory);
  const [wrongIds, setWrongIds] = useState<string[]>(loadStoredWrongIds);
  const [savedIds, setSavedIds] = useState<string[]>(loadStoredSavedIds);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>(
    loadStoredCompletedLessons
  );
  const [calendarStore, setCalendarStore] =
    useState<CalendarStore>(loadStoredCalendar);
  const [dailyCompletedDates, setDailyCompletedDates] =
    useState<string[]>(loadStoredDailyDates);
  const [dailyReroll, setDailyReroll] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(loadStoredSoundEnabled);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() =>
    typeof window !== "undefined" ? loadSidebarCollapsed(window.localStorage) : false
  );
  const [pinnedViews, setPinnedViews] = useState<AppView[]>(() =>
    typeof window !== "undefined" ? loadPinnedViews(window.localStorage) : ["platform", "home"]
  );
  const [recentViews, setRecentViews] = useState<AppView[]>(() =>
    typeof window !== "undefined" ? loadRecentViews(window.localStorage) : []
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [focusedDocLessonId, setFocusedDocLessonId] = useState<string | null>(null);
  const [autoAdvanceEnabled, setAutoAdvanceEnabled] = useState<boolean>(true);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [visitSeed] = useState<number>(() => Math.floor(Math.random() * 5));
  const [transitionTick, setTransitionTick] = useState<number>(0);

  const todayKey = getLocalDateKey();
  const dailyPool = useMemo(() => [...QUESTION_BANK, ...DTM_QUESTION_BANK], []);
  const dailyQuestions = useMemo(
    () => pickDailyMissionQuestions(dailyPool, todayKey, dailyReroll),
    [dailyPool, todayKey, dailyReroll]
  );
  const dailyStreak = useMemo(
    () => computeDailyStreakStats(history, dailyCompletedDates),
    [history, dailyCompletedDates]
  );

  // Sync theme and neon accent on <html>
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }, []);

  // Offline PWA Background Sync Flush on startup and connection restore
  const runOfflineSyncFlush = useCallback(async () => {
    await flushOfflineAttempts({
      postSyncBatch: async (attempts) => {
        const resp = await fetch("/api/attempts/sync", {
          method: "POST",
          credentials: "include",
          headers: authHeaders(),
          body: JSON.stringify({ attempts }),
        });
        if (!resp.ok) return { ok: false };
        const data = (await resp.json()) as { ok?: boolean; syncedIds?: string[] };
        return {
          ok: Boolean(data.ok),
          syncedIds: Array.isArray(data.syncedIds) ? data.syncedIds : undefined,
        };
      },
      saveFirestoreAttempt:
        firebaseUser && firebaseUser.emailVerified
          ? (rec) => saveAttemptToFirestore(firebaseUser.uid, rec)
          : undefined,
    });
  }, [authHeaders, firebaseUser]);

  useEffect(() => {
    if (typeof navigator !== "undefined" && navigator.onLine) {
      void runOfflineSyncFlush();
    }
    const handleOnline = () => {
      void runOfflineSyncFlush();
    };
    window.addEventListener("online", handleOnline);
    return () => window.removeEventListener("online", handleOnline);
  }, [runOfflineSyncFlush]);

  useEffect(() => {
    document.documentElement.setAttribute("data-accent", accent);
    try {
      localStorage.setItem(STORAGE_KEYS.accent, accent);
    } catch {
      // ignore storage errors
    }
  }, [accent]);

  // Persist history, wrong IDs, saved IDs, calendar, lessons, and sound setting
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history));
    } catch {
      // ignore storage errors
    }
  }, [history]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wrongIds, JSON.stringify(wrongIds));
    } catch {
      // ignore storage errors
    }
  }, [wrongIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.savedIds, JSON.stringify(savedIds));
    } catch {
      // ignore storage errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.completedLessons,
        JSON.stringify(completedLessonIds)
      );
    } catch {
      // ignore storage errors
    }
  }, [completedLessonIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.calendar, JSON.stringify(calendarStore));
    } catch {
      // ignore storage errors
    }
  }, [calendarStore]);

  useEffect(() => {
    document.documentElement.classList.toggle("quiet-mode", !soundEnabled);
    try {
      localStorage.setItem(STORAGE_KEYS.soundEnabled, soundEnabled ? "1" : "0");
    } catch {
      // ignore storage errors
    }
  }, [soundEnabled]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.dailyCompletedDates,
        JSON.stringify(dailyCompletedDates)
      );
    } catch {
      // ignore storage errors
    }
  }, [dailyCompletedDates]);

  // Firebase Authentication & Real-Time Firestore Attempts Subscription
  useEffect(() => {
    let unsubAttempts: (() => void) | null = null;
    const unsubAuth = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      if (unsubAttempts) {
        unsubAttempts();
        unsubAttempts = null;
      }
      if (user && user.emailVerified) {
        void ensureCloudUserProfile(user.uid, {
          email: user.email || "student@example.com",
          displayName: user.displayName || "Talaba",
          targetTrack: sessionUser?.targetTrack || "Akademik Modullar",
        });

        void syncGoogleAccount({
          uid: user.uid,
          email: user.email || "student@example.com",
          fullName: user.displayName || "Talaba",
        });

        unsubAttempts = subscribeUserAttempts(
          user.uid,
          (cloudRecords) => {
            if (cloudRecords.length > 0) {
              setHistory((localPrev) => {
                const byId = new Map<string, AttemptRecord>();
                for (const r of localPrev) byId.set(r.id, r);
                for (const r of cloudRecords) byId.set(r.id, r);
                return Array.from(byId.values())
                  .sort((a, b) => b.completedAt - a.completedAt)
                  .slice(0, 60);
              });
            }
          },
          (err) => {
            console.error("Firestore subscription error:", err);
          }
        );
      }
    });

    return () => {
      unsubAuth();
      if (unsubAttempts) unsubAttempts();
    };
  }, [syncGoogleAccount]);

  const toggleSidebarCollapse = useCallback(() => {
    setSidebarCollapsed((prev) => {
      const next = !prev;
      if (typeof window !== "undefined") saveSidebarCollapsed(window.localStorage, next);
      return next;
    });
  }, []);

  const handleTogglePin = useCallback((targetView: AppView) => {
    setPinnedViews((prev) => {
      const next = togglePinnedView(prev, targetView);
      if (typeof window !== "undefined") savePinnedViews(window.localStorage, next);
      return next;
    });
  }, []);

  const navigateView = useCallback(
    (nextView: AppView, subTab?: ProfileSubTab, anchorId?: string) => {
      setPendingAutoAdvance(null);
      const resolvedView: AppView =
        nextView === "owner" && !hasAdminPermission(sessionUser) ? "platform" : nextView;
      setView(resolvedView);
      setRecentViews((prev) => {
        const next = recordRecentView(prev, resolvedView);
        if (typeof window !== "undefined") saveRecentViews(window.localStorage, next);
        return next;
      });
      if (subTab) {
        setProfileSubTab(subTab);
      } else if (resolvedView === "profile" && !subTab) {
        setProfileSubTab("overview");
      }
      setTransitionTick((t) => t + 1);
      if (anchorId) {
        window.setTimeout(() => {
          const el = document.getElementById(anchorId);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          } else {
            window.scrollTo({ top: 0, behavior: "auto" });
          }
        }, 120);
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    },
    [sessionUser]
  );

  const openAcademyDocLesson = useCallback(
    (lessonId: string) => {
      setFocusedDocLessonId(lessonId);
      navigateView("academy-docs");
    },
    [navigateView]
  );

  const handleToggleLessonComplete = useCallback(
    (lessonId: string) => {
      playTacticalClick(soundEnabled);
      setCompletedLessonIds((prev) => toggleLessonCompletion(prev, lessonId));
    },
    [soundEnabled]
  );

  const toggleSaveQuestion = useCallback(
    (questionId: string) => {
      playTacticalClick(soundEnabled);
      setSavedIds((prev) =>
        prev.includes(questionId)
          ? prev.filter((id) => id !== questionId)
          : [questionId, ...prev]
      );
    },
    [soundEnabled]
  );

  const finishQuiz = useCallback(() => {
    setPendingAutoAdvance(null);
    setSession((current) => {
      if (!current) return current;
      const summary = scoreQuizSession(current.questions, current.answers);
      playMissionComplete(soundEnabled, summary.passed);
      const sessionWrongIds = extractWrongQuestionIds(
        current.questions,
        current.answers
      );
      const answeredIds = new Set(
        current.questions
          .filter((_, i) => current.answers[i] !== null)
          .map((q) => q.id)
      );
      const newlyRightIds = new Set(
        current.questions
          .filter((q, i) => current.answers[i] === q.c)
          .map((q) => q.id)
      );

      setWrongIds((prev) => {
        const merged = new Set(
          prev.filter((id) => !newlyRightIds.has(id) || !answeredIds.has(id))
        );
        for (const id of sessionWrongIds) merged.add(id);
        return Array.from(merged);
      });

      const record: AttemptRecord = {
        id: current.id,
        title: current.title,
        kind: current.kind,
        ticketNumber: current.ticketNumber,
        sertifikatModuleId: current.sertifikatModuleId,
        facultyId: current.facultyId,
        mode: current.mode,
        completedAt: Date.now(),
        elapsedSeconds: current.elapsedSeconds,
        score: summary.score,
        maxScore: summary.maxScore,
        percentage: summary.percentage,
        correct: summary.correct,
        wrong: summary.wrong,
        blank: summary.blank,
        byCategory: summary.byCategory,
        wrongQuestionIds: sessionWrongIds,
      };

      setHistory((prev) =>
        [record, ...prev.filter((r) => r.id !== record.id)].slice(0, 50)
      );
      if (current.kind === "daily") {
        const doneKey = getLocalDateKey();
        setDailyCompletedDates((prev) =>
          prev.includes(doneKey) ? prev : [doneKey, ...prev].slice(0, 120)
        );
      }
      if (firebaseUser && firebaseUser.emailVerified) {
        void saveAttemptToFirestore(firebaseUser.uid, record).catch((err) => {
          console.error("Failed to save attempt to Firestore:", err);
          enqueueOfflineAttempt(record);
        });
      }
      if (typeof navigator !== "undefined" && !navigator.onLine) {
        enqueueOfflineAttempt(record);
      } else {
        void recordAttemptTelemetry(record).then((ok) => {
          if (!ok) enqueueOfflineAttempt(record);
        });
      }
      return current;
    });
    setView("result");
    setTransitionTick((t) => t + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [soundEnabled, firebaseUser, recordAttemptTelemetry]);

  // Quiz live timer
  useEffect(() => {
    if (view !== "quiz" || !session || session.paused) return;
    const interval = window.setInterval(() => {
      setSession((prev) => {
        if (!prev || prev.paused) return prev;
        const nextElapsed = prev.elapsedSeconds + 1;
        if (
          prev.durationSeconds !== null &&
          prev.mode === "exam" &&
          nextElapsed >= prev.durationSeconds
        ) {
          return { ...prev, elapsedSeconds: prev.durationSeconds };
        }
        return { ...prev, elapsedSeconds: nextElapsed };
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [view, session?.id, session?.paused, session?.mode]);

  // Auto-submit if timed exam expires
  useEffect(() => {
    if (
      view === "quiz" &&
      session &&
      session.mode === "exam" &&
      session.durationSeconds !== null &&
      session.elapsedSeconds >= session.durationSeconds
    ) {
      finishQuiz();
    }
  }, [view, session, finishQuiz]);

  const activeSessionId = session?.id ?? null;
  const activeSessionIdx = session?.idx ?? -1;
  const activeSessionPaused = session?.paused ?? false;
  const activeSessionMode = session?.mode ?? null;

  // 0.9s (900ms) automatic advance after a correct answer in instant mode
  useEffect(() => {
    if (
      view !== "quiz" ||
      !activeSessionId ||
      !pendingAutoAdvance ||
      activeSessionPaused ||
      activeSessionMode !== "instant" ||
      activeSessionId !== pendingAutoAdvance.sessionId ||
      activeSessionIdx !== pendingAutoAdvance.idx
    ) {
      return;
    }

    const { sessionId, idx } = pendingAutoAdvance;
    const timer = window.setTimeout(() => {
      setPendingAutoAdvance(null);
      setSession((prev) => {
        if (
          !prev ||
          prev.id !== sessionId ||
          prev.idx !== idx ||
          prev.paused ||
          prev.idx >= prev.questions.length - 1
        ) {
          return prev;
        }
        return { ...prev, idx: prev.idx + 1 };
      });
    }, AUTO_ADVANCE_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [
    view,
    activeSessionId,
    activeSessionIdx,
    activeSessionPaused,
    activeSessionMode,
    pendingAutoAdvance,
  ]);

  const startTicket = (ticketNum: number, mode: QuizMode = "instant") => {
    setPendingAutoAdvance(null);
    const picked = buildTicketQuestions(QUESTION_BANK, ticketNum);
    setSession(
      createQuizSession({
        kind: "ticket",
        ticketNumber: ticketNum,
        title: `Bilet #${ticketNum} (100 savol · 110 ball)`,
        questions: picked,
        mode,
      })
    );
    setView("quiz");
    setTransitionTick((t) => t + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const startCategory = (cat: CategoryId) => {
    setPendingAutoAdvance(null);
    const picked = buildCategoryPracticeQuestions(QUESTION_BANK, cat);
    setSession(
      createQuizSession({
        kind: "category",
        title: `${CATEGORY_META[cat].label} (${picked.length} savol)`,
        questions: picked,
        mode: "instant",
      })
    );
    setView("quiz");
    setTransitionTick((t) => t + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const startQuickQuiz = () => {
    setPendingAutoAdvance(null);
    const { category, questions } = buildRandomSubjectQuickQuiz([
      ...QUESTION_BANK,
      ...getAllWeaponQuestions(),
    ]);
    if (questions.length === 0) return;
    setSession(
      createQuizSession({
        kind: "quick",
        title: `Tezkor Mashq · ${CATEGORY_META[category].label} (${questions.length} savol)`,
        questions,
        mode: "instant",
        durationSeconds: 10 * 60,
      })
    );
    setView("quiz");
    setTransitionTick((t) => t + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const startWeaponTicket = (
    ticketNum: number,
    moduleId?: string,
    mode: QuizMode = "instant"
  ) => {
    setPendingAutoAdvance(null);
    const ticket = WEAPON_TICKETS.find((t) => t.number === ticketNum);
    if (!ticket) return;
    const mod = moduleId ? ticket.modules.find((m) => m.id === moduleId) : undefined;
    const picked = buildWeaponTicketQuestionsByNumber(ticketNum, moduleId);
    if (picked.length === 0) return;

    const durationSeconds = mode === "exam" ? (mod ? 30 * 60 : 90 * 60) : null;

    setSession(
      createQuizSession({
        kind: "weapon-ticket",
        ticketNumber: ticketNum,
        title: mod
          ? `Texnik Modullar #${ticketNum} · ${mod.name} (${picked.length} savol)`
          : `Texnik Modullar #${ticketNum}: ${ticket.title} (${picked.length} savol)`,
        questions: picked,
        mode,
        durationSeconds,
      })
    );
    setView("quiz");
    setTransitionTick((t) => t + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const startDtmFaculty = (facultyId: string, mode: DtmFacultySessionMode) => {
    setPendingAutoAdvance(null);
    const faculty = DTM_FACULTY_TRACKS.find((f) => f.id === facultyId);
    const picked = buildDtmFacultySessionQuestions(facultyId, mode, Date.now());
    if (picked.length === 0) return;

    const label =
      mode === "dtm90"
        ? `DTM Imtihon: ${faculty?.title ?? "Yo‘nalish"} (90 savol · 189.0 b.)`
        : mode === "mix100"
          ? `DTM Mashq: ${faculty?.title ?? "Yo‘nalish"} (100 savol)`
          : `DTM Blok #${mode}: ${faculty?.title ?? "Yo‘nalish"} (${(mode - 1) * 100 + 1}–${mode * 100})`;

    setSession(
      createQuizSession({
        kind: "dtm",
        facultyId,
        title: label,
        questions: picked,
        mode: "instant",
        durationSeconds: mode === "dtm90" ? 90 * 60 : null,
      })
    );
    setView("quiz");
    setTransitionTick((t) => t + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const startDtmBlock = (
    primary: "matematika" | "ingliz",
    secondary: "fizika" | "tarix"
  ) => {
    setPendingAutoAdvance(null);
    const picked = buildDtmBlockQuestions(DTM_QUESTION_BANK, primary, secondary);
    setSession(
      createQuizSession({
        kind: "dtm",
        title: `DTM Blok: ${DTM_SUBJECT_META[primary].shortLabel} + ${DTM_SUBJECT_META[secondary].shortLabel} (${picked.length} savol)`,
        questions: picked,
        mode: "instant",
      })
    );
    setView("quiz");
    setTransitionTick((t) => t + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const startDtmMandatory = () => {
    setPendingAutoAdvance(null);
    const picked = buildDtmMandatoryQuestions(DTM_QUESTION_BANK);
    setSession(
      createQuizSession({
        kind: "dtm",
        title: `DTM Majburiy Blok (${picked.length} savol)`,
        questions: picked,
        mode: "instant",
      })
    );
    setView("quiz");
    setTransitionTick((t) => t + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const startDtmSubject = (subject: DtmSubjectId) => {
    setPendingAutoAdvance(null);
    const picked = buildDtmSubjectQuestions(DTM_QUESTION_BANK, subject);
    setSession(
      createQuizSession({
        kind: "dtm",
        title: `${DTM_SUBJECT_META[subject].label} (${picked.length} savol)`,
        questions: picked,
        mode: "instant",
      })
    );
    setView("quiz");
    setTransitionTick((t) => t + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const startCertificateTest = (
    moduleId: string,
    variant?: 1 | 2 | 3 | 4 | 5
  ) => {
    setPendingAutoAdvance(null);
    const mod = MILLIY_SERTIFIKAT_MODULES.find((m) => m.id === moduleId);
    const picked = buildCertificate100Questions(
      moduleId,
      variant ? { variantIndex: variant } : { seed: Date.now() }
    );
    if (picked.length === 0) return;

    const title = variant
      ? `${mod?.title ?? "Milliy Sertifikat"} · Blok #${variant} (${(variant - 1) * 100 + 1}–${variant * 100})`
      : `${mod?.title ?? "Milliy Sertifikat"} · 100 talik test`;

    setSession(
      createQuizSession({
        kind: "sertifikat",
        sertifikatModuleId: moduleId,
        title,
        questions: picked,
        mode: "instant",
        durationSeconds: null,
      })
    );
    setView("quiz");
    setTransitionTick((t) => t + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const startDailyMission = () => {
    setPendingAutoAdvance(null);
    if (dailyQuestions.length === 0) return;
    setSession(
      createQuizSession({
        kind: "daily",
        title: `Kunlik Vazifa (${dailyQuestions.length} ta savol)`,
        questions: dailyQuestions,
        mode: "instant",
        durationSeconds: null,
      })
    );
    setView("quiz");
    setTransitionTick((t) => t + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const startMistakeDrill = (specificWrongIds?: string[]) => {
    setPendingAutoAdvance(null);
    const ids = specificWrongIds ?? wrongIds;
    const staticBank = [
      ...QUESTION_BANK,
      ...getAllWeaponQuestions(),
      ...DTM_QUESTION_BANK,
    ];
    const resolved = resolveDynamicBankQuestionsByIds(ids, staticBank);
    const picked = buildMistakeDrillQuestions(resolved, ids, 40);
    if (picked.length === 0) return;
    setSession(
      createQuizSession({
        kind: "mistakes",
        title: `Xatolar ustida ishlash (${picked.length} savol)`,
        questions: picked,
        mode: "instant",
        durationSeconds: null,
      })
    );
    setView("quiz");
    setTransitionTick((t) => t + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const startSavedDrill = () => {
    if (savedIds.length === 0) return;
    setPendingAutoAdvance(null);
    const staticBank = [
      ...QUESTION_BANK,
      ...getAllWeaponQuestions(),
      ...DTM_QUESTION_BANK,
    ];
    const resolved = resolveDynamicBankQuestionsByIds(savedIds, staticBank);
    const picked = buildMistakeDrillQuestions(resolved, savedIds, 60);
    if (picked.length === 0) return;
    setSession(
      createQuizSession({
        kind: "mistakes",
        title: `Saqlangan savollar mashqi (${picked.length} savol)`,
        questions: picked,
        mode: "instant",
        durationSeconds: null,
      })
    );
    setView("quiz");
    setTransitionTick((t) => t + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectOption = useCallback(
    (optIdx: number) => {
      setSession((prev) => {
        if (!prev || prev.paused || prev.locked[prev.idx]) return prev;
        const elimForIdx = prev.elim[prev.idx] ?? [];
        if (elimForIdx.includes(optIdx)) return prev;
        const nextAnswers = prev.answers.slice();
        nextAnswers[prev.idx] = optIdx;
        const nextLocked =
          prev.mode === "instant"
            ? { ...prev.locked, [prev.idx]: true }
            : prev.locked;

        if (prev.mode === "instant") {
          const isRight = optIdx === prev.questions[prev.idx].c;
          const { currentStreak } = computeQuizStreak(
            prev.questions,
            nextAnswers,
            nextLocked,
            prev.idx
          );
          playAnswerFeedback(soundEnabled, isRight, currentStreak);

          if (autoAdvanceEnabled && isRight && prev.idx < prev.questions.length - 1) {
            setPendingAutoAdvance({ sessionId: prev.id, idx: prev.idx });
          } else {
            setPendingAutoAdvance(null);
          }
        } else {
          playTacticalClick(soundEnabled);
        }

        return { ...prev, answers: nextAnswers, locked: nextLocked };
      });
    },
    [soundEnabled, autoAdvanceEnabled]
  );

  const handleJump = useCallback((delta: number) => {
    setPendingAutoAdvance(null);
    setSession((prev) => {
      if (!prev) return prev;
      const nextIdx = prev.idx + delta;
      if (nextIdx < 0 || nextIdx >= prev.questions.length) return prev;
      return { ...prev, idx: nextIdx };
    });
  }, []);

  const handleToggleFlag = useCallback(() => {
    setSession((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        flagged: { ...prev.flagged, [prev.idx]: !prev.flagged[prev.idx] },
      };
    });
  }, []);

  // Keyboard shortcuts during quiz
  useEffect(() => {
    if (view !== "quiz" || !session || authModal.open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT")
      ) {
        return;
      }
      const k = e.key.toLowerCase();
      if (k === "1" || k === "a") handleSelectOption(0);
      else if (k === "2" || k === "b") handleSelectOption(1);
      else if (k === "3" || k === "c") handleSelectOption(2);
      else if (k === "4" || k === "d") handleSelectOption(3);
      else if (e.key === "ArrowRight") handleJump(1);
      else if (e.key === "ArrowLeft") handleJump(-1);
      else if (k === "f") handleToggleFlag();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [view, session, authModal.open, handleSelectOption, handleJump, handleToggleFlag]);

  const handleUseFiftyFifty = () => {
    playFiftyFiftyScan(soundEnabled);
    setSession((prev) => {
      if (
        !prev ||
        prev.paused ||
        prev.locked[prev.idx] ||
        prev.elim[prev.idx] ||
        getRemainingFiftyFifty(prev) === 0
      ) {
        return prev;
      }
      const eliminated = computeFiftyFiftyEliminations(
        prev.questions[prev.idx],
        prev.idx
      );
      return {
        ...prev,
        elim: { ...prev.elim, [prev.idx]: eliminated },
      };
    });
  };

  const handleLogout = async () => {
    await logoutAccount();
    if (view === "owner") {
      setView("platform");
    }
    if (firebaseUser) {
      void signOut(auth).catch((err) => {
        console.error("Firebase signOut failed:", err);
      });
    }
  };

  const activeQuizQuestion =
    view === "quiz" && session ? session.questions[session.idx] : null;

  const activeScene: BackdropScene = (() => {
    if (view === "platform") return "platform";
    if (view === "dashboard") return "dashboard";
    if (view === "community") return "community";
    if (view === "dtm") return "dtm";
    if (view === "sertifikat") return "sertifikat";
    if (view === "profile") return "profile";
    if (view === "academy-docs") return "academy-docs";
    if (view === "audiobooks") return "audiobooks";
    if (view === "qurollar") return "qurollar";
    if (view === "tickets") return "tickets";
    if (view === "catalog") return "catalog";
    if (view === "result") {
      return session?.kind === "weapon-ticket" ? "quiz-weapons" : "result";
    }
    if (view === "quiz" && session) {
      if (session.kind === "weapon-ticket" || activeQuizQuestion?.cat === "weapons") {
        return "quiz-weapons";
      }
      if (session.kind === "sertifikat") {
        return "sertifikat";
      }
      if (
        session.kind === "dtm" ||
        session.kind === "daily" ||
        (activeQuizQuestion &&
          (activeQuizQuestion.cat === "math" ||
            activeQuizQuestion.cat === "physics" ||
            activeQuizQuestion.cat === "logic"))
      ) {
        return "quiz-intel";
      }
      return "quiz-arena";
    }
    return "home";
  })();

  const isAutoAdvancingNow = Boolean(
    pendingAutoAdvance &&
      session &&
      !session.paused &&
      session.mode === "instant" &&
      pendingAutoAdvance.sessionId === session.id &&
      pendingAutoAdvance.idx === session.idx
  );

  // Also keep startDtmBlock referenced if needed cleanly in future, currently DtmTreningView uses 12 faculties directly
  void startDtmBlock;

  const showRightClassesCalendar =
    (view === "platform" && Boolean(sessionUser)) ||
    view === "dashboard" ||
    view === "community" ||
    view === "home" ||
    view === "dtm" ||
    view === "sertifikat";

  const showGalacticPublicLanding = view === "platform" && !sessionUser;

  if (showGalacticPublicLanding) {
    return (
      <MotionConfig reducedMotion={!soundEnabled ? "always" : "user"}>
        <GalacticPublicHome
          totalQuestions={QUESTION_BANK.length}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onNavigate={navigateView}
          onOpenAuth={(tab) => setAuthModal({ open: true, tab })}
        />
        <OfflineIndicator />
        <AuthModal
          open={authModal.open}
          initialTab={authModal.tab}
          needsOwnerSetup={needsOwnerSetup}
          onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
          onRegister={registerAccount}
          onLogin={loginAccount}
          onBootstrapOwner={bootstrapOwner}
        />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion={!soundEnabled ? "always" : "user"}>
    <div className="relative min-h-screen flex flex-col">
      <DynamicBackdrop
        scene={activeScene}
        visitSeed={visitSeed}
        transitionTick={transitionTick}
        quietMode={!soundEnabled}
      />
      <div className="relative z-10 min-h-screen flex">
        <AppSidebar
          currentView={view}
          profileSubTab={profileSubTab}
          collapsed={sidebarCollapsed}
          mobileOpen={mobileMenuOpen}
          sessionUser={sessionUser}
          wrongIdsCount={wrongIds.length}
          savedIdsCount={savedIds.length}
          hasActiveSession={Boolean(session && !history.some((r) => r.id === session.id))}
          pinnedViews={pinnedViews}
          recentViews={recentViews}
          theme={theme}
          soundEnabled={soundEnabled}
          onToggleCollapse={toggleSidebarCollapse}
          onCloseMobile={() => setMobileMenuOpen(false)}
          onNavigate={navigateView}
          onResumeSession={() => session && navigateView("quiz")}
          onTogglePin={handleTogglePin}
          onStartMistakes={() => startMistakeDrill()}
          onStartSaved={startSavedDrill}
          onToggleTheme={handleToggleTheme}
          onToggleSound={() => setSoundEnabled((s) => !s)}
          onOpenAuth={(tab) => setAuthModal({ open: true, tab })}
          onLogout={() => void handleLogout()}
        />

        <div className="flex-1 min-w-0 flex flex-col min-h-screen">
          <Header
            currentView={view}
            sessionUser={sessionUser}
            theme={theme}
            dailyMissionDoneToday={dailyStreak.dailyMissionDoneToday}
            onToggleTheme={handleToggleTheme}
            onOpenMobileMenu={() => setMobileMenuOpen(true)}
            onNavigate={navigateView}
            onOpenAuth={(tab) => setAuthModal({ open: true, tab })}
            onLogout={() => void handleLogout()}
          />

          <main
            className={`flex-1 w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-9 ${
              view !== "quiz" ? "pb-24 lg:pb-9" : "pb-6 sm:pb-9"
            } ${showRightClassesCalendar ? "max-w-[1440px]" : "max-w-6xl"}`}
          >
          <div
            className={
              showRightClassesCalendar
                ? "flex flex-col xl:flex-row xl:items-start gap-6 xl:gap-7"
                : "w-full"
            }
          >
          <div className="flex-1 min-w-0">
          <motion.div
            key={view}
            initial={{ opacity: 0.92, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {view === "platform" && (
              <PlatformHomeView
                totalQuestions={QUESTION_BANK.length}
                sessionUser={sessionUser}
                theme={theme}
                accent={accent}
                soundEnabled={soundEnabled}
                onToggleSound={() => setSoundEnabled((s) => !s)}
                onToggleTheme={handleToggleTheme}
                onChangeAccent={(next) => setAccent(next)}
                history={history}
                dailyCompletedDates={dailyCompletedDates}
                completedLessonIds={completedLessonIds}
                dailyQuestions={dailyQuestions}
                dailyStreak={dailyStreak}
                onStartDailyMission={startDailyMission}
                onRerollDailyMission={() => setDailyReroll((r) => r + 1)}
                hasActiveSession={Boolean(session && !history.some((r) => r.id === session.id))}
                onResumeSession={() => session && navigateView("quiz")}
                onOpenDocLesson={openAcademyDocLesson}
                onNavigate={navigateView}
              />
            )}

            {view === "home" && (
              <HomeView
                totalQuestions={QUESTION_BANK.length}
                categoryCounts={CATEGORY_COUNTS}
                sessionUser={sessionUser}
                theme={theme}
                accent={accent}
                soundEnabled={soundEnabled}
                onToggleSound={() => setSoundEnabled((s) => !s)}
                onToggleTheme={handleToggleTheme}
                onChangeAccent={(next) => setAccent(next)}
                history={history}
                calendarStore={calendarStore}
                onChangeCalendarStore={setCalendarStore}
                completedLessonIds={completedLessonIds}
                wrongIdsCount={wrongIds.length}
                savedIdsCount={savedIds.length}
                hasActiveSession={Boolean(session && !history.some((r) => r.id === session.id))}
                onResumeSession={() => session && navigateView("quiz")}
                onStartTicket={startTicket}
                onStartQuickQuiz={startQuickQuiz}
                onStartCategory={startCategory}
                onStartMistakes={() => startMistakeDrill()}
                onStartSaved={startSavedDrill}
                onOpenDocLesson={openAcademyDocLesson}
                onNavigate={navigateView}
              />
            )}

            {view === "quiz" && session && (
              <QuizView
                session={session}
                soundEnabled={soundEnabled}
                savedIds={savedIds}
                autoAdvancing={isAutoAdvancingNow}
                autoAdvanceEnabled={autoAdvanceEnabled}
                onToggleAutoAdvance={() => {
                  setAutoAdvanceEnabled((prev) => !prev);
                  setPendingAutoAdvance(null);
                }}
                onToggleSound={() => setSoundEnabled((s) => !s)}
                onToggleSave={toggleSaveQuestion}
                onSelectOption={handleSelectOption}
                onToggleMode={(mode) => {
                  setPendingAutoAdvance(null);
                  setSession((prev) => (prev ? { ...prev, mode } : prev));
                }}
                onUseFiftyFifty={handleUseFiftyFifty}
                onToggleFlag={handleToggleFlag}
                onJump={handleJump}
                onJumpTo={(idx) => {
                  setPendingAutoAdvance(null);
                  setSession((prev) => (prev ? { ...prev, idx } : prev));
                }}
                onTogglePause={() => {
                  setPendingAutoAdvance(null);
                  setSession((prev) =>
                    prev ? { ...prev, paused: !prev.paused } : prev
                  );
                }}
                onFinish={finishQuiz}
                onExit={() =>
                  navigateView(
                    session.kind === "daily"
                      ? "platform"
                      : session.kind === "dtm"
                        ? "dtm"
                        : session.kind === "sertifikat"
                          ? "sertifikat"
                          : "home"
                  )
                }
              />
            )}

            <Suspense fallback={<PageRouteSkeleton />}>
              {view === "dtm" && (
                <DtmTreningView
                  history={history}
                  completedLessonIds={completedLessonIds}
                  onToggleLessonComplete={handleToggleLessonComplete}
                  onStartDtmFaculty={startDtmFaculty}
                  onStartDtmMandatory={startDtmMandatory}
                  onStartDtmSubject={startDtmSubject}
                  onNavigate={navigateView}
                />
              )}

              {view === "academy-docs" && (
                <AcademyDocsView
                  initialLessonId={focusedDocLessonId}
                  completedLessonIds={completedLessonIds}
                  onToggleLessonComplete={handleToggleLessonComplete}
                  onStartCategory={startCategory}
                  onStartWeaponModule={(ticketNum, modId) =>
                    startWeaponTicket(ticketNum, modId)
                  }
                  onNavigate={navigateView}
                />
              )}

              {view === "audiobooks" && (
                <AudiobooksView
                  onBack={() => navigateView("platform")}
                  quietMode={!soundEnabled}
                />
              )}

              {view === "sertifikat" && (
                <MilliySertifikatView
                  history={history}
                  onStartCertificateTest={startCertificateTest}
                  onNavigate={navigateView}
                />
              )}

              {view === "tickets" && (
                <TicketsView
                  history={history}
                  onStartTicket={startTicket}
                  onNavigate={navigateView}
                />
              )}

              {view === "qurollar" && (
                <QurollarView
                  history={history}
                  onStartWeaponTicket={startWeaponTicket}
                  onNavigate={navigateView}
                />
              )}

              {view === "result" && session && (
                <ResultView
                  session={session}
                  onRetrySame={() => {
                    if (session.kind === "ticket" && session.ticketNumber) {
                      startTicket(session.ticketNumber, session.mode);
                    } else if (
                      session.kind === "sertifikat" &&
                      session.sertifikatModuleId
                    ) {
                      startCertificateTest(session.sertifikatModuleId);
                    } else if (session.kind === "dtm" && session.facultyId) {
                      startDtmFaculty(session.facultyId, "dtm90");
                    } else {
                      setPendingAutoAdvance(null);
                      setSession(
                        createQuizSession({
                          kind: session.kind,
                          ticketNumber: session.ticketNumber,
                          sertifikatModuleId: session.sertifikatModuleId,
                          facultyId: session.facultyId,
                          title: session.title,
                          questions: session.questions,
                          mode: session.mode,
                          durationSeconds: session.durationSeconds,
                          shuffleOptionsSeed: Date.now(),
                        })
                      );
                      navigateView("quiz");
                    }
                  }}
                  onStartMistakesFromSession={(ids) => startMistakeDrill(ids)}
                  onNavigate={navigateView}
                />
              )}

              {view === "catalog" && (
                <CatalogView
                  savedIds={savedIds}
                  onToggleSave={toggleSaveQuestion}
                  onNavigate={navigateView}
                />
              )}

              {view === "dashboard" && (
                <PerformanceDashboardView
                  history={history}
                  currentUserName={sessionUser?.fullName}
                  isCloudSynced={Boolean(firebaseUser && firebaseUser.emailVerified)}
                  onNavigate={navigateView}
                />
              )}

              {view === "community" && (
                <CommunityView
                  sessionUser={sessionUser}
                  onNavigate={navigateView}
                  onOpenAuth={(tab) => setAuthModal({ open: true, tab })}
                />
              )}

              {view === "profile" && (
                <ProfileView
                  sessionUser={sessionUser}
                  initialSubTab={profileSubTab}
                  onSubTabChange={setProfileSubTab}
                  theme={theme}
                  accent={accent}
                  soundEnabled={soundEnabled}
                  onToggleSound={() => setSoundEnabled((s) => !s)}
                  onToggleTheme={handleToggleTheme}
                  onChangeAccent={(next) => setAccent(next)}
                  onOpenAuth={(tab) => setAuthModal({ open: true, tab })}
                  history={history}
                  wrongIdsCount={wrongIds.length}
                  completedLessonsCount={completedLessonIds.length}
                  onStartMistakes={() => startMistakeDrill()}
                  onClearHistory={() => {
                    setHistory([]);
                    setWrongIds([]);
                  }}
                  onNavigate={navigateView}
                />
              )}

              {view === "owner" && (
                <OwnerControlCenterView
                  initialSection={ownerSectionTarget}
                  onNavigate={navigateView}
                />
              )}
            </Suspense>
          </motion.div>
          </div>

          {showRightClassesCalendar && (
            <div className="w-full xl:w-[300px] shrink-0 xl:sticky xl:top-24">
              <UpcomingClassesCalendar
                onNavigate={navigateView}
                onManageClasses={() => {
                  setOwnerSectionTarget("classes_schedule");
                  navigateView("owner");
                }}
              />
            </div>
          )}
          </div>
            </main>

            <footer className="border-t border-[var(--royal-border)] bg-[var(--royal-surface)]/75 backdrop-blur-md py-6 px-4 sm:px-6 lg:px-8 text-xs text-[var(--royal-muted)] no-print">
              <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1">
                  <span>{effectiveConfig.content.footerSummary}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {QUESTION_BANK.length + 1800 + 6000 + 12500} ta umumiy savollar fondi
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[var(--royal-gold)]">
                    {effectiveConfig.content.footerCreator}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <ThemeCustomizer
                    theme={theme}
                    accent={accent}
                    onToggleTheme={handleToggleTheme}
                    onChangeAccent={(next) => setAccent(next)}
                  />
                </div>
              </div>
            </footer>
        </div>
        {view !== "quiz" && (
          <MobileIosTabBar currentView={view} onNavigate={navigateView} />
        )}
        <OfflineIndicator />

        <AuthModal
          open={authModal.open}
          initialTab={authModal.tab}
          needsOwnerSetup={needsOwnerSetup}
          onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
          onRegister={registerAccount}
          onLogin={loginAccount}
          onBootstrapOwner={bootstrapOwner}
        />
      </div>
    </div>
    </MotionConfig>
  );
}
