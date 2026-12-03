import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Activity,
  BarChart3,
  Bookmark,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Crown,
  GraduationCap,
  Headphones,
  LayoutGrid,
  LogIn,
  LogOut,
  Medal,
  MessageSquare,
  Moon,
  Palette,
  PanelLeftClose,
  PanelLeftOpen,
  Play,
  RotateCcw,
  Settings,
  Sliders,
  Sun,
  User,
  UserPlus,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { usePlatformConfig } from "../contexts/PlatformConfigContext";
import type { ProfileSubTab, SessionUserDto } from "../types/platform";
import type { AppView, ThemeMode } from "../types/quiz";
import { hasAdminPermission } from "../utils/platformConfig";
import {
  getContextualSubmenu,
  isMilitarySectionView,
} from "../utils/sidebarState";

interface AppSidebarProps {
  currentView: AppView;
  profileSubTab?: ProfileSubTab;
  collapsed: boolean;
  mobileOpen: boolean;
  sessionUser: SessionUserDto | null;
  wrongIdsCount: number;
  savedIdsCount: number;
  hasActiveSession?: boolean;
  pinnedViews?: readonly AppView[];
  recentViews?: readonly AppView[];
  theme: ThemeMode;
  soundEnabled: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
  onNavigate: (view: AppView, subTab?: ProfileSubTab, anchorId?: string) => void;
  onResumeSession?: () => void;
  onTogglePin?: (view: AppView) => void;
  onStartMistakes: () => void;
  onStartSaved: () => void;
  onToggleTheme: () => void;
  onToggleSound: () => void;
  onOpenAuth: (tab: "login" | "register" | "owner-setup") => void;
  onLogout: () => void;
}

interface PrimaryNavItem {
  id: AppView;
  label: string;
  icon: typeof LayoutGrid;
  iconBg?: string;
  badge?: string;
  badgeAccent?: "gold" | "neon" | "muted";
  pinnable?: boolean;
}

