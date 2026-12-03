import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { usePlatformConfig } from "../contexts/PlatformConfigContext";
import {
  BUILTIN_MEDIA_ASSETS,
  computeSlideIndex,
  isDaytimeHour,
} from "../utils/platformConfig";
import { ThreeCosmicScene } from "./ThreeCosmicScene";

export type BackdropScene =
  | "auth"
  | "platform"
  | "dashboard"
  | "community"
  | "dtm"
  | "sertifikat"
  | "profile"
  | "owner"
  | "academy-docs"
  | "audiobooks"
  | "home"
  | "tickets"
  | "qurollar"
  | "quiz-weapons"
  | "quiz-arena"
  | "quiz-intel"
  | "result"
  | "catalog";

const SCENE_BASE_INDEX: Record<BackdropScene, number> = {
  platform: 0,
  dashboard: 1,
  community: 2,
  home: 3,
  dtm: 4,
  sertifikat: 5,
  profile: 2,
  tickets: 0,
  qurollar: 1,
  "academy-docs": 3,
  audiobooks: 4,
  owner: 0,
  "quiz-weapons": 4,
  "quiz-arena": 1,
  "quiz-intel": 2,
  result: 5,
  catalog: 0,
  auth: 0,
};

interface DynamicBackdropProps {
  scene: BackdropScene;
  visitSeed?: number;
  transitionTick?: number;
  quietMode?: boolean;
}

