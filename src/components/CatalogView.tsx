import { useMemo, useState } from "react";
import { ArrowLeft, Bookmark, BookOpen, RotateCcw, Search, Sparkles } from "lucide-react";
import { usePlatformConfig } from "../contexts/PlatformConfigContext";
import {
  ALL_CATEGORIES,
  CATEGORY_META,
  COMBAT_BRANCH_META,
  COMBAT_BRANCH_ORDER,
  DIFFICULTY_LABELS,
  LETTERS,
  QUESTION_BANK,
} from "../data/questions";
import type { AppView, CategoryId, CombatBranchId, DifficultyLevel } from "../types/quiz";
import { filterCatalogQuestions } from "../utils/quizEngine";
import { getAllWeaponQuestions } from "../utils/weaponBankGenerator";
import { SectionHero } from "./SectionHero";
import { AccordionItem } from "./ui/Accordion";
import { Button } from "./ui/Button";
import { FloatingInput } from "./ui/FloatingInput";
import { FloatingSelect, type SelectOption } from "./ui/FloatingSelect";
import { Pagination } from "./ui/Pagination";
import { Toolbar, ToolbarDivider, ToolbarGroup } from "./ui/Toolbar";
import { Tooltip } from "./ui/Tooltip";

interface CatalogViewProps {
  savedIds: readonly string[];
  onToggleSave: (questionId: string) => void;
  onNavigate: (view: AppView) => void;
}

const PAGE_SIZE = 24;

