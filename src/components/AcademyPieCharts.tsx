import { memo, useMemo, useState } from "react";
import * as d3 from "d3";
import { motion } from "motion/react";
import { PieChart, Play } from "lucide-react";
import type { AttemptRecord, CategoryId } from "../types/quiz";
import { computeAcademyPieData, type AcademyPieSlice } from "../utils/analyticsEngine";

interface AcademyPieChartsProps {
  history: readonly AttemptRecord[];
  categoryCounts: Record<CategoryId, number>;
  onPracticeCategory: (cat: CategoryId) => void;
  onOpenQurollar: () => void;
}

export const AcademyPieCharts = memo(function AcademyPieCharts({
  history,
  categoryCounts,
  onPracticeCategory,
  onOpenQurollar,
}: AcademyPieChartsProps) {
  const [hoveredCat, setHoveredCat] = useState<CategoryId | null>(null);

  const pieModel = useMemo(
    () =>
      computeAcademyPieData(history, {
        ...categoryCounts,
        weapons: 1800,
      }),
    [history, categoryCounts]
  );

  const d3Arcs = useMemo(() => {
    const pieGen = d3
      .pie<AcademyPieSlice>()
      .value((d) => Math.max(1, d.shareValue))
      .sort(null)
      .padAngle(0.028);

    const arcGen = d3
      .arc<d3.PieArcDatum<AcademyPieSlice>>()
      .innerRadius(58)
      .outerRadius(104)
      .cornerRadius(6);

    const hoverArcGen = d3
      .arc<d3.PieArcDatum<AcademyPieSlice>>()
      .innerRadius(58)
      .outerRadius(112)
      .cornerRadius(6);

    const computed = pieGen(pieModel.slices);
    return computed.map((arcDatum) => ({
      data: arcDatum.data,
      path: arcGen(arcDatum) ?? "",
      hoverPath: hoverArcGen(arcDatum) ?? "",
      percentage:
        pieModel.slices.reduce((sum, s) => sum + Math.max(1, s.shareValue), 0) > 0
          ? Math.round(
              (Math.max(1, arcDatum.data.shareValue) /
                pieModel.slices.reduce((sum, s) => sum + Math.max(1, s.shareValue), 0)) *
                100
            )
          : 0,
    }));
  }, [pieModel.slices]);

  // Mini D3 radial pie arcs for each individual subject card
  const miniRingArcs = useMemo(() => {
    const miniPie = d3
      .pie<number>()
      .value((d) => d)
      .sort(null);
    const miniArc = d3
      .arc<d3.PieArcDatum<number>>()
      .innerRadius(18)
      .outerRadius(26)
      .cornerRadius(3);

    return pieModel.slices.map((slice) => {
      const val = pieModel.hasAttempts ? slice.masteryPct : 100;
      const clamped = Math.max(0, Math.min(100, val));
      const parts = miniPie([clamped, Math.max(0, 100 - clamped)]);
      return {
        cat: slice.cat,
        fgPath: miniArc(parts[0]) ?? "",
        bgPath: miniArc(parts[1]) ?? "",
      };
    });
  }, [pieModel.slices, pieModel.hasAttempts]);

  const activeSlice =
    pieModel.slices.find((s) => s.cat === hoveredCat) ?? pieModel.slices[0];

  const handleTriggerSlice = (cat: CategoryId) => {
    if (cat === "weapons") {
      onOpenQurollar();
    } else {
      onPracticeCategory(cat);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      aria-labelledby="academy-pie-heading"
      className="airly-glass rounded-[26px] overflow-hidden"
    >
      <div className="px-5 py-3 border-b border-[var(--royal-border)] bg-[var(--royal-surface-2)]/90 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--royal-gold)]">
          <PieChart className="w-4 h-4" aria-hidden="true" />
          <span id="academy-pie-heading">
            Fanlar kesimidagi o‘zlashtirish diagrammasi (D3.js)
          </span>
        </div>
        <span className="text-[11px] font-mono-num text-[var(--royal-muted)]">
          {pieModel.hasAttempts
            ? `Jami yechilgan: ${pieModel.totalAnswered} ta savol · Aniqlik ${pieModel.overallAccuracyPct}%`
            : "Tayyorgarlik bazasi taqsimoti (2 500 savol)"}
        </span>
      </div>

      <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
        {/* Main D3 Interactive Pie / Donut Chart */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <div className="relative w-60 h-60 sm:w-64 sm:h-64">
            <svg
              viewBox="-122 -122 244 244"
              className="w-full h-full overflow-visible"
              role="img"
              aria-label="Akademik modullar fanlari o‘zlashtirish doiraviy diagrammasi"
            >
              {d3Arcs.map((item) => {
                const isActive = hoveredCat === item.data.cat;
                return (
                  <path
                    key={item.data.cat}
                    d={isActive ? item.hoverPath : item.path}
                    fill={item.data.color}
                    fillOpacity={hoveredCat && !isActive ? 0.55 : 0.94}
                    stroke="var(--royal-surface)"
                    strokeWidth={1.5}
                    onMouseEnter={() => setHoveredCat(item.data.cat)}
                    onMouseLeave={() => setHoveredCat(null)}
                    onClick={() => handleTriggerSlice(item.data.cat)}
                    className="cursor-pointer transition-all duration-200"
                  >
                    <title>
                      {item.data.label}: {pieModel.hasAttempts ? `${item.data.masteryPct}% aniqlik (${item.data.correct}/${item.data.solvedTotal})` : `${item.data.bankTotal} savol`}
                    </title>
                  </path>
                );
              })}
            </svg>

            {/* Center Dynamic Readout */}
            <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center text-center px-6">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--royal-muted)]">
                {activeSlice.shortLabel}
              </span>
              <span className="font-mono-num text-2xl font-bold text-[var(--royal-ink)] mt-0.5">
                {pieModel.hasAttempts
                  ? `${activeSlice.masteryPct}%`
                  : activeSlice.bankTotal}
              </span>
              <span className="text-[11px] font-mono-num text-[var(--royal-gold)] mt-0.5">
                {pieModel.hasAttempts
                  ? `${activeSlice.correct}/${activeSlice.solvedTotal} to‘g‘ri`
                  : "savol bazada"}
              </span>
            </div>
          </div>

          <p className="text-xs text-[var(--royal-muted)] text-center mt-2">
            Sektor ustiga bosing — shu fan bo‘yicha mashq darhol ochiladi.
          </p>
        </div>

        {/* 6 Individual Subject Mini Pie Cards */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {pieModel.slices.map((slice, idx) => {
            const mini = miniRingArcs[idx];
            const isHovered = hoveredCat === slice.cat;
            return (
              <motion.button
                key={slice.cat}
                type="button"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.24,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => setHoveredCat(slice.cat)}
                onMouseLeave={() => setHoveredCat(null)}
                onClick={() => handleTriggerSlice(slice.cat)}
                className={`royal-card-interactive text-left rounded-2xl p-4 flex items-center gap-3.5 cursor-pointer ${
                  isHovered ? "border-[var(--royal-gold-line)]" : ""
                }`}
              >
                {/* Mini D3 Pie Ring per Subject */}
                <div className="relative w-14 h-14 shrink-0">
                  <svg viewBox="-28 -28 56 56" className="w-full h-full">
                    {mini.bgPath && (
                      <path
                        d={mini.bgPath}
                        fill="var(--royal-border)"
                        fillOpacity={0.45}
                      />
                    )}
                    {mini.fgPath && (
                      <path
                        d={mini.fgPath}
                        fill={slice.color}
                        fillOpacity={pieModel.hasAttempts && slice.solvedTotal === 0 ? 0.25 : 0.95}
                      />
                    )}
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center font-mono-num text-[11px] font-bold text-[var(--royal-ink)]">
                    {pieModel.hasAttempts ? `${slice.masteryPct}%` : `${Math.round((slice.bankTotal / 2500) * 100)}%`}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-[var(--royal-ink)] truncate">
                      {slice.shortLabel}
                    </span>
                    <Play className="w-3.5 h-3.5 text-[var(--royal-gold)] shrink-0" aria-hidden="true" />
                  </div>
                  <div className="text-xs font-mono-num text-[var(--royal-muted)] mt-0.5">
                    {slice.solvedTotal > 0
                      ? `${slice.correct}/${slice.solvedTotal} to‘g‘ri (${slice.masteryPct}%)`
                      : `${slice.bankTotal} savol tayyor`}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
});
