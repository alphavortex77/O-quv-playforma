import { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  FileCheck2,
  Globe2,
  Layers,
  Play,
  Search,
  Shuffle,
} from "lucide-react";
import {
  MILLIY_SERTIFIKAT_LANGUAGES,
  MILLIY_SERTIFIKAT_MODULES,
  MILLIY_SERTIFIKAT_SUBJECTS,
} from "../data/milliySertifikat";
import type { AppView, AttemptRecord, CertificateModule } from "../types/quiz";
import { usePlatformConfig } from "../contexts/PlatformConfigContext";
import {
  MILLIY_SERTIFIKAT_BANK_SIZE,
  MILLIY_SERTIFIKAT_SESSION_SIZE,
} from "../utils/milliySertifikatBankGenerator";
import { SectionHero } from "./SectionHero";

interface MilliySertifikatViewProps {
  history: AttemptRecord[];
  onStartCertificateTest: (moduleId: string, variant?: 1 | 2 | 3 | 4 | 5) => void;
  onNavigate: (view: AppView) => void;
}

type CertFilter = "all" | "subject" | "language";

const BLOCK_RANGES: Array<{ variant: 1 | 2 | 3 | 4 | 5; label: string }> = [
  { variant: 1, label: "1–100 savol" },
  { variant: 2, label: "101–200 savol" },
  { variant: 3, label: "201–300 savol" },
  { variant: 4, label: "301–400 savol" },
  { variant: 5, label: "401–500 savol" },
];

