import { useMemo, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Activity,
  ArrowLeft,
  ArrowUpRight,
  Award,
  BarChart3,
  Clock,
  Crown,
  ExternalLink,
  Filter,
  Globe,
  Layers,
  Medal,
  Search,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Users,
} from "lucide-react";
import { usePlatformConfig } from "../contexts/PlatformConfigContext";
import type { AppView, AttemptRecord } from "../types/quiz";
import {
  computePerformanceDashboardData,
  computePerformanceLeaderboard,
} from "../utils/analyticsEngine";
import { AnimatedCounter } from "./AnimatedCounter";
import { SectionHero } from "./SectionHero";
import { WeeklyEngagementHeatmap } from "./WeeklyEngagementHeatmap";

type TrackFilter = "all" | "academy" | "dtm" | "sertifikat";

interface GroundingSource {
  title: string;
  uri: string;
}

interface PerformanceDashboardViewProps {
  history: readonly AttemptRecord[];
  currentUserName?: string;
  isCloudSynced?: boolean;
  onNavigate: (view: AppView) => void;
}

const FILTER_OPTIONS: ReadonlyArray<{ id: TrackFilter; label: string }> = [
  { id: "all", label: "Barchasi" },
  { id: "academy", label: "Akademik Modullar" },
  { id: "dtm", label: "DTM" },
  { id: "sertifikat", label: "Sertifikat" },
];

