import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import { motion } from "motion/react";
import {
  Activity,
  ArrowLeft,
  AtSign,
  Award,
  Calendar,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  Crown,
  Download,
  Edit3,
  Eye,
  KeyRound,
  Layers,
  Lock,
  Mail,
  RotateCcw,
  Save,
  Settings,
  ShieldCheck,
  Sliders,
  Target,
  Trash2,
  Trophy,
  User,
  UserPlus,
  Volume2,
  VolumeX,
} from "lucide-react";
import { FileUploadControl } from "./ui/FileUploadControl";
import { FloatingInput } from "./ui/FloatingInput";
import { FloatingSelect, type SelectOption } from "./ui/FloatingSelect";
import { FloatingTextarea } from "./ui/FloatingTextarea";
import { SwitchControl } from "./ui/SwitchControl";
import { usePlatformConfig } from "../contexts/PlatformConfigContext";
import { DTM_FACULTY_TRACKS } from "../data/dtmFaculties";
import type { ProfileSubTab, SessionUserDto } from "../types/platform";
import type {
  AppView,
  AttemptRecord,
  NeonAccent,
  ThemeMode,
} from "../types/quiz";
import { computeProfileSubjectRadials } from "../utils/analyticsEngine";
import { computeCadetProfile } from "../utils/gamificationEngine";
import {
  buildAnalyticsDashboardHtml,
  triggerHtmlDownload,
} from "../utils/htmlReportExporter";
import { hasAdminPermission } from "../utils/platformConfig";
import { computeOverallAnalytics, formatDuration } from "../utils/quizEngine";
import { AnimatedCounter } from "./AnimatedCounter";
import { RadialProgressCard } from "./RadialProgressCard";
import { SectionHero } from "./SectionHero";
import { ThemeCustomizer } from "./ThemeCustomizer";

interface ProfileViewProps {
  sessionUser: SessionUserDto | null;
  initialSubTab?: ProfileSubTab;
  onSubTabChange?: (tab: ProfileSubTab) => void;
  theme: ThemeMode;
  accent: NeonAccent;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onToggleTheme: () => void;
  onChangeAccent: (accent: NeonAccent) => void;
  onOpenAuth: (tab: "login" | "register" | "owner-setup") => void;
  history: AttemptRecord[];
  wrongIdsCount: number;
  completedLessonsCount: number;
  onStartMistakes: () => void;
  onClearHistory: () => void;
  onNavigate: (view: AppView, subTab?: ProfileSubTab) => void;
}

const SUB_TABS: ReadonlyArray<{ id: ProfileSubTab; label: string; icon: typeof User }> = [
  { id: "overview", label: "Profilim", icon: User },
  { id: "edit", label: "Profilni tahrirlash", icon: Edit3 },
  { id: "account", label: "Akkaunt sozlamalari", icon: Settings },
  { id: "security", label: "Xavfsizlik", icon: ShieldCheck },
];