export function MilliySertifikatView({
  history,
  onStartCertificateTest,
  onNavigate,
}: MilliySertifikatViewProps) {
  const [filter, setFilter] = useState<CertFilter>("all");
  const [query, setQuery] = useState("");
  const [selectedModule, setSelectedModule] = useState<CertificateModule | null>(
    null
  );

  const moduleStats = useMemo(() => {
    const map = new Map<string, { attempts: number; bestPct: number }>();
    for (const rec of history) {
      if (rec.kind !== "sertifikat" || !rec.sertifikatModuleId) continue;
      const prev = map.get(rec.sertifikatModuleId);
      if (!prev) {
        map.set(rec.sertifikatModuleId, { attempts: 1, bestPct: rec.percentage });
      } else {
        map.set(rec.sertifikatModuleId, {
          attempts: prev.attempts + 1,
          bestPct: Math.max(prev.bestPct, rec.percentage),
        });
      }
    }
    return map;
  }, [history]);

  const filteredModules = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MILLIY_SERTIFIKAT_MODULES.filter((mod) => {
      if (filter !== "all" && mod.kind !== filter) return false;
      if (!q) return true;
      return (
        mod.title.toLowerCase().includes(q) ||
        mod.subtitle.toLowerCase().includes(q) ||
        mod.categoryLabel.toLowerCase().includes(q) ||
        mod.code.toLowerCase().includes(q)
      );
    });
  }, [filter, query]);

  const subjectModules = useMemo(
    () => filteredModules.filter((m) => m.kind === "subject"),
    [filteredModules]
  );

  const languageModules = useMemo(
    () => filteredModules.filter((m) => m.kind === "language"),
    [filteredModules]
  );

  // Selected module interactive test launcher (500 Q bank -> 100 Q random or 5×100 blocks)
  if (selectedModule) {
    const isLang = selectedModule.kind === "language";
    const stats = moduleStats.get(selectedModule.id);

    return (
      <div className="space-y-7">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--royal-border)]">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setSelectedModule(null)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl royal-btn-tactile text-[var(--royal-ink)] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[var(--royal-gold)]" aria-hidden="true" />
              <span>Barcha 25 bo‘lim</span>
            </button>
            <span aria-hidden="true" className="text-[var(--royal-muted)]">›</span>
            <span className="text-[var(--royal-gold)] uppercase tracking-wider font-bold">
              {selectedModule.code} · {selectedModule.title}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate("platform")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl royal-btn-tactile text-xs font-bold text-[var(--royal-ink)] cursor-pointer"
          >
            <span>Platforma</span>
          </button>
        </div>

        <motion.section
          key={selectedModule.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
          className="airly-glass rounded-[26px] overflow-hidden"
        >
          <div className="px-5 py-3 border-b border-[var(--royal-border)] bg-[var(--royal-surface-2)]/90 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--royal-gold)]">
              {isLang ? (
                <Globe2 className="w-4 h-4 text-[var(--royal-neon-accent)]" aria-hidden="true" />
              ) : (
                <BookOpen className="w-4 h-4 text-[var(--royal-gold)]" aria-hidden="true" />
              )}
              <span>
                {isLang ? "Til Sertifikat Markazi" : "Fan Sertifikat Markazi"} ·{" "}
                {selectedModule.code}
              </span>
            </div>
            <span className="text-xs font-mono-num text-[var(--royal-neon-accent)] font-bold">
              {MILLIY_SERTIFIKAT_BANK_SIZE} savol bazada
            </span>
          </div>

          <div className="p-6 sm:p-8 space-y-7">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div>
                <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--royal-ink)]">
                  {selectedModule.title}
                </h1>
                <p className="text-sm sm:text-base text-[var(--royal-muted)] mt-2 max-w-[62ch]">
                  {selectedModule.subtitle}. Ushbu yo‘nalish bo‘yicha{" "}
                  <strong className="text-[var(--royal-ink)]">500 ta</strong>{" "}
                  mavzulashtirilgan test savoli tayyor — har kirganingizda{" "}
                  <strong className="text-[var(--royal-gold)]">100 talik</strong> yangi
                  imtihon to‘plami shakllantiriladi.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onStartCertificateTest(selectedModule.id)}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl royal-btn-primary text-sm sm:text-base font-bold whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Shuffle className="w-5 h-5" aria-hidden="true" />
                <span>Yangi 100 talik testni boshlash</span>
              </button>
            </div>

            {/* Domain Metrics Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono-num">
              <div className="rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/75 p-4 space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-[var(--royal-gold)]">
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Umumiy savollar fondi</span>
                </div>
                <div className="text-2xl font-bold text-[var(--royal-ink)]">
                  {MILLIY_SERTIFIKAT_BANK_SIZE} ta savol
                </div>
                <p className="text-xs text-[var(--royal-muted)] font-sans">
                  Mavzu va amaliy tahlillar bilan
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/75 p-4 space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-[var(--royal-neon-accent)]">
                  <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                  <span>Har kirishdagi test</span>
                </div>
                <div className="text-2xl font-bold text-[var(--royal-ink)]">
                  {MILLIY_SERTIFIKAT_SESSION_SIZE} talik blok
                </div>
                <p className="text-xs text-[var(--royal-muted)] font-sans">
                  To‘g‘ri javobda 0.9s avtomatik o‘tish
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/75 p-4 space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-[var(--royal-ok)]">
                  <Layers className="w-4 h-4" aria-hidden="true" />
                  <span>Shaxsiy natijangiz</span>
                </div>
                <div className="text-2xl font-bold text-[var(--royal-ink)]">
                  {stats ? `${stats.bestPct}%` : "Hali yo‘q"}
                </div>
                <p className="text-xs text-[var(--royal-muted)] font-sans">
                  {stats ? `${stats.attempts} marta topshirilgan` : "Birinchi sinovni boshlang"}
                </p>
              </div>
            </div>

            {/* Exam Preparation Guide & Strategy Block */}
            <div className="rounded-2xl border border-[#007aff]/25 bg-[#007aff]/8 p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-base sm:text-lg font-bold text-[var(--royal-ink)]">
                  Sertifikat Imtihoni Qo‘llanmasi va Strategiyasi
                </h2>
                <span className="text-[11px] font-mono-num font-bold text-[#007aff] dark:text-[#60a5fa]">
                  {isLang ? "CEFR B2 / C1 standarti" : "Oliy ta’lim imtiyoz standarti"}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-[var(--royal-ink)]">
                <div className="rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface)]/90 p-3.5 space-y-1">
                  <div className="font-bold text-[var(--royal-gold)]">
                    {isLang ? "1. Grammatika va Leksika" : "1. Formulalar va Qonuniyatlar"}
                  </div>
                  <p className="text-[var(--royal-muted)] leading-relaxed">
                    {isLang
                      ? "Kontekstda zamonlar mosligi, bog‘lovchilar va frazeologik iboralarni matn ohangi bilan solishtiring."
                      : "Savol shartidagi birliklar va chegaraviy shartlarni dastlabki 10 soniyada tekshiring."}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface)]/90 p-3.5 space-y-1">
                  <div className="font-bold text-[var(--royal-neon-accent)]">
                    2. Vaqt Taqsimoti (100 savol)
                  </div>
                  <p className="text-[var(--royal-muted)] leading-relaxed">
                    Har 20 talik blok uchun 18 daqiqa ajrating; ikkilanilgan savollarni Bayroqcha bilan belgilab o‘ting.
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface)]/90 p-3.5 space-y-1">
                  <div className="font-bold text-[var(--royal-ok)]">
                    3. Tuzoqlarni Chiqarish
                  </div>
                  <p className="text-[var(--royal-muted)] leading-relaxed">
                    O‘xshash chalg‘ituvchi javoblardan mantiqan zid ikkitasini chiqarib, yakuniy xulosani tekshiring.
                  </p>
                </div>
              </div>
            </div>

            {/* 5 Explicit 100-Question Sequential Blocks */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-[var(--royal-ink)]">
                  500 talik bazani 100 talik ketma-ket bloklarda ishlash
                </h2>
                <span className="text-xs font-mono-num text-[var(--royal-muted)]">
                  5 × 100 savol
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {BLOCK_RANGES.map((blk, idx) => (
                  <motion.button
                    key={blk.variant}
                    type="button"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.03 }}
                    onClick={() => onStartCertificateTest(selectedModule.id, blk.variant)}
                    className="royal-card-interactive text-left rounded-2xl p-4 flex flex-col justify-between gap-2.5 cursor-pointer"
                  >
                    <div className="text-xs font-bold uppercase tracking-wider text-[var(--royal-gold)] font-mono-num">
                      Blok #{blk.variant}
                    </div>
                    <div className="font-display text-base font-bold text-[var(--royal-ink)]">
                      {blk.label}
                    </div>
                    <div className="inline-flex items-center gap-1 text-xs font-bold text-[var(--royal-neon-accent)]">
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Boshlash →</span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--royal-border)] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSelectedModule(null)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl royal-btn-tactile text-xs sm:text-sm font-bold text-[var(--royal-ink)] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[var(--royal-gold)]" aria-hidden="true" />
                <span>Boshqa fan yoki til tanlash</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate("dtm")}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl royal-btn-tactile text-xs font-bold text-[var(--royal-ink)] cursor-pointer"
              >
                <span>DTM Treningga o‘tish</span>
                <ArrowRight className="w-3.5 h-3.5 text-[var(--royal-gold)]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.section>
      </div>
    );
  }

  const { effectiveConfig } = usePlatformConfig();
  const certHero = effectiveConfig.heroes.sertifikat;

  return (
    <div className="space-y-8">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--royal-border)]">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <button
            type="button"
            onClick={() => onNavigate("platform")}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl royal-btn-tactile text-[var(--royal-ink)] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[var(--royal-gold)]" aria-hidden="true" />
            <span>Platforma</span>
          </button>
          <span aria-hidden="true" className="text-[var(--royal-muted)]">›</span>
          <span className="text-[var(--royal-gold)] uppercase tracking-wider font-bold">
            Milliy Sertifikat Markazi
          </span>
        </div>
        <span className="text-xs font-mono-num text-[var(--royal-muted)]">
          25 bo‘lim · 12 500 savol
        </span>
      </div>

      {/* Bespoke SectionHero */}
      {certHero.visible && (
        <SectionHero
          titlebarLabel="Milliy Sertifikat · Sertifikatlash Markazi"
          titlebarCounter="25 × 500 = 12 500 savol"
          titlebarIcon={Award}
          badge={certHero.badge}
          title={certHero.title}
          description={certHero.description}
          stats={[
            { label: "Fanlar", value: `${MILLIY_SERTIFIKAT_SUBJECTS.length} ta`, accent: "gold" },
            { label: "Tillar", value: `${MILLIY_SERTIFIKAT_LANGUAGES.length} ta`, accent: "neon" },
            { label: "Sessiya", value: "100 savol", accent: "ink" },
          ]}
          primaryAction={{
            label: certHero.primaryCtaLabel,
            icon: Shuffle,
            onClick: () => onStartCertificateTest(MILLIY_SERTIFIKAT_MODULES[0].id),
          }}
          imageUrl={certHero.imageUrl}
          imageAlt={certHero.imageAlt}
          imageTitle={certHero.imageTitle}
          imageSubtitle={certHero.imageSubtitle}
          focalX={certHero.focalX}
          focalY={certHero.focalY}
          imageScale={certHero.imageScale}
          overlayOpacity={certHero.overlayOpacity}
        />
      )}

      {/* Filter Tabs + Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Milliy Sertifikat filtri"
          className="flex flex-wrap items-center gap-2"
        >
          {(
            [
              { id: "all", label: `Barchasi (${MILLIY_SERTIFIKAT_MODULES.length})` },
              { id: "subject", label: `Fanlar (${MILLIY_SERTIFIKAT_SUBJECTS.length})` },
              { id: "language", label: `Tillar (${MILLIY_SERTIFIKAT_LANGUAGES.length})` },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={filter === t.id}
              onClick={() => setFilter(t.id)}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer ${
                filter === t.id
                  ? "royal-btn-primary"
                  : "royal-btn-tactile text-[var(--royal-ink)]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-80">
          <label htmlFor="sertifikat-search" className="sr-only">
            Fan yoki til qidirish
          </label>
          <Search
            className="w-4 h-4 text-[var(--royal-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="sertifikat-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Masalan: Ingliz tili, Rus tili, Matematika..."
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface)] text-sm text-[var(--royal-ink)] placeholder:text-[var(--royal-muted)] focus:outline-none focus:border-[var(--royal-gold-line)]"
          />
        </div>
      </div>

      {filteredModules.length === 0 ? (
        <div className="royal-card rounded-2xl p-10 text-center space-y-3">
          <p className="text-base font-semibold text-[var(--royal-ink)]">
            Qidiruv bo‘yicha bo‘lim topilmadi
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFilter("all");
            }}
            className="px-5 py-2.5 rounded-2xl royal-btn-primary text-xs font-bold cursor-pointer"
          >
            Barcha 25 bo‘limni ko‘rsatish
          </button>
        </div>
      ) : (
        <div className="space-y-9">
          {/* 5 Languages Group */}
          {languageModules.length > 0 && (
            <section aria-labelledby="cert-languages-heading" className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h2
                  id="cert-languages-heading"
                  className="font-display text-2xl font-bold text-[var(--royal-ink)] flex items-center gap-2"
                >
                  <Globe2 className="w-5 h-5 text-[var(--royal-neon-accent)]" aria-hidden="true" />
                  <span>Tillar bo‘limlari ({languageModules.length} ta til · har biri 500 savol)</span>
                </h2>
                <span className="text-xs font-mono-num text-[var(--royal-muted)]">
                  100 talik test bloki
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {languageModules.map((mod, idx) => {
                  const st = moduleStats.get(mod.id);
                  return (
                    <motion.button
                      key={mod.id}
                      type="button"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.24,
                        delay: idx * 0.035,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      onClick={() => setSelectedModule(mod)}
                      className="royal-card-interactive animate-smooth-entrance text-left rounded-2xl p-5 flex flex-col justify-between gap-4 cursor-pointer"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs font-mono-num">
                          <span className="font-bold text-[var(--royal-neon-accent)]">
                            {mod.code} · {mod.categoryLabel}
                          </span>
                          <span className="text-[var(--royal-gold)] font-bold">
                            500 savol
                          </span>
                        </div>
                        <h3 className="font-display text-xl font-bold text-[var(--royal-ink)] mt-1.5">
                          {mod.title}
                        </h3>
                        <p className="text-xs text-[var(--royal-muted)] mt-1.5 leading-relaxed">
                          {mod.subtitle}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-[var(--royal-border)] flex items-center justify-between text-xs font-semibold text-[var(--royal-gold)] font-mono-num">
                        <span>
                          {st ? `Eng yaxshi: ${st.bestPct}%` : "100 talik test"}
                        </span>
                        <span>Testga kirish →</span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </section>
          )}

          {/* 20 Subjects Group */}
          {subjectModules.length > 0 && (
            <section aria-labelledby="cert-subjects-heading" className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h2
                  id="cert-subjects-heading"
                  className="font-display text-2xl font-bold text-[var(--royal-ink)] flex items-center gap-2"
                >
                  <BookOpen className="w-5 h-5 text-[var(--royal-gold)]" aria-hidden="true" />
                  <span>Fanlar bo‘limlari ({subjectModules.length} ta fan · har biri 500 savol)</span>
                </h2>
                <span className="text-xs font-mono-num text-[var(--royal-muted)]">
                  100 talik test bloki
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {subjectModules.map((mod, idx) => {
                  const st = moduleStats.get(mod.id);
                  return (
                    <motion.button
                      key={mod.id}
                      type="button"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.24,
                        delay: Math.min(idx * 0.02, 0.3),
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      onClick={() => setSelectedModule(mod)}
                      className="royal-card-interactive animate-smooth-entrance text-left rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3.5 cursor-pointer"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[11px] font-mono-num">
                          <span className="font-bold text-[var(--royal-gold)]">
                            {mod.code}
                          </span>
                          <span className="text-[var(--royal-neon-accent)] font-bold">
                            500 savol
                          </span>
                        </div>
                        <h3 className="font-display text-lg font-bold text-[var(--royal-ink)] mt-1.5 leading-snug">
                          {mod.title}
                        </h3>
                        <p className="text-xs text-[var(--royal-muted)] mt-1.5 leading-relaxed">
                          {mod.subtitle}
                        </p>
                      </div>
                      <div className="pt-2.5 border-t border-[var(--royal-border)] flex items-center justify-between text-xs font-semibold text-[var(--royal-gold)] font-mono-num">
                        <span>
                          {st ? `Natija: ${st.bestPct}%` : "100 talik test"}
                        </span>
                        <span>Boshlash →</span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