export function CatalogView({ savedIds, onToggleSave, onNavigate }: CatalogViewProps) {
  const { effectiveConfig } = usePlatformConfig();
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [combatBranch, setCombatBranch] = useState<CombatBranchId | "all">("all");
  const [difficulty, setDifficulty] = useState<DifficultyLevel | "all">("all");
  const [onlySaved, setOnlySaved] = useState(false);
  const [page, setPage] = useState(1);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const catalogBank = useMemo(
    () => [...QUESTION_BANK, ...getAllWeaponQuestions()],
    []
  );

  const effectiveBranch = cat === "combat" ? combatBranch : "all";

  const filtered = useMemo(() => {
    const base = filterCatalogQuestions(
      catalogBank,
      query,
      cat,
      difficulty,
      effectiveBranch
    );
    if (!onlySaved) return base;
    const savedSet = new Set(savedIds);
    return base.filter((q) => savedSet.has(q.id));
  }, [catalogBank, query, cat, difficulty, effectiveBranch, onlySaved, savedIds]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const heroCfg = effectiveConfig.heroes.catalog;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-[var(--royal-border)]">
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl royal-btn-tactile text-xs font-bold text-[var(--royal-ink)] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[var(--royal-gold)]" aria-hidden="true" />
          <span>Akademik Modullarga qaytish</span>
        </button>
        <span className="text-xs font-mono-num text-[var(--royal-muted)]">
          {catalogBank.length} ta savol bazada
        </span>
      </div>

      {heroCfg.visible && (
        <SectionHero
          compact
          titlebarLabel="Bilimlar Xazinasi · Katalog"
          titlebarCounter={`${catalogBank.length} savol`}
          titlebarIcon={BookOpen}
          badge={heroCfg.badge}
          title={heroCfg.title}
          description={heroCfg.description}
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

      {/* Unified Filter Toolbar */}
      <Toolbar aria-label="Savollar katalogi filtrlari" className="!p-3.5">
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div className="md:col-span-5">
            <FloatingInput
              id="catalog-search"
              type="search"
              label="Kalit so‘z, modda yoki tamoyil bo‘yicha qidirish"
              size="sm"
              leadingIcon={<Search className="w-4 h-4" />}
              clearable
              value={query}
              onClear={() => {
                setQuery("");
                setPage(1);
              }}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
            />
          </div>

          <div className="md:col-span-3">
            <FloatingSelect
              label="Fan bo‘yicha filtrlash"
              size="sm"
              searchable
              value={cat}
              options={
                [
                  { value: "all", label: `Barcha fanlar (${catalogBank.length})` },
                  ...ALL_CATEGORIES.map((cid) => ({
                    value: cid,
                    label: CATEGORY_META[cid].label,
                  })),
                ] satisfies SelectOption[]
              }
              onChange={(val) => {
                const nextCat = val as CategoryId | "all";
                setCat(nextCat);
                if (nextCat !== "combat") setCombatBranch("all");
                setPage(1);
              }}
            />
          </div>

          <div className="md:col-span-2">
            <FloatingSelect
              label="Daraja"
              size="sm"
              value={difficulty}
              options={[
                { value: "all", label: "Barcha darajalar" },
                { value: "professor", label: "Professor darajasi" },
                { value: "advanced", label: "Kengaytirilgan" },
                { value: "standard", label: "Standart" },
              ]}
              onChange={(val) => {
                setDifficulty(val as DifficultyLevel | "all");
                setPage(1);
              }}
            />
          </div>

          <div className="md:col-span-2 flex items-center gap-1.5">
            <ToolbarGroup className="w-full">
              <Button
                variant={onlySaved ? "primary" : "secondary"}
                size="sm"
                fullWidth
                aria-pressed={onlySaved}
                leftIcon={<Bookmark className="w-3.5 h-3.5" aria-hidden="true" />}
                onClick={() => {
                  setOnlySaved((s) => !s);
                  setPage(1);
                }}
              >
                Saqlangan ({savedIds.length})
              </Button>
            </ToolbarGroup>
            {(query || cat !== "all" || combatBranch !== "all" || difficulty !== "all" || onlySaved) && (
              <>
                <ToolbarDivider />
                <Tooltip content="Filtrlarni tozalash">
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Filtrlarni tozalash"
                    onClick={() => {
                      setQuery("");
                      setCat("all");
                      setCombatBranch("all");
                      setDifficulty("all");
                      setOnlySaved(false);
                      setPage(1);
                    }}
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  </Button>
                </Tooltip>
              </>
            )}
          </div>
        </div>
      </Toolbar>

      {/* Interactive 5-Branch Segmented Filter when Jangovor tayyorgarlik is active */}
      {cat === "combat" && (
        <div
          role="group"
          aria-label="Jangovor tayyorgarlik yo‘nalishlari bo‘yicha filtrlash"
          className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface)]/88 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => {
              setCombatBranch("all");
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
              combatBranch === "all"
                ? "royal-btn-primary !min-h-0"
                : "text-[var(--royal-muted)] hover:text-[var(--royal-ink)] hover:bg-[var(--royal-surface-2)]"
            }`}
          >
            Barcha yo‘nalishlar (150)
          </button>
          {COMBAT_BRANCH_ORDER.map((branch) => (
            <button
              key={branch}
              type="button"
              onClick={() => {
                setCombatBranch(branch);
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                combatBranch === branch
                  ? "royal-btn-primary !min-h-0"
                  : "text-[var(--royal-muted)] hover:text-[var(--royal-ink)] hover:bg-[var(--royal-surface-2)]"
              }`}
            >
              {COMBAT_BRANCH_META[branch].label} (30)
            </button>
          ))}
        </div>
      )}

      {/* Top Numbered Pagination */}
      <Pagination
        currentPage={safePage}
        totalPages={totalPages}
        onPageChange={(nextPage) => setPage(nextPage)}
        summaryText={`Topildi: ${filtered.length} ta savol · Sahifa ${safePage} / ${totalPages}`}
        layoutKey="catalog-top"
      />

      {/* Question Cards */}
      {pageItems.length === 0 ? (
        <div className="royal-card rounded-2xl p-10 text-center space-y-3">
          <p className="text-base font-semibold text-[var(--royal-ink)]">
            Qidiruv bo‘yicha savollar topilmadi
          </p>
          <p className="text-sm text-[var(--royal-muted)]">
            Kalit so‘zni o‘zgartiring yoki fan filtrini tozalang.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCat("all");
              setDifficulty("all");
              setOnlySaved(false);
              setPage(1);
            }}
            className="px-5 py-2.5 rounded-2xl royal-btn-primary text-xs font-bold cursor-pointer"
          >
            Filtrlarni tozalash
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {pageItems.map((q, idx) => {
            const globalIndex = (safePage - 1) * PAGE_SIZE + idx + 1;
            const expanded = Boolean(expandedIds[q.id]);
            const isSaved = savedIds.includes(q.id);
            return (
              <article
                key={q.id}
                className="royal-card rounded-2xl p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-[var(--royal-gold)]">
                    <span className="font-mono-num">#{globalIndex}</span>
                    <span aria-hidden="true">·</span>
                    <span>{CATEGORY_META[q.cat].label}</span>
                    {q.combatBranch && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[var(--royal-neon-accent)]">
                          {COMBAT_BRANCH_META[q.combatBranch].label}
                        </span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span>{DIFFICULTY_LABELS[q.difficulty]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[var(--royal-muted)] font-medium">{q.principle}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleSave(q.id)}
                    aria-pressed={isSaved}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                      isSaved
                        ? "bg-[var(--royal-surface-2)] text-[var(--royal-neon-accent)] border border-[var(--royal-neon-accent)]/50"
                        : "text-[var(--royal-muted)] hover:text-[var(--royal-ink)]"
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isSaved ? "Saqlandi" : "Saqlash"}</span>
                  </button>
                </div>

                <h2 className="text-base sm:text-lg font-bold text-[var(--royal-ink)] leading-snug">
                  {q.q}
                </h2>

                <p className="text-sm text-[var(--royal-ok)]">
                  <strong>To‘g‘ri javob ({LETTERS[q.c]}):</strong> {q.a[q.c]}
                </p>

                <p className="text-xs sm:text-sm text-[var(--royal-muted)] leading-relaxed">
                  <strong>Professor xulosasi:</strong> {q.explanation}
                </p>

                <AccordionItem
                  title="Barcha 4 variant va tuzoqlarni ko‘rish"
                  subtitle="Har bir chalg‘ituvchi javob bo‘yicha ilmiy izoh"
                  icon={<Sparkles className="w-4 h-4" aria-hidden="true" />}
                  open={expanded}
                  onToggle={() => toggleExpand(q.id)}
                >
                  <div className="pt-2 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {q.a.map((optText, oi) => {
                      const isRight = oi === q.c;
                      return (
                        <div
                          key={oi}
                          className={`rounded-xl border p-3 text-xs space-y-1 ${
                            isRight
                              ? "border-[var(--royal-ok)] bg-[var(--royal-ok-bg)]"
                              : "border-[var(--royal-border)] bg-[var(--royal-surface-2)]"
                          }`}
                        >
                          <div className="font-bold text-[var(--royal-ink)]">
                            <span
                              className={
                                isRight
                                  ? "text-[var(--royal-ok)]"
                                  : "text-[var(--royal-gold)]"
                              }
                            >
                              {LETTERS[oi]} ({isRight ? "To‘g‘ri" : "Tuzoq"}):
                            </span>{" "}
                            {optText}
                          </div>
                          <p className="text-[var(--royal-muted)] leading-relaxed">
                            {q.rationales[oi]}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </AccordionItem>
              </article>
            );
          })}
        </div>
      )}

      {/* Bottom Numbered Pagination */}
      <Pagination
        currentPage={safePage}
        totalPages={totalPages}
        onPageChange={(nextPage) => {
          setPage(nextPage);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        summaryText={`Jami ${filtered.length} ta savol · ${safePage} / ${totalPages}-sahifa`}
        layoutKey="catalog-bottom"
      />
    </div>
  );
}
