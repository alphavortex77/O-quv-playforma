import {
  Download,
  FileText,
  Globe,
  Menu,
  ToggleRight,
} from "lucide-react";
import { FloatingInput } from "../ui/FloatingInput";
import { SwitchControl } from "../ui/SwitchControl";
import type {
  CmsContentMap,
  FeatureFlags,
  PlatformConfigSnapshot,
} from "../../types/platform";

interface OwnerCmsNavFeaturesPanelProps {
  section: "content_cms" | "pages" | "navigation" | "features" | "html_export";
  draft: PlatformConfigSnapshot;
  onPatchDraft: (
    patch: Partial<
      Pick<PlatformConfigSnapshot, "content" | "pages" | "navigation" | "features">
    >
  ) => Promise<{ ok: boolean; error?: string }>;
}

const FEATURE_LABELS: Array<{ key: keyof FeatureFlags; label: string; desc: string }> = [
  { key: "academyEnabled", label: "Akademik Modullar bo‘limi", desc: "25 ta bilet va texnik modullar majmuasi" },
  { key: "dtmEnabled", label: "DTM Trening bo‘limi", desc: "12 ta yo‘nalish va majburiy fanlar" },
  { key: "sertifikatEnabled", label: "Milliy Sertifikat bo‘limi", desc: "25 ta modul × 500 savol" },
  { key: "dashboardEnabled", label: "Samaradorlik Tahlili", desc: "Recharts grafiklari va tahliliy ma’lumotnoma" },
  { key: "dailyMissionEnabled", label: "Kunlik Vazifa (Daily Mission)", desc: "Har kuni 5 ta savol va streak hisoblagichi" },
  { key: "leaderboardEnabled", label: "O‘quvchilar Reytingi (Leaderboard)", desc: "Samaradorlik sahifasidagi reyting jadvali" },
  { key: "achievementsEnabled", label: "Darajalar va XP tizimi", desc: "Akademik daraja yorliqlari" },
  { key: "announcementsEnabled", label: "Platforma e’lonlari banneri", desc: "Bosh sahifa tepasidagi xabar tasmasi" },
  { key: "htmlExportEnabled", label: "Offline HTML eksport tugmasi", desc: "oquv-platforma.html faylini yuklab olish" },
  { key: "threeSceneEnabled", label: "Three.js 3D Kosmik Sahnalar", desc: "Interaktiv 3D observatoriya va fon" },
];

const CMS_FIELDS: Array<{ key: keyof CmsContentMap; label: string }> = [
  { key: "siteBrandTitle", label: "Platforma nomi (Header)" },
  { key: "siteBrandSubtitle", label: "Platforma ost-sarlavhasi" },
  { key: "announcementBanner", label: "E’lonlar tasmasi matni" },
  { key: "dailyMissionHeading", label: "Kunlik vazifa sarlavhasi" },
  { key: "academyDescription", label: "Akademik Modullar tavsifi" },
  { key: "dtmDescription", label: "DTM Trening tavsifi" },
  { key: "sertifikatDescription", label: "Milliy Sertifikat tavsifi" },
  { key: "footerSummary", label: "Footer umumiy matni" },
  { key: "footerCreator", label: "Muallif imzosi (Footer)" },
];

