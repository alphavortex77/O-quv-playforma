import { useState } from "react";
import { CheckCircle2, Crown, Eye, Lock, Sparkles } from "lucide-react";
import type { PlatformConfigSnapshot, SiteStyleId } from "../../types/platform";
import { getSiteStyleById, SITE_STYLES, type SiteStylePreset } from "../../utils/platformConfig";

interface OwnerStyleGalleryPanelProps {
  draft: PlatformConfigSnapshot;
  isOwner: boolean;
  previewDraft: boolean;
  onEnablePreview: () => void;
  onPatchDraft: (patch: { design: PlatformConfigSnapshot["design"] }) => Promise<{ ok: boolean; error?: string }>;
}

export function OwnerStyleGalleryPanel({
  draft,
  isOwner,
  previewDraft,
  onEnablePreview,
  onPatchDraft,
}: OwnerStyleGalleryPanelProps) {
  const [savingStyleId, setSavingStyleId] = useState<SiteStyleId | null>(null);
  const [feedback, setFeedback] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  const activeStyleId: SiteStyleId = draft.design.siteStyle || "airy";
  const activeStyle = getSiteStyleById(activeStyleId);

  const handleApplyStyle = async (style: SiteStylePreset) => {
    if (!isOwner || savingStyleId) return;
    setSavingStyleId(style.id);
    setFeedback(null);

    if (!previewDraft) {
      onEnablePreview();
    }

    const res = await onPatchDraft({
      design: {
        ...draft.design,
        siteStyle: style.id,
        preset: style.preset,
        primaryRgb: style.primaryRgb,
        secondaryRgb: style.secondaryRgb,
        accentGold: style.accentGold,
        cardRadiusPx: style.cardRadiusPx,
        glowIntensity: style.glowIntensity,
        elevationStrength: style.elevationStrength,
      },
    });

    setSavingStyleId(null);
    if (res.ok) {
      setFeedback({
        kind: "ok",
        text: `«${style.label}» uslubi qoralamaga qo‘llandi. Sayt bo‘ylab tasdiqlash uchun yuqoridagi «Nashr qilish» tugmasini bosing.`,
      });
    } else {
      setFeedback({
        kind: "err",
        text: res.error || "Sayt uslubini saqlashda xatolik yuz berdi.",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--royal-gold)]">
            <Crown className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Faqat Ega (OWNER) Boshqaruvi · 10 ta Sayt Uslubi</span>
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--royal-ink)] mt-1">
            Sayt Uslubi (Style) Galereyasi
          </h2>
          <p className="text-xs sm:text-sm text-[var(--royal-muted)] mt-1 max-w-2xl">
            Bir marta bosish orqali butun platforma estetikasini, tipografiyasini, karta shakllarini va rang muhitini o‘zgartiring.
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)] px-4 py-2.5 shrink-0">
          <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--royal-muted)]">
            Joriy faol uslub
          </div>
          <div className="flex items-center gap-2 mt-0.5">
            <span
              className="w-3 h-3 rounded-full shrink-0"
              style={{
                background: `linear-gradient(135deg, ${activeStyle.primaryRgb}, ${activeStyle.secondaryRgb})`,
              }}
            />
            <span className="font-display text-sm font-bold text-[var(--royal-ink)]">
              {activeStyle.label}
            </span>
            <span className="text-xs text-[var(--royal-muted)]">· {activeStyle.tagline}</span>
          </div>
        </div>
      </div>

      {!isOwner && (
        <div
          role="note"
          className="rounded-2xl border border-[var(--royal-warn)]/40 bg-[var(--royal-warn-bg)] px-4 py-3 flex items-center gap-2.5 text-xs font-semibold text-[var(--royal-warn)]"
        >
          <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            Sayt uslubini (Style) almashtirish huquqi faqat platforma egasi (@alpha) hisobiga berilgan.
          </span>
        </div>
      )}

      {feedback && (
        <div
          role="status"
          className={`rounded-2xl border px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold ${
            feedback.kind === "ok"
              ? "border-[var(--royal-ok)]/40 bg-[var(--royal-ok-bg)] text-[var(--royal-ok)]"
              : "border-[var(--royal-bad)]/40 bg-[var(--royal-bad-bg)] text-[var(--royal-bad)]"
          }`}
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{feedback.text}</span>
          </div>
          {!previewDraft && feedback.kind === "ok" && (
            <button
              type="button"
              onClick={onEnablePreview}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--royal-surface)] text-[var(--royal-ink)] cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Qoralamani ko‘rish</span>
            </button>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {SITE_STYLES.map((style) => {
          const isActive = activeStyleId === style.id;
          const isSaving = savingStyleId === style.id;
          const isDarkPreview = style.id === "obsidian";

          return (
            <div
              key={style.id}
              data-testid={`style-preset-${style.id}`}
              className={`rounded-[22px] border p-4 flex flex-col justify-between gap-3.5 transition-all duration-200 ${
                isActive
                  ? "border-[var(--btn-grad-from)] bg-[var(--royal-surface)] ring-2 ring-[var(--btn-grad-from)]/25 shadow-[0_16px_36px_-18px_var(--royal-neon-glow)]"
                  : "border-[var(--royal-border)] bg-[var(--royal-surface-2)]/70 hover:border-[var(--btn-grad-from)]/50"
              }`}
            >
              {/* Live Mini Visual Mockup */}
              <div
                className="relative overflow-hidden border p-3.5 space-y-2.5"
                style={{
                  backgroundColor: style.swatches[0],
                  borderRadius: `${Math.max(10, Math.min(20, style.cardRadiusPx - 4))}px`,
                  borderColor: isDarkPreview ? "rgba(45, 212, 191, 0.25)" : "rgba(15, 23, 42, 0.08)",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-sm font-bold tracking-tight"
                    style={{
                      fontFamily: style.fontDisplay,
                      color: isDarkPreview ? "#f8fafc" : "#0f172a",
                    }}
                  >
                    {style.label}
                  </span>
                  <div className="flex items-center gap-1">
                    {style.swatches.map((hex, idx) => (
                      <span
                        key={idx}
                        className="w-3.5 h-3.5 rounded-full border border-black/10"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>

                {/* Mockup UI Card Strip */}
                <div
                  className="p-2.5 flex items-center justify-between gap-2 border"
                  style={{
                    backgroundColor: isDarkPreview ? "rgba(18, 24, 34, 0.92)" : "rgba(255, 255, 255, 0.92)",
                    borderRadius: `${Math.max(8, Math.min(16, style.cardRadiusPx - 8))}px`,
                    borderColor: isDarkPreview ? "rgba(148, 163, 184, 0.16)" : "rgba(15, 23, 42, 0.07)",
                  }}
                >
                  <div className="space-y-1 min-w-0">
                    <div
                      className="text-[11px] font-bold truncate"
                      style={{
                        fontFamily: style.fontDisplay,
                        color: isDarkPreview ? "#f1f5f9" : "#0f172a",
                      }}
                    >
                      Akademik Modullar
                    </div>
                    <div
                      className="text-[10px] font-mono-num"
                      style={{ color: isDarkPreview ? "#94a3b8" : "#475569" }}
                    >
                      Radius {style.cardRadiusPx}px · {style.motionMs}ms
                    </div>
                  </div>
                  <span
                    className="px-2.5 py-1 text-[10px] font-bold text-white shrink-0"
                    style={{
                      borderRadius: `${Math.max(6, Math.min(12, Math.round(style.cardRadiusPx / 2.2)))}px`,
                      background: `linear-gradient(135deg, ${style.primaryRgb}, ${style.secondaryRgb})`,
                    }}
                  >
                    Kirish
                  </span>
                </div>
              </div>

              {/* Description & Metadata */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-[var(--royal-ink)]">
                    {style.label}
                  </h3>
                  <span className="text-[11px] font-semibold text-[var(--royal-neon-accent)]">
                    {style.tagline}
                  </span>
                </div>
                <p className="text-xs text-[var(--royal-muted)] leading-relaxed">
                  {style.description}
                </p>
              </div>

              {/* Action Footer */}
              <div className="pt-2.5 border-t border-[var(--royal-border)]/70 flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono-num text-[var(--royal-muted)] tabular-nums">
                  {style.surfaceStyle} · {style.cardRadiusPx}px
                </span>

                <button
                  type="button"
                  disabled={!isOwner || isSaving}
                  onClick={() => void handleApplyStyle(style)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-55 ${
                    isActive
                      ? "royal-btn-primary !min-h-0"
                      : "royal-btn-outline text-[var(--royal-ink)]"
                  }`}
                >
                  {isActive && <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />}
                  <span>
                    {isSaving
                      ? "Qo‘llanmoqda..."
                      : isActive
                        ? "Faol uslub"
                        : "Uslubni qo‘llash"}
                  </span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