export function DynamicBackdrop({
  scene,
  visitSeed = 0,
  transitionTick = 0,
  quietMode = false,
}: DynamicBackdropProps) {
  const { effectiveConfig, mediaAssets } = usePlatformConfig();
  const [slideTick, setSlideTick] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const bg = effectiveConfig.background;
  const design = effectiveConfig.design;
  const threeEnabled = effectiveConfig.features.threeSceneEnabled;

  const sectionOverride = bg.sectionOverrides[scene];
  const effectiveMode =
    sectionOverride?.enabled && sectionOverride.mode ? sectionOverride.mode : bg.mode;

  const activeMode =
    effectiveMode === "three-3d" && !threeEnabled ? "slideshow" : effectiveMode;

  const slideshowPool = useMemo(() => {
    const allAssets = mediaAssets.length > 0 ? mediaAssets : [...BUILTIN_MEDIA_ASSETS];
    const selected = bg.slideshowIds
      .map((id) => allAssets.find((m) => m.id === id))
      .filter((m): m is NonNullable<typeof m> => Boolean(m));
    const campusAssets = allAssets.filter((m) => m.category === "campus");
    if (selected.length > 0) return selected;
    if (campusAssets.length > 0) return campusAssets;
    return allAssets;
  }, [mediaAssets, bg.slideshowIds]);

  useEffect(() => {
    if (activeMode !== "slideshow" || quietMode || slideshowPool.length <= 1) return;
    const ms = Math.max(5, Math.min(600, bg.intervalSeconds)) * 1000;
    const timer = window.setInterval(() => {
      setSlideTick((t) => t + 1);
    }, ms);
    return () => window.clearInterval(timer);
  }, [activeMode, quietMode, bg.intervalSeconds, slideshowPool.length]);

  const activeAsset = useMemo(() => {
    const allAssets = mediaAssets.length > 0 ? mediaAssets : [...BUILTIN_MEDIA_ASSETS];
    if (sectionOverride?.enabled && sectionOverride.imageId) {
      const found = allAssets.find((m) => m.id === sectionOverride.imageId);
      if (found) return found;
    }
    if (activeMode === "static") {
      return (
        allAssets.find((m) => m.id === bg.activeImageId) ??
        slideshowPool[0] ??
        BUILTIN_MEDIA_ASSETS[0]
      );
    }
    const baseIdx = SCENE_BASE_INDEX[scene] ?? 0;
    const idx = computeSlideIndex(
      slideshowPool.length,
      slideTick + transitionTick,
      bg.orderMode,
      baseIdx + visitSeed
    );
    return slideshowPool[idx] ?? BUILTIN_MEDIA_ASSETS[0];
  }, [
    mediaAssets,
    sectionOverride,
    activeMode,
    bg.activeImageId,
    bg.orderMode,
    slideshowPool,
    scene,
    slideTick,
    transitionTick,
    visitSeed,
  ]);

  useEffect(() => {
    setImgFailed(false);
  }, [activeAsset.url]);

  const currentHour = new Date().getHours();
  const isDay = bg.schedule.enabled
    ? isDaytimeHour(currentHour, bg.schedule.dayStartHour, bg.schedule.nightStartHour)
    : false;
  const scheduledOpacity = bg.schedule.enabled
    ? (isDay ? bg.schedule.dayAppearanceOpacity : bg.schedule.nightAppearanceOpacity) / 100
    : 1;

  useEffect(() => {
    if (quietMode || typeof window === "undefined") return;
    const finePointer = window.matchMedia?.("(pointer: fine)")?.matches;
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (!finePointer || reducedMotion) return;

    let rafId = 0;
    let latestX = 50;
    let latestY = 28;

    const applyPosition = () => {
      rafId = 0;
      if (rootRef.current) {
        rootRef.current.style.setProperty("--ptr-x", `${latestX}%`);
        rootRef.current.style.setProperty("--ptr-y", `${latestY}%`);
      }
    };

    const handleMove = (e: PointerEvent) => {
      latestX = Math.round((e.clientX / Math.max(1, window.innerWidth)) * 100);
      latestY = Math.round((e.clientY / Math.max(1, window.innerHeight)) * 100);
      if (!rafId) rafId = window.requestAnimationFrame(applyPosition);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handleMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [quietMode]);

  const app = bg.appearance;
  const shouldRenderCampusPhoto =
    activeMode !== "solid" && activeMode !== "three-3d" && !imgFailed;
  const focalX = app.focalX ?? activeAsset.focalX ?? 50;
  const focalY = app.focalY ?? activeAsset.focalY ?? 48;
  const scaleRatio = Math.max(1, (app.scale || 100) / 100);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-backdrop-scene={scene}
      data-backdrop-mode={activeMode}
      data-backdrop-src={activeAsset.url}
      data-cosmic-count={slideshowPool.length}
      style={
        {
          "--ptr-x": "50%",
          "--ptr-y": "26%",
        } as React.CSSProperties
      }
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none bg-[var(--royal-bg)] transition-colors duration-300"
    >
      {/* Layer 1: Style-Aware Canvas Gradient (Light & Dark) */}
      {activeMode === "solid" ? (
        <div
          className="absolute inset-0 transition-colors duration-300"
          style={{
            backgroundColor: app.solidColor,
            opacity: (app.opacity / 100) * scheduledOpacity,
          }}
        />
      ) : activeMode === "three-3d" ? (
        <div
          className="absolute inset-0"
          style={{ opacity: (app.opacity / 100) * scheduledOpacity }}
        >
          <ThreeCosmicScene
            primaryColor={design.primaryRgb}
            secondaryColor={design.secondaryRgb}
            accentColor={design.accentGold}
            quietMode={quietMode}
          />
        </div>
      ) : (
        <>
          {/* Base Theme Canvas Gradient (adapts automatically to all 10 [data-site-style] themes) */}
          <div
            className="absolute inset-0 transition-colors duration-300"
            style={{
              background:
                "linear-gradient(160deg, var(--royal-bg) 0%, color-mix(in srgb, var(--royal-surface-2) 72%, var(--royal-bg) 28%) 48%, var(--royal-bg) 100%)",
            }}
          />

          {/* Layer 2: Curated Architectural Campus & Study Hall Photography */}
          {shouldRenderCampusPhoto && (
            <AnimatePresence mode="sync">
              <motion.div
                key={activeAsset.url}
                initial={{ opacity: 0 }}
                animate={{
                  opacity:
                    (activeMode === "gradient" ? 0.24 : 0.56) *
                    ((app.opacity ?? 100) / 100) *
                    scheduledOpacity,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: quietMode ? 0.15 : 0.9, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <img
                  src={activeAsset.url}
                  alt=""
                  onError={() => setImgFailed(true)}
                  style={{
                    objectPosition: `${focalX}% ${focalY}%`,
                    transform: `scale(${scaleRatio})`,
                    filter: `brightness(${app.brightness ?? 100}%) contrast(${
                      app.contrast ?? 102
                    }%) saturate(${app.saturation ?? 98}%) blur(${Math.max(
                      0,
                      app.blur ?? 0
                    )}px)`,
                  }}
                  className={`w-full h-full object-cover ${
                    quietMode ? "" : "cosmic-ken-burns"
                  }`}
                />
              </motion.div>
            </AnimatePresence>
          )}

          {/* Layer 3: Calibrated Style-Aware Daylight Frost Veil & Dark Contrast Scrim */}
          <div
            className="block dark:hidden absolute inset-0 transition-colors duration-300"
            style={{
              background:
                "linear-gradient(180deg, color-mix(in srgb, var(--royal-bg) 56%, transparent) 0%, color-mix(in srgb, var(--royal-surface-2) 44%, transparent) 48%, color-mix(in srgb, var(--royal-bg) 62%, transparent) 100%)",
            }}
          />
          <div
            className="hidden dark:block absolute inset-0 transition-colors duration-300"
            style={{
              background:
                "linear-gradient(180deg, color-mix(in srgb, var(--royal-bg) 60%, transparent) 0%, color-mix(in srgb, var(--royal-surface-2) 48%, transparent) 48%, color-mix(in srgb, var(--royal-bg) 72%, transparent) 100%)",
            }}
          />

          {/* Layer 4: Floating Multi-Stop Atmospheric Aura Orbs (GPU Composited & Style-Aware) */}
          <div
            className="ambient-orb-a absolute -top-28 -left-24 w-[540px] h-[540px] rounded-full blur-[90px]"
            style={{
              background:
                "radial-gradient(circle, color-mix(in srgb, var(--btn-grad-from) 24%, transparent) 0%, color-mix(in srgb, var(--royal-neon-accent) 12%, transparent) 48%, transparent 72%)",
            }}
          />
          <div
            className="ambient-orb-b absolute top-[18%] -right-28 w-[520px] h-[520px] rounded-full blur-[100px]"
            style={{
              background:
                "radial-gradient(circle, color-mix(in srgb, var(--btn-grad-to) 22%, transparent) 0%, color-mix(in srgb, var(--royal-neon-accent) 12%, transparent) 50%, transparent 74%)",
            }}
          />
          <div
            className="ambient-orb-a absolute -bottom-32 left-[28%] w-[580px] h-[420px] rounded-full blur-[110px]"
            style={{
              background:
                "radial-gradient(circle, color-mix(in srgb, var(--royal-neon-accent) 18%, transparent) 0%, color-mix(in srgb, var(--royal-gold-line) 10%, transparent) 52%, transparent 74%)",
            }}
          />

          {/* Layer 5: Architectural Academic Dot-Matrix, Orbital Arcs & Horizon Sheen */}
          <div
            className={`absolute inset-x-0 top-0 h-64 opacity-75 dark:opacity-45 ${
              quietMode ? "" : "aurora-horizon-pulse"
            }`}
            style={{
              background:
                scene === "audiobooks"
                  ? "linear-gradient(180deg, color-mix(in srgb, var(--royal-neon-accent) 18%, transparent) 0%, color-mix(in srgb, var(--btn-grad-to) 12%, transparent) 48%, transparent 100%)"
                  : scene === "sertifikat"
                    ? "linear-gradient(180deg, color-mix(in srgb, var(--royal-ok) 16%, transparent) 0%, color-mix(in srgb, var(--royal-gold-line) 10%, transparent) 48%, transparent 100%)"
                    : "linear-gradient(180deg, color-mix(in srgb, var(--royal-surface) 48%, transparent) 0%, color-mix(in srgb, var(--btn-grad-from) 14%, transparent) 52%, transparent 100%)",
            }}
          />
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 w-full h-full opacity-[0.26] dark:opacity-[0.22]"
          >
            <defs>
              <linearGradient id="backdropArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--btn-grad-from)" stopOpacity="0" />
                <stop offset="50%" stopColor="var(--royal-neon-accent)" stopOpacity="0.72" />
                <stop offset="100%" stopColor="var(--btn-grad-to)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <ellipse
              cx="720"
              cy="940"
              rx="860"
              ry="420"
              fill="none"
              stroke="url(#backdropArcGrad)"
              strokeWidth="1.25"
            />
            <ellipse
              cx="720"
              cy="980"
              rx="1080"
              ry="530"
              fill="none"
              stroke="url(#backdropArcGrad)"
              strokeWidth="0.9"
              strokeDasharray="6 10"
            />
            <circle
              cx="1180"
              cy="150"
              r="210"
              fill="none"
              stroke="url(#backdropArcGrad)"
              strokeWidth="0.95"
            />
            <circle
              cx="220"
              cy="180"
              r="140"
              fill="none"
              stroke="url(#backdropArcGrad)"
              strokeWidth="0.7"
              strokeDasharray="4 8"
            />
          </svg>
          <div className="absolute inset-0 cosmic-stars-layer opacity-65 dark:opacity-50" />
          <div className="absolute inset-0 cosmic-grid-overlay opacity-45 dark:opacity-35" />
        </>
      )}

      {/* Subtle Pointer Light Veil on Desktop */}
      <div
        className="hidden md:block absolute inset-0 opacity-55 dark:opacity-45 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(760px circle at var(--ptr-x, 50%) var(--ptr-y, 26%), var(--royal-neon-glow), transparent 72%)",
        }}
      />
    </div>
  );
}
