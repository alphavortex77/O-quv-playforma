import type { StoredAttemptSummary } from "../types/platform";

export type AnalyticsTimeRange = "today" | "7d" | "30d" | "all";

export interface FilteredTelemetryStats {
  range: AnalyticsTimeRange;
  attemptsCount: number;
  averagePercentage: number;
  totalStudyMinutes: number;
  byKind: Array<{ kind: string; count: number; avgPct: number }>;
  recentAttempts: StoredAttemptSummary[];
}

export function getRangeStartTimestamp(
  range: AnalyticsTimeRange,
  nowMs = Date.now()
): number {
  if (range === "all") return 0;
  if (range === "today") {
    const d = new Date(nowMs);
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  }
  const days = range === "7d" ? 7 : 30;
  return nowMs - days * 86_400_000;
}

export function filterTelemetryAttemptsByRange(
  attempts: readonly StoredAttemptSummary[],
  range: AnalyticsTimeRange,
  nowMs = Date.now()
): FilteredTelemetryStats {
  const cutoff = getRangeStartTimestamp(range, nowMs);
  const filtered = attempts.filter((a) => (a.completedAt || 0) >= cutoff);
  const attemptsCount = filtered.length;
  const averagePercentage =
    attemptsCount > 0
      ? Math.round(
          filtered.reduce((sum, a) => sum + (Number(a.percentage) || 0), 0) / attemptsCount
        )
      : 0;
  const totalStudyMinutes = Math.round(
    filtered.reduce((sum, a) => sum + (Number(a.elapsedSeconds) || 0), 0) / 60
  );

  const byKindMap = new Map<string, { count: number; sumPct: number }>();
  for (const item of filtered) {
    const kindKey = item.kind || "ticket";
    const cur = byKindMap.get(kindKey) ?? { count: 0, sumPct: 0 };
    cur.count += 1;
    cur.sumPct += Number(item.percentage) || 0;
    byKindMap.set(kindKey, cur);
  }

  const byKind = Array.from(byKindMap.entries()).map(([kind, stats]) => ({
    kind,
    count: stats.count,
    avgPct: Math.round(stats.sumPct / stats.count),
  }));

  return {
    range,
    attemptsCount,
    averagePercentage,
    totalStudyMinutes,
    byKind,
    recentAttempts: filtered.slice(0, 30),
  };
}