export function OwnerCmsNavFeaturesPanel({
  section,
  draft,
  onPatchDraft,
}: OwnerCmsNavFeaturesPanelProps) {
  return (
    <div className="space-y-6">
      {section === "content_cms" && (
        <div className="space-y-4">
          <div className="border-b border-[var(--royal-border)] pb-4">
            <h2 className="font-display text-2xl font-bold text-[var(--royal-ink)] flex items-center gap-2">
              <FileText className="w-5 h-5 text-[var(--royal-gold)]" aria-hidden="true" />
              <span>Matnlar va Kontent Boshqaruvi (CMS)</span>
            </h2>
            <p className="text-xs text-[var(--royal-muted)] mt-0.5">
              Xavfsiz strukturaviy matn maydonlari: sarlavha, e’lon, footer va bo‘lim tavsiflari.
            </p>
          </div>
          <div className="royal-card rounded-2xl p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            {CMS_FIELDS.map((field) => (
              <FloatingInput
                key={field.key}
                label={field.label}
                size="sm"
                value={draft.content[field.key]}
                onChange={(e) =>
                  void onPatchDraft({
                    content: { ...draft.content, [field.key]: e.target.value },
                  })
                }
              />
            ))}
          </div>
        </div>
      )}

      {section === "pages" && (
        <div className="space-y-4">
          <div className="border-b border-[var(--royal-border)] pb-4">
            <h2 className="font-display text-2xl font-bold text-[var(--royal-ink)] flex items-center gap-2">
              <Globe className="w-5 h-5 text-[var(--royal-neon-accent)]" aria-hidden="true" />
              <span>Sahifalar va Yo‘nalishlarni Boshqarish</span>
            </h2>
          </div>
          <div className="space-y-3">
            {draft.pages.map((p, idx) => (
              <div
                key={p.id}
                className="royal-card rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-2 flex-1">
                  <div className="text-xs font-mono-num text-[var(--royal-gold)] font-bold">
                    #{p.order} · {p.id}
                  </div>
                  <FloatingInput
                    label="Sahifa sarlavhasi"
                    size="sm"
                    containerClassName="sm:max-w-sm"
                    value={p.title}
                    onChange={(e) => {
                      const next = draft.pages.slice();
                      next[idx] = { ...p, title: e.target.value };
                      void onPatchDraft({ pages: next });
                    }}
                  />
                </div>
                <SwitchControl
                  label={p.enabled ? "Faol" : "Yashirilgan"}
                  checked={p.enabled}
                  className="sm:w-52"
                  onChange={(checked) => {
                    const next = draft.pages.slice();
                    next[idx] = { ...p, enabled: checked };
                    void onPatchDraft({ pages: next });
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {section === "navigation" && (
        <div className="space-y-4">
          <div className="border-b border-[var(--royal-border)] pb-4">
            <h2 className="font-display text-2xl font-bold text-[var(--royal-ink)] flex items-center gap-2">
              <Menu className="w-5 h-5 text-[var(--royal-neon-accent)]" aria-hidden="true" />
              <span>Yuqori Navigatsiya Menyusi Boshqaruvi</span>
            </h2>
          </div>
          <div className="space-y-3">
            {draft.navigation.map((item, idx) => (
              <div
                key={item.id}
                className="royal-card rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center text-xs"
              >
                <div className="sm:col-span-2 font-mono-num font-bold text-[var(--royal-gold)]">
                  #{item.order} · {item.id}
                </div>
                <div className="sm:col-span-4">
                  <FloatingInput
                    label="Desktop yorlig‘i"
                    size="sm"
                    value={item.label}
                    onChange={(e) => {
                      const next = draft.navigation.slice();
                      next[idx] = { ...item, label: e.target.value };
                      void onPatchDraft({ navigation: next });
                    }}
                  />
                </div>
                <div className="sm:col-span-3">
                  <FloatingInput
                    label="Mobil yorlig‘i"
                    size="sm"
                    value={item.mobileLabel}
                    onChange={(e) => {
                      const next = draft.navigation.slice();
                      next[idx] = { ...item, mobileLabel: e.target.value };
                      void onPatchDraft({ navigation: next });
                    }}
                  />
                </div>
                <div className="sm:col-span-3">
                  <SwitchControl
                    label="Ko‘rinadi"
                    checked={item.visible}
                    onChange={(checked) => {
                      const next = draft.navigation.slice();
                      next[idx] = { ...item, visible: checked };
                      void onPatchDraft({ navigation: next });
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {section === "features" && (
        <div className="space-y-4">
          <div className="border-b border-[var(--royal-border)] pb-4">
            <h2 className="font-display text-2xl font-bold text-[var(--royal-ink)] flex items-center gap-2">
              <ToggleRight className="w-5 h-5 text-[var(--royal-ok)]" aria-hidden="true" />
              <span>Platforma Funksiyalari (Feature Flags)</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {FEATURE_LABELS.map((f) => (
              <SwitchControl
                key={f.key}
                label={f.label}
                description={f.desc}
                checked={draft.features[f.key]}
                onChange={(checked) =>
                  void onPatchDraft({
                    features: { ...draft.features, [f.key]: checked },
                  })
                }
              />
            ))}
          </div>
        </div>
      )}

      {section === "html_export" && (
        <div className="space-y-4">
          <div className="border-b border-[var(--royal-border)] pb-4">
            <h2 className="font-display text-2xl font-bold text-[var(--royal-ink)] flex items-center gap-2">
              <Download className="w-5 h-5 text-[var(--royal-gold)]" aria-hidden="true" />
              <span>Offline HTML Paket Boshqaruvi</span>
            </h2>
            <p className="text-xs sm:text-sm text-[var(--royal-muted)] mt-0.5">
              Dasturning barcha 21 000+ savollar bazasini o‘z ichiga olgan yagona offline HTML fayl.
            </p>
          </div>
          <div className="royal-card rounded-2xl p-6 space-y-4">
            <div className="text-xs sm:text-sm text-[var(--royal-ink)] leading-relaxed">
              <code>oquv-platforma.html</code> fayli Vite orqali barcha komponentlar, rasmlar va
              savol generatorlari bilan bitta faylga yig‘iladi. Xavfsizlik qoidasi: administrator
              tokenlari yoki maxfiy parollar eksport paketiga qo‘shilmaydi.
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="/oquv-platforma.html"
                download="oquv-platforma.html"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl royal-btn-primary text-xs sm:text-sm font-bold"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>oquv-platforma.html yuklab olish</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
