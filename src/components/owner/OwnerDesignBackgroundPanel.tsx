import { useState } from "react";
import {
  Image as ImageIcon,
  Layers,
  Palette,
  Save,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";
import { FileUploadControl } from "../ui/FileUploadControl";
import { FloatingInput } from "../ui/FloatingInput";
import { FloatingSelect } from "../ui/FloatingSelect";
import { FloatingTextarea } from "../ui/FloatingTextarea";
import { SwitchControl } from "../ui/SwitchControl";
import type {
  BackgroundMode,
  BackgroundOrderMode,
  BackgroundTransition,
  DesignPresetId,
  HeroSectionId,
  MediaAsset,
  MediaCategory,
  PlatformConfigSnapshot,
} from "../../types/platform";
import { DESIGN_PRESETS } from "../../utils/platformConfig";

interface OwnerDesignBackgroundPanelProps {
  section: "design" | "rgb_colors" | "backgrounds" | "media_library" | "hero_banners";
  draft: PlatformConfigSnapshot;
  mediaAssets: MediaAsset[];
  onPatchDraft: (
    patch: Partial<Pick<PlatformConfigSnapshot, "design" | "background" | "heroes">>
  ) => Promise<{ ok: boolean; error?: string }>;
  onUploadMedia: (params: {
    dataBase64: string;
    title?: string;
    alt?: string;
    category?: MediaCategory;
  }) => Promise<{ ok: boolean; error?: string; asset?: MediaAsset }>;
  onDeleteMedia: (id: string) => Promise<{ ok: boolean; error?: string }>;
}

const INTERVAL_PRESETS = [5, 10, 15, 30, 60, 300];
const HERO_KEYS: HeroSectionId[] = [
  "platform",
  "dashboard",
  "home",
  "dtm",
  "sertifikat",
  "profile",
  "tickets",
  "qurollar",
  "catalog",
  "academy-docs",
];

export function OwnerDesignBackgroundPanel({
  section,
  draft,
  mediaAssets,
  onPatchDraft,
  onUploadMedia,
  onDeleteMedia,
}: OwnerDesignBackgroundPanelProps) {
  const [selectedHeroId, setSelectedHeroId] = useState<HeroSectionId>("home");
  const [mediaFilter, setMediaFilter] = useState<string>("all");
  const [mediaQuery, setMediaQuery] = useState("");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const flash = (msg: string) => {
    setStatusMsg(msg);
    window.setTimeout(() => setStatusMsg(null), 2600);
  };

  const applyPreset = async (presetId: DesignPresetId) => {
    if (presetId === "custom") {
      await onPatchDraft({ design: { ...draft.design, preset: "custom" } });
      return;
    }
    const p = DESIGN_PRESETS[presetId];
    await onPatchDraft({
      design: {
        ...draft.design,
        preset: presetId,
        primaryRgb: p.primaryRgb,
        secondaryRgb: p.secondaryRgb,
        accentGold: p.accentGold,
      },
    });
    flash(`«${p.label}» rang mavzusi qoralamaga qo‘llandi`);
  };

  const processMediaFile = async (file: File) => {
    if (file.size > 3 * 1024 * 1024) {
      flash("Xatolik: fayl hajmi 3 MB dan oshmasligi kerak.");
      return;
    }
    setUploading(true);
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      const res = await onUploadMedia({
        dataBase64: dataUrl,
        title: file.name.replace(/\.[^.]+$/, ""),
        alt: file.name,
        category: "uploaded",
      });
      setUploading(false);
      flash(res.ok ? "Yangi rasm media kutubxonasiga yuklandi!" : res.error ?? "Yuklash xatosi");
    };
    reader.readAsDataURL(file);
  };

  const filteredMedia = mediaAssets.filter((m) => {
    if (mediaFilter !== "all" && m.category !== mediaFilter) return false;
    if (mediaQuery.trim()) {
      const q = mediaQuery.trim().toLowerCase();
      return m.title.toLowerCase().includes(q) || m.category.toLowerCase().includes(q);
    }
    return true;
  });

  const activeHero = draft.heroes[selectedHeroId];

  return (
    <div className="space-y-6">
      {statusMsg && (
        <div
          role="status"
          className="rounded-xl border border-[var(--royal-ok)] bg-[var(--royal-ok-bg)] px-4 py-2.5 text-xs font-bold text-[var(--royal-ok)]"
        >
          {statusMsg}
        </div>
      )}

      {/* DESIGN & RGB COLORS */}
      {(section === "design" || section === "rgb_colors") && (
        <div className="space-y-6">
          <div className="border-b border-[var(--royal-border)] pb-4">
            <h2 className="font-display text-2xl font-bold text-[var(--royal-ink)] flex items-center gap-2">
              <Palette className="w-5 h-5 text-[var(--royal-neon-accent)]" aria-hidden="true" />
              <span>
                {section === "rgb_colors"
                  ? "RGB Ranglar va Yorqinlik Tizimi"
                  : "Sayt Dizayni va Geometrik Tizim"}
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-[var(--royal-muted)] mt-0.5">
              6 ta tayyor preset yoki maxsus RGB palitra, shisha soyasi, karta radiusi va 3D effektlar.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {(Object.keys(DESIGN_PRESETS) as Array<Exclude<DesignPresetId, "custom">>).map((key) => {
              const p = DESIGN_PRESETS[key];
              const active = draft.design.preset === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => void applyPreset(key)}
                  className={`rounded-2xl p-3.5 text-left border cursor-pointer transition-all ${
                    active
                      ? "border-[var(--btn-grad-from)] bg-[var(--royal-surface-2)] shadow-md"
                      : "border-[var(--royal-border)] bg-[var(--royal-surface)]/75 hover:border-[var(--royal-gold-line)]"
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-2">
                    <span className="w-4 h-4 rounded-full" style={{ backgroundColor: p.primaryRgb }} />
                    <span className="w-4 h-4 rounded-full" style={{ backgroundColor: p.secondaryRgb }} />
                    <span className="w-4 h-4 rounded-full" style={{ backgroundColor: p.accentGold }} />
                  </div>
                  <div className="text-xs font-bold text-[var(--royal-ink)]">{p.label}</div>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 royal-card rounded-2xl p-5">
            <label className="space-y-1.5 text-xs font-semibold text-[var(--royal-ink)]">
              <span>Asosiy RGB ({draft.design.primaryRgb})</span>
              <input
                type="color"
                value={draft.design.primaryRgb}
                onChange={(e) =>
                  void onPatchDraft({
                    design: { ...draft.design, preset: "custom", primaryRgb: e.target.value },
                  })
                }
                className="w-full h-10 rounded-xl cursor-pointer bg-transparent"
              />
            </label>

            <label className="space-y-1.5 text-xs font-semibold text-[var(--royal-ink)]">
              <span>Ikkilamchi RGB ({draft.design.secondaryRgb})</span>
              <input
                type="color"
                value={draft.design.secondaryRgb}
                onChange={(e) =>
                  void onPatchDraft({
                    design: { ...draft.design, preset: "custom", secondaryRgb: e.target.value },
                  })
                }
                className="w-full h-10 rounded-xl cursor-pointer bg-transparent"
              />
            </label>

            <label className="space-y-1.5 text-xs font-semibold text-[var(--royal-ink)]">
              <span>Oltin Aksent ({draft.design.accentGold})</span>
              <input
                type="color"
                value={draft.design.accentGold}
                onChange={(e) =>
                  void onPatchDraft({
                    design: { ...draft.design, preset: "custom", accentGold: e.target.value },
                  })
                }
                className="w-full h-10 rounded-xl cursor-pointer bg-transparent"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 royal-card rounded-2xl p-5 text-xs">
            <label className="space-y-1">
              <span className="font-semibold text-[var(--royal-ink)]">
                Neon yorqinlik ({draft.design.glowIntensity}%)
              </span>
              <input
                type="range"
                min={0}
                max={150}
                value={draft.design.glowIntensity}
                onChange={(e) =>
                  void onPatchDraft({
                    design: { ...draft.design, glowIntensity: Number(e.target.value) },
                  })
                }
                className="w-full accent-[var(--btn-grad-from)]"
              />
            </label>

            <label className="space-y-1">
              <span className="font-semibold text-[var(--royal-ink)]">
                Karta radiusi ({draft.design.cardRadiusPx}px)
              </span>
              <input
                type="range"
                min={12}
                max={32}
                value={draft.design.cardRadiusPx}
                onChange={(e) =>
                  void onPatchDraft({
                    design: { ...draft.design, cardRadiusPx: Number(e.target.value) },
                  })
                }
                className="w-full accent-[var(--btn-grad-from)]"
              />
            </label>

            <label className="space-y-1">
              <span className="font-semibold text-[var(--royal-ink)]">
                Soya chuqurligi ({draft.design.elevationStrength}%)
              </span>
              <input
                type="range"
                min={0}
                max={150}
                value={draft.design.elevationStrength}
                onChange={(e) =>
                  void onPatchDraft({
                    design: { ...draft.design, elevationStrength: Number(e.target.value) },
                  })
                }
                className="w-full accent-[var(--btn-grad-from)]"
              />
            </label>

            <label className="space-y-1">
              <span className="font-semibold text-[var(--royal-ink)]">
                Shrift masshtabi ({draft.design.fontScalePct}%)
              </span>
              <input
                type="range"
                min={90}
                max={115}
                value={draft.design.fontScalePct}
                onChange={(e) =>
                  void onPatchDraft({
                    design: { ...draft.design, fontScalePct: Number(e.target.value) },
                  })
                }
                className="w-full accent-[var(--btn-grad-from)]"
              />
            </label>

            <div className="sm:col-span-2 lg:col-span-4 pt-2">
              <SwitchControl
                label="Flagman kartochkalarda nozik 3D Hover Tilt animatsiyasini yoqish"
                checked={draft.design.enableTilt3D}
                onChange={(checked) =>
                  void onPatchDraft({
                    design: { ...draft.design, enableTilt3D: checked },
                  })
                }
              />
            </div>
          </div>
        </div>
      )}

      {/* BACKGROUNDS & SLIDESHOW & THREE-3D */}
      {section === "backgrounds" && (
        <div className="space-y-6">
          <div className="border-b border-[var(--royal-border)] pb-4">
            <h2 className="font-display text-2xl font-bold text-[var(--royal-ink)] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[var(--royal-gold)]" aria-hidden="true" />
              <span>Fon, Galaktika Slideshow va 3D Observatoriya</span>
            </h2>
            <p className="text-xs sm:text-sm text-[var(--royal-muted)] mt-0.5">
              Orqa fon rejimi, rasm almashish tezligi (5s–300s), o‘tish effekti, filtrlar va kun/tun jadvali.
            </p>
          </div>

          {/* 7 Modes */}
          <div className="royal-card rounded-2xl p-5 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--royal-gold)]">
              Fon rejimini tanlash
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
              {(
                [
                  { id: "slideshow", label: "Slideshow" },
                  { id: "static", label: "Statik rasm" },
                  { id: "three-3d", label: "3D Galaktika" },
                  { id: "cosmic", label: "Kosmik" },
                  { id: "gradient", label: "Gradient" },
                  { id: "particles", label: "Zarrachalar" },
                  { id: "solid", label: "Bir rang" },
                ] as Array<{ id: BackgroundMode; label: string }>
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() =>
                    void onPatchDraft({
                      background: { ...draft.background, mode: m.id },
                    })
                  }
                  className={`px-3 py-2.5 rounded-xl text-xs font-bold cursor-pointer ${
                    draft.background.mode === m.id
                      ? "royal-btn-primary !min-h-0"
                      : "royal-btn-tactile text-[var(--royal-ink)]"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[var(--royal-ink)] block">
                  Almashish intervali ({draft.background.intervalSeconds} soniya)
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {INTERVAL_PRESETS.map((sec) => (
                    <button
                      key={sec}
                      type="button"
                      onClick={() =>
                        void onPatchDraft({
                          background: { ...draft.background, intervalSeconds: sec },
                        })
                      }
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-mono-num font-bold cursor-pointer ${
                        draft.background.intervalSeconds === sec
                          ? "royal-btn-primary !min-h-0"
                          : "border border-[var(--royal-border)] text-[var(--royal-muted)]"
                      }`}
                    >
                      {sec >= 60 ? `${sec / 60}m` : `${sec}s`}
                    </button>
                  ))}
                </div>
              </div>

              <FloatingSelect
                label="O‘tish animatsiyasi"
                size="sm"
                value={draft.background.transition}
                options={[
                  { value: "crossfade", label: "Yumshoq Crossfade" },
                  { value: "fade", label: "Fade" },
                  { value: "slide", label: "Slide o‘tish" },
                  { value: "none", label: "Effektsiz" },
                ]}
                onChange={(val) =>
                  void onPatchDraft({
                    background: {
                      ...draft.background,
                      transition: val as BackgroundTransition,
                    },
                  })
                }
              />

              <FloatingSelect
                label="Galereya tartibi"
                size="sm"
                value={draft.background.orderMode}
                options={[
                  { value: "sequential", label: "Ketma-ket (Sequential)" },
                  { value: "random", label: "Tasodifiy (Random)" },
                  { value: "manual", label: "Qo‘lda tanlangan (Manual)" },
                ]}
                onChange={(val) =>
                  void onPatchDraft({
                    background: {
                      ...draft.background,
                      orderMode: val as BackgroundOrderMode,
                    },
                  })
                }
              />
            </div>
          </div>

          {/* Visual Sliders */}
          <div className="royal-card rounded-2xl p-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 text-xs">
            {(
              [
                { key: "brightness", label: "Yorqinlik", min: 40, max: 150, unit: "%" },
                { key: "contrast", label: "Kontrast", min: 50, max: 150, unit: "%" },
                { key: "saturation", label: "To‘yinganlik", min: 30, max: 170, unit: "%" },
                { key: "blur", label: "Xiralashtirish", min: 0, max: 20, unit: "px" },
                { key: "darkOverlay", label: "Qoraytirish", min: 0, max: 95, unit: "%" },
                { key: "gradientOverlay", label: "Gradient qoplam", min: 0, max: 95, unit: "%" },
                { key: "opacity", label: "Shaffoflik", min: 10, max: 100, unit: "%" },
                { key: "scale", label: "Masshtab", min: 100, max: 130, unit: "%" },
                { key: "focalX", label: "Fokus X", min: 0, max: 100, unit: "%" },
                { key: "focalY", label: "Fokus Y", min: 0, max: 100, unit: "%" },
              ] as const
            ).map((s) => (
              <label key={s.key} className="space-y-1">
                <span className="font-semibold text-[var(--royal-ink)]">
                  {s.label} ({draft.background.appearance[s.key]}{s.unit})
                </span>
                <input
                  type="range"
                  min={s.min}
                  max={s.max}
                  value={draft.background.appearance[s.key]}
                  onChange={(e) =>
                    void onPatchDraft({
                      background: {
                        ...draft.background,
                        appearance: {
                          ...draft.background.appearance,
                          [s.key]: Number(e.target.value),
                        },
                      },
                    })
                  }
                  className="w-full accent-[var(--btn-grad-from)]"
                />
              </label>
            ))}
          </div>

          {/* Active Background Image & Slideshow Selection */}
          <div className="royal-card rounded-2xl p-5 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--royal-gold)]">
              Slideshow va Statik fon rasmlarini belgilash ({draft.background.slideshowIds.length} ta tanlangan)
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2.5">
              {mediaAssets.map((m) => {
                const inSlide = draft.background.slideshowIds.includes(m.id);
                const isStatic = draft.background.activeImageId === m.id;
                return (
                  <div
                    key={m.id}
                    className={`rounded-xl overflow-hidden border p-1.5 space-y-1.5 ${
                      inSlide || isStatic
                        ? "border-[var(--btn-grad-from)] bg-[var(--royal-surface-2)]"
                        : "border-[var(--royal-border)] bg-[var(--royal-surface)]/70"
                    }`}
                  >
                    <img src={m.url} alt={m.title} className="w-full h-16 object-cover rounded-lg" />
                    <div className="text-[10px] font-semibold text-[var(--royal-ink)] truncate">
                      {m.title}
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          const exists = draft.background.slideshowIds.includes(m.id);
                          const nextIds = exists
                            ? draft.background.slideshowIds.filter((id) => id !== m.id)
                            : [...draft.background.slideshowIds, m.id];
                          void onPatchDraft({
                            background: {
                              ...draft.background,
                              slideshowIds: nextIds.length > 0 ? nextIds : [m.id],
                            },
                          });
                        }}
                        className={`flex-1 py-1 rounded text-[10px] font-bold cursor-pointer ${
                          inSlide
                            ? "bg-[var(--btn-grad-from)] text-white"
                            : "bg-[var(--royal-surface)] text-[var(--royal-muted)]"
                        }`}
                      >
                        {inSlide ? "Slaydda ✓" : "+ Slayd"}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          void onPatchDraft({
                            background: { ...draft.background, activeImageId: m.id },
                          })
                        }
                        className={`px-1.5 py-1 rounded text-[10px] font-bold cursor-pointer ${
                          isStatic
                            ? "bg-[var(--royal-gold-line)] text-black"
                            : "bg-[var(--royal-surface)] text-[var(--royal-muted)]"
                        }`}
                      >
                        Asosiy
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* MEDIA LIBRARY */}
      {section === "media_library" && (
        <div className="space-y-5">
          <div className="border-b border-[var(--royal-border)] pb-4 space-y-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-[var(--royal-ink)] flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-[var(--royal-neon-accent)]" aria-hidden="true" />
                <span>Rasmlar Kutubxonasi ({mediaAssets.length} ta)</span>
              </h2>
              <p className="text-xs text-[var(--royal-muted)] mt-0.5">
                JPEG, PNG, WebP yoki GIF formatdagi rasmlarni yuklash va bo‘limlarga biriktirish.
              </p>
            </div>
            <FileUploadControl
              label="Yangi rasm yuklash (Media Library)"
              uploading={uploading}
              onSelectFile={processMediaFile}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <FloatingInput
              type="search"
              label="Rasm nomi bo‘yicha qidirish"
              size="sm"
              leadingIcon={<Search className="w-4 h-4" />}
              clearable
              containerClassName="w-full sm:w-72"
              value={mediaQuery}
              onClear={() => setMediaQuery("")}
              onChange={(e) => setMediaQuery(e.target.value)}
            />
            {["all", "galaxy", "hero", "campus", "uploaded", "avatar"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setMediaFilter(cat)}
                className={`px-3 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                  mediaFilter === cat
                    ? "royal-btn-primary !min-h-0"
                    : "royal-btn-tactile text-[var(--royal-muted)]"
                }`}
              >
                {cat === "all" ? "Barchasi" : cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredMedia.map((m) => (
              <div key={m.id} className="royal-card rounded-2xl overflow-hidden flex flex-col">
                <img src={m.url} alt={m.alt} className="w-full h-36 object-cover" />
                <div className="p-3.5 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="font-bold text-xs text-[var(--royal-ink)] truncate">
                      {m.title}
                    </div>
                    <div className="text-[11px] font-mono-num text-[var(--royal-muted)]">
                      {m.category} · {m.width}×{m.height}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        void onPatchDraft({
                          background: {
                            ...draft.background,
                            activeImageId: m.id,
                            mode: "static",
                          },
                        });
                        flash(`«${m.title}» fon sifatida tanlandi`);
                      }}
                      className="px-2.5 py-1 rounded-lg royal-btn-outline text-[11px] font-bold text-[var(--royal-ink)] cursor-pointer"
                    >
                      Fon qilish
                    </button>
                    {m.id.startsWith("up_") && (
                      <button
                        type="button"
                        onClick={() => void onDeleteMedia(m.id)}
                        className="ml-auto p-1.5 rounded-lg text-[var(--royal-bad)] hover:bg-[var(--royal-bad-bg)] cursor-pointer"
                        aria-label="Rasmni o‘chirish"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* HERO BANNERS */}
      {section === "hero_banners" && (
        <div className="space-y-5">
          <div className="border-b border-[var(--royal-border)] pb-4">
            <h2 className="font-display text-2xl font-bold text-[var(--royal-ink)] flex items-center gap-2">
              <Layers className="w-5 h-5 text-[var(--royal-gold)]" aria-hidden="true" />
              <span>Hero Bannerlar Boshqaruvi</span>
            </h2>
            <p className="text-xs text-[var(--royal-muted)] mt-0.5">
              Har bir bo‘limning bosh kartochkasidagi matn, rasm, fokus va qoplam shaffofligini tahrirlang.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {HERO_KEYS.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setSelectedHeroId(id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                  selectedHeroId === id
                    ? "royal-btn-primary !min-h-0"
                    : "royal-btn-tactile text-[var(--royal-muted)]"
                }`}
              >
                {id}
              </button>
            ))}
          </div>

          <div className="royal-card rounded-2xl p-5 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <FloatingInput
              label="Nishon (Badge)"
              size="sm"
              value={activeHero.badge}
              onChange={(e) =>
                void onPatchDraft({
                  heroes: {
                    ...draft.heroes,
                    [selectedHeroId]: { ...activeHero, badge: e.target.value },
                  },
                })
              }
            />

            <FloatingInput
              label="Asosiy sarlavha"
              size="sm"
              value={activeHero.title}
              onChange={(e) =>
                void onPatchDraft({
                  heroes: {
                    ...draft.heroes,
                    [selectedHeroId]: { ...activeHero, title: e.target.value },
                  },
                })
              }
            />

            <FloatingTextarea
              label="Tavsif matni"
              rows={2}
              containerClassName="md:col-span-2"
              value={activeHero.description}
              onChange={(e) =>
                void onPatchDraft({
                  heroes: {
                    ...draft.heroes,
                    [selectedHeroId]: { ...activeHero, description: e.target.value },
                  },
                })
              }
            />

            <FloatingInput
              label="Asosiy tugma yozuvi"
              size="sm"
              value={activeHero.primaryCtaLabel}
              onChange={(e) =>
                void onPatchDraft({
                  heroes: {
                    ...draft.heroes,
                    [selectedHeroId]: { ...activeHero, primaryCtaLabel: e.target.value },
                  },
                })
              }
            />

            <FloatingSelect
              label="Rasm tanlash (Kutubxona)"
              size="sm"
              searchable
              value={activeHero.imageUrl}
              options={mediaAssets.map((m) => ({
                value: m.url,
                label: m.title,
                description: m.category,
              }))}
              onChange={(val) =>
                void onPatchDraft({
                  heroes: {
                    ...draft.heroes,
                    [selectedHeroId]: { ...activeHero, imageUrl: val },
                  },
                })
              }
            />

            <label className="space-y-1">
              <span className="font-semibold text-[var(--royal-ink)]">
                Rasm fokus X ({activeHero.focalX}%)
              </span>
              <input
                type="range"
                min={0}
                max={100}
                value={activeHero.focalX}
                onChange={(e) =>
                  void onPatchDraft({
                    heroes: {
                      ...draft.heroes,
                      [selectedHeroId]: { ...activeHero, focalX: Number(e.target.value) },
                    },
                  })
                }
                className="w-full accent-[var(--btn-grad-from)]"
              />
            </label>

            <label className="space-y-1">
              <span className="font-semibold text-[var(--royal-ink)]">
                Qoraytirish qoplami ({activeHero.overlayOpacity}%)
              </span>
              <input
                type="range"
                min={30}
                max={95}
                value={activeHero.overlayOpacity}
                onChange={(e) =>
                  void onPatchDraft({
                    heroes: {
                      ...draft.heroes,
                      [selectedHeroId]: {
                        ...activeHero,
                        overlayOpacity: Number(e.target.value),
                      },
                    },
                  })
                }
                className="w-full accent-[var(--btn-grad-from)]"
              />
            </label>

            <div className="md:col-span-2">
              <SwitchControl
                label="Ushbu bo‘lim Hero bannerini ekranda ko‘rsatish"
                checked={activeHero.visible}
                onChange={(checked) =>
                  void onPatchDraft({
                    heroes: {
                      ...draft.heroes,
                      [selectedHeroId]: { ...activeHero, visible: checked },
                    },
                  })
                }
              />
            </div>

            <div className="md:col-span-2 flex justify-end">
              <button
                type="button"
                onClick={() => flash(`«${selectedHeroId}» banner o‘zgarishlari qoralamada saqlandi`)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl royal-btn-primary text-xs font-bold cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Tasdiqlash</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