export function AppSidebar({
  currentView,
  profileSubTab = "overview",
  collapsed,
  mobileOpen,
  sessionUser,
  wrongIdsCount,
  savedIdsCount,
  hasActiveSession = false,
  theme,
  soundEnabled,
  onToggleCollapse,
  onCloseMobile,
  onNavigate,
  onResumeSession,
  onStartMistakes,
  onStartSaved,
  onToggleTheme,
  onToggleSound,
  onOpenAuth,
  onLogout,
}: AppSidebarProps) {
  const { effectiveConfig } = usePlatformConfig();
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    academy: true,
    dtm: true,
  });
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const prevFocusedRef = useRef<HTMLElement | null>(null);

  const canManage = hasAdminPermission(sessionUser);
  const features = effectiveConfig.features;
  const cms = effectiveConfig.content;

  // Body scroll lock, Escape key, and focus management for mobile drawer
  useEffect(() => {
    if (!mobileOpen) {
      if (prevFocusedRef.current && typeof prevFocusedRef.current.focus === "function") {
        prevFocusedRef.current.focus();
        prevFocusedRef.current = null;
      }
      return;
    }
    prevFocusedRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.setTimeout(() => closeBtnRef.current?.focus(), 40);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseMobile();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [mobileOpen, onCloseMobile]);

  const handleNavClick = (view: AppView, subTab?: ProfileSubTab, anchorId?: string) => {
    onNavigate(view, subTab, anchorId);
    if (mobileOpen) onCloseMobile();
  };

  const mainGroup: PrimaryNavItem[] = [
    {
      id: "platform",
      label: "Asosiy sahifa",
      icon: LayoutGrid,
      iconBg: "from-[#007aff] to-[#2563eb]",
    },
    ...(features.leaderboardEnabled || features.dailyMissionEnabled
      ? [
          {
            id: "dashboard" as AppView,
            label: "Samaradorlik",
            icon: BarChart3,
            iconBg: "from-[#34c759] to-[#059669]",
            badge:
              features.announcementsEnabled && cms.announcementBanner ? "E’lon" : undefined,
            badgeAccent: "gold" as const,
            pinnable: true,
          },
        ]
      : []),
    {
      id: "community" as AppView,
      label: "Hamjamiyat",
      icon: MessageSquare,
      iconBg: "from-[#ff9f0a] to-[#ea580c]",
      pinnable: true,
    },
  ];

  const learningGroup: PrimaryNavItem[] = [
    ...(features.academyEnabled
      ? [
          {
            id: "home" as AppView,
            label: "Akademik Modullar",
            icon: GraduationCap,
            iconBg: "from-[#5e5ce6] to-[#4f46e5]",
            pinnable: true,
          },
        ]
      : []),
    ...(features.dtmEnabled
      ? [
          {
            id: "dtm" as AppView,
            label: "DTM Trening",
            icon: BookOpen,
            iconBg: "from-[#0ea5e9] to-[#0284c7]",
            pinnable: true,
          },
        ]
      : []),
    ...(features.sertifikatEnabled
      ? [
          {
            id: "sertifikat" as AppView,
            label: "Milliy Sertifikat",
            icon: Medal,
            iconBg: "from-[#af52de] to-[#7c3aed]",
            badge: "25",
            badgeAccent: "neon" as const,
            pinnable: true,
          },
        ]
      : []),
    {
      id: "audiobooks" as AppView,
      label: "Audio Kitoblar",
      icon: Headphones,
      iconBg: "from-[#06b6d4] to-[#2563eb]",
      badge: "AI",
      badgeAccent: "neon" as const,
      pinnable: true,
    },
  ];

  const submenu = getContextualSubmenu(currentView);

  const initials = (sessionUser?.fullName || sessionUser?.username || "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");

  const renderSidebarBody = (isMobileDrawer: boolean) => {
    const compact = !isMobileDrawer && collapsed;

    const renderTooltip = (text: string) =>
      compact ? (
        <div
          role="tooltip"
          className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-150 absolute left-full top-1/2 -translate-y-1/2 ml-2.5 z-50 px-2.5 py-1.5 rounded-xl bg-white dark:bg-[#0d1526] border border-[var(--royal-border)] shadow-xl text-xs font-semibold text-[var(--royal-ink)] whitespace-nowrap"
        >
          {text}
        </div>
      ) : null;

    const renderNavButton = (item: PrimaryNavItem, subTabTarget?: ProfileSubTab) => {
      const Icon = item.icon;
      const isActive =
        item.id === "home"
          ? isMilitarySectionView(currentView)
          : item.id === "profile" && subTabTarget
            ? currentView === "profile" && profileSubTab === subTabTarget
            : currentView === item.id;
      const showSubmenu =
        !compact &&
        submenu.length > 0 &&
        ((item.id === "home" && isMilitarySectionView(currentView)) ||
          (item.id === "dtm" && currentView === "dtm"));

      const submenuKey = item.id === "home" ? "academy" : "dtm";
      const submenuExpanded = openGroups[submenuKey] ?? true;

      return (
        <div key={`${item.id}-${subTabTarget ?? "main"}`} className="space-y-1">
          <div
            className={`group relative flex items-center w-full sidebar-nav-item ${
              compact ? "justify-center px-0" : "justify-between pr-2"
            } text-[13px] font-medium ${
              isActive ? "sidebar-nav-item-active font-semibold" : "sidebar-nav-item-idle"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={isMobileDrawer ? "sidebar-active-mobile" : "sidebar-active-desktop"}
                transition={{ type: "spring", stiffness: 460, damping: 34 }}
                aria-hidden="true"
                className="pointer-events-none absolute left-1 top-1/2 -translate-y-1/2 w-[3.5px] h-5 rounded-full bg-gradient-to-b from-[#007aff] to-[#4f46e5] shadow-[0_0_10px_rgba(37,99,235,0.45)]"
              />
            )}

            <button
              type="button"
              onClick={() => handleNavClick(item.id, subTabTarget)}
              title={compact ? item.label : undefined}
              aria-current={isActive ? "page" : undefined}
              className={`flex items-center text-left cursor-pointer ${
                compact ? "justify-center w-full py-2" : "gap-2.5 min-w-0 flex-1 py-2 pl-3.5 pr-1"
              }`}
            >
              <span
                className={`ios-icon-badge w-7 h-7 bg-gradient-to-br ${
                  item.iconBg ?? "from-[#64748b] to-[#475569]"
                } text-white shrink-0 ${
                  isActive ? "ring-2 ring-[#007aff]/30 dark:ring-[#60a5fa]/35 scale-[1.03]" : "opacity-90 group-hover:opacity-100"
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              {!compact && <span className="truncate">{item.label}</span>}
            </button>

            {!compact && (
              <div className="flex items-center gap-1 shrink-0">
                {item.badge && (
                  <span
                    className={`px-1.5 py-0.5 rounded-md font-mono-num text-[10px] font-bold ${
                      item.badgeAccent === "gold"
                        ? "bg-[var(--royal-gold-line)]/16 text-[var(--royal-gold)]"
                        : "bg-[var(--btn-grad-from)]/14 text-[var(--royal-neon-accent)]"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
                {showSubmenu && (
                  <button
                    type="button"
                    aria-label="Ichki bo‘limlarni yig‘ish"
                    aria-expanded={submenuExpanded}
                    onClick={() =>
                      setOpenGroups((g) => ({ ...g, [submenuKey]: !submenuExpanded }))
                    }
                    className="p-1 rounded-lg text-[var(--royal-muted)] hover:text-[var(--royal-ink)] hover:bg-[var(--royal-surface-2)] cursor-pointer transition-colors"
                  >
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        submenuExpanded ? "rotate-0" : "-rotate-90"
                      }`}
                    />
                  </button>
                )}
              </div>
            )}

            {renderTooltip(item.label)}
          </div>

          {showSubmenu && submenuExpanded && (
            <div className="ml-4 pl-3 border-l border-[var(--royal-border)]/80 space-y-0.5 py-0.5">
              {submenu.map((sub) => {
                const subActive =
                  !sub.anchorId && currentView === sub.targetView;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() =>
                      handleNavClick(sub.targetView, undefined, sub.anchorId)
                    }
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-[12px] transition-colors text-left cursor-pointer ${
                      subActive
                        ? "bg-[#007aff]/10 text-[#007aff] dark:text-[#60a5fa] font-semibold"
                        : "text-[var(--royal-muted)] hover:text-[var(--royal-ink)] hover:bg-[var(--royal-surface-2)] font-medium"
                    }`}
                  >
                    <span className="truncate">{sub.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      );
    };

    return (
      <div className="flex flex-col h-full min-h-0">
        {/* Sidebar Header */}
        <div
          className={`relative flex items-center ${
            compact ? "justify-center px-2" : "justify-between px-4"
          } h-16 border-b border-[var(--royal-border)]/80 shrink-0`}
        >
          <div className="architectural-hairline absolute inset-x-0 bottom-0 opacity-65 pointer-events-none" aria-hidden="true" />
          {!compact && (
            <button
              type="button"
              onClick={() => handleNavClick("platform")}
              className="flex items-center gap-2.5 text-left min-w-0 cursor-pointer group"
            >
              <div className="w-9 h-9 rounded-xl royal-btn-primary !min-h-0 flex items-center justify-center shrink-0">
                <GraduationCap className="w-4 h-4 text-white" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="font-display text-[13.5px] font-bold text-[var(--royal-ink)] truncate group-hover:text-[var(--royal-neon-accent)] transition-colors">
                  {cms.siteBrandTitle}
                </div>
                <div className="text-[10px] font-medium text-[var(--royal-muted)] truncate">
                  {cms.siteBrandSubtitle}
                </div>
              </div>
            </button>
          )}

          {isMobileDrawer ? (
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onCloseMobile}
              aria-label="Menyuni yopish"
              className="w-9 h-9 rounded-xl royal-btn-ghost flex items-center justify-center text-[var(--royal-ink)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onToggleCollapse}
              data-testid="sidebar-collapse-toggle"
              aria-expanded={!collapsed}
              aria-label={collapsed ? "Yon menyuni kengaytirish" : "Yon menyuni yig‘ish"}
              title={collapsed ? "Kengaytirish" : "Yig‘ish"}
              className="w-9 h-9 rounded-xl royal-btn-ghost flex items-center justify-center text-[var(--royal-muted)] hover:text-[var(--royal-ink)] cursor-pointer shrink-0"
            >
              {collapsed ? (
                <PanelLeftOpen className="w-4 h-4 text-[var(--royal-neon-accent)]" />
              ) : (
                <PanelLeftClose className="w-4 h-4" />
              )}
            </button>
          )}
        </div>

        {/* Scrollable Navigation Body */}
        <nav
          aria-label={isMobileDrawer ? "Mobil yon navigatsiya" : "Yon navigatsiya"}
          className="flex-1 overflow-y-auto custom-scrollbar px-3 py-4 space-y-5"
        >
          {/* Active Quiz Quick-Resume Pill */}
          {hasActiveSession && onResumeSession && currentView !== "quiz" && (
            <div className="group relative">
              <button
                type="button"
                onClick={() => {
                  onResumeSession();
                  if (mobileOpen) onCloseMobile();
                }}
                title={compact ? "Faol testni davom ettirish" : undefined}
                className={`w-full rounded-xl royal-btn-primary !min-h-[38px] text-xs font-semibold flex items-center cursor-pointer ${
                  compact ? "justify-center px-0" : "justify-between px-3.5"
                }`}
              >
                <span className="inline-flex items-center gap-2 min-w-0">
                  <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  {!compact && <span className="truncate">Testni davom ettirish</span>}
                </span>
                {!compact && <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
              </button>
              {renderTooltip("Faol testni davom ettirish")}
            </div>
          )}

          {/* Group 1: ASOSIY */}
          <div className="space-y-1.5">
            {!compact && (
              <div className="px-2 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--royal-muted)]">
                Asosiy
              </div>
            )}
            <div className="space-y-1">{mainGroup.map((item) => renderNavButton(item))}</div>
          </div>

          {/* Group 2: TA'LIM */}
          <div className="space-y-1.5">
            {!compact && (
              <div className="px-2 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--royal-muted)]">
                Ta’lim
              </div>
            )}
            <div className="space-y-1">{learningGroup.map((item) => renderNavButton(item))}</div>
          </div>

          {/* Group 3: MENING O'QISHIM */}
          <div className="space-y-1.5">
            {!compact && (
              <div className="px-2 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--royal-muted)]">
                Mening o‘qishim
              </div>
            )}
            <div className="space-y-1">
              {renderNavButton({ id: "profile", label: "Mening profilim", icon: User }, "overview")}

              <div className="group relative">
                <button
                  type="button"
                  onClick={() => handleNavClick("dashboard")}
                  title={compact ? "O‘zlashtirish darajam" : undefined}
                  aria-current={currentView === "dashboard" ? "page" : undefined}
                  className={`w-full sidebar-nav-item ${
                    compact ? "justify-center px-0 py-2.5" : "justify-between px-3 py-2"
                  } text-[13px] font-medium ${
                    currentView === "dashboard"
                      ? "sidebar-nav-item-active font-semibold"
                      : "sidebar-nav-item-idle"
                  } cursor-pointer`}
                >
                  <span className={`flex items-center ${compact ? "" : "gap-2.5 min-w-0 pl-1"}`}>
                    <Activity className="w-[18px] h-[18px] text-[var(--royal-neon-accent)] shrink-0" />
                    {!compact && <span className="truncate">O‘zlashtirish darajam</span>}
                  </span>
                </button>
                {renderTooltip("O‘zlashtirish darajam")}
              </div>

              <div className="group relative">
                <button
                  type="button"
                  onClick={() => {
                    if (savedIdsCount > 0) {
                      onStartSaved();
                      if (mobileOpen) onCloseMobile();
                    } else {
                      handleNavClick("catalog");
                    }
                  }}
                  title={compact ? `Saqlangan savollar (${savedIdsCount})` : undefined}
                  className={`w-full sidebar-nav-item ${
                    compact ? "justify-center px-0 py-2.5" : "justify-between px-3 py-2"
                  } text-[13px] font-medium sidebar-nav-item-idle cursor-pointer`}
                >
                  <span className={`flex items-center ${compact ? "" : "gap-2.5 min-w-0 pl-1"}`}>
                    <Bookmark className="w-[18px] h-[18px] text-[var(--royal-gold)] shrink-0" />
                    {!compact && <span className="truncate">Saqlangan savollar</span>}
                  </span>
                  {!compact && savedIdsCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-md font-mono-num text-[10px] font-bold bg-[var(--royal-gold-line)]/18 text-[var(--royal-gold)]">
                      {savedIdsCount}
                    </span>
                  )}
                </button>
                {renderTooltip(`Saqlanganlar (${savedIdsCount})`)}
              </div>

              <div className="group relative">
                <button
                  type="button"
                  disabled={wrongIdsCount === 0}
                  onClick={() => {
                    onStartMistakes();
                    if (mobileOpen) onCloseMobile();
                  }}
                  title={compact ? `Xatolar mashqi (${wrongIdsCount})` : undefined}
                  className={`w-full sidebar-nav-item ${
                    compact ? "justify-center px-0 py-2.5" : "justify-between px-3 py-2"
                  } text-[13px] font-medium sidebar-nav-item-idle disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer`}
                >
                  <span className={`flex items-center ${compact ? "" : "gap-2.5 min-w-0 pl-1"}`}>
                    <RotateCcw className="w-[18px] h-[18px] text-[var(--royal-bad)] shrink-0" />
                    {!compact && <span className="truncate">Xatolar ustida ishlash</span>}
                  </span>
                  {!compact && wrongIdsCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-md font-mono-num text-[10px] font-bold bg-[var(--royal-bad-bg)] text-[var(--royal-bad)]">
                      {wrongIdsCount}
                    </span>
                  )}
                </button>
                {renderTooltip(`Xatolar (${wrongIdsCount})`)}
              </div>
            </div>
          </div>

          {/* Group 4: SOZLAMALAR */}
          <div className="space-y-1.5">
            {!compact && (
              <div className="px-2 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--royal-muted)]">
                Sozlamalar
              </div>
            )}
            <div className="space-y-1">
              {renderNavButton(
                {
                  id: "profile",
                  label: "Hisob sozlamalari",
                  icon: Settings,
                  iconBg: "from-[#64748b] to-[#475569]",
                },
                "account"
              )}

              {renderNavButton(
                {
                  id: "profile",
                  label: "Mavzu va ranglar",
                  icon: Palette,
                  iconBg: "from-[#ec4899] to-[#db2777]",
                },
                "edit"
              )}

              {canManage &&
                renderNavButton({
                  id: "owner",
                  label: "Boshqaruv paneli",
                  icon: Sliders,
                  iconBg: "from-[#f59e0b] to-[#d97706]",
                  badge: sessionUser?.role,
                  badgeAccent: "gold",
                })}

              {!compact ? (
                <div className="space-y-2 pt-1.5">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={theme === "dark"}
                    aria-label="Tezkor mavzu: Tungi va kunduzgi rejim"
                    data-testid="quick-theme-toggle"
                    onClick={onToggleTheme}
                    className="w-full h-10 flex items-center justify-between gap-2 px-3 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface)]/90 hover:border-[var(--btn-grad-from)]/60 transition-all cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2 min-w-0">
                      {theme === "dark" ? (
                        <Moon className="w-4 h-4 text-[var(--royal-neon-accent)] shrink-0" aria-hidden="true" />
                      ) : (
                        <Sun className="w-4 h-4 text-[var(--royal-gold)] shrink-0" aria-hidden="true" />
                      )}
                      <span className="text-[12px] font-semibold text-[var(--royal-ink)] truncate">
                        Tashqi ko‘rinish
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 shrink-0">
                      <span className="text-[10.5px] font-mono-num font-semibold text-[var(--royal-muted)]">
                        {theme === "dark" ? "Tun" : "Kunduz"}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`relative inline-flex h-[24px] w-[42px] items-center rounded-full p-[2px] transition-colors duration-200 ${
                          theme === "dark"
                            ? "bg-[var(--ios-green,#34c759)]"
                            : "bg-slate-300 dark:bg-white/20"
                        }`}
                      >
                        <span
                          className={`inline-block h-[20px] w-[20px] rounded-full bg-white shadow-sm transition-transform duration-200 ${
                            theme === "dark" ? "translate-x-[18px]" : "translate-x-0"
                          }`}
                        />
                      </span>
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={onToggleSound}
                    aria-pressed={soundEnabled}
                    className="w-full h-9 flex items-center justify-between px-3 rounded-xl royal-btn-tactile !min-h-[36px] text-[12px] font-semibold text-[var(--royal-ink)] cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2">
                      {soundEnabled ? (
                        <Volume2 className="w-4 h-4 text-[var(--royal-neon-accent)]" aria-hidden="true" />
                      ) : (
                        <VolumeX className="w-4 h-4 text-[var(--royal-muted)]" aria-hidden="true" />
                      )}
                      <span>{soundEnabled ? "Tovush faol" : "Jim rejimi"}</span>
                    </span>
                    <span className="text-[10.5px] font-mono-num text-[var(--royal-muted)]">
                      {soundEnabled ? "ON" : "OFF"}
                    </span>
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-1.5 pt-1">
                  <div className="group relative">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={theme === "dark"}
                      aria-label="Tashqi ko‘rinish"
                      data-testid="quick-theme-toggle"
                      onClick={onToggleTheme}
                      title={`Tashqi ko‘rinish: ${theme === "dark" ? "Tun" : "Kunduz"}`}
                      className="w-10 h-10 rounded-xl royal-btn-ghost flex items-center justify-center text-[var(--royal-gold)] cursor-pointer"
                    >
                      {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    </button>
                    {renderTooltip(`Tashqi ko‘rinish (${theme === "dark" ? "Tun" : "Kunduz"})`)}
                  </div>
                  <div className="group relative">
                    <button
                      type="button"
                      onClick={onToggleSound}
                      title={soundEnabled ? "Tovush faol" : "Jim rejimi"}
                      className="w-10 h-10 rounded-xl royal-btn-ghost flex items-center justify-center text-[var(--royal-neon-accent)] cursor-pointer"
                    >
                      {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                    </button>
                    {renderTooltip(soundEnabled ? "Tovush faol" : "Jim rejimi")}
                  </div>
                </div>
              )}
            </div>
          </div>
        </nav>

        {/* Group 5: ACCOUNT FOOTER */}
        <div className="border-t border-[var(--royal-border)]/80 p-3 shrink-0 bg-[var(--royal-surface-2)]/50">
          {sessionUser ? (
            compact ? (
              <div className="flex flex-col items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleNavClick("profile", "overview")}
                  title={`${sessionUser.fullName} (@${sessionUser.username})`}
                  className="w-10 h-10 rounded-full royal-btn-icon overflow-hidden cursor-pointer"
                >
                  {sessionUser.avatarUrl ? (
                    <img
                      src={sessionUser.avatarUrl}
                      alt={sessionUser.fullName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="font-display text-xs font-bold text-[var(--royal-ink)]">
                      {initials}
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (mobileOpen) onCloseMobile();
                    onLogout();
                  }}
                  title="Tizimdan chiqish"
                  aria-label="Tizimdan chiqish"
                  className="w-9 h-9 rounded-xl royal-btn-ghost flex items-center justify-center text-[var(--royal-bad)] cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => handleNavClick("profile", "overview")}
                  className="w-full flex items-center gap-2.5 p-2 rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface)]/85 hover:border-[var(--btn-grad-from)]/60 transition-colors text-left cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-full royal-btn-icon overflow-hidden shrink-0">
                    {sessionUser.avatarUrl ? (
                      <img
                        src={sessionUser.avatarUrl}
                        alt={sessionUser.fullName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="font-display text-xs font-bold text-[var(--royal-ink)]">
                        {initials}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[12.5px] font-semibold text-[var(--royal-ink)] truncate">
                      {sessionUser.fullName}
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] font-mono-num text-[var(--royal-muted)] truncate">
                      <span className="text-[var(--royal-neon-accent)]">@{sessionUser.username}</span>
                      {sessionUser.role === "OWNER" && (
                        <Crown className="w-3 h-3 text-[var(--royal-gold)] shrink-0" />
                      )}
                    </div>
                  </div>
                </button>

                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleNavClick("profile", "account")}
                    className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-xl royal-btn-ghost text-[11.5px] font-semibold text-[var(--royal-ink)] cursor-pointer"
                  >
                    <Settings className="w-3.5 h-3.5 text-[var(--royal-muted)]" />
                    <span>Sozlama</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (mobileOpen) onCloseMobile();
                      onLogout();
                    }}
                    className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-xl royal-btn-ghost text-[11.5px] font-semibold text-[var(--royal-bad)] hover:bg-[var(--royal-bad-bg)]/60 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Chiqish</span>
                  </button>
                </div>
              </div>
            )
          ) : compact ? (
            <div className="flex flex-col items-center gap-1.5">
              <button
                type="button"
                onClick={() => onOpenAuth("login")}
                title="Kirish"
                aria-label="Kirish"
                className="w-10 h-10 rounded-xl royal-btn-primary !min-h-0 flex items-center justify-center cursor-pointer"
              >
                <LogIn className="w-4 h-4 text-white" />
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => {
                  if (mobileOpen) onCloseMobile();
                  onOpenAuth("register");
                }}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl royal-btn-primary !min-h-[38px] text-xs font-semibold cursor-pointer"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Ro‘yxatdan o‘tish</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (mobileOpen) onCloseMobile();
                  onOpenAuth("login");
                }}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl royal-btn-tactile !min-h-[36px] text-xs font-semibold text-[var(--royal-ink)] cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5 text-[var(--royal-neon-accent)]" />
                <span>Kirish</span>
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside
        data-testid="desktop-sidebar"
        className={`hidden lg:flex flex-col sticky top-0 h-screen shrink-0 sidebar-glass z-20 transition-[width] duration-200 ease-out no-print ${
          collapsed ? "w-[78px]" : "w-[268px]"
        }`}
      >
        {renderSidebarBody(false)}
      </aside>

      {/* Mobile Slide-In Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            key="mobile-sidebar-dialog"
            className="lg:hidden fixed inset-0 z-50 flex no-print"
            role="dialog"
            aria-modal="true"
            aria-label="Mobil navigatsiya menyusi"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.14 } }}
              transition={{ duration: 0.16 }}
              onClick={onCloseMobile}
              data-testid="mobile-sidebar-backdrop"
              className="fixed inset-0 bg-[#030612]/72 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%", transition: { duration: 0.16, ease: "easeIn" } }}
              transition={{ type: "spring", stiffness: 380, damping: 36 }}
              data-testid="mobile-sidebar-drawer"
              className="relative w-[288px] max-w-[85vw] h-full sidebar-glass z-10 shadow-2xl"
            >
              {renderSidebarBody(true)}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
