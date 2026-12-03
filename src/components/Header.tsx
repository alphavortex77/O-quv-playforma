import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Bell,
  CalendarDays,
  ChevronRight,
  CloudOff,
  Crown,
  Edit3,
  Flame,
  LogIn,
  LogOut,
  Menu,
  Moon,
  Search,
  Settings,
  ShieldCheck,
  Sliders,
  Sun,
  User,
  UserPlus,
  X,
} from "lucide-react";
import { usePlatformConfig } from "../contexts/PlatformConfigContext";
import type { ProfileSubTab, SessionUserDto } from "../types/platform";
import type { AppView, ThemeMode } from "../types/quiz";
import { hasAdminPermission } from "../utils/platformConfig";
import { searchPlatformEntities } from "../utils/platformSearch";
import { getViewDisplayMeta } from "../utils/sidebarState";
import { getTashkentTodayKey, filterClassesForCalendarView } from "../utils/upcomingClasses";
import { getPendingOfflineCount, OFFLINE_SYNC_EVENT } from "../utils/offlineSync";
import { Tooltip } from "./ui/Tooltip";

interface HeaderProps {
  currentView: AppView;
  sessionUser: SessionUserDto | null;
  theme?: ThemeMode;
  dailyMissionDoneToday?: boolean;
  onToggleTheme?: () => void;
  onOpenMobileMenu: () => void;
  onNavigate: (view: AppView, profileTab?: ProfileSubTab, anchorId?: string) => void;
  onOpenAuth: (tab: "login" | "register" | "owner-setup") => void;
  onLogout: () => void;
}

interface RealNotificationItem {
  id: string;
  title: string;
  subtitle: string;
  targetView: AppView;
  kind: "class" | "mission" | "sync";
}

