import { useMemo, useState } from "react";
import * as d3 from "d3";
import { Activity, Calendar } from "lucide-react";
import type { AttemptRecord } from "../types/quiz";
import {
  HEATMAP_LEVEL_LABELS,
  HEATMAP_WEEKDAY_LABELS,
  computeWeeklyHeatmapData,
  type HeatmapDayCell,
  type HeatmapLevel,
} from "../utils/weeklyHeatmap";

interface WeeklyEngagementHeatmapProps {
  history: readonly AttemptRecord[];
  dailyCompletedDates?: readonly string[];
  weeks?: number;
}

const LEVEL_SWATCH_CLASSES: Record<HeatmapLevel, string> = {
  0: "fill-[var(--royal-surface-2)] stroke-[var(--royal-border)]",
  1: "fill-[#3B82F6]/38 stroke-[#3B82F6]/55",
  2: "fill-[#8B5CF6]/72 stroke-[#A78BFA]/85",
  3: "fill-[#A78BFA] stroke-[#C4B5FD]",
};

const LEVEL_HEX_DARK: Record<HeatmapLevel, string> = {
  0: "#201D30",
  1: "rgba(59, 130, 246, 0.45)",
  2: "rgba(139, 92, 246, 0.78)",
  3: "#A78BFA",
};

