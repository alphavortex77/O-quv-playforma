import { useMemo, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  PlusCircle,
  X,
} from "lucide-react";
import { usePlatformConfig } from "../contexts/PlatformConfigContext";
import type { AppView } from "../types/quiz";
import { hasAdminPermission } from "../utils/platformConfig";
import {
  buildCalendarMonthGrid,
  CLASS_TARGET_VIEW_LABELS,
  filterClassesForCalendarView,
  formatUzbekDateLabel,
  formatUzbekMonthTitle,
  getScheduledDateSet,
  getTashkentTodayKey,
  UZBEK_SHORT_WEEKDAYS,
} from "../utils/upcomingClasses";

interface UpcomingClassesCalendarProps {
  onNavigate: (view: AppView) => void;
  onManageClasses?: () => void;
}

export function UpcomingClassesCalendar({
  onNavigate,
  onManageClasses,
}: UpcomingClassesCalendarProps) {
  const { scheduledClasses, classesLoading, sessionUser } = usePlatformConfig();
  const todayKey = useMemo(() => getTashkentTodayKey(), []);
  const [initialYear, initialMonth] = useMemo(() => {
    const [y, m] = todayKey.split("-").map(Number);
    return [y || 2026, (m ? m - 1 : 0) % 12];
  }, [todayKey]);

  const [displayYear, setDisplayYear] = useState<number>(initialYear);
  const [displayMonth, setDisplayMonth] = useState<number>(initialMonth);
  const [selectedDateKey, setSelectedDateKey] = useState<string | null>(null);

  const canManageClasses = hasAdminPermission(sessionUser, "manage_sections");

  const gridCells = useMemo(
    () => buildCalendarMonthGrid(displayYear, displayMonth),
    [displayYear, displayMonth]
  );

  const scheduledDates = useMemo(
    () => getScheduledDateSet(scheduledClasses, false),
    [scheduledClasses]
  );

  const visibleClasses = useMemo(
    () =>
      filterClassesForCalendarView(scheduledClasses, {
        selectedDateKey,
        todayKey,
        includeUnpublished: false,
      }),
    [scheduledClasses, selectedDateKey, todayKey]
  );

  const handlePrevMonth = () => {
    if (displayMonth === 0) {
      setDisplayYear((y) => y - 1);
      setDisplayMonth(11);
    } else {
      setDisplayMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (displayMonth === 11) {
      setDisplayYear((y) => y + 1);
      setDisplayMonth(0);
    } else {
      setDisplayMonth((m) => m + 1);
    }
  };

  const handleJumpToday = () => {
    setDisplayYear(initialYear);
    setDisplayMonth(initialMonth);
    setSelectedDateKey(todayKey);
  };

  const isViewingCurrentMonth =
    displayYear === initialYear && displayMonth === initialMonth;

  return (
    <aside
      data-testid="upcoming-classes-calendar"
      aria-label="Yaqinlashayotgan darslar kalendari"
      className="airly-glass rounded-[26px] p-4 space-y-4 w-full"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="ios-icon-badge w-8 h-8 bg-gradient-to-br from-[#ff3b30] to-[#ff6b6b] text-white shrink-0">
            <CalendarDays className="w-4 h-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h3 className="font-display text-[13.5px] font-bold text-[var(--royal-ink)] truncate">
              Darslar jadvali
            </h3>
            <p className="text-[10.5px] text-[var(--royal-muted)] truncate">
              Toshkent vaqti (UTC+5)
            </p>
          </div>
        </div>

        {canManageClasses && onManageClasses && (
          <button
            type="button"
            onClick={onManageClasses}
            title="Dars jadvalini boshqarish"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl royal-btn-tactile !min-h-[30px] text-[11px] font-semibold text-[var(--royal-gold)] cursor-pointer shrink-0"
          >
            <PlusCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Tahrir</span>
          </button>
        )}
      </div>

      {/* Month Switcher */}
      <div className="flex items-center justify-between gap-2 px-1">
        <span className="text-xs font-bold text-[var(--royal-ink)] truncate">
          {formatUzbekMonthTitle(displayYear, displayMonth)}
        </span>
        <div className="flex items-center gap-1 shrink-0">
          {!isViewingCurrentMonth && (
            <button
              type="button"
              onClick={handleJumpToday}
              data-testid="calendar-today-btn"
              className="px-2 py-1 rounded-lg royal-btn-outline !min-h-[26px] text-[10.5px] font-bold text-[var(--royal-neon-accent)] cursor-pointer"
            >
              Bugun
            </button>
          )}
          <button
            type="button"
            onClick={handlePrevMonth}
            aria-label="Oldingi oy"
            className="w-7 h-7 rounded-lg royal-btn-ghost flex items-center justify-center text-[var(--royal-muted)] hover:text-[var(--royal-ink)] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNextMonth}
            aria-label="Keyingi oy"
            className="w-7 h-7 rounded-lg royal-btn-ghost flex items-center justify-center text-[var(--royal-muted)] hover:text-[var(--royal-ink)] cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Compact Month Grid */}
      <div className="rounded-2xl border border-[var(--royal-border)]/80 bg-[var(--royal-surface-2)]/70 p-2.5">
        <div className="grid grid-cols-7 gap-1 mb-1.5">
          {UZBEK_SHORT_WEEKDAYS.map((wd) => (
            <div
              key={wd}
              className="text-center text-[10px] font-bold uppercase tracking-wider text-[var(--royal-muted)]"
            >
              {wd}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {gridCells.map((cell) => {
            const isToday = cell.dateKey === todayKey;
            const isSelected = cell.dateKey === selectedDateKey;
            const hasClass = scheduledDates.has(cell.dateKey);

            return (
              <button
                key={cell.dateKey}
                type="button"
                onClick={() =>
                  setSelectedDateKey((prev) => (prev === cell.dateKey ? null : cell.dateKey))
                }
                aria-label={formatUzbekDateLabel(cell.dateKey)}
                aria-pressed={isSelected}
                className={`relative h-8 w-8 mx-auto rounded-full flex flex-col items-center justify-center text-[11.5px] font-mono-num transition-all active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--btn-grad-from)] ${
                  isSelected
                    ? "bg-[#007aff] text-white font-bold shadow-[0_6px_14px_-4px_rgba(0,122,255,0.65)]"
                    : isToday
                      ? "bg-[#007aff]/15 border border-[#007aff]/50 text-[#007aff] dark:text-[#60a5fa] font-bold"
                      : cell.inCurrentMonth
                        ? "text-[var(--royal-ink)] hover:bg-[var(--royal-surface)]/95 font-medium"
                        : "text-[var(--royal-muted)]/45 hover:bg-[var(--royal-surface)]/45"
                }`}
              >
                <span>{cell.dayNumber}</span>
                {hasClass && (
                  <span
                    aria-hidden="true"
                    className={`w-1.5 h-1.5 rounded-full mt-0.5 ${
                      isSelected
                        ? "bg-white"
                        : "bg-[var(--royal-gold)] shadow-[0_0_6px_var(--royal-gold-line)]"
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Date Filter Chip */}
      {selectedDateKey && (
        <div className="flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-[var(--btn-grad-from)]/12 border border-[var(--btn-grad-from)]/30 text-[11px]">
          <span className="font-semibold text-[var(--royal-ink)]">
            Sana: {formatUzbekDateLabel(selectedDateKey)}
          </span>
          <button
            type="button"
            onClick={() => setSelectedDateKey(null)}
            className="inline-flex items-center gap-1 text-[var(--royal-neon-accent)] font-semibold hover:underline cursor-pointer"
          >
            <X className="w-3 h-3" />
            <span>Barchasi</span>
          </button>
        </div>
      )}

      {/* Scheduled Class List / Loading / Honest Empty State */}
      <div className="space-y-2.5">
        {classesLoading ? (
          <div className="space-y-2" aria-busy="true">
            <div className="h-16 rounded-2xl skeleton-shimmer" />
            <div className="h-16 rounded-2xl skeleton-shimmer" />
          </div>
        ) : visibleClasses.length === 0 ? (
          <div
            data-testid="calendar-empty-state"
            className="rounded-2xl border border-dashed border-[var(--royal-border)] bg-[var(--royal-surface-2)]/55 px-3.5 py-5 text-center space-y-1.5"
          >
            <p className="text-xs font-semibold text-[var(--royal-ink)]">
              Hozircha rejalashtirilgan darslar yo'q.
            </p>
            <p className="text-[11px] text-[var(--royal-muted)] leading-relaxed">
              {selectedDateKey
                ? "Ushbu sanaga belgilangan dars mavjud emas."
                : canManageClasses
                  ? "Yangi dars qo‘shish uchun yuqoridagi Tahrir tugmasini bosing."
                  : "Administrator tomonidan yangi mashg‘ulotlar qo‘shilgach shu yerda ko‘rinadi."}
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {visibleClasses.slice(0, 6).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.targetView)}
                className="w-full text-left rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/85 hover:border-[var(--btn-grad-from)]/60 hover:-translate-y-0.5 active:scale-[0.99] p-3 space-y-1.5 transition-all group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--btn-grad-from)]"
              >
                <div className="flex items-center justify-between gap-2 text-[10.5px]">
                  <span className="font-mono-num font-bold text-[var(--royal-gold)]">
                    {formatUzbekDateLabel(item.dateKey)} · {item.startTime}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono-num text-[var(--royal-muted)]">
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    {item.durationMinutes} daq
                  </span>
                </div>

                <div className="text-[12.5px] font-bold text-[var(--royal-ink)] group-hover:text-[var(--royal-neon-accent)] transition-colors line-clamp-2">
                  {item.title}
                </div>

                {item.description && (
                  <p className="text-[11px] text-[var(--royal-muted)] line-clamp-2 leading-snug">
                    {item.description}
                  </p>
                )}

                <div className="flex items-center justify-between pt-0.5 text-[11px]">
                  <span className="px-2 py-0.5 rounded-lg bg-[var(--btn-grad-from)]/12 text-[var(--royal-neon-accent)] font-semibold truncate max-w-[160px]">
                    {item.subject}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[var(--royal-muted)] group-hover:text-[var(--royal-ink)]">
                    <span>{CLASS_TARGET_VIEW_LABELS[item.targetView] ?? "Bo‘lim"}</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