export function ProfileView({
  sessionUser,
  initialSubTab = "overview",
  onSubTabChange,
  theme,
  accent,
  soundEnabled,
  onToggleSound,
  onToggleTheme,
  onChangeAccent,
  onOpenAuth,
  history,
  wrongIdsCount,
  completedLessonsCount,
  onStartMistakes,
  onClearHistory,
  onNavigate,
}: ProfileViewProps) {
  const {
    effectiveConfig,
    mediaAssets,
    updateOwnProfile,
    changeOwnPassword,
    uploadMediaFile,
  } = usePlatformConfig();

  const [subTab, setSubTab] = useState<ProfileSubTab>(initialSubTab);
  const [confirmClear, setConfirmClear] = useState(false);

  // Edit profile form state
  const [firstName, setFirstName] = useState(sessionUser?.firstName ?? "");
  const [lastName, setLastName] = useState(sessionUser?.lastName ?? "");
  const [fullName, setFullName] = useState(sessionUser?.fullName ?? "");
  const [nickname, setNickname] = useState(sessionUser?.nickname ?? "");
  const [username, setUsername] = useState(sessionUser?.username ?? "");
  const [email, setEmail] = useState(sessionUser?.email ?? "");
  const [targetTrack, setTargetTrack] = useState(
    !sessionUser?.targetTrack || sessionUser.targetTrack === "Harbiy Akademiya"
      ? "Akademik Modullar"
      : sessionUser.targetTrack
  );
  const [bio, setBio] = useState(sessionUser?.bio ?? "");
  const [avatarUrl, setAvatarUrl] = useState(sessionUser?.avatarUrl ?? "");
  const [avatarCrop, setAvatarCrop] = useState(
    sessionUser?.avatarCrop ?? { zoom: 1, offsetX: 0, offsetY: 0 }
  );
  const [bannerUrl, setBannerUrl] = useState(sessionUser?.bannerUrl ?? "");
  const [dirty, setDirty] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [profileFeedback, setProfileFeedback] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  // Account & privacy preferences
  const [privacyLeaderboard, setPrivacyLeaderboard] = useState(
    sessionUser?.privacy?.showOnLeaderboard ?? true
  );
  const [privacyTrack, setPrivacyTrack] = useState(
    sessionUser?.privacy?.showTargetTrack ?? true
  );
  const [privacyStreak, setPrivacyStreak] = useState(
    sessionUser?.privacy?.showStreakBadge ?? true
  );
  const [savingPrefs, setSavingPrefs] = useState(false);
  const [prefsMsg, setPrefsMsg] = useState<string | null>(null);

  // Security password form
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmTouched, setConfirmTouched] = useState(false);
  const [savingPass, setSavingPass] = useState(false);
  const [passFeedback, setPassFeedback] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  const trackOptions: readonly SelectOption[] = useMemo(
    () => [
      { value: "Akademik Modullar", label: "Akademik Modullar" },
      ...DTM_FACULTY_TRACKS.map((f) => ({
        value: f.title,
        label: `DTM: ${f.title}`,
      })),
      { value: "Milliy Sertifikat", label: "Milliy Sertifikat" },
    ],
    []
  );

  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  useEffect(() => {
    if (sessionUser) {
      setFirstName(sessionUser.firstName);
      setLastName(sessionUser.lastName);
      setFullName(sessionUser.fullName);
      setNickname(sessionUser.nickname);
      setUsername(sessionUser.username);
      setEmail(sessionUser.email);
      setTargetTrack(
        !sessionUser.targetTrack || sessionUser.targetTrack === "Harbiy Akademiya"
          ? "Akademik Modullar"
          : sessionUser.targetTrack
      );
      setBio(sessionUser.bio);
      setAvatarUrl(sessionUser.avatarUrl);
      setAvatarCrop(sessionUser.avatarCrop ?? { zoom: 1, offsetX: 0, offsetY: 0 });
      setBannerUrl(sessionUser.bannerUrl);
      setPrivacyLeaderboard(sessionUser.privacy?.showOnLeaderboard ?? true);
      setPrivacyTrack(sessionUser.privacy?.showTargetTrack ?? true);
      setPrivacyStreak(sessionUser.privacy?.showStreakBadge ?? true);
      setDirty(false);
    }
  }, [sessionUser]);

  const selectTab = (next: ProfileSubTab) => {
    setSubTab(next);
    onSubTabChange?.(next);
  };

  const analytics = computeOverallAnalytics(history);
  const profile = computeCadetProfile(history);
  const subjectRadials = useMemo(
    () => computeProfileSubjectRadials(history),
    [history]
  );

  const initials = (
    (subTab === "edit" ? fullName : sessionUser?.fullName) ||
    sessionUser?.username ||
    "F"
  )
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  const handleExportHtml = () => {
    const html = buildAnalyticsDashboardHtml(history, wrongIdsCount);
    const stamp = new Date().toISOString().slice(0, 10);
    triggerHtmlDownload(`shaxsiy-profil-tahlil-${stamp}.html`, html);
  };

  const processAvatarFile = async (file: File) => {
    if (!sessionUser) {
      onOpenAuth("login");
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      setProfileFeedback({
        type: "err",
        text: "Rasm hajmi 3 MB dan oshmasligi kerak.",
      });
      return;
    }
    setUploadingAvatar(true);
    setProfileFeedback(null);
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      if (!dataUrl) {
        setUploadingAvatar(false);
        return;
      }
      const res = await uploadMediaFile({
        dataBase64: dataUrl,
        title: `${sessionUser.username} avatari`,
        alt: `${sessionUser.fullName} avatari`,
        category: "avatar",
      });
      setUploadingAvatar(false);
      if (!res.ok || !res.asset) {
        setProfileFeedback({
          type: "err",
          text: res.error ?? "Avatarni yuklashda xatolik.",
        });
        return;
      }
      setAvatarUrl(res.asset.url);
      setDirty(true);
      setProfileFeedback({
        type: "ok",
        text: "Yangi avatar yuklandi! Endi «Saqlash» tugmasini bosing.",
      });
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    if (!sessionUser) {
      onOpenAuth("register");
      return;
    }
    setSavingProfile(true);
    setProfileFeedback(null);
    const combinedName =
      fullName.trim() || `${firstName.trim()} ${lastName.trim()}`.trim();
    const res = await updateOwnProfile({
      firstName,
      lastName,
      fullName: combinedName,
      nickname,
      username,
      email,
      targetTrack,
      bio,
      avatarUrl,
      avatarCrop,
      bannerUrl,
    });
    setSavingProfile(false);
    if (!res.ok) {
      setProfileFeedback({
        type: "err",
        text: res.error ?? "Profilni saqlashda xatolik yuz berdi.",
      });
      return;
    }
    setDirty(false);
    setProfileFeedback({
      type: "ok",
      text: "Profil ma’lumotlari va avatar muvaffaqiyatli saqlandi!",
    });
  };

  const handleResetProfileDraft = () => {
    if (!sessionUser) return;
    setFirstName(sessionUser.firstName);
    setLastName(sessionUser.lastName);
    setFullName(sessionUser.fullName);
    setNickname(sessionUser.nickname);
    setUsername(sessionUser.username);
    setEmail(sessionUser.email);
    setTargetTrack(
      !sessionUser.targetTrack || sessionUser.targetTrack === "Harbiy Akademiya"
        ? "Akademik Modullar"
        : sessionUser.targetTrack
    );
    setBio(sessionUser.bio);
    setAvatarUrl(sessionUser.avatarUrl);
    setAvatarCrop(sessionUser.avatarCrop ?? { zoom: 1, offsetX: 0, offsetY: 0 });
    setBannerUrl(sessionUser.bannerUrl);
    setDirty(false);
    setProfileFeedback(null);
  };

  const handleSaveAccountPrefs = async () => {
    if (!sessionUser) {
      onOpenAuth("login");
      return;
    }
    setSavingPrefs(true);
    setPrefsMsg(null);
    const res = await updateOwnProfile({
      preferredTheme: theme,
      preferredAccent: accent,
      privacy: {
        showOnLeaderboard: privacyLeaderboard,
        showTargetTrack: privacyTrack,
        showStreakBadge: privacyStreak,
      },
    });
    setSavingPrefs(false);
    if (res.ok) {
      setPrefsMsg("Akkaunt va maxfiylik sozlamalari saqlandi!");
      window.setTimeout(() => setPrefsMsg(null), 2600);
    }
  };

  const handlePasswordChange = async (e: FormEvent) => {
    e.preventDefault();
    setPassFeedback(null);
    if (newPassword !== confirmPassword) {
      setPassFeedback({
        type: "err",
        text: "Yangi parol va tasdiqlash paroli bir xil emas.",
      });
      return;
    }
    setSavingPass(true);
    const res = await changeOwnPassword(currentPassword, newPassword);
    setSavingPass(false);
    if (!res.ok) {
      setPassFeedback({
        type: "err",
        text: res.error ?? "Parolni yangilashda xatolik yuz berdi.",
      });
      return;
    }
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setPassFeedback({
      type: "ok",
      text: "Parolingiz muvaffaqiyatli yangilandi!",
    });
  };

  const heroCfg = effectiveConfig.heroes.profile;
  const displayAvatar = subTab === "edit" ? avatarUrl : sessionUser?.avatarUrl ?? "";
  const displayBanner = subTab === "edit" ? bannerUrl : sessionUser?.bannerUrl ?? "";
  const displayCrop =
    subTab === "edit"
      ? avatarCrop
      : sessionUser?.avatarCrop ?? { zoom: 1, offsetX: 0, offsetY: 0 };

  return (
    <div className="space-y-8">
      {/* Bespoke Profile Hero */}
      {heroCfg.visible && (
        <SectionHero
          compact
          tiltEnabled={effectiveConfig.design.enableTilt3D}
          titlebarLabel="O‘quv platformasi · Shaxsiy Kabinet"
          titlebarCounter={sessionUser ? `@${sessionUser.username} · ${sessionUser.role}` : "Mehmon"}
          titlebarIcon={User}
          badge={heroCfg.badge}
          title={heroCfg.title}
          description={heroCfg.description}
          stats={[
            { label: "Topshirilgan testlar", value: `${analytics.totalAttempts}`, accent: "ink" },
            { label: "O‘rtacha aniqlik", value: `${analytics.averagePercentage}%`, accent: "neon" },
            { label: "Xatolar fondi", value: `${wrongIdsCount}`, accent: "gold" },
          ]}
          primaryAction={
            wrongIdsCount > 0
              ? {
                  label: `Xatolar ustida (${Math.min(40, wrongIdsCount)})`,
                  icon: Target,
                  onClick: onStartMistakes,
                }
              : {
                  label: heroCfg.primaryCtaLabel,
                  icon: Edit3,
                  onClick: () => selectTab("edit"),
                }
          }
          secondaryActions={
            <div className="flex flex-wrap items-center gap-2">
              {effectiveConfig.features.htmlExportEnabled && (
                <button
                  type="button"
                  onClick={handleExportHtml}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl royal-btn-outline text-xs font-bold text-[var(--royal-ink)] cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[var(--royal-gold)]" aria-hidden="true" />
                  <span>Natijalar HTML</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onNavigate("platform")}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl royal-btn-tactile text-xs font-semibold text-[var(--royal-ink)] cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Platforma</span>
              </button>
            </div>
          }
          imageUrl={heroCfg.imageUrl}
          imageAlt={heroCfg.imageAlt}
          imageTitle={heroCfg.imageTitle}
          imageSubtitle={heroCfg.imageSubtitle}
          focalX={heroCfg.focalX}
          focalY={heroCfg.focalY}
          imageScale={heroCfg.imageScale}
          overlayOpacity={heroCfg.overlayOpacity}
        />
      )}

      {/* Sub-navigation iOS Segmented Controls */}
      <div
        role="tablist"
        aria-label="Profil bo‘limlari"
        className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface)]/90 backdrop-blur-md"
      >
        {SUB_TABS.map((t) => {
          const Icon = t.icon;
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => selectTab(t.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-all ${
                active
                  ? "royal-btn-primary !min-h-0"
                  : "text-[var(--royal-muted)] hover:text-[var(--royal-ink)] hover:bg-[var(--royal-surface-2)]"
              }`}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span>{t.label}</span>
              {t.id === "edit" && dirty && (
                <span className="w-2 h-2 rounded-full bg-[var(--royal-gold)]" title="Saqlanmagan o‘zgarish" />
              )}
            </button>
          );
        })}

        {hasAdminPermission(sessionUser) && (
          <button
            type="button"
            onClick={() => onNavigate("owner")}
            className="ml-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl royal-btn-dashboard !min-h-0 text-xs font-bold cursor-pointer"
          >
            <Sliders className="w-4 h-4 text-[var(--royal-gold)]" aria-hidden="true" />
            <span>Boshqaruv paneli</span>
          </button>
        )}
      </div>

      {/* Interactive Identity Card Preview */}
      <section className="airly-glass rounded-[26px] overflow-hidden">
        {/* Banner Cover */}
        <div className="relative h-32 sm:h-40 bg-gradient-to-br from-sky-100 via-blue-100 to-indigo-100 dark:from-[#0f172a] dark:via-[#162036] dark:to-[#0d1424] overflow-hidden border-b border-[var(--royal-border)]">
          <img
            src={
              displayBanner ||
              "/src/assets/images/airly_platform_sunlit_hero_1795853631725.jpg"
            }
            alt="Profil muqovasi"
            className="w-full h-full object-cover object-[50%_28%] opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--royal-surface)] via-[var(--royal-surface)]/30 to-transparent" />
          {sessionUser && (
            <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface)]/85 backdrop-blur-md text-[11px] font-mono-num font-bold text-[var(--royal-gold)]">
              {sessionUser.role === "OWNER" && <Crown className="w-3.5 h-3.5" aria-hidden="true" />}
              <span>{sessionUser.role}</span>
            </div>
          )}
        </div>

        <div className="px-6 sm:px-8 pb-7 -mt-10 relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="flex flex-col sm:flex-row sm:items-end gap-5">
            {/* Circular Avatar with Crop */}
            <div className="relative w-24 h-24 rounded-full border-4 border-[var(--royal-surface)] bg-[var(--royal-surface-2)] overflow-hidden flex items-center justify-center shadow-[0_0_32px_-6px_var(--royal-neon-glow)] shrink-0">
              {displayAvatar ? (
                <img
                  src={displayAvatar}
                  alt={sessionUser?.fullName || "Avatar"}
                  style={{
                    transform: `scale(${displayCrop.zoom}) translate(${displayCrop.offsetX * 0.4}%, ${
                      displayCrop.offsetY * 0.4
                    }%)`,
                  }}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="font-display text-3xl font-bold text-[var(--royal-ink)]">
                  {initials}
                </span>
              )}
              {sessionUser && (
                <button
                  type="button"
                  onClick={() => selectTab("edit")}
                  aria-label="Avatarni o‘zgartirish"
                  className="absolute bottom-1 right-1 w-7 h-7 rounded-full royal-btn-icon !bg-[var(--royal-surface)] border border-[var(--royal-border)] text-[var(--royal-gold)] cursor-pointer"
                >
                  <Camera className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--royal-ink)]">
                  {subTab === "edit" ? fullName || "Ism kiritilmagan" : sessionUser?.fullName || "Mehmon foydalanuvchi"}
                </h2>
                {sessionUser && (
                  <span className="font-mono-num text-xs font-bold text-[var(--royal-neon-accent)]">
                    @{subTab === "edit" ? username : sessionUser.username}
                  </span>
                )}
                {nickname && (
                  <span className="text-xs font-semibold text-[var(--royal-gold)]">
                    ({nickname})
                  </span>
                )}
              </div>

              {(subTab === "edit" ? bio : sessionUser?.bio) && (
                <p className="text-xs sm:text-sm text-[var(--royal-muted)] max-w-2xl">
                  {subTab === "edit" ? bio : sessionUser?.bio}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--royal-muted)] font-mono-num">
                {sessionUser?.registeredAt && (
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[var(--royal-gold)]" aria-hidden="true" />
                    <span>A’zo: {new Date(sessionUser.registeredAt).toLocaleDateString("uz-UZ")}</span>
                  </span>
                )}
                {(subTab === "edit" ? targetTrack : sessionUser?.targetTrack) && (
                  <span className="text-[var(--royal-gold)] font-semibold">
                    Yo‘nalish: {subTab === "edit" ? targetTrack : sessionUser?.targetTrack}
                  </span>
                )}
                <span>O‘zlashtirilgan darslar: {completedLessonsCount}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {!sessionUser ? (
              <button
                type="button"
                onClick={() => onOpenAuth("register")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl royal-btn-primary text-xs sm:text-sm font-bold cursor-pointer"
              >
                <UserPlus className="w-4 h-4" aria-hidden="true" />
                <span>Ro‘yxatdan o‘tish / Kirish</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => selectTab(subTab === "edit" ? "overview" : "edit")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl royal-btn-primary text-xs sm:text-sm font-bold cursor-pointer"
              >
                {subTab === "edit" ? (
                  <>
                    <Eye className="w-4 h-4" aria-hidden="true" />
                    <span>Kabinetga qaytish</span>
                  </>
                ) : (
                  <>
                    <Edit3 className="w-4 h-4" aria-hidden="true" />
                    <span>Profilni tahrirlash</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* SUB-TAB: EDIT PROFILE */}
      {subTab === "edit" && (
        <section className="royal-card rounded-3xl p-6 sm:p-8 space-y-6">
          {!sessionUser ? (
            <div className="text-center py-8 space-y-4">
              <p className="text-sm text-[var(--royal-muted)]">
                Profilni tahrirlash, rasm yuklash va sozlamalarni saqlash uchun hisobingizga kiring.
              </p>
              <button
                type="button"
                onClick={() => onOpenAuth("login")}
                className="px-6 py-3 rounded-2xl royal-btn-primary text-sm font-bold cursor-pointer"
              >
                Tizimga kirish / Ro‘yxatdan o‘tish
              </button>
            </div>
          ) : (
            <form onSubmit={handleSaveProfile} className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--royal-border)] pb-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-[var(--royal-ink)]">
                    Shaxsiy ma’lumotlar, Avatar va Muqova muharriri
                  </h2>
                  <p className="text-xs text-[var(--royal-muted)] mt-0.5">
                    Yuqoridagi kartochkada jonli ko‘rinishni real vaqtda kuzatib boring.
                  </p>
                </div>
                {dirty && (
                  <span className="px-3 py-1 rounded-xl border border-[var(--royal-gold-line)]/60 bg-[var(--royal-gold-line)]/15 text-[11px] font-bold text-[var(--royal-gold)]">
                    Saqlanmagan o‘zgarishlar bor
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <FloatingInput
                  id="prof-first"
                  label="Ism"
                  value={firstName}
                  onChange={(e) => {
                    setFirstName(e.target.value);
                    setDirty(true);
                  }}
                />

                <FloatingInput
                  id="prof-last"
                  label="Familiya"
                  value={lastName}
                  onChange={(e) => {
                    setLastName(e.target.value);
                    setDirty(true);
                  }}
                />

                <FloatingInput
                  id="prof-fullname"
                  label="To‘liq ko‘rinadigan ism"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    setDirty(true);
                  }}
                />

                <FloatingInput
                  id="prof-nick"
                  label="Taxallus (Nickname)"
                  helperText="Masalan: Akademik_01"
                  value={nickname}
                  onChange={(e) => {
                    setNickname(e.target.value);
                    setDirty(true);
                  }}
                />

                <FloatingInput
                  id="prof-username"
                  label="Foydalanuvchi nomi (@username)"
                  required
                  disabled={sessionUser.role === "OWNER" && sessionUser.username === "alpha"}
                  leadingIcon={<AtSign className="w-4 h-4" />}
                  className="font-mono-num"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setDirty(true);
                  }}
                />

                <FloatingInput
                  id="prof-email"
                  type="email"
                  label="Elektron pochta"
                  leadingIcon={<Mail className="w-4 h-4" />}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setDirty(true);
                  }}
                />

                <FloatingSelect
                  label="Maqsadli yo‘nalish / Fakultet"
                  value={targetTrack}
                  options={trackOptions}
                  searchable
                  containerClassName="sm:col-span-2 lg:col-span-1"
                  onChange={(val) => {
                    setTargetTrack(val);
                    setDirty(true);
                  }}
                />

                <FloatingTextarea
                  id="prof-bio"
                  label="Biografiya va o‘quv maqsadi"
                  rows={2}
                  maxLength={400}
                  showCharCount
                  value={bio}
                  containerClassName="sm:col-span-2"
                  onChange={(e) => {
                    setBio(e.target.value);
                    setDirty(true);
                  }}
                />
              </div>

              {/* Avatar Upload + Live Cropper + Gallery */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-2 border-t border-[var(--royal-border)]">
                <div className="rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/75 p-4 space-y-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--royal-gold)]">
                    Avatar yuklash va kadrlash (Crop)
                  </div>

                  <FileUploadControl
                    label="Yangi avatar rasmi"
                    previewUrl={avatarUrl}
                    previewAlt={fullName || "Avatar"}
                    uploading={uploadingAvatar}
                    onSelectFile={processAvatarFile}
                    onRemove={() => {
                      setAvatarUrl("");
                      setDirty(true);
                    }}
                  />

                  <div className="grid grid-cols-3 gap-3 text-xs">
                    <div>
                      <span className="text-[var(--royal-muted)] block mb-1">
                        Masshtab ({avatarCrop.zoom.toFixed(1)}x)
                      </span>
                      <input
                        type="range"
                        min={1}
                        max={2.4}
                        step={0.1}
                        value={avatarCrop.zoom}
                        onChange={(e) => {
                          setAvatarCrop((c) => ({ ...c, zoom: Number(e.target.value) }));
                          setDirty(true);
                        }}
                        className="w-full accent-[var(--btn-grad-from)]"
                      />
                    </div>
                    <div>
                      <span className="text-[var(--royal-muted)] block mb-1">
                        Gorizontal ({avatarCrop.offsetX}%)
                      </span>
                      <input
                        type="range"
                        min={-50}
                        max={50}
                        value={avatarCrop.offsetX}
                        onChange={(e) => {
                          setAvatarCrop((c) => ({ ...c, offsetX: Number(e.target.value) }));
                          setDirty(true);
                        }}
                        className="w-full accent-[var(--btn-grad-from)]"
                      />
                    </div>
                    <div>
                      <span className="text-[var(--royal-muted)] block mb-1">
                        Vertikal ({avatarCrop.offsetY}%)
                      </span>
                      <input
                        type="range"
                        min={-50}
                        max={50}
                        value={avatarCrop.offsetY}
                        onChange={(e) => {
                          setAvatarCrop((c) => ({ ...c, offsetY: Number(e.target.value) }));
                          setDirty(true);
                        }}
                        className="w-full accent-[var(--btn-grad-from)]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[11px] font-semibold text-[var(--royal-muted)]">
                      Yoki tayyor galereyadan avatar tanlang:
                    </span>
                    <div className="grid grid-cols-6 gap-2">
                      {mediaAssets.slice(0, 6).map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => {
                            setAvatarUrl(m.url);
                            setDirty(true);
                          }}
                          className={`aspect-square rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                            avatarUrl === m.url
                              ? "border-[var(--royal-gold-line)] scale-105"
                              : "border-transparent opacity-75 hover:opacity-100"
                          }`}
                        >
                          <img src={m.url} alt={m.title} className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Banner Picker */}
                <div className="rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/75 p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--royal-gold)]">
                      Profil muqova foni (Banner)
                    </span>
                    {bannerUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          setBannerUrl("");
                          setDirty(true);
                        }}
                        className="text-[11px] font-semibold text-[var(--royal-muted)] hover:text-[var(--royal-ink)] cursor-pointer"
                      >
                        Tozalash
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {mediaAssets
                      .filter((m) => m.category === "hero" || m.category === "galaxy")
                      .slice(0, 6)
                      .map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => {
                            setBannerUrl(m.url);
                            setDirty(true);
                          }}
                          className={`relative h-14 rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                            bannerUrl === m.url
                              ? "border-[var(--btn-grad-from)] scale-[1.03]"
                              : "border-transparent opacity-80 hover:opacity-100"
                          }`}
                        >
                          <img src={m.url} alt={m.title} className="w-full h-full object-cover" />
                        </button>
                      ))}
                  </div>
                </div>
              </div>

              {profileFeedback && (
                <div
                  role="alert"
                  className={`rounded-xl px-4 py-2.5 text-xs font-bold border ${
                    profileFeedback.type === "ok"
                      ? "border-[var(--royal-ok)] bg-[var(--royal-ok-bg)] text-[var(--royal-ok)]"
                      : "border-[var(--royal-bad)] bg-[var(--royal-bad-bg)] text-[var(--royal-bad)]"
                  }`}
                >
                  {profileFeedback.text}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleResetProfileDraft}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl royal-btn-tactile text-xs font-bold text-[var(--royal-muted)] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Bekor qilish</span>
                </button>
                <button
                  type="submit"
                  disabled={savingProfile}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl royal-btn-primary text-xs sm:text-sm font-bold cursor-pointer disabled:opacity-60"
                >
                  <Save className="w-4 h-4" aria-hidden="true" />
                  <span>{savingProfile ? "Saqlanmoqda..." : "O‘zgarishlarni saqlash"}</span>
                </button>
              </div>
            </form>
          )}
        </section>
      )}

      {/* SUB-TAB: ACCOUNT SETTINGS */}
      {subTab === "account" && (
        <section className="royal-card rounded-3xl p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="font-display text-xl font-bold text-[var(--royal-ink)]">
              Akkaunt interfeysi va maxfiylik sozlamalari
            </h2>
            <p className="text-xs text-[var(--royal-muted)] mt-1">
              Mavzu, RGB aksent rangi, tovush effektlari va reytingdagi ko‘rinish parametrlari.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/75 p-5 space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--royal-gold)]">
                Interfeys va Tovush
              </div>
              <ThemeCustomizer
                theme={theme}
                accent={accent}
                onToggleTheme={onToggleTheme}
                onChangeAccent={onChangeAccent}
              />
              <button
                type="button"
                onClick={onToggleSound}
                aria-pressed={soundEnabled}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl royal-btn-tactile text-xs font-bold text-[var(--royal-ink)] cursor-pointer"
              >
                {soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-[var(--royal-gold)]" aria-hidden="true" />
                ) : (
                  <VolumeX className="w-4 h-4 text-[var(--royal-muted)]" aria-hidden="true" />
                )}
                <span>{soundEnabled ? "Interaktiv tovushlar faol" : "Sokin rejim (tovushsiz)"}</span>
              </button>
            </div>

            <div className="rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/75 p-5 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--royal-gold)]">
                Maxfiylik sozlamalari
              </div>
              <div className="space-y-2.5">
                <SwitchControl
                  label="O‘quvchilar reytingida (Leaderboard) ko‘rinish"
                  checked={privacyLeaderboard}
                  onChange={setPrivacyLeaderboard}
                />
                <SwitchControl
                  label="Maqsadli yo‘nalishni profil kartasida ko‘rsatish"
                  checked={privacyTrack}
                  onChange={setPrivacyTrack}
                />
                <SwitchControl
                  label="Kunlik streak va XP darajasini ko‘rsatish"
                  checked={privacyStreak}
                  onChange={setPrivacyStreak}
                />
              </div>
              {sessionUser && (
                <div className="pt-2">
                  <button
                    type="button"
                    disabled={savingPrefs}
                    onClick={handleSaveAccountPrefs}
                    className="px-5 py-2.5 rounded-xl royal-btn-primary text-xs font-bold cursor-pointer disabled:opacity-60"
                  >
                    {savingPrefs ? "Saqlanmoqda..." : "Sozlamalarni saqlash"}
                  </button>
                </div>
              )}
              {prefsMsg && (
                <p className="text-xs font-bold text-[var(--royal-ok)]">{prefsMsg}</p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* SUB-TAB: SECURITY */}
      {subTab === "security" && (
        <section className="royal-card rounded-3xl p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="font-display text-xl font-bold text-[var(--royal-ink)] flex items-center gap-2">
              <Lock className="w-5 h-5 text-[var(--royal-ok)]" aria-hidden="true" />
              <span>Hisob xavfsizligi va Parolni boshqarish</span>
            </h2>
            <p className="text-xs text-[var(--royal-muted)] mt-1">
              Parollar serverda scrypt kriptografik xesh va tasodifiy salt bilan himoyalangan.
            </p>
          </div>

          {!sessionUser ? (
            <button
              type="button"
              onClick={() => onOpenAuth("login")}
              className="px-5 py-2.5 rounded-xl royal-btn-primary text-xs font-bold cursor-pointer"
            >
              Hisobga kirish
            </button>
          ) : (
            <form onSubmit={handlePasswordChange} className="max-w-lg space-y-4">
              <FloatingInput
                id="sec-curr-pass"
                type="password"
                label="Joriy parol"
                required
                leadingIcon={<KeyRound className="w-4 h-4" />}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FloatingInput
                  id="sec-new-pass"
                  type="password"
                  label="Yangi parol (kamida 6 belgi)"
                  required
                  minLength={6}
                  showPasswordStrength
                  leadingIcon={<Lock className="w-4 h-4" />}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
                <FloatingInput
                  id="sec-conf-pass"
                  type="password"
                  label="Yangi parolni tasdiqlang"
                  required
                  minLength={6}
                  leadingIcon={<Lock className="w-4 h-4" />}
                  value={confirmPassword}
                  onBlur={() => setConfirmTouched(true)}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  errorMessage={
                    confirmTouched && confirmPassword && confirmPassword !== newPassword
                      ? "Parollar mos kelmayapti"
                      : undefined
                  }
                  successMessage={
                    confirmPassword && confirmPassword === newPassword && newPassword.length >= 6
                      ? "Parollar mos"
                      : undefined
                  }
                />
              </div>

              {passFeedback && (
                <div
                  role="alert"
                  className={`rounded-xl px-4 py-2.5 text-xs font-bold border ${
                    passFeedback.type === "ok"
                      ? "border-[var(--royal-ok)] bg-[var(--royal-ok-bg)] text-[var(--royal-ok)]"
                      : "border-[var(--royal-bad)] bg-[var(--royal-bad-bg)] text-[var(--royal-bad)]"
                  }`}
                >
                  {passFeedback.text}
                </div>
              )}

              <button
                type="submit"
                disabled={savingPass}
                className="px-6 py-2.5 rounded-xl royal-btn-primary text-xs sm:text-sm font-bold cursor-pointer disabled:opacity-60"
              >
                {savingPass ? "Yangilanmoqda..." : "Parolni yangilash"}
              </button>
            </form>
          )}
        </section>
      )}

      {/* OVERVIEW: Rank, KPI Strip, Radial Progress & History */}
      {subTab === "overview" && (
        <>
          <section className="space-y-4">
            <div className="royal-card rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl border border-[var(--royal-gold-line)]/60 bg-[var(--royal-surface-2)] flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5 text-[var(--royal-gold)]" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--royal-gold)]">
                    Daraja · {profile.rank.badgeCode} ·{" "}
                    <span className="font-mono-num text-[var(--royal-neon-accent)]">
                      <AnimatedCounter value={profile.xp} suffix=" XP" />
                    </span>
                  </div>
                  <div className="font-display text-xl font-bold text-[var(--royal-ink)] mt-0.5">
                    {profile.rank.title}
                  </div>
                </div>
              </div>

              <div className="flex-1 max-w-sm space-y-1.5">
                <div className="flex items-center justify-between text-xs text-[var(--royal-muted)] font-mono-num">
                  <span>
                    {profile.nextRank
                      ? `Keyingi: ${profile.nextRank.title}`
                      : "Maksimal daraja"}
                  </span>
                  <span className="font-bold text-[var(--royal-ink)]">
                    {profile.progressToNextPct}%
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-[var(--royal-surface-2)] border border-[var(--royal-border)] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.max(4, profile.progressToNextPct)}%` }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-[var(--royal-gold-line)] to-[var(--royal-neon-accent)]"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="royal-card rounded-2xl p-5">
                <div className="flex items-center justify-between text-xs font-semibold text-[var(--royal-muted)]">
                  <span>Topshirilgan testlar</span>
                  <Layers className="w-4 h-4 text-[var(--royal-neon-accent)]" aria-hidden="true" />
                </div>
                <div className="font-mono-num text-3xl font-bold text-[var(--royal-ink)] mt-2">
                  <AnimatedCounter value={analytics.totalAttempts} />
                </div>
              </div>
              <div className="royal-card rounded-2xl p-5">
                <div className="flex items-center justify-between text-xs font-semibold text-[var(--royal-muted)]">
                  <span>O‘rtacha ko‘rsatkich</span>
                  <ClipboardCheck className="w-4 h-4 text-[var(--royal-gold)]" aria-hidden="true" />
                </div>
                <div className="font-mono-num text-3xl font-bold text-[var(--royal-ink)] mt-2">
                  <AnimatedCounter value={analytics.averagePercentage} suffix="%" />
                </div>
              </div>
              <div className="royal-card rounded-2xl p-5">
                <div className="flex items-center justify-between text-xs font-semibold text-[var(--royal-muted)]">
                  <span>Eng yuqori natija</span>
                  <Trophy className="w-4 h-4 text-[var(--royal-ok)]" aria-hidden="true" />
                </div>
                <div className="font-mono-num text-3xl font-bold text-[var(--royal-ok)] mt-2">
                  <AnimatedCounter value={analytics.bestPercentage} suffix="%" />
                </div>
              </div>
              <div className="royal-card rounded-2xl p-5">
                <div className="flex items-center justify-between text-xs font-semibold text-[var(--royal-muted)]">
                  <span>Xatolar fondi</span>
                  <Target className="w-4 h-4 text-[var(--royal-gold)]" aria-hidden="true" />
                </div>
                <div className="font-mono-num text-3xl font-bold text-[var(--royal-gold)] mt-2">
                  <AnimatedCounter value={wrongIdsCount} />
                </div>
              </div>
            </div>
          </section>

          {/* Visual Radial Progress Panels Across Subjects */}
          <section aria-labelledby="radial-mastery-heading" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2
                  id="radial-mastery-heading"
                  className="font-display text-2xl font-bold text-[var(--royal-ink)] flex items-center gap-2"
                >
                  <Activity className="w-5 h-5 text-[var(--royal-neon-accent)]" aria-hidden="true" />
                  <span>Fanlar bo‘yicha tayyorgarlik darajasi (Radial Progress)</span>
                </h2>
                <p className="text-xs sm:text-sm text-[var(--royal-muted)] mt-0.5">
                  Akademik Modullar, DTM Trening va Milliy Sertifikat fanlaridagi o‘zlashtirish foizlaringiz.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {subjectRadials.map((item, idx) => (
                <RadialProgressCard
                  key={item.id}
                  index={idx}
                  title={item.title}
                  groupLabel={item.groupLabel}
                  percentage={item.percentage}
                  correct={item.correct}
                  total={item.total}
                  attemptsCount={item.attemptsCount}
                  accentColor={item.accentColor}
                />
              ))}
            </div>
          </section>

          {history.length === 0 ? (
            <section className="royal-card rounded-2xl p-8 sm:p-10 text-center space-y-4">
              <h2 className="font-display text-2xl font-bold text-[var(--royal-ink)]">
                Hali birorta test yakunlanmagan
              </h2>
              <p className="text-sm text-[var(--royal-muted)] max-w-md mx-auto">
                Milliy Sertifikat, DTM Trening yoki Akademik Modullar bo‘limida sinov topshiring —
                yuqoridagi radial progress panellari va batafsil urinishlar tarixi avtomatik to‘lib boradi.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate("sertifikat")}
                  className="px-6 py-3 rounded-2xl royal-btn-primary text-sm font-bold cursor-pointer"
                >
                  Milliy Sertifikatga o‘tish
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("dtm")}
                  className="px-6 py-3 rounded-2xl royal-btn-tactile text-sm font-bold text-[var(--royal-ink)] cursor-pointer"
                >
                  DTM Treningga o‘tish
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("home")}
                  className="px-6 py-3 rounded-2xl royal-btn-tactile text-sm font-bold text-[var(--royal-ink)] cursor-pointer"
                >
                  Akademik Modullarga kirish
                </button>
              </div>
            </section>
          ) : (
            <section className="royal-card rounded-2xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-xl font-bold text-[var(--royal-ink)]">
                  Urinishlar tarixi
                </h2>

                {!confirmClear ? (
                  <button
                    type="button"
                    onClick={() => setConfirmClear(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl royal-btn-outline text-xs font-semibold text-[var(--royal-muted)] hover:text-[var(--royal-bad)] hover:border-[var(--royal-bad)] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Tarixni tozalash</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[var(--royal-bad)] font-semibold">
                      Tasdiqlaysizmi?
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onClearHistory();
                        setConfirmClear(false);
                      }}
                      className="px-4 py-2 rounded-2xl royal-btn-danger text-xs font-bold cursor-pointer"
                    >
                      Ha, o‘chirish
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmClear(false)}
                      className="px-4 py-2 rounded-2xl royal-btn-tactile text-xs font-semibold text-[var(--royal-ink)] cursor-pointer"
                    >
                      Bekor qilish
                    </button>
                  </div>
                )}
              </div>

              <div className="divide-y divide-[var(--royal-border)]">
                {history.map((rec) => (
                  <div
                    key={rec.id}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <div className="font-semibold text-sm text-[var(--royal-ink)]">
                        {rec.title}
                      </div>
                      <div className="text-xs text-[var(--royal-muted)] mt-0.5 font-mono-num">
                        {new Date(rec.completedAt).toLocaleString("uz-UZ")} ·{" "}
                        {rec.mode === "exam" ? "Imtihon rejimi" : "O‘quv rejimi"} · Vaqt:{" "}
                        {formatDuration(rec.elapsedSeconds)}
                      </div>
                    </div>
                    <div className="font-mono-num text-sm font-bold text-[var(--royal-ink)] shrink-0">
                      {rec.score} / {rec.maxScore} ball ({rec.percentage}%)
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