export function PerformanceDashboardView({
  history,
  currentUserName,
  isCloudSynced = false,
  onNavigate,
}: PerformanceDashboardViewProps) {
  const { effectiveConfig } = usePlatformConfig();
  const [trackFilter, setTrackFilter] = useState<TrackFilter>("all");
  const [studyQuery, setStudyQuery] = useState("");
  const [studySubject, setStudySubject] = useState("Umumiy fanlar");
  const [studyLoading, setStudyLoading] = useState(false);
  const [studyAnswer, setStudyAnswer] = useState<string | null>(null);
  const [studySources, setStudySources] = useState<GroundingSource[]>([]);
  const [studyError, setStudyError] = useState<string | null>(null);

  const filteredHistory = useMemo(() => {
    if (trackFilter === "all") return history;
    if (trackFilter === "dtm") return history.filter((h) => h.kind === "dtm");
    if (trackFilter === "sertifikat") {
      return history.filter((h) => h.kind === "sertifikat");
    }
    return history.filter((h) => h.kind !== "dtm" && h.kind !== "sertifikat");
  }, [history, trackFilter]);

  const dashboard = useMemo(
    () => computePerformanceDashboardData(filteredHistory),
    [filteredHistory]
  );

  const overallDashboard = useMemo(
    () => computePerformanceDashboardData(history),
    [history]
  );

  const leaderboard = useMemo(
    () => computePerformanceLeaderboard(filteredHistory, currentUserName, trackFilter),
    [filteredHistory, currentUserName, trackFilter]
  );

  const radarData = useMemo(
    () =>
      dashboard.categoryStats.map((cat) => ({
        subject: cat.shortLabel,
        accuracy: cat.accuracyPct,
        solved: cat.totalAnswered,
      })),
    [dashboard.categoryStats]
  );

  const heroCfg = effectiveConfig.heroes.dashboard;

  const handleStudySearch = async (e: FormEvent) => {
    e.preventDefault();
    const q = studyQuery.trim();
    if (q.length < 3) {
      setStudyError("Iltimos, kamida 3 ta belgidan iborat o‘quv savolini kiriting.");
      return;
    }
    setStudyLoading(true);
    setStudyError(null);
    try {
      const resp = await fetch("/api/ai/search-study", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q, subject: studySubject }),
      });
      const data = (await resp.json()) as {
        answer?: string;
        sources?: GroundingSource[];
        error?: string;
      };
      if (!resp.ok) {
        throw new Error(data.error || "Ma’lumot olishda xatolik yuz berdi.");
      }
      setStudyAnswer(data.answer ?? "");
      setStudySources(Array.isArray(data.sources) ? data.sources : []);
    } catch (err) {
      setStudyError(
        err instanceof Error
          ? err.message
          : "Tarmoq yoki server bilan bog‘lanishda xatolik."
      );
    } finally {
      setStudyLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Navigation Back & Filter Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[var(--royal-border)]">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate("platform")}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl royal-btn-tactile text-xs font-bold text-[var(--royal-ink)] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[var(--royal-gold)]" aria-hidden="true" />
            <span>Asosiy sahifa</span>
          </button>
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--royal-gold)]">
            Samaradorlik va Analitika · Recharts
          </span>
          {isCloudSynced && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-[var(--royal-ok)]/50 bg-[var(--royal-ok-bg)] text-[10px] font-semibold text-[var(--royal-ok)]">
              Bulut bilan sinxronlangan
            </span>
          )}
        </div>

        {/* Category Track Filter Controls */}
        <div
          role="group"
          aria-label="Yo‘nalish bo‘yicha filtrlash"
          className="flex flex-wrap lg:flex-nowrap shrink-0 items-center gap-1 p-1.5 rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface)]/85"
        >
          <Filter className="w-3.5 h-3.5 text-[var(--royal-muted)] ml-2 mr-1" aria-hidden="true" />
          {FILTER_OPTIONS.map((opt) => {
            const active = trackFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => setTrackFilter(opt.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-all ${
                  active
                    ? "royal-btn-primary !min-h-0"
                    : "royal-btn-ghost text-[var(--royal-muted)] hover:text-[var(--royal-ink)]"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bespoke SectionHero for Samaradorlik */}
      {heroCfg.visible && (
        <SectionHero
          titlebarLabel="Samaradorlik · Analitika Observatoriyasi"
          titlebarCounter={`${dashboard.totalAttempts} urinish`}
          titlebarIcon={BarChart3}
          badge={heroCfg.badge}
          title={heroCfg.title}
          description={heroCfg.description}
          stats={[
            { label: "Jami urinishlar", value: `${dashboard.totalAttempts} ta`, accent: "gold" },
            { label: "O‘rtacha aniqlik", value: `${dashboard.overallAccuracyPct}%`, accent: "neon" },
            { label: "Eng yuqori", value: `${dashboard.bestPercentage}%`, accent: "ink" },
          ]}
          primaryAction={{
            label: heroCfg.primaryCtaLabel,
            icon: ArrowUpRight,
            onClick: () => onNavigate("home"),
          }}
          secondaryActions={
            <>
              <button
                type="button"
                onClick={() => onNavigate("dtm")}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[13px] royal-btn-tactile text-xs font-bold text-[var(--royal-ink)] cursor-pointer"
              >
                <span>DTM Trening</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate("sertifikat")}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[13px] royal-btn-tactile text-xs font-bold text-[var(--royal-ink)] cursor-pointer"
              >
                <span>Milliy Sertifikat</span>
              </button>
            </>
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

      {/* KPI Cards Strip */}
      <section aria-label="Asosiy samaradorlik ko‘rsatkichlari" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="royal-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--royal-muted)]">
            <span>Jami urinishlar</span>
            <Layers className="w-4 h-4 text-[var(--royal-gold)]" aria-hidden="true" />
          </div>
          <div className="font-mono-num text-2xl sm:text-3xl font-bold text-[var(--royal-ink)] mt-2">
            <AnimatedCounter value={dashboard.totalAttempts} suffix=" ta" />
          </div>
          <div className="text-[11px] text-[var(--royal-muted)] mt-1 font-mono-num">
            {dashboard.totalAnswered} ta yechilgan savol
          </div>
        </div>

        <div className="royal-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--royal-muted)]">
            <span>O‘rtacha aniqlik</span>
            <Target className="w-4 h-4 text-[var(--royal-ok)]" aria-hidden="true" />
          </div>
          <div className="font-mono-num text-2xl sm:text-3xl font-bold text-[var(--royal-ok)] mt-2">
            <AnimatedCounter value={dashboard.overallAccuracyPct} suffix="%" />
          </div>
          <div className="text-[11px] text-[var(--royal-muted)] mt-1">
            To‘g‘ri javoblar ulushi
          </div>
        </div>

        <div className="royal-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--royal-muted)]">
            <span>Eng yuqori natija</span>
            <Award className="w-4 h-4 text-[var(--royal-gold)]" aria-hidden="true" />
          </div>
          <div className="font-mono-num text-2xl sm:text-3xl font-bold text-[var(--royal-gold)] mt-2">
            <AnimatedCounter value={dashboard.bestPercentage} suffix="%" />
          </div>
          <div className="text-[11px] text-[var(--royal-muted)] mt-1">
            Maksimal sessiya rekordi
          </div>
        </div>

        <div className="royal-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--royal-muted)]">
            <span>Mashg‘ulot vaqti</span>
            <Clock className="w-4 h-4 text-[var(--royal-neon-accent)]" aria-hidden="true" />
          </div>
          <div className="font-mono-num text-2xl sm:text-3xl font-bold text-[var(--royal-neon-accent)] mt-2">
            <AnimatedCounter value={dashboard.totalStudyMinutes} suffix=" daq" />
          </div>
          <div className="text-[11px] text-[var(--royal-muted)] mt-1">
            Umumiy faol tayyorgarlik
          </div>
        </div>
      </section>

      {/* Track Summary Strip */}
      <section aria-label="Yo‘nalishlar bo‘yicha qisqacha xulosa" className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {overallDashboard.trackSummaries.map((tr) => (
          <div key={tr.id} className="royal-card rounded-2xl p-5 flex items-center justify-between gap-4">
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: tr.accentColor }}
                  aria-hidden="true"
                />
                <h2 className="font-display text-base font-bold text-[var(--royal-ink)] truncate">
                  {tr.title}
                </h2>
              </div>
              <div className="text-xs text-[var(--royal-muted)] font-mono-num">
                {tr.attempts} urinish · {tr.solvedQuestions} savol
              </div>
            </div>
            <div className="text-right shrink-0">
              <div
                className="font-mono-num text-xl font-bold"
                style={{ color: tr.accentColor }}
              >
                {tr.averagePct}%
              </div>
              <div className="text-[11px] text-[var(--royal-muted)] font-mono-num">
                Rekord: {tr.bestPct}%
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Main Recharts Grid */}
      {dashboard.totalAttempts === 0 ? (
        <section
          aria-label="Hozircha test tarixi mavjud emas"
          className="royal-card rounded-3xl p-8 sm:p-10 text-center space-y-5"
        >
          <div className="w-14 h-14 mx-auto rounded-2xl border border-[var(--royal-gold-line)]/50 bg-[var(--royal-surface-2)] flex items-center justify-center">
            <Activity className="w-7 h-7 text-[var(--royal-gold)]" aria-hidden="true" />
          </div>
          <div className="space-y-2 max-w-lg mx-auto">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--royal-ink)]">
              Tanlangan yo‘nalishda hali test natijasi yo‘q
            </h2>
            <p className="text-xs sm:text-sm text-[var(--royal-muted)] leading-relaxed">
              Fanlar kesimidagi Recharts tahlili va o‘sish dinamikasini ko‘rish uchun
              istalgan test biletini yakunlang. Har bir natija avtomatik ravishda
              shu panelda vizualizatsiya qilinadi.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate("home")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl royal-btn-primary text-xs sm:text-sm font-bold cursor-pointer"
            >
              <span>Akademik Modullardan boshlash</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate("dtm")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl royal-btn-tactile text-xs sm:text-sm font-bold text-[var(--royal-ink)] cursor-pointer"
            >
              <span>DTM Trening</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate("sertifikat")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl royal-btn-tactile text-xs sm:text-sm font-bold text-[var(--royal-ink)] cursor-pointer"
            >
              <span>Milliy Sertifikat</span>
            </button>
          </div>
        </section>
      ) : (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Recharts BarChart: Subject Categories Accuracy */}
            <section
              aria-labelledby="chart-cat-heading"
              className="lg:col-span-7 royal-card rounded-3xl p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2
                    id="chart-cat-heading"
                    className="font-display text-lg font-bold text-[var(--royal-ink)]"
                  >
                    Fanlar va Yo‘nalishlar Bo‘yicha O‘zlashtirish (%)
                  </h2>
                  <p className="text-xs text-[var(--royal-muted)] mt-0.5">
                    Har bir fan toifasi bo‘yicha to‘g‘ri javoblar foizi
                  </p>
                </div>
                <span className="font-mono-num text-xs font-bold text-[var(--royal-gold)]">
                  Recharts Bar
                </span>
              </div>

              <div className="h-72 w-full" data-testid="recharts-category-bar">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={dashboard.categoryStats}
                    margin={{ top: 10, right: 12, left: -16, bottom: 8 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(148, 163, 184, 0.22)"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="shortLabel"
                      tick={{ fill: "var(--royal-muted)", fontSize: 11, fontWeight: 600 }}
                      axisLine={{ stroke: "var(--royal-border)" }}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[0, 100]}
                      tickFormatter={(v) => `${v}%`}
                      tick={{ fill: "var(--royal-muted)", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      cursor={{ fill: "rgba(59, 130, 246, 0.08)" }}
                      contentStyle={{
                        backgroundColor: "var(--royal-surface)",
                        borderColor: "var(--royal-border)",
                        borderRadius: "14px",
                        fontSize: "12px",
                        color: "var(--royal-ink)",
                        boxShadow: "0 14px 32px -12px rgba(15, 23, 42, 0.16)",
                      }}
                      formatter={(val: unknown, _name: unknown, item: { payload?: { correct?: number; totalAnswered?: number } }) => {
                        const pct = typeof val === "number" ? val : Number(val ?? 0);
                        const correct = item?.payload?.correct ?? 0;
                        const total = item?.payload?.totalAnswered ?? 0;
                        return [`${pct}% (${correct}/${total} savol)`, "Aniqlik"];
                      }}
                    />
                    <Bar
                      dataKey="accuracyPct"
                      radius={[8, 8, 0, 0]}
                      maxBarSize={44}
                      isAnimationActive={false}
                    >
                      {dashboard.categoryStats.map((entry) => (
                        <Cell key={entry.key} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>

            {/* Recharts RadarChart: Multi-subject balance */}
            <section
              aria-labelledby="chart-radar-heading"
              className="lg:col-span-5 royal-card rounded-3xl p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2
                    id="chart-radar-heading"
                    className="font-display text-lg font-bold text-[var(--royal-ink)]"
                  >
                    Bilim Muvozanati (Radar)
                  </h2>
                  <p className="text-xs text-[var(--royal-muted)] mt-0.5">
                    Fanlararo tayyorgarlik qamrovi
                  </p>
                </div>
                <span className="font-mono-num text-xs font-bold text-[var(--royal-neon-accent)]">
                  Radar
                </span>
              </div>

              <div className="h-72 w-full" data-testid="recharts-radar">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="72%" data={radarData}>
                    <PolarGrid stroke="rgba(148, 163, 184, 0.25)" />
                    <PolarAngleAxis
                      dataKey="subject"
                      tick={{ fill: "var(--royal-muted)", fontSize: 11, fontWeight: 600 }}
                    />
                    <PolarRadiusAxis
                      angle={30}
                      domain={[0, 100]}
                      tick={{ fill: "var(--royal-muted)", fontSize: 10 }}
                    />
                    <Radar
                      name="O‘zlashtirish %"
                      dataKey="accuracy"
                      stroke="var(--royal-gold-line)"
                      fill="var(--royal-gold-line)"
                      fillOpacity={0.34}
                      isAnimationActive={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--royal-surface)",
                        borderColor: "var(--royal-border)",
                        borderRadius: "14px",
                        fontSize: "12px",
                        color: "var(--royal-ink)",
                        boxShadow: "0 14px 32px -12px rgba(15, 23, 42, 0.16)",
                      }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </section>
          </div>

          {/* Recharts ComposedChart: Visual Progress Trend Line (Last 10 Attempts) */}
          <section
            aria-labelledby="chart-trend-heading"
            className="royal-card rounded-3xl p-5 sm:p-6 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2
                  id="chart-trend-heading"
                  className="font-display text-lg font-bold text-[var(--royal-ink)] flex items-center gap-2"
                >
                  <TrendingUp className="w-4 h-4 text-[var(--royal-ok)]" aria-hidden="true" />
                  <span>So‘nggi 10 ta urinish bo‘yicha o‘sish trendi</span>
                </h2>
                <p className="text-xs text-[var(--royal-muted)] mt-0.5">
                  So‘nggi {dashboard.trendSeries.length} ta topshirilgan test natijasi (%) va o‘rtacha siljish chizig‘i
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono-num">
                <span
                  data-testid="trend-delta-indicator"
                  className={`font-bold ${
                    dashboard.trendDeltaPct > 0
                      ? "text-[var(--royal-ok)]"
                      : dashboard.trendDeltaPct < 0
                        ? "text-[var(--royal-bad)]"
                        : "text-[var(--royal-muted)]"
                  }`}
                >
                  {dashboard.trendDeltaPct > 0
                    ? `+${dashboard.trendDeltaPct}% o‘sish`
                    : dashboard.trendDeltaPct < 0
                      ? `${dashboard.trendDeltaPct}% farq`
                      : "0% barqaror"}
                </span>
                <span aria-hidden="true" className="text-[var(--royal-muted)]">·</span>
                <span className="inline-flex items-center gap-1.5 text-[var(--royal-neon-accent)]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#38bdf8]" />
                  <span>Natija chizig‘i</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[var(--royal-gold)]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#eab308]" />
                  <span>O‘rtacha trend</span>
                </span>
              </div>
            </div>

            <div className="h-72 w-full" data-testid="recharts-trend-area">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={dashboard.trendSeries}
                  margin={{ top: 12, right: 16, left: -14, bottom: 4 }}
                >
                  <defs>
                    <linearGradient id="perfPctGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.34} />
                      <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(148, 163, 184, 0.2)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="label"
                    tick={{ fill: "var(--royal-muted)", fontSize: 11 }}
                    axisLine={{ stroke: "var(--royal-border)" }}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[0, 100]}
                    tickFormatter={(v) => `${v}%`}
                    tick={{ fill: "var(--royal-muted)", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--royal-surface)",
                      borderColor: "var(--royal-border)",
                      borderRadius: "14px",
                      fontSize: "12px",
                      color: "var(--royal-ink)",
                      boxShadow: "0 14px 32px -12px rgba(15, 23, 42, 0.16)",
                    }}
                    labelFormatter={(_label, payload) => {
                      const pt = payload?.[0]?.payload as { shortTitle?: string; dateLabel?: string } | undefined;
                      return pt ? `${pt.shortTitle} (${pt.dateLabel})` : "";
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="percentage"
                    stroke="none"
                    fillOpacity={1}
                    fill="url(#perfPctGradient)"
                    isAnimationActive={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="percentage"
                    name="Natija (%)"
                    stroke="#38bdf8"
                    strokeWidth={2.75}
                    dot={{ r: 4, fill: "#38bdf8", stroke: "#0b1120", strokeWidth: 1.5 }}
                    activeDot={{ r: 6, fill: "#f6c961", stroke: "#0b1120", strokeWidth: 2 }}
                    isAnimationActive={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="movingAvgPct"
                    name="O‘rtacha trend (%)"
                    stroke="#eab308"
                    strokeWidth={2}
                    strokeDasharray="5 4"
                    dot={false}
                    isAnimationActive={false}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Detailed Subject Breakdown Table */}
          <section
            aria-labelledby="cat-table-heading"
            className="royal-card rounded-3xl p-5 sm:p-6 space-y-4 overflow-hidden"
          >
            <h2 id="cat-table-heading" className="font-display text-lg font-bold text-[var(--royal-ink)]">
              Fanlar kesimidagi batafsil jadval
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[var(--royal-border)] text-[var(--royal-muted)]">
                    <th className="py-2.5 pr-4 font-semibold">Fan / Yo‘nalish</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Urinishlar</th>
                    <th className="py-2.5 px-3 font-semibold text-right">To‘g‘ri</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Xato</th>
                    <th className="py-2.5 pl-3 font-semibold text-right">Aniqlik</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--royal-border)]/50 font-mono-num">
                  {dashboard.categoryStats.map((row) => (
                    <tr key={row.key} className="hover:bg-[var(--royal-surface-2)]/60 transition-colors">
                      <td className="py-3 pr-4 font-sans font-semibold text-[var(--royal-ink)] flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: row.color }}
                          aria-hidden="true"
                        />
                        <span>{row.label}</span>
                      </td>
                      <td className="py-3 px-3 text-right text-[var(--royal-muted)]">
                        {row.attemptsCount}
                      </td>
                      <td className="py-3 px-3 text-right text-[var(--royal-ok)] font-bold">
                        {row.correct}
                      </td>
                      <td className="py-3 px-3 text-right text-[var(--royal-bad)]">
                        {row.wrong}
                      </td>
                      <td className="py-3 pl-3 text-right font-bold text-[var(--royal-gold)]">
                        {row.accuracyPct}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      {/* Leaderboard: Top Users & Current User Rank */}
      {effectiveConfig.features.leaderboardEnabled && (
      <section
        aria-labelledby="leaderboard-heading"
        className="royal-card rounded-3xl p-5 sm:p-7 space-y-5"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[var(--royal-border)]">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--royal-gold)]">
              <Trophy className="w-4 h-4" aria-hidden="true" />
              <span>Faollik va Natija Reytingi</span>
            </div>
            <h2
              id="leaderboard-heading"
              className="font-display text-xl sm:text-2xl font-bold text-[var(--royal-ink)]"
            >
              O‘quvchilar Reytingi (Leaderboard)
            </h2>
            <p className="text-xs sm:text-sm text-[var(--royal-muted)]">
              Test topshirish tezligi (urinishlar soni) va o‘rtacha aniqlik (65% aniqlik · 35% faollik)
              asosida hisoblangan umumiy reyting jadvali.
            </p>
          </div>

          {/* Current User Rank Spotlight */}
          <div className="rounded-2xl border border-[var(--btn-grad-from)]/55 bg-[var(--royal-surface-2)]/90 px-4 py-3 flex items-center gap-4 shrink-0">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[var(--btn-grad-from)]/25 to-[var(--btn-grad-to)]/25 border border-[var(--btn-grad-from)]/45 flex items-center justify-center font-mono-num text-lg font-bold text-[var(--royal-neon-accent)]">
              #{leaderboard.currentUserEntry.rank}
            </div>
            <div className="space-y-0.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--royal-gold)]">
                Sizning o‘rningiz ({leaderboard.totalParticipants} ishtirokchi ichida)
              </div>
              <div className="text-xs font-mono-num text-[var(--royal-ink)] font-semibold">
                {leaderboard.currentUserEntry.attemptsCount} urinish ·{" "}
                {leaderboard.currentUserEntry.averagePct}% aniqlik ·{" "}
                <strong className="text-[var(--royal-neon-accent)]">
                  {leaderboard.currentUserEntry.compositeScore} ball
                </strong>
              </div>
              {leaderboard.pointsToNextRank !== null && (
                <div className="text-[11px] text-[var(--royal-muted)] font-mono-num">
                  Yuqori o‘ringa +{leaderboard.pointsToNextRank} ball qoldi
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[var(--royal-border)] text-[var(--royal-muted)]">
                <th className="py-2.5 pr-3 font-semibold w-14">O‘rin</th>
                <th className="py-2.5 px-3 font-semibold">O‘quvchi</th>
                <th className="py-2.5 px-3 font-semibold hidden md:table-cell">Yo‘nalish</th>
                <th className="py-2.5 px-3 font-semibold text-right">Urinishlar</th>
                <th className="py-2.5 px-3 font-semibold text-right">O‘rtacha %</th>
                <th className="py-2.5 pl-3 font-semibold text-right">Reyting balli</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--royal-border)]/50">
              {leaderboard.entries.map((entry) => {
                const RankIcon =
                  entry.rank === 1 ? Crown : entry.rank <= 3 ? Medal : Users;
                return (
                  <tr
                    key={entry.id}
                    className={
                      entry.isCurrentUser
                        ? "bg-[var(--btn-grad-from)]/14 font-semibold"
                        : "hover:bg-[var(--royal-surface-2)]/55 transition-colors"
                    }
                  >
                    <td className="py-3 pr-3 font-mono-num font-bold">
                      <span
                        className={`inline-flex items-center gap-1.5 ${
                          entry.rank === 1
                            ? "text-[#f59e0b]"
                            : entry.rank === 2
                              ? "text-[#94a3b8]"
                              : entry.rank === 3
                                ? "text-[#d97706]"
                                : "text-[var(--royal-muted)]"
                        }`}
                      >
                        <RankIcon className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>#{entry.rank}</span>
                      </span>
                    </td>
                    <td className="py-3 px-3 text-[var(--royal-ink)]">
                      <span className="font-semibold">
                        {entry.name}
                        {entry.isCurrentUser ? " (Siz)" : ""}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-[var(--royal-muted)] hidden md:table-cell">
                      {entry.trackLabel}
                    </td>
                    <td className="py-3 px-3 text-right font-mono-num text-[var(--royal-ink)]">
                      {entry.attemptsCount} ta
                    </td>
                    <td className="py-3 px-3 text-right font-mono-num text-[var(--royal-ok)] font-bold">
                      {entry.averagePct}%
                    </td>
                    <td className="py-3 pl-3 text-right font-mono-num font-bold text-[var(--royal-neon-accent)]">
                      {entry.compositeScore}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
      )}

      {/* Weekly Engagement D3 Heatmap */}
      <WeeklyEngagementHeatmap history={filteredHistory} weeks={14} />

      {/* Grounded Google Search Study Reference Assistant */}
      <section
        aria-labelledby="study-search-heading"
        className="royal-card rounded-3xl p-5 sm:p-7 space-y-4 border-[var(--royal-gold-line)]/50"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--royal-gold)]">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Akademik Qidiruv va Tushuntirish</span>
            </div>
            <h2
              id="study-search-heading"
              className="font-display text-lg sm:text-xl font-bold text-[var(--royal-ink)] mt-1"
            >
              Mavzu va formulalar bo‘yicha tezkor ma’lumotnoma
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--royal-muted)]">
            <Globe className="w-3.5 h-3.5 text-[var(--royal-neon-accent)]" aria-hidden="true" />
            <span>Tasdiqlangan veb-manbalar bilan</span>
          </span>
        </div>

        <form onSubmit={handleStudySearch} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-3">
            <label htmlFor="study-subject-select" className="sr-only">
              Fan tanlash
            </label>
            <select
              id="study-subject-select"
              value={studySubject}
              onChange={(e) => setStudySubject(e.target.value)}
              className="w-full h-11 px-3 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)] text-xs sm:text-sm font-semibold text-[var(--royal-ink)] focus:outline-none focus:border-[var(--royal-gold-line)]"
            >
              <option value="Umumiy fanlar">Umumiy fanlar</option>
              <option value="Matematika va Fizika">Matematika va Fizika</option>
              <option value="Biologiya va Kimyo">Biologiya va Kimyo</option>
              <option value="Ona tili va Adabiyot">Ona tili va Adabiyot</option>
              <option value="Ingliz tili va Milliy Sertifikat">Ingliz tili & Sertifikat</option>
              <option value="O‘zbekiston Tarixi va Huquq">Tarix va Huquq</option>
            </select>
          </div>
          <div className="sm:col-span-7 relative">
            <label htmlFor="study-search-input" className="sr-only">
              Savol yoki mavzu kiriting
            </label>
            <Search
              className="w-4 h-4 text-[var(--royal-muted)] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              id="study-search-input"
              type="text"
              value={studyQuery}
              onChange={(e) => setStudyQuery(e.target.value)}
              placeholder="Masalan: Nyutonning ikkinchi qonuni yoki DTM 2026 qabul qoidalari..."
              className="w-full h-11 pl-10 pr-4 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)] text-xs sm:text-sm text-[var(--royal-ink)] placeholder:text-[var(--royal-muted)] focus:outline-none focus:border-[var(--royal-gold-line)]"
            />
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={studyLoading}
              className="w-full h-11 px-4 rounded-xl royal-btn-primary text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer disabled:opacity-60"
            >
              {studyLoading ? "Qidirilmoqda..." : "Izlab ber"}
            </button>
          </div>
        </form>

        {studyError && (
          <div
            role="alert"
            className="rounded-xl border border-[var(--royal-bad)] bg-[var(--royal-bad-bg)] px-4 py-2.5 text-xs font-semibold text-[var(--royal-bad)]"
          >
            {studyError}
          </div>
        )}

        {studyAnswer && (
          <div className="rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/90 p-4 sm:p-5 space-y-3">
            <p className="text-xs sm:text-sm text-[var(--royal-ink)] leading-relaxed whitespace-pre-line">
              {studyAnswer}
            </p>
            {studySources.length > 0 && (
              <div className="pt-2 border-t border-[var(--royal-border)]/70">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--royal-muted)] mb-2">
                  Manbalar:
                </div>
                <div className="flex flex-wrap gap-2">
                  {studySources.map((src) => (
                    <a
                      key={src.uri}
                      href={src.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface)] text-[11px] font-semibold text-[var(--royal-neon-accent)] hover:border-[var(--royal-gold-line)] transition-colors"
                    >
                      <span className="max-w-[210px] truncate">{src.title}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