export function WeeklyEngagementHeatmap({
  history,
  dailyCompletedDates = [],
  weeks = 14,
}: WeeklyEngagementHeatmapProps) {
  const [hoveredCell, setHoveredCell] = useState<HeatmapDayCell | null>(null);

  const summary = useMemo(
    () => computeWeeklyHeatmapData(history, dailyCompletedDates, { weeks }),
    [history, dailyCompletedDates, weeks]
  );

  // D3 linear scales map week column & weekday row to exact SVG coordinates
  const cellSize = 16;
  const cellGap = 5;
  const labelWidth = 26;
  const topPad = 8;
  const step = cellSize + cellGap;
  const svgWidth = labelWidth + summary.weeksCount * step + 4;
  const svgHeight = topPad + 7 * step + 4;

  const { xScale, yScale, colorScale } = useMemo(() => {
    const x = d3
      .scaleLinear()
      .domain([0, Math.max(1, summary.weeksCount - 1)])
      .range([labelWidth, labelWidth + Math.max(0, summary.weeksCount - 1) * step]);

    const y = d3
      .scaleLinear()
      .domain([0, 6])
      .range([topPad, topPad + 6 * step]);

    const c = d3
      .scaleOrdinal<HeatmapLevel, string>()
      .domain([0, 1, 2, 3])
      .range([
        LEVEL_HEX_DARK[0],
        LEVEL_HEX_DARK[1],
        LEVEL_HEX_DARK[2],
        LEVEL_HEX_DARK[3],
      ]);

    return { xScale: x, yScale: y, colorScale: c };
  }, [summary.weeksCount, step]);

  const activeInfo = hoveredCell ?? summary.cells[summary.cells.length - 1] ?? null;

  return (
    <section
      aria-labelledby="weekly-heatmap-heading"
      data-testid="weekly-engagement-heatmap"
      className="royal-card rounded-3xl p-5 sm:p-6 space-y-4"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--royal-gold)]">
            <Activity className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Haftalik faollik xaritasi · D3</span>
          </div>
          <h2
            id="weekly-heatmap-heading"
            className="font-display text-lg sm:text-xl font-bold text-[var(--royal-ink)]"
          >
            O‘quv faolligi va barqarorlik
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono-num">
          <span className="px-2.5 py-1 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/85 text-[var(--royal-ink)] font-semibold">
            {summary.totalSolvedInRange} savol ({summary.weeksCount} hafta)
          </span>
          <span className="text-[var(--royal-muted)]">
            Faol kunlar: <strong className="text-[var(--royal-neon-accent)]">{summary.activeDaysInRange}</strong>
          </span>
        </div>
      </div>

      {/* Interactive D3 SVG Heatmap Matrix */}
      <div className="rounded-2xl border border-[var(--royal-border)]/80 bg-[var(--royal-surface-2)]/65 p-3.5 sm:p-4 overflow-x-auto">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full min-w-[340px] max-h-[190px]"
          role="img"
          aria-label="Haftalik o‘quv faolligi issiqlik xaritasi"
        >
          {/* Weekday labels */}
          {HEATMAP_WEEKDAY_LABELS.map((wd, rowIdx) => (
            <text
              key={wd}
              x={0}
              y={yScale(rowIdx) + cellSize / 2 + 3.5}
              className="fill-[var(--royal-muted)] text-[10px] font-semibold"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              {wd}
            </text>
          ))}

          {/* Matrix Cells */}
          {summary.cells.map((cell) => {
            const cx = xScale(cell.weekIndex);
            const cy = yScale(cell.dayOfWeek);
            const isHovered = hoveredCell?.dateKey === cell.dateKey;
            const swatchFill = cell.level === 0 ? undefined : colorScale(cell.level);

            return (
              <rect
                key={cell.dateKey}
                x={cx}
                y={cy}
                width={cellSize}
                height={cellSize}
                rx={4}
                ry={4}
                tabIndex={0}
                data-level={cell.level}
                aria-label={`${cell.labelUz}: ${cell.solvedQuestions} savol (${cell.levelLabel})`}
                onMouseEnter={() => setHoveredCell(cell)}
                onFocus={() => setHoveredCell(cell)}
                onMouseLeave={() => setHoveredCell(null)}
                style={swatchFill ? { fill: swatchFill } : undefined}
                className={`cursor-pointer transition-all duration-150 outline-none ${
                  cell.level === 0 ? LEVEL_SWATCH_CLASSES[0] : "stroke-white/15"
                } ${
                  isHovered || cell.isToday
                    ? "stroke-[1.6px] stroke-[var(--royal-neon-accent)]"
                    : "stroke-[0.75px]"
                }`}
              >
                <title>
                  {cell.labelUz} · {cell.solvedQuestions} savol · {cell.attemptsCount} urinish ({cell.levelLabel})
                </title>
              </rect>
            );
          })}
        </svg>
      </div>

      {/* Interactive Tooltip Summary Strip & Uzbek Legend */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5 text-xs">
        <div
          data-testid="heatmap-active-detail"
          className="inline-flex items-center gap-2 text-[var(--royal-muted)]"
        >
          <Calendar className="w-3.5 h-3.5 text-[var(--royal-gold)] shrink-0" aria-hidden="true" />
          {activeInfo ? (
            <span>
              <strong className="text-[var(--royal-ink)] font-semibold">
                {activeInfo.labelUz}
                {activeInfo.isToday ? " (Bugun)" : ""}
              </strong>
              {" — "}
              <span className="font-mono-num text-[var(--royal-neon-accent)] font-semibold">
                {activeInfo.solvedQuestions} savol
              </span>
              {activeInfo.attemptsCount > 0 && (
                <span className="font-mono-num">
                  {" "}
                  ({activeInfo.attemptsCount} urinish · {activeInfo.avgAccuracyPct ?? 0}%)
                </span>
              )}
              {" · "}
              <span>{activeInfo.levelLabel}</span>
            </span>
          ) : (
            <span>Kunlik tafsilot uchun katakchani tanlang</span>
          )}
        </div>

        {/* 4-tier Uzbek Intensity Legend */}
        <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-medium text-[var(--royal-muted)]">
          {([0, 1, 2, 3] as HeatmapLevel[]).map((lvl) => (
            <span key={lvl} className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className={`w-3 h-3 rounded-[4px] border ${
                  lvl === 0
                    ? "bg-[var(--royal-surface-2)] border-[var(--royal-border)]"
                    : "border-white/20"
                }`}
                style={lvl === 0 ? undefined : { backgroundColor: LEVEL_HEX_DARK[lvl] }}
              />
              <span>{HEATMAP_LEVEL_LABELS[lvl]}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
