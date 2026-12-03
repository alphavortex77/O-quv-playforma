import { useMemo, useState } from "react";
import {
  Activity,
  BarChart3,
  Clock,
  Layers,
  ScrollText,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type {
  AuditLogEntry,
  PlatformAnalyticsSummary,
  PlatformConfigState,
} from "../../types/platform";
import {
  filterTelemetryAttemptsByRange,
  type AnalyticsTimeRange,
} from "../../utils/analyticsFilter";
import { AnimatedCounter } from "../AnimatedCounter";

interface OwnerOverviewPanelProps {
  section: "overview" | "test_results" | "learning_analytics";
  configState: PlatformConfigState;
  analytics: PlatformAnalyticsSummary | null;
  auditLogs?: AuditLogEntry[];
  loadingAnalytics: boolean;
  onSelectSection: (sectionId: string) => void;
}

const TIME_RANGES: ReadonlyArray<{ id: AnalyticsTimeRange; label: string }> = [
  { id: "today", label: "Bugun" },
  { id: "7d", label: "7 kun" },
  { id: "30d", label: "30 kun" },
  { id: "all", label: "Barchasi" },
];

export function OwnerOverviewPanel({
  section,
  configState,
  analytics,
  auditLogs = [],
  loadingAnalytics,
  onSelectSection,
}: OwnerOverviewPanelProps) {
  const [timeRange, setTimeRange] = useState<AnalyticsTimeRange>("all");
  const draft = configState.draft;
  const published = configState.published;

  const telemetry = useMemo(() => {
    if (!analytics) {
      return {
        attemptsCount: 0,
        averagePercentage: 0,
        totalStudyMinutes: 0,
        byKind: [] as Array<{ kind: string; count: number; avgPct: number }>,
        recentAttempts: [],
      };
    }
    if (timeRange === "all") {
      return {
        attemptsCount: analytics.totalAttempts,
        averagePercentage: analytics.averagePercentage,
        totalStudyMinutes: analytics.totalStudyMinutes,
        byKind: analytics.byKind,
        recentAttempts: analytics.recentAttempts,
      };
    }
    const sourceAttempts = analytics.attempts ?? analytics.recentAttempts ?? [];
    return filterTelemetryAttemptsByRange(sourceAttempts, timeRange);
  }, [analytics, timeRange]);

  const timeFilterControl = (
    <div
      role="group"
      aria-label="Vaqt oralig‘i bo‘yicha filtrlash"
      className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)] p-1"
    >
      {TIME_RANGES.map((item) => {
        const active = timeRange === item.id;
        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={active}
            onClick={() => setTimeRange(item.id)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
              active
                ? "royal-btn-primary !min-h-0"
                : "text-[var(--royal-muted)] hover:text-[var(--royal-ink)]"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );

  if (section === "overview") {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--royal-border)] pb-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[var(--royal-ink)]">
              Platforma Umumiy Ko‘rinishi
            </h2>
            <p className="text-xs sm:text-sm text-[var(--royal-muted)] mt-0.5">
              Joriy nashr qilingan versiya v{published.version}, qoralama v{draft.version} va
              haqiqiy foydalanuvchi telemetriyasi.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {timeFilterControl}
            <div className="text-xs font-mono-num text-[var(--royal-gold)] font-bold">
              Nashr: v{published.version} · Qoralama: v{draft.version}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="royal-card rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs text-[var(--royal-muted)]">
              <span>Jami foydalanuvchilar</span>
              <Users className="w-4 h-4 text-[var(--royal-neon-accent)]" aria-hidden="true" />
            </div>
            <div className="font-mono-num text-2xl font-bold text-[var(--royal-ink)] mt-2">
              {loadingAnalytics ? "..." : <AnimatedCounter value={analytics?.totalUsers ?? 0} />}
            </div>
          </div>

          <div className="royal-card rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs text-[var(--royal-muted)]">
              <span>Topshirilgan testlar</span>
              <Layers className="w-4 h-4 text-[var(--royal-gold)]" aria-hidden="true" />
            </div>
            <div className="font-mono-num text-2xl font-bold text-[var(--royal-ink)] mt-2">
              {loadingAnalytics ? "..." : <AnimatedCounter value={telemetry.attemptsCount} />}
            </div>
          </div>

          <div className="royal-card rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs text-[var(--royal-muted)]">
              <span>O‘rtacha aniqlik</span>
              <TrendingUp className="w-4 h-4 text-[var(--royal-ok)]" aria-hidden="true" />
            </div>
            <div className="font-mono-num text-2xl font-bold text-[var(--royal-ok)] mt-2">
              {loadingAnalytics ? "..." : <AnimatedCounter value={telemetry.averagePercentage} suffix="%" />}
            </div>
          </div>

          <div className="royal-card rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs text-[var(--royal-muted)]">
              <span>O‘quv daqiqalari</span>
              <Clock className="w-4 h-4 text-[var(--royal-neon-accent)]" aria-hidden="true" />
            </div>
            <div className="font-mono-num text-2xl font-bold text-[var(--royal-ink)] mt-2">
              {loadingAnalytics ? "..." : <AnimatedCounter value={telemetry.totalStudyMinutes} suffix=" d" />}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              id: "backgrounds",
              title: "Fon va Dekoratsiyalar",
              desc: `Faol rejim: ${draft.background.mode} · ${draft.background.intervalSeconds}s interval`,
            },
            {
              id: "design",
              title: "Akademik Dizayn Tizimi",
              desc: `Preset: ${draft.design.preset} · Radius: ${draft.design.cardRadiusPx}px`,
            },
            {
              id: "users",
              title: "Foydalanuvchilar va RBAC",
              desc: `Faol: ${analytics?.activeUsers ?? 0} · Adminlar: ${analytics?.adminCount ?? 0}`,
            },
          ].map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onSelectSection(card.id)}
              className="royal-card-interactive rounded-2xl p-5 text-left cursor-pointer space-y-1.5"
            >
              <div className="font-display text-base font-bold text-[var(--royal-ink)]">
                {card.title}
              </div>
              <p className="text-xs text-[var(--royal-muted)]">{card.desc}</p>
            </button>
          ))}
        </div>

        <div className="royal-card rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-[var(--royal-ink)] flex items-center gap-2">
              <ScrollText className="w-4 h-4 text-[var(--royal-gold)]" aria-hidden="true" />
              <span>Oxirgi boshqaruv harakatlari</span>
            </h3>
            <button
              type="button"
              onClick={() => onSelectSection("audit_logs")}
              className="text-xs font-semibold text-[var(--royal-neon-accent)] hover:underline cursor-pointer"
            >
              Barchasini ko‘rish
            </button>
          </div>

          {auditLogs.length === 0 ? (
            <p className="text-xs text-[var(--royal-muted)]">
              Hozircha boshqaruv harakatlari qayd etilmagan.
            </p>
          ) : (
            <div className="divide-y divide-[var(--royal-border)]/50 text-xs">
              {auditLogs.slice(0, 5).map((log) => (
                <div
                  key={log.id}
                  className="py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
                >
                  <div className="min-w-0">
                    <span className="font-mono-num font-bold text-[var(--royal-neon-accent)]">
                      @{log.actorUsername}
                    </span>{" "}
                    <span className="font-mono-num text-[var(--royal-gold)]">
                      [{log.action}]
                    </span>{" "}
                    <span className="text-[var(--royal-ink)]">{log.summary}</span>
                  </div>
                  <span className="text-[11px] font-mono-num text-[var(--royal-muted)] shrink-0">
                    {new Date(log.timestamp).toLocaleString("uz-UZ")}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--royal-border)] pb-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[var(--royal-ink)] flex items-center gap-2">
            {section === "learning_analytics" ? (
              <Activity className="w-5 h-5 text-[var(--royal-neon-accent)]" aria-hidden="true" />
            ) : (
              <BarChart3 className="w-5 h-5 text-[var(--royal-gold)]" aria-hidden="true" />
            )}
            <span>
              {section === "learning_analytics"
                ? "O‘zlashtirish Analitikasi"
                : "Test Natijalari Jurnali"}
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-[var(--royal-muted)] mt-0.5">
            Serverda qayd etilgan haqiqiy urinishlar bo‘yicha taqsimot ({telemetry.attemptsCount} ta yozuv).
          </p>
        </div>
        {timeFilterControl}
      </div>

      {/* Category Breakdown & Recharts Visual Chart */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {telemetry.byKind.length === 0 ? (
          <div className="col-span-full royal-card rounded-2xl p-6 text-center text-xs sm:text-sm text-[var(--royal-muted)]">
            Tanlangan davrda test natijalari qayd etilmagan.
          </div>
        ) : (
          telemetry.byKind.map((row) => (
            <div key={row.kind} className="royal-card rounded-2xl p-4 space-y-1">
              <div className="text-xs font-bold uppercase tracking-wider text-[var(--royal-gold)]">
                {row.kind}
              </div>
              <div className="font-mono-num text-2xl font-bold text-[var(--royal-ink)]">
                {row.avgPct}%
              </div>
              <div className="text-[11px] font-mono-num text-[var(--royal-muted)]">
                {row.count} ta urinish
              </div>
            </div>
          ))
        )}
      </div>

      {telemetry.byKind.length > 0 && (
        <div className="royal-card rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-[var(--royal-ink)]">
              Yo‘nalishlar kesimidagi o‘rtacha natija (%)
            </h3>
            <span className="font-mono-num text-[11px] font-semibold text-[var(--royal-neon-accent)]">
              Akademik telemetriya
            </span>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={telemetry.byKind}
                margin={{ top: 8, right: 12, left: -16, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" vertical={false} />
                <XAxis
                  dataKey="kind"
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
                  contentStyle={{
                    backgroundColor: "rgba(12, 17, 29, 0.94)",
                    borderColor: "var(--royal-gold-line)",
                    borderRadius: "12px",
                    fontSize: "12px",
                    color: "#f8fafc",
                  }}
                />
                <Bar
                  dataKey="avgPct"
                  name="O‘rtacha aniqlik (%)"
                  fill="var(--royal-neon-accent)"
                  radius={[8, 8, 0, 0]}
                  maxBarSize={42}
                  isAnimationActive={false}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Recent Attempts Table */}
      <div className="royal-card rounded-2xl p-5 overflow-x-auto">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h3 className="font-display text-base font-bold text-[var(--royal-ink)]">
            So‘nggi test urinishlari
          </h3>
          <span className="inline-flex items-center gap-1 text-[11px] font-mono-num text-[var(--royal-muted)]">
            <ShieldCheck className="w-3.5 h-3.5 text-[var(--royal-ok)]" aria-hidden="true" />
            <span>{telemetry.recentAttempts.length} ta yozuv</span>
          </span>
        </div>

        {telemetry.recentAttempts.length === 0 ? (
          <p className="text-xs text-[var(--royal-muted)] py-4">
            Tanlangan vaqt oralig‘ida urinishlar tarixi bo‘sh.
          </p>
        ) : (
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[var(--royal-border)] text-[var(--royal-muted)]">
                <th className="py-2 pr-3">Foydalanuvchi</th>
                <th className="py-2 px-3">Test nomi</th>
                <th className="py-2 px-3">Yo‘nalish</th>
                <th className="py-2 px-3 text-right">Ball</th>
                <th className="py-2 pl-3 text-right">Aniqlik</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--royal-border)]/50">
              {telemetry.recentAttempts.map((item) => (
                <tr key={item.id}>
                  <td className="py-2.5 pr-3 font-mono-num font-bold text-[var(--royal-neon-accent)]">
                    @{item.username}
                  </td>
                  <td className="py-2.5 px-3 text-[var(--royal-ink)]">{item.title}</td>
                  <td className="py-2.5 px-3 font-mono-num text-[var(--royal-muted)]">
                    {item.kind}
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono-num text-[var(--royal-ink)]">
                    {item.score}/{item.maxScore}
                  </td>
                  <td className="py-2.5 pl-3 text-right font-mono-num font-bold text-[var(--royal-ok)]">
                    {item.percentage}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