export function Header({
  currentView,
  sessionUser,
  theme = "dark",
  dailyMissionDoneToday = false,
  onToggleTheme,
  onOpenMobileMenu,
  onNavigate,
  onOpenAuth,
  onLogout,
}: HeaderProps) {
  const { effectiveConfig, previewDraft, setPreviewDraft, scheduledClasses } =
    usePlatformConfig();
  const [menuOpen, setMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [activeSearchIdx, setActiveSearchIdx] = useState<number>(0);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [pendingOfflineCount, setPendingOfflineCount] = useState<number>(() =>
    typeof window !== "undefined" ? getPendingOfflineCount() : 0
  );

  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const notifRef = useRef<HTMLDivElement | null>(null);
  const searchRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setAvatarFailed(false);
  }, [sessionUser?.avatarUrl]);

  useEffect(() => {
    const syncHandler = () => {
      setPendingOfflineCount(getPendingOfflineCount());
    };
    window.addEventListener(OFFLINE_SYNC_EVENT, syncHandler);
    return () => window.removeEventListener(OFFLINE_SYNC_EVENT, syncHandler);
  }, []);

  useEffect(() => {
    const handleGlobalShortcut = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTypingField =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMenuOpen(false);
        setNotifOpen(false);
        setSearchFocused(true);
        searchInputRef.current?.focus();
      } else if (!isTypingField && e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setMenuOpen(false);
        setNotifOpen(false);
        setSearchFocused(true);
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleGlobalShortcut);
    return () => window.removeEventListener("keydown", handleGlobalShortcut);
  }, []);

  useEffect(() => {
    if (!menuOpen && !notifOpen && !searchFocused) return;
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (dropdownRef.current && !dropdownRef.current.contains(target)) {
        setMenuOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(target)) {
        setNotifOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(target)) {
        setSearchFocused(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setNotifOpen(false);
        setSearchFocused(false);
        searchInputRef.current?.blur();
      }
    };
    window.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      window.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, [menuOpen, notifOpen, searchFocused]);

  const searchResults = useMemo(
    () => searchPlatformEntities(searchQuery, 7),
    [searchQuery]
  );

  useEffect(() => {
    setActiveSearchIdx(0);
  }, [searchQuery]);

  // Real notifications derived strictly from real scheduled classes, daily mission & offline queue
  const realNotifications = useMemo<RealNotificationItem[]>(() => {
    const items: RealNotificationItem[] = [];
    if (pendingOfflineCount > 0) {
      items.push({
        id: "notif-offline-sync",
        title: `${pendingOfflineCount} ta test natijasi sinxronlashni kutmoqda`,
        subtitle: "Internet aloqasi barqarorlashishi bilan avtomatik yuboriladi.",
        targetView: "dashboard",
        kind: "sync",
      });
    }
    if (!dailyMissionDoneToday && effectiveConfig.features.dailyMissionEnabled) {
      items.push({
        id: "notif-daily-mission",
        title: "Kunlik 5 ta savol vazifasi tayyor",
        subtitle: "Kunlik seriyani davom ettirish uchun bugungi mashqni bajaring.",
        targetView: "platform",
        kind: "mission",
      });
    }
    const todayKey = getTashkentTodayKey();
    const upcoming = filterClassesForCalendarView(scheduledClasses, {
      selectedDateKey: null,
      todayKey,
      includeUnpublished: false,
    }).slice(0, 3);
    for (const cls of upcoming) {
      items.push({
        id: `notif-class-${cls.id}`,
        title: cls.title,
        subtitle: `${cls.dateKey} · ${cls.startTime} · ${cls.subject}`,
        targetView: cls.targetView,
        kind: "class",
      });
    }
    return items;
  }, [
    pendingOfflineCount,
    dailyMissionDoneToday,
    effectiveConfig.features.dailyMissionEnabled,
    scheduledClasses,
  ]);

  const initials = (sessionUser?.fullName || sessionUser?.username || "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");

  const canOpenControlCenter = hasAdminPermission(sessionUser);
  const viewMeta = getViewDisplayMeta(currentView);
  const parentMeta = viewMeta.parentView ? getViewDisplayMeta(viewMeta.parentView) : null;

  const handleMenuNavigate = (
    view: AppView,
    subTab?: ProfileSubTab,
    anchorId?: string
  ) => {
    setMenuOpen(false);
    setNotifOpen(false);
    setSearchFocused(false);
    onNavigate(view, subTab, anchorId);
  };

  return (
    <header className="sticky top-0 z-30 bg-[var(--royal-surface)]/82 backdrop-blur-2xl border-b border-[var(--royal-border)]/75 shadow-[0_8px_24px_-18px_rgba(15,23,42,0.2)] dark:shadow-[0_12px_32px_-20px_var(--royal-neon-glow)] no-print">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-[52px] lg:h-16 flex items-center justify-between gap-2.5 sm:gap-3">
        {/* Left: Mobile Drawer Trigger + Compact Brand (mobile) OR Contextual Breadcrumb (desktop) */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            data-testid="mobile-sidebar-toggle"
            aria-label="Navigatsiya menyusini ochish"
            className="lg:hidden w-9 h-9 rounded-full royal-btn-tactile !min-h-0 flex items-center justify-center text-[var(--royal-ink)] cursor-pointer shrink-0"
          >
            <Menu className="w-[18px] h-[18px] text-[var(--royal-neon-accent)]" aria-hidden="true" />
          </button>

          {/* Compact Brand for Mobile / Tablet */}
          <button
            type="button"
            onClick={() => onNavigate("platform")}
            className="lg:hidden flex flex-col items-start text-left min-w-0 cursor-pointer group"
          >
            <span className="font-display text-[14px] font-bold tracking-tight text-[var(--royal-ink)] group-hover:text-[var(--royal-neon-accent)] leading-tight truncate">
              {effectiveConfig.content.siteBrandTitle}
            </span>
            <span className="text-[10px] font-medium text-[var(--royal-muted)] truncate">
              {viewMeta.title}
            </span>
          </button>

          {/* Clean Contextual Page Breadcrumb on Laptop & Desktop (>= lg) */}
          <nav
            aria-label="Joriy bo‘lim yo‘li"
            className="hidden lg:flex items-center gap-1.5 text-xs font-medium min-w-0 shrink-0"
          >
            {(!parentMeta || parentMeta.title !== viewMeta.groupLabel) && (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate("platform")}
                  className="px-2 py-1 rounded-lg text-[var(--royal-muted)] hover:text-[var(--royal-ink)] hover:bg-[var(--royal-surface-2)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {viewMeta.groupLabel}
                </button>
                <ChevronRight className="w-3.5 h-3.5 text-[var(--royal-muted)]/60 shrink-0" aria-hidden="true" />
              </>
            )}
            {parentMeta && viewMeta.parentView && (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate(viewMeta.parentView!)}
                  className="px-2 py-1 rounded-lg text-[var(--royal-muted)] hover:text-[var(--royal-ink)] hover:bg-[var(--royal-surface-2)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {parentMeta.title}
                </button>
                <ChevronRight className="w-3.5 h-3.5 text-[var(--royal-muted)]/60 shrink-0" aria-hidden="true" />
              </>
            )}
            <span className="px-2.5 py-1 rounded-lg border border-[var(--royal-border)]/80 bg-[var(--royal-surface-2)]/80 font-semibold text-[var(--royal-ink)] truncate max-w-[200px]">
              {viewMeta.title}
            </span>
          </nav>
        </div>

        {/* Center: Global Quick Search with Ctrl+K & Arrow Keys */}
        <div ref={searchRef} className="hidden md:block relative flex-1 max-w-md mx-2">
          <div className="relative flex items-center">
            <Search
              className="w-4 h-4 text-[var(--royal-muted)] absolute left-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchFocused(true);
              }}
              onKeyDown={(e) => {
                if (!searchFocused || searchResults.length === 0) return;
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setActiveSearchIdx((i) => (i + 1) % searchResults.length);
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setActiveSearchIdx(
                    (i) => (i - 1 + searchResults.length) % searchResults.length
                  );
                } else if (e.key === "Enter") {
                  const chosen = searchResults[activeSearchIdx] ?? searchResults[0];
                  if (chosen) {
                    e.preventDefault();
                    setSearchQuery("");
                    handleMenuNavigate(
                      chosen.targetView,
                      chosen.profileTab,
                      chosen.anchorId
                    );
                  }
                }
              }}
              placeholder="Fan, fakultet yoki bo‘lim qidirish..."
              aria-label="Bo‘lim, fakultet yoki fan bo‘yicha qidirish"
              data-testid="header-search-input"
              className="w-full h-9 lg:h-10 pl-10 pr-16 rounded-full border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/85 text-xs font-medium text-[var(--royal-ink)] placeholder:text-[var(--royal-muted)] focus:outline-none focus:border-[var(--btn-grad-from)] focus:ring-2 focus:ring-[var(--btn-grad-from)]/25 transition-all"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  searchInputRef.current?.focus();
                }}
                aria-label="Qidiruvni tozalash"
                className="absolute right-2.5 p-1 rounded-lg text-[var(--royal-muted)] hover:text-[var(--royal-ink)] hover:bg-[var(--royal-surface)] cursor-pointer transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : (
              <kbd className="hidden lg:inline-flex items-center gap-0.5 absolute right-3 px-1.5 py-0.5 rounded-md border border-[var(--royal-border)] bg-[var(--royal-surface)] text-[10px] font-mono-num font-semibold text-[var(--royal-muted)] pointer-events-none">
                Ctrl K
              </kbd>
            )}
          </div>

          <AnimatePresence>
            {searchFocused && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.14 }}
                data-testid="header-search-results"
                className="absolute left-0 right-0 top-full mt-2 z-50 rounded-2xl bg-[var(--royal-surface)] backdrop-blur-2xl border border-[var(--royal-border)] shadow-[0_16px_40px_-14px_rgba(15,23,42,0.14)] dark:shadow-[0_24px_60px_-14px_rgba(2,6,23,0.82)] overflow-hidden p-1.5"
              >
                {searchResults.length === 0 ? (
                  <div className="px-3.5 py-4 text-center text-xs text-[var(--royal-muted)]">
                    “{searchQuery}” bo‘yicha bo‘lim topilmadi.
                  </div>
                ) : (
                  <div className="max-h-80 overflow-y-auto custom-scrollbar space-y-0.5">
                    {searchResults.map((res, idx) => {
                      const isRowActive = idx === activeSearchIdx;
                      return (
                        <button
                          key={res.id}
                          type="button"
                          onMouseEnter={() => setActiveSearchIdx(idx)}
                          onClick={() => {
                            setSearchQuery("");
                            handleMenuNavigate(res.targetView, res.profileTab, res.anchorId);
                          }}
                          className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl transition-colors text-left cursor-pointer group ${
                            isRowActive
                              ? "bg-[var(--royal-surface-2)]"
                              : "hover:bg-[var(--royal-surface-2)]/70"
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-[var(--royal-ink)] group-hover:text-[var(--royal-neon-accent)] truncate">
                              {res.title}
                            </div>
                            <div className="text-[11px] text-[var(--royal-muted)] truncate">
                              {res.subtitle}
                            </div>
                          </div>
                          <span className="text-[10px] font-mono-num font-semibold text-[var(--royal-neon-accent)] shrink-0">
                            {res.categoryLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right: Draft indicator + Theme Toggle + Notifications + Settings + Auth / Avatar Dropdown */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {previewDraft && canOpenControlCenter && (
            <button
              type="button"
              onClick={() => setPreviewDraft(false)}
              title="Qoralama ko‘rish rejimini yopish"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-[var(--royal-gold-line)] bg-[var(--royal-gold-line)]/15 text-[11px] font-bold text-[var(--royal-gold)] cursor-pointer hover:brightness-110 transition-all"
            >
              <span>Qoralama rejimi</span>
            </button>
          )}

          {onToggleTheme && (
            <Tooltip
              placement="bottom"
              content={theme === "dark" ? "Yorug‘ rejimga o‘tish" : "Tungi rejimga o‘tish"}
            >
              <button
                type="button"
                onClick={onToggleTheme}
                data-testid="header-theme-toggle"
                aria-label={
                  theme === "dark" ? "Yorug‘ rejimga o‘tish" : "Tungi rejimga o‘tish"
                }
                className="w-9 h-9 lg:w-10 lg:h-10 rounded-full royal-btn-tactile !min-h-0 flex items-center justify-center text-[var(--royal-gold)] cursor-pointer shrink-0"
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Moon className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </Tooltip>
          )}

          {/* Notification Bell + Real Data Popover */}
          <div ref={notifRef} className="relative">
            <Tooltip placement="bottom" content="Bildirishnomalar" disabled={notifOpen}>
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((o) => !o);
                  setMenuOpen(false);
                }}
                aria-haspopup="dialog"
                aria-expanded={notifOpen}
                aria-label="Bildirishnomalar"
                data-testid="header-notifications-btn"
                className={`relative w-9 h-9 lg:w-10 lg:h-10 rounded-full royal-btn-tactile !min-h-0 flex items-center justify-center text-[var(--royal-ink)] cursor-pointer ${
                  notifOpen ? "border-[var(--btn-grad-from)] ring-2 ring-[var(--btn-grad-from)]/25" : ""
                }`}
              >
                <Bell className="w-4 h-4 text-[var(--royal-gold)]" aria-hidden="true" />
              {realNotifications.length > 0 && (
                <span
                  aria-label={`${realNotifications.length} ta bildirishnoma`}
                  className="absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[var(--btn-grad-from)] text-white font-mono-num text-[9.5px] font-bold flex items-center justify-center ring-2 ring-[var(--royal-surface)]"
                >
                  {realNotifications.length}
                </span>
              )}
              </button>
            </Tooltip>

            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  data-testid="header-notifications-popover"
                  className="absolute right-0 top-full mt-2.5 w-80 max-w-[calc(100vw-2rem)] z-50 rounded-2xl bg-[var(--royal-surface)] backdrop-blur-2xl border border-[var(--royal-border)] shadow-[0_16px_40px_-14px_rgba(15,23,42,0.14)] dark:shadow-[0_24px_60px_-14px_rgba(2,6,23,0.82)] overflow-hidden"
                >
                  <div className="px-4 py-3 border-b border-[var(--royal-border)] bg-[var(--royal-surface-2)]/95 flex items-center justify-between">
                    <span className="font-display text-xs font-bold text-[var(--royal-ink)]">
                      Bildirishnomalar
                    </span>
                    <span className="font-mono-num text-[10.5px] font-semibold text-[var(--royal-gold)]">
                      {realNotifications.length} ta faol
                    </span>
                  </div>

                  <div className="p-2 max-h-80 overflow-y-auto custom-scrollbar space-y-1">
                    {realNotifications.length === 0 ? (
                      <div className="px-3 py-6 text-center text-xs text-[var(--royal-muted)]">
                        Hozircha yangi bildirishnomalar yo‘q.
                      </div>
                    ) : (
                      realNotifications.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleMenuNavigate(item.targetView)}
                          className="w-full flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-[var(--royal-surface-2)] transition-colors text-left cursor-pointer group"
                        >
                          <span className="w-7 h-7 rounded-lg bg-[var(--btn-grad-from)]/15 flex items-center justify-center shrink-0 mt-0.5">
                            {item.kind === "sync" ? (
                              <CloudOff className="w-3.5 h-3.5 text-[var(--royal-warn)]" />
                            ) : item.kind === "mission" ? (
                              <Flame className="w-3.5 h-3.5 text-[#f97316]" />
                            ) : (
                              <CalendarDays className="w-3.5 h-3.5 text-[var(--royal-neon-accent)]" />
                            )}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-semibold text-[var(--royal-ink)] group-hover:text-[var(--royal-neon-accent)] line-clamp-1">
                              {item.title}
                            </div>
                            <div className="text-[11px] text-[var(--royal-muted)] leading-snug mt-0.5 line-clamp-2">
                              {item.subtitle}
                            </div>
                          </div>
                          <ChevronRight className="w-3.5 h-3.5 text-[var(--royal-muted)]/60 group-hover:text-[var(--royal-ink)] shrink-0 mt-1 transition-transform group-hover:translate-x-0.5" />
                        </button>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Quick Settings Trigger */}
          {sessionUser && (
            <Tooltip placement="bottom" content="Akkaunt sozlamalari">
              <button
                type="button"
                onClick={() => handleMenuNavigate("profile", "account")}
                aria-label="Akkaunt sozlamalari"
                className="hidden sm:flex w-9 h-9 lg:w-10 lg:h-10 rounded-full royal-btn-tactile !min-h-0 items-center justify-center text-[var(--royal-muted)] hover:text-[var(--royal-ink)] cursor-pointer shrink-0"
              >
                <Settings className="w-4 h-4" aria-hidden="true" />
              </button>
            </Tooltip>
          )}

          {!sessionUser && (
            <div
              aria-label="Ro‘yxatdan o‘tish va Kirish"
              className="hidden sm:flex items-center gap-1 p-1 rounded-full border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/90 shadow-[inset_0_1px_0_var(--royal-bevel-top)] shrink-0"
            >
              <button
                type="button"
                onClick={() => onOpenAuth("register")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full royal-btn-primary !min-h-[32px] text-[11.5px] font-semibold whitespace-nowrap cursor-pointer"
              >
                <UserPlus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ro‘yxatdan o‘tish</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth("login")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full royal-btn-ghost text-[11.5px] font-semibold text-[var(--royal-ink)] hover:text-[var(--royal-gold)] whitespace-nowrap cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5 text-[var(--royal-neon-accent)]" aria-hidden="true" />
                <span>Kirish</span>
              </button>
            </div>
          )}

          {sessionUser ? (
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen((o) => !o);
                  setNotifOpen(false);
                }}
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                aria-label="Hisob menyusi"
                data-testid="account-avatar-trigger"
                className={`relative w-9 h-9 lg:w-10 lg:h-10 rounded-full overflow-hidden royal-btn-icon cursor-pointer ${
                  menuOpen || currentView === "profile" || currentView === "owner"
                    ? "ring-2 ring-[var(--btn-grad-from)] ring-offset-2 ring-offset-[var(--royal-surface)]"
                    : ""
                }`}
              >
                {sessionUser.avatarUrl && !avatarFailed ? (
                  <img
                    src={sessionUser.avatarUrl}
                    alt={sessionUser.fullName}
                    onError={() => setAvatarFailed(true)}
                    style={{
                      transform: `scale(${sessionUser.avatarCrop?.zoom ?? 1}) translate(${
                        (sessionUser.avatarCrop?.offsetX ?? 0) * 0.4
                      }%, ${(sessionUser.avatarCrop?.offsetY ?? 0) * 0.4}%)`,
                    }}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="font-display text-xs font-bold text-[var(--royal-ink)]">
                    {initials || <User className="w-4 h-4" />}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    role="menu"
                    aria-label="Shaxsiy hisob menyusi"
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute right-0 top-full mt-2.5 w-72 z-50"
                  >
                    <div className="rounded-2xl overflow-hidden bg-[var(--royal-surface)] backdrop-blur-2xl shadow-[0_16px_40px_-14px_rgba(15,23,42,0.14)] dark:shadow-[0_24px_60px_-14px_rgba(2,6,23,0.82)] border border-[var(--royal-border)]">
                      {/* Account Identity Header */}
                      <div className="p-4 border-b border-[var(--royal-border)] bg-[var(--royal-surface-2)]/95 flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full overflow-hidden royal-btn-icon shrink-0">
                          {sessionUser.avatarUrl && !avatarFailed ? (
                            <img
                              src={sessionUser.avatarUrl}
                              alt={sessionUser.fullName}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span className="font-display text-sm font-bold text-[var(--royal-ink)]">
                              {initials}
                            </span>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="font-display text-sm font-bold text-[var(--royal-ink)] truncate">
                            {sessionUser.fullName}
                          </div>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-xs font-mono-num font-semibold text-[var(--royal-neon-accent)] truncate">
                              @{sessionUser.username}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-mono-num font-bold uppercase tracking-wider border ${
                                sessionUser.role === "OWNER"
                                  ? "border-[var(--royal-gold-line)]/70 bg-[var(--royal-gold-line)]/18 text-[var(--royal-gold)]"
                                  : sessionUser.role === "ADMIN"
                                    ? "border-[var(--btn-grad-from)]/60 bg-[var(--btn-grad-from)]/15 text-[var(--royal-neon-accent)]"
                                    : "border-[var(--royal-border)] bg-[var(--royal-surface)] text-[var(--royal-muted)]"
                              }`}
                            >
                              {sessionUser.role === "OWNER" && (
                                <Crown className="w-2.5 h-2.5" aria-hidden="true" />
                              )}
                              {sessionUser.role}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Dropdown Actions */}
                      <div className="p-2 space-y-1">
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => handleMenuNavigate("profile", "overview")}
                          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-[var(--royal-ink)] hover:bg-[var(--royal-surface-2)] transition-colors text-left cursor-pointer"
                        >
                          <User className="w-4 h-4 text-[var(--royal-neon-accent)]" aria-hidden="true" />
                          <span>Profilim</span>
                        </button>

                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => handleMenuNavigate("profile", "edit")}
                          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-[var(--royal-ink)] hover:bg-[var(--royal-surface-2)] transition-colors text-left cursor-pointer"
                        >
                          <Edit3 className="w-4 h-4 text-[var(--royal-gold)]" aria-hidden="true" />
                          <span>Profilni tahrirlash</span>
                        </button>

                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => handleMenuNavigate("profile", "account")}
                          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-[var(--royal-ink)] hover:bg-[var(--royal-surface-2)] transition-colors text-left cursor-pointer"
                        >
                          <Settings className="w-4 h-4 text-[var(--royal-muted)]" aria-hidden="true" />
                          <span>Akkaunt sozlamalari</span>
                        </button>

                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => handleMenuNavigate("profile", "security")}
                          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-[var(--royal-ink)] hover:bg-[var(--royal-surface-2)] transition-colors text-left cursor-pointer"
                        >
                          <ShieldCheck className="w-4 h-4 text-[var(--royal-ok)]" aria-hidden="true" />
                          <span>Xavfsizlik</span>
                        </button>

                        {canOpenControlCenter && (
                          <>
                            <div className="my-1 border-t border-[var(--royal-border)]/70" />
                            <button
                              type="button"
                              role="menuitem"
                              onClick={() => handleMenuNavigate("owner")}
                              className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl royal-btn-dashboard !min-h-0 text-xs font-bold text-left cursor-pointer"
                            >
                              <span className="inline-flex items-center gap-2.5">
                                <Sliders className="w-4 h-4 text-[var(--royal-gold)]" aria-hidden="true" />
                                <span>Boshqaruv paneli</span>
                              </span>
                              <span className="text-[10px] font-mono-num text-[var(--royal-gold)]">
                                {sessionUser.role}
                              </span>
                            </button>
                          </>
                        )}

                        <div className="my-1 border-t border-[var(--royal-border)]/70" />

                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setMenuOpen(false);
                            onLogout();
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold text-[var(--royal-bad)] hover:bg-[var(--royal-bad-bg)]/60 transition-colors text-left cursor-pointer"
                        >
                          <LogOut className="w-4 h-4" aria-hidden="true" />
                          <span>Tizimdan chiqish</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onOpenAuth("login")}
              aria-label="Kirish"
              title="Hisobga kirish"
              className="sm:hidden w-10 h-10 rounded-full royal-btn-icon text-[var(--royal-gold)] cursor-pointer"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
