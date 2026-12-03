import { useMemo, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import {
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Flame,
  Plus,
  Trash2,
} from "lucide-react";
import type { AttemptRecord } from "../types/quiz";
import {
  addCustomTaskForDay,
  buildMonthCalendarGrid,
  computeCalendarActiveStreak,
  DEFAULT_ACADEMY_TASKS,
  formatUzDateLabel,
  getDayRecord,
  groupAttemptsByDate,
  removeCustomTaskForDay,
  toggleCustomTaskForDay,
  toggleDefaultTaskForDay,
  toDateKey,
  UZ_MONTH_NAMES,
  UZ_WEEKDAYS,
  type CalendarStore,
} from "../utils/trainingCalendar";

interface TrainingCalendarProps {
  history: AttemptRecord[];
  store: CalendarStore;
  onChangeStore: (next: CalendarStore) => void;
  onQuickStartPractice?: () => void;
}

export function TrainingCalendar({
  history,
  store,
  onChangeStore,
  onQuickStartPractice,
}: TrainingCalendarProps) {
  const todayKey = useMemo(() => toDateKey(new Date()), []);
  const now = useMemo(() => new Date(), []);
  const [cursorYear, setCursorYear] = useState(now.getFullYear());
  const [cursorMonth, setCursorMonth] = useState(now.getMonth());
  const [selectedKey, setSelectedKey] = useState(todayKey);
  const [customInput, setCustomInput] = useState("");

  const gridCells = useMemo(
    () =>
      buildMonthCalendarGrid(
        cursorYear,
        cursorMonth,
        store,
        history,
        todayKey
      ),
    [cursorYear, cursorMonth, store, history, todayKey]
  );

  const attemptsByDate = useMemo(() => groupAttemptsByDate(history), [history]);
  const selectedRecord = getDayRecord(store, selectedKey);
  const selectedAttempts = attemptsByDate[selectedKey] ?? [];
  const streakDays = useMemo(
    () => computeCalendarActiveStreak(store, history, todayKey),
    [store, history, todayKey]
  );

  const monthActiveCount = useMemo(
    () => gridCells.filter((c) => c.inMonth && c.isActiveDay).length,
    [gridCells]
  );

  const selectedDoneCount =
    selectedRecord.completedDefaultIds.length +
    selectedRecord.customTasks.filter((t) => t.done).length;
  const selectedTotalCount =
    DEFAULT_ACADEMY_TASKS.length + selectedRecord.customTasks.length;
  const selectedPct =
    selectedTotalCount > 0
      ? Math.round((selectedDoneCount / selectedTotalCount) * 100)
      : 0;

  const shiftMonth = (delta: number) => {
    const dt = new Date(cursorYear, cursorMonth + delta, 1);
    setCursorYear(dt.getFullYear());
    setCursorMonth(dt.getMonth());
  };

  const handleJumpToday = () => {
    setCursorYear(now.getFullYear());
    setCursorMonth(now.getMonth());
    setSelectedKey(todayKey);
  };

  const handleAddCustomTask = (e: FormEvent) => {
    e.preventDefault();
    if (!customInput.trim()) return;
    onChangeStore(addCustomTaskForDay(store, selectedKey, customInput));
    setCustomInput("");
  };

  return (
    <section
      aria-labelledby="training-calendar-heading"
      className="airly-glass rounded-[26px] overflow-hidden"
    >
      {/* Airly Header Bar */}
      <div className="px-5 sm:px-6 py-3 border-b border-[var(--royal-border)] bg-[var(--royal-surface-2)]/90 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--royal-gold)]">
          <CalendarDays className="w-4 h-4" aria-hidden="true" />
          <span>Akademik Modullar · Mashg‘ulotlar Taqvimi</span>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono-num">
          <span className="inline-flex items-center gap-1.5 font-bold text-[var(--royal-neon-accent)]">
            <Flame className="w-3.5 h-3.5 text-[var(--royal-gold)]" aria-hidden="true" />
            <span>{streakDays} kunlik seriya</span>
          </span>
          <span className="text-[var(--royal-muted)] hidden sm:inline">
            Oydagi faol kunlar:{" "}
            <strong className="text-[var(--royal-ink)]">{monthActiveCount}</strong>
          </span>
        </div>
      </div>

      <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive Monthly Grid */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2
                id="training-calendar-heading"
                className="font-display text-2xl font-bold text-[var(--royal-ink)]"
              >
                Mashg‘ulotlar taqvimi
              </h2>
              <p className="text-xs sm:text-sm text-[var(--royal-muted)] mt-0.5">
                Har kunlik o‘quv grafigingizni belgilang va topshirilgan test kunlarini kuzating.
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => shiftMonth(-1)}
                aria-label="Oldingi oy"
                className="p-2 rounded-xl royal-btn-tactile text-[var(--royal-ink)] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="min-w-[126px] text-center font-display text-sm font-bold text-[var(--royal-ink)]">
                {UZ_MONTH_NAMES[cursorMonth]} {cursorYear}
              </span>
              <button
                type="button"
                onClick={() => shiftMonth(1)}
                aria-label="Keyingi oy"
                className="p-2 rounded-xl royal-btn-tactile text-[var(--royal-ink)] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleJumpToday}
                className="ml-1 px-3 py-2 rounded-xl royal-btn-tactile text-xs font-bold text-[var(--royal-gold)] cursor-pointer"
              >
                Bugun
              </button>
            </div>
          </div>

          {/* Weekday Row */}
          <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-bold uppercase tracking-wider text-[var(--royal-muted)]">
            {UZ_WEEKDAYS.map((wd) => (
              <div key={wd} className="py-1">
                {wd}
              </div>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1.5">
            {gridCells.map((cell) => {
              const isSelected = cell.dateKey === selectedKey;
              const fullDone =
                cell.totalTasks > 0 && cell.completedTasks >= cell.totalTasks;
              const hasProgress = cell.completedTasks > 0 || cell.attemptsCount > 0;

              let cellStyle =
                "border-[var(--royal-border)] bg-[var(--royal-surface-2)]/75 text-[var(--royal-ink)] hover:border-[var(--royal-gold-line)]";
              if (!cell.inMonth) {
                cellStyle =
                  "border-transparent bg-transparent text-[var(--royal-muted)]/45 hover:border-[var(--royal-border)]";
              } else if (fullDone) {
                cellStyle =
                  "border-[var(--royal-ok)]/75 bg-[var(--royal-ok-bg)] text-[var(--royal-ink)]";
              } else if (hasProgress) {
                cellStyle =
                  "border-[var(--royal-gold-line)]/70 bg-[var(--royal-surface-2)] text-[var(--royal-ink)]";
              }

              return (
                <button
                  key={cell.dateKey}
                  type="button"
                  onClick={() => setSelectedKey(cell.dateKey)}
                  aria-pressed={isSelected}
                  aria-label={`${formatUzDateLabel(cell.dateKey)}: ${cell.completedTasks} ta vazifa bajarilgan, ${cell.attemptsCount} ta test`}
                  className={`relative min-h-[54px] sm:min-h-[62px] rounded-xl border p-1.5 flex flex-col items-start justify-between text-left transition-all cursor-pointer ${cellStyle} ${
                    isSelected
                      ? "ring-2 ring-[var(--royal-gold-line)] ring-offset-1 ring-offset-[var(--royal-surface)] shadow-[0_6px_16px_-6px_var(--royal-neon-glow)]"
                      : ""
                  }`}
                >
                  <div className="w-full flex items-center justify-between gap-1">
                    <span
                      className={`font-mono-num text-xs font-bold ${
                        cell.isToday ? "text-[var(--royal-gold)]" : ""
                      }`}
                    >
                      {cell.dayNum}
                    </span>
                    {cell.isToday && (
                      <span className="text-[9px] font-bold uppercase text-[var(--royal-gold)]">
                        Bugun
                      </span>
                    )}
                  </div>

                  {cell.inMonth && (cell.completedTasks > 0 || cell.attemptsCount > 0) && (
                    <div className="w-full flex items-center justify-between gap-1 text-[10px] font-mono-num">
                      {cell.completedTasks > 0 ? (
                        <span className="text-[var(--royal-ok)] font-bold">
                          {cell.completedTasks}/{cell.totalTasks}
                        </span>
                      ) : (
                        <span />
                      )}
                      {cell.attemptsCount > 0 && (
                        <span className="text-[var(--royal-neon-accent)] font-bold">
                          {cell.attemptsCount}t
                        </span>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Unboxed Legend */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[var(--royal-muted)] pt-1">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded border border-[var(--royal-gold-line)] bg-[var(--royal-surface-2)]" />
              <span>Qisman bajarilgan / test yechilgan</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded border border-[var(--royal-ok)] bg-[var(--royal-ok-bg)]" />
              <span>Kunlik reja to‘liq bajarilgan</span>
            </span>
          </div>
        </div>

        {/* Right: Selected Day Interactive Schedule & Checklist */}
        <div className="lg:col-span-5 rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/75 p-4 sm:p-5 space-y-4">
          <div className="flex items-start justify-between gap-3 border-b border-[var(--royal-border)] pb-3.5">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--royal-gold)]">
                Tanlangan kun grafigi
              </div>
              <h3 className="font-display text-lg font-bold text-[var(--royal-ink)] mt-0.5">
                {formatUzDateLabel(selectedKey)}
              </h3>
            </div>
            <div className="text-right font-mono-num">
              <div className="text-sm font-bold text-[var(--royal-ink)]">
                {selectedDoneCount}/{selectedTotalCount}
              </div>
              <div className="text-[11px] text-[var(--royal-muted)]">
                {selectedPct}% bajarildi
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="h-2 rounded-full bg-[var(--royal-surface)] border border-[var(--royal-border)] overflow-hidden">
            <motion.div
              animate={{ width: `${selectedPct}%` }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="h-full bg-gradient-to-r from-[var(--royal-gold-line)] to-[var(--royal-ok)]"
            />
          </div>

          {/* Daily Checklist */}
          <div className="space-y-2">
            {DEFAULT_ACADEMY_TASKS.map((task) => {
              const done = selectedRecord.completedDefaultIds.includes(task.id);
              return (
                <button
                  key={task.id}
                  type="button"
                  onClick={() =>
                    onChangeStore(toggleDefaultTaskForDay(store, selectedKey, task.id))
                  }
                  aria-pressed={done}
                  className={`w-full text-left rounded-xl border px-3.5 py-2.5 flex items-start gap-2.5 transition-colors cursor-pointer ${
                    done
                      ? "border-[var(--royal-ok)]/65 bg-[var(--royal-ok-bg)]"
                      : "border-[var(--royal-border)] bg-[var(--royal-surface)] hover:border-[var(--royal-gold-line)]"
                  }`}
                >
                  {done ? (
                    <CheckCircle2
                      className="w-4 h-4 text-[var(--royal-ok)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <Circle
                      className="w-4 h-4 text-[var(--royal-muted)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <div
                      className={`text-xs sm:text-[13px] font-semibold leading-snug ${
                        done
                          ? "line-through text-[var(--royal-muted)]"
                          : "text-[var(--royal-ink)]"
                      }`}
                    >
                      {task.label}
                    </div>
                    <div className="text-[11px] font-mono-num text-[var(--royal-muted)] mt-0.5">
                      Me’yor: {task.targetMinutes} daqiqa
                    </div>
                  </div>
                </button>
              );
            })}

            {selectedRecord.customTasks.map((ct) => (
              <div
                key={ct.id}
                className={`rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-2 ${
                  ct.done
                    ? "border-[var(--royal-ok)]/65 bg-[var(--royal-ok-bg)]"
                    : "border-[var(--royal-border)] bg-[var(--royal-surface)]"
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    onChangeStore(toggleCustomTaskForDay(store, selectedKey, ct.id))
                  }
                  aria-pressed={ct.done}
                  className="flex-1 text-left flex items-center gap-2.5 min-w-0 cursor-pointer"
                >
                  {ct.done ? (
                    <CheckCircle2
                      className="w-4 h-4 text-[var(--royal-ok)] shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <Circle
                      className="w-4 h-4 text-[var(--royal-muted)] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={`text-xs sm:text-[13px] font-semibold truncate ${
                      ct.done
                        ? "line-through text-[var(--royal-muted)]"
                        : "text-[var(--royal-ink)]"
                    }`}
                  >
                    {ct.label}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChangeStore(removeCustomTaskForDay(store, selectedKey, ct.id))
                  }
                  aria-label={`«${ct.label}» mashg‘ulotini o‘chirish`}
                  className="p-1 text-[var(--royal-muted)] hover:text-[var(--royal-bad)] cursor-pointer shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>

          {/* Add Custom Daily Task */}
          <form onSubmit={handleAddCustomTask} className="flex items-center gap-2">
            <label htmlFor="calendar-custom-task" className="sr-only">
              Kundalik qo‘shimcha mashg‘ulot
            </label>
            <input
              id="calendar-custom-task"
              type="text"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="Shaxsiy kunlik reja qo‘shish..."
              className="flex-1 min-w-0 px-3 py-2 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface)] text-xs text-[var(--royal-ink)] placeholder:text-[var(--royal-muted)] focus:outline-none focus:border-[var(--royal-gold-line)]"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl royal-btn-tactile text-xs font-bold text-[var(--royal-gold)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Qo‘shish</span>
            </button>
          </form>

          {/* Completed Tests Logged on Selected Day */}
          <div className="pt-3 border-t border-[var(--royal-border)] space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[var(--royal-ink)]">
                Shu kungi topshirilgan testlar ({selectedAttempts.length})
              </span>
              {onQuickStartPractice && (
                <button
                  type="button"
                  onClick={onQuickStartPractice}
                  className="font-bold text-[var(--royal-gold)] hover:underline cursor-pointer"
                >
                  Mashqni boshlash →
                </button>
              )}
            </div>

            {selectedAttempts.length === 0 ? (
              <p className="text-xs text-[var(--royal-muted)]">
                Bu kunda hali yakunlangan test natijalari qayd etilmagan.
              </p>
            ) : (
              <ul className="space-y-1.5 max-h-28 overflow-y-auto pr-1">
                {selectedAttempts.slice(0, 4).map((att) => (
                  <li
                    key={att.id}
                    className="flex items-center justify-between gap-2 text-xs rounded-lg border border-[var(--royal-border)] bg-[var(--royal-surface)] px-2.5 py-1.5"
                  >
                    <span className="truncate font-medium text-[var(--royal-ink)]">
                      {att.title}
                    </span>
                    <span className="font-mono-num font-bold text-[var(--royal-gold)] shrink-0">
                      {att.percentage}%
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
