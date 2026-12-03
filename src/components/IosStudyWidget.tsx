import {
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  GraduationCap,
  Sparkles,
  Zap,
} from "lucide-react";
import type { ProfileSubTab } from "../types/platform";
import type { AppView, ThemeMode } from "../types/quiz";

interface IosStudyWidgetProps {
  totalQuestions?: number;
  streakDays?: number;
  xpTotal?: number;
  rankTitle?: string;
  dailyMissionDone?: boolean;
  theme?: ThemeMode;
  compact?: boolean;
  publicPreview?: boolean;
  onStartDailyMission?: () => void;
  onNavigate: (view: AppView, subTab?: ProfileSubTab, anchorId?: string) => void;
  onOpenAuth?: (tab: "login" | "register" | "owner-setup") => void;
}

export function IosStudyWidget({
  totalQuestions = 21000,
  streakDays = 7,
  xpTotal = 1240,
  rankTitle = "Bilimdon",
  dailyMissionDone = false,
  compact = false,
  publicPreview = false,
  onStartDailyMission,
  onNavigate,
  onOpenAuth,
}: IosStudyWidgetProps) {
  const progressPct = dailyMissionDone ? 100 : 68;

  return (
    <div
      data-testid="ios-study-widget"
      className={`relative mx-auto w-full ${
        compact ? "max-w-[330px]" : "max-w-[360px]"
      } rounded-[38px] p-[9px] bg-gradient-to-b from-slate-200 via-slate-300 to-slate-200 dark:from-[#2c3344] dark:via-[#181d2b] dark:to-[#111520] shadow-[0_22px_50px_-18px_rgba(15,23,42,0.22)] dark:shadow-[0_32px_70px_-18px_rgba(0,0,0,0.8)] border border-white/60 dark:border-white/15`}
    >
      {/* iPhone Screen Canvas */}
      <div className="relative rounded-[30px] overflow-hidden bg-gradient-to-b from-[#f8faff] via-[#eef3fb] to-[#e6eefb] dark:from-[#0a1020] dark:via-[#0d152a] dark:to-[#080d1a] px-3.5 pt-2.5 pb-3 border border-slate-200/80 dark:border-white/10">
        {/* Top Dynamic Island + Status Row */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[10.5px] font-mono-num font-bold text-slate-700 dark:text-slate-200 pl-1.5">
            09:41
          </span>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950 text-white shadow-md border border-white/10">
            <Flame className="w-3 h-3 text-[#ff9f0a] shrink-0" aria-hidden="true" />
            <span className="text-[10px] font-mono-num font-bold whitespace-nowrap">
              {streakDays} kun · {xpTotal.toLocaleString("en-US")} XP
            </span>
          </div>

          <span className="text-[10px] font-mono-num font-semibold text-emerald-600 dark:text-[#30d158] pr-1.5">
            5G
          </span>
        </div>

        {/* Live Study Activity Banner */}
        <div className="rounded-[20px] p-3 bg-white/88 dark:bg-white/[0.06] backdrop-blur-xl border border-slate-200/80 dark:border-white/10 shadow-[0_8px_20px_-12px_rgba(15,23,42,0.12)] mb-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#007aff] dark:text-[#60a5fa] truncate">
                {rankTitle}
              </div>
              <div className="font-display text-[13px] font-bold text-slate-900 dark:text-white mt-0.5 whitespace-nowrap">
                {totalQuestions.toLocaleString("en-US")}+ savol fondi
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono-num font-bold bg-[#34c759]/15 text-[#1f9d45] dark:text-[#30d158] shrink-0">
              {dailyMissionDone ? (
                <>
                  <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                  <span>100%</span>
                </>
              ) : (
                <span>{progressPct}%</span>
              )}
            </span>
          </div>

          <div className="mt-2 h-2 rounded-full bg-slate-200/80 dark:bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#007aff] via-[#3b82f6] to-[#34c759] transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* 2x2 iOS App Launcher Grid */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              if (onStartDailyMission) {
                onStartDailyMission();
              } else if (publicPreview && onOpenAuth) {
                onOpenAuth("register");
              } else {
                onNavigate("platform");
              }
            }}
            className="text-left rounded-[18px] p-2.5 bg-white/92 dark:bg-white/[0.07] hover:bg-white dark:hover:bg-white/[0.12] hover:-translate-y-0.5 hover:shadow-md border border-slate-200/80 dark:border-white/10 transition-all duration-200 active:scale-[0.97] cursor-pointer group"
          >
            <span className="w-8 h-8 rounded-[10px] bg-gradient-to-br from-[#ff9f0a] to-[#ff6b00] flex items-center justify-center text-white shadow-sm mb-2 group-hover:scale-105 transition-transform">
              <Zap className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="text-[11.5px] font-bold text-slate-900 dark:text-white leading-tight truncate">
              Kunlik 5 savol
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
              {dailyMissionDone ? "Bajarildi" : "Tezkor mashq"}
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="text-left rounded-[18px] p-2.5 bg-white/92 dark:bg-white/[0.07] hover:bg-white dark:hover:bg-white/[0.12] hover:-translate-y-0.5 hover:shadow-md border border-slate-200/80 dark:border-white/10 transition-all duration-200 active:scale-[0.97] cursor-pointer group"
          >
            <span className="w-8 h-8 rounded-[10px] bg-gradient-to-br from-[#007aff] to-[#2563eb] flex items-center justify-center text-white shadow-sm mb-2 group-hover:scale-105 transition-transform">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="text-[11.5px] font-bold text-slate-900 dark:text-white leading-tight truncate">
              Akademik Modullar
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
              25 Bilet · 2500 Q
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("dtm")}
            className="text-left rounded-[18px] p-2.5 bg-white/92 dark:bg-white/[0.07] hover:bg-white dark:hover:bg-white/[0.12] hover:-translate-y-0.5 hover:shadow-md border border-slate-200/80 dark:border-white/10 transition-all duration-200 active:scale-[0.97] cursor-pointer group"
          >
            <span className="w-8 h-8 rounded-[10px] bg-gradient-to-br from-[#5e5ce6] to-[#7c3aed] flex items-center justify-center text-white shadow-sm mb-2 group-hover:scale-105 transition-transform">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="text-[11.5px] font-bold text-slate-900 dark:text-white leading-tight truncate">
              DTM Trening
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
              12 Fakultet · 189 b.
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate("sertifikat")}
            className="text-left rounded-[18px] p-2.5 bg-white/92 dark:bg-white/[0.07] hover:bg-white dark:hover:bg-white/[0.12] hover:-translate-y-0.5 hover:shadow-md border border-slate-200/80 dark:border-white/10 transition-all duration-200 active:scale-[0.97] cursor-pointer group"
          >
            <span className="w-8 h-8 rounded-[10px] bg-gradient-to-br from-[#34c759] to-[#059669] flex items-center justify-center text-white shadow-sm mb-2 group-hover:scale-105 transition-transform">
              <Award className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="text-[11.5px] font-bold text-slate-900 dark:text-white leading-tight truncate">
              Sertifikat
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
              25 Fan · CEFR
            </div>
          </button>
        </div>

        {/* Bottom Dock Hint + iPhone Home Indicator */}
        <div className="mt-2.5 flex items-center justify-between px-2.5 py-1.5 rounded-full bg-white/80 dark:bg-white/[0.06] border border-slate-200/70 dark:border-white/10">
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-slate-700 dark:text-slate-200">
            <Sparkles className="w-3 h-3 text-[#007aff] dark:text-[#60a5fa]" aria-hidden="true" />
            <span>O‘quv platformasi · iOS</span>
          </span>
          <button
            type="button"
            onClick={() =>
              publicPreview && onOpenAuth ? onOpenAuth("login") : onNavigate("dashboard")
            }
            className="text-[10.5px] font-bold text-[#007aff] dark:text-[#60a5fa] hover:underline cursor-pointer"
          >
            {publicPreview ? "Kirish →" : "Reyting →"}
          </button>
        </div>

        <div className="mt-2.5 flex justify-center">
          <span className="w-24 h-1 rounded-full bg-slate-900/20 dark:bg-white/25" />
        </div>
      </div>
    </div>
  );
}
