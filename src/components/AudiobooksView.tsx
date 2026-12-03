import { useEffect, useMemo, useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  AlertCircle,
  AudioWaveform,
  BookOpenCheck,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileText,
  FileUp,
  Headphones,
  Info,
  Loader2,
  Mic2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  SlidersHorizontal,
  Sparkles,
  Square,
  Trash2,
  UploadCloud,
  Volume2,
  VolumeX,
  Wand2,
} from "lucide-react";
import audioStudioHeroImg from "../assets/images/airly_audiobook_studio_1795853630869.jpg";
import { SectionHero } from "./SectionHero";
import { AccordionGroup, type AccordionEntry } from "./ui/Accordion";
import { Button } from "./ui/Button";
import { Card } from "./ui/Card";
import { FloatingInput } from "./ui/FloatingInput";
import { FloatingTextarea } from "./ui/FloatingTextarea";
import { Pagination } from "./ui/Pagination";
import { Popover } from "./ui/Popover";
import { Sticker } from "./ui/Sticker";
import { SwitchControl } from "./ui/SwitchControl";
import { Toolbar, ToolbarDivider, ToolbarGroup } from "./ui/Toolbar";
import { Tooltip } from "./ui/Tooltip";
import {
  AUDIOBOOK_EMOTIONS,
  AUDIOBOOK_SAMPLE_PRESETS,
  AUDIOBOOK_TONE_PRESETS,
  AUDIOBOOK_VOICES,
  filterVoicesByGender,
  getEmotionPresetById,
  getTonePresetById,
  getVoicePersonaById,
  type AudiobookEmotionId,
  type AudiobookSamplePreset,
  type AudiobookToneId,
  type ExpressiveProsodySummary,
  type PreparedAudiobookChapter,
  type PreparedAudiobookResult,
  type VoiceGenderFilter,
} from "../utils/audiobookUtils";
import {
  masterAudioForStudio,
  sampleTimelineBars,
  type MasteredStudioAudio,
} from "../utils/studioAudioEngine";

interface AudiobooksViewProps {
  onBack: () => void;
  quietMode?: boolean;
}

type StudioTab = "pdf" | "text" | "library";

interface SavedAudiobookEntry extends PreparedAudiobookResult {
  id: string;
  createdAt: number;
  voiceId: string;
  toneId: AudiobookToneId;
}

const AUDIOBOOKS_STORAGE_KEY = "oquv_platforma_audiobooks_v1";
const MAX_PDF_MB = 18;
const PLAYBACK_RATES = [0.85, 1, 1.15, 1.25, 1.5] as const;

function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function loadSavedLibrary(): SavedAudiobookEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(AUDIOBOOKS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function persistSavedLibrary(entries: SavedAudiobookEntry[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(AUDIOBOOKS_STORAGE_KEY, JSON.stringify(entries.slice(0, 12)));
  } catch {
    // Ignore storage quota warnings silently
  }
}

function buildChapterCacheKey(
  chapter: PreparedAudiobookChapter,
  voiceId: string,
  toneId: AudiobookToneId,
  emotionId: AudiobookEmotionId,
  humanReactions: boolean,
  highQuality: boolean,
  warmMasteringEnabled: boolean,
  customRateDeltaPct = 0,
  customPitchDeltaHz = 0
): string {
  return `${chapter.id}:${voiceId}:${toneId}:${emotionId}:${humanReactions ? "react1" : "react0"}:${highQuality ? "hd" : "lite"}:${warmMasteringEnabled ? "warm" : "raw"}:r${customRateDeltaPct}:p${customPitchDeltaHz}:${chapter.cleanedText.slice(0, 48)}:${chapter.cleanedText.length}`;
}

const WAVE_BARS = [
  { pct: 32, delay: "0ms" },
  { pct: 68, delay: "120ms" },
  { pct: 92, delay: "240ms" },
  { pct: 48, delay: "80ms" },
  { pct: 86, delay: "300ms" },
  { pct: 60, delay: "160ms" },
  { pct: 96, delay: "40ms" },
  { pct: 70, delay: "220ms" },
  { pct: 44, delay: "360ms" },
  { pct: 84, delay: "140ms" },
  { pct: 56, delay: "260ms" },
  { pct: 90, delay: "60ms" },
  { pct: 50, delay: "180ms" },
  { pct: 76, delay: "320ms" },
  { pct: 40, delay: "100ms" },
  { pct: 88, delay: "280ms" },
  { pct: 62, delay: "200ms" },
  { pct: 78, delay: "340ms" },
  { pct: 46, delay: "90ms" },
  { pct: 66, delay: "210ms" },
  { pct: 54, delay: "150ms" },
  { pct: 82, delay: "270ms" },
  { pct: 58, delay: "110ms" },
  { pct: 36, delay: "230ms" },
] as const;

export function AudiobooksView({ onBack, quietMode = false }: AudiobooksViewProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>("pdf");
  const [savedLibrary, setSavedLibrary] = useState<SavedAudiobookEntry[]>(() => loadSavedLibrary());

  // Input states
  const [draggingPdf, setDraggingPdf] = useState(false);
  const [selectedPdfName, setSelectedPdfName] = useState("");
  const [selectedPdfSizeText, setSelectedPdfSizeText] = useState("");
  const [manualTitle, setManualTitle] = useState("");
  const [manualText, setManualText] = useState("");

  // AI preparation state
  const [preparing, setPreparing] = useState(false);
  const [polishingChapter, setPolishingChapter] = useState(false);
  const [prepareStageIdx, setPrepareStageIdx] = useState(0);
  const [prepareError, setPrepareError] = useState("");
  const [currentBook, setCurrentBook] = useState<PreparedAudiobookResult | null>(() => {
    const lib = loadSavedLibrary();
    return lib[0] ?? null;
  });
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [copiedChapter, setCopiedChapter] = useState(false);

  // Voice & TTS states
  const [genderFilter, setGenderFilter] = useState<VoiceGenderFilter>("all");
  const [selectedVoiceId, setSelectedVoiceId] = useState<string>(AUDIOBOOK_VOICES[0].id);
  const [selectedToneId, setSelectedToneId] = useState<AudiobookToneId>(AUDIOBOOK_TONE_PRESETS[0].id);
  const [selectedEmotionId, setSelectedEmotionId] = useState<AudiobookEmotionId>(AUDIOBOOK_EMOTIONS[0].id);
  const [humanReactions, setHumanReactions] = useState(true);
  const [highQualityStudio, setHighQualityStudio] = useState(true);
  const [warmMasteringEnabled, setWarmMasteringEnabled] = useState(true);
  const [customRateDeltaPct, setCustomRateDeltaPct] = useState(0);
  const [customPitchDeltaHz, setCustomPitchDeltaHz] = useState(0);
  const [autoNextChapter, setAutoNextChapter] = useState(true);
  const [loadingPreviewVoiceId, setLoadingPreviewVoiceId] = useState<string | null>(null);
  const [playingPreviewVoiceId, setPlayingPreviewVoiceId] = useState<string | null>(null);
  const [previewError, setPreviewError] = useState("");
  const [browserSpeechActive, setBrowserSpeechActive] = useState(false);

  // Narration & player states
  const [narrating, setNarrating] = useState(false);
  const [narrateError, setNarrateError] = useState("");
  const [audioMap, setAudioMap] = useState<Record<string, MasteredStudioAudio>>({});
  const [activeAudioUrl, setActiveAudioUrl] = useState<string>("");
  const [activeAudioMime, setActiveAudioMime] = useState<string>("audio/mpeg");
  const [activeTimeline, setActiveTimeline] = useState<number[][]>([]);
  const [activeFps, setActiveFps] = useState<number>(15);
  const [activeAudioLabel, setActiveAudioLabel] = useState<string>("");
  const [lastProsodySummary, setLastProsodySummary] = useState<ExpressiveProsodySummary | null>(null);
  const [liveSpectrumBars, setLiveSpectrumBars] = useState<number[]>(() =>
    WAVE_BARS.map((b) => b.pct / 100)
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [volume, setVolume] = useState<number>(0.92);
  const [muted, setMuted] = useState<boolean>(false);

  const pdfInputRef = useRef<HTMLInputElement | null>(null);
  const workspaceRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);
  const previewUrlMapRef = useRef<Record<string, MasteredStudioAudio>>({});
  const createdUrlsRef = useRef<string[]>([]);

  const selectedVoice = useMemo(() => getVoicePersonaById(selectedVoiceId), [selectedVoiceId]);
  const selectedTone = useMemo(() => getTonePresetById(selectedToneId), [selectedToneId]);
  const selectedEmotion = useMemo(() => getEmotionPresetById(selectedEmotionId), [selectedEmotionId]);
  const visibleVoices = useMemo(() => filterVoicesByGender(genderFilter), [genderFilter]);

  const activeChapter: PreparedAudiobookChapter | null = useMemo(() => {
    if (!currentBook || currentBook.chapters.length === 0) return null;
    const safeIdx = Math.min(currentBook.chapters.length - 1, Math.max(0, activeChapterIdx));
    return currentBook.chapters[safeIdx] ?? null;
  }, [currentBook, activeChapterIdx]);

  const activeChapterStats = useMemo(() => {
    const text = activeChapter?.cleanedText ?? "";
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    return { chars: text.length, words };
  }, [activeChapter]);

  useEffect(() => {
    if (!preparing) return;
    setPrepareStageIdx(0);
    const timer = window.setInterval(() => {
      setPrepareStageIdx((prev) => (prev + 1) % 3);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [preparing]);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      for (const url of createdUrlsRef.current) {
        URL.revokeObjectURL(url);
      }
    };
  }, []);

  useEffect(() => {
    const fallbackBars = WAVE_BARS.map((b) => b.pct / 100);
    if (!isPlaying || quietMode) {
      setLiveSpectrumBars(fallbackBars);
      return;
    }
    let rafId = 0;
    const tick = () => {
      const t = audioRef.current?.currentTime ?? 0;
      setLiveSpectrumBars(sampleTimelineBars(activeTimeline, t, activeFps, fallbackBars));
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isPlaying, quietMode, activeTimeline, activeFps]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate, activeAudioUrl]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = muted ? 0 : volume;
    }
  }, [volume, muted, activeAudioUrl]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code !== "Space" || !activeAudioUrl) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "button" || tag === "a" || tag === "select") {
        return;
      }
      e.preventDefault();
      const audio = audioRef.current;
      if (!audio) return;
      if (audio.paused) {
        void audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      } else {
        audio.pause();
        setIsPlaying(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeAudioUrl]);

  const prepareStages = [
    "PDF va matn tuzilmasi o‘qilmoqda...",
    "Sun’iy intellekt OCR, imlo va qisqartma xatolarini tuzatmoqda...",
    "Tabiiy insoniy nafas pauzalari va boblar shakllantirilmoqda...",
  ];

  const registerBookInLibrary = (book: PreparedAudiobookResult) => {
    const entry: SavedAudiobookEntry = {
      ...book,
      id: `book-${Date.now()}`,
      createdAt: Date.now(),
      voiceId: selectedVoiceId,
      toneId: selectedToneId,
    };
    const nextLib = [entry, ...savedLibrary].slice(0, 12);
    setSavedLibrary(nextLib);
    persistSavedLibrary(nextLib);
  };

  const runPrepareRequest = async (payload: {
    pdfBase64?: string;
    fileName?: string;
    rawText?: string;
  }) => {
    setPreparing(true);
    setPrepareError("");
    setNarrateError("");
    try {
      const res = await fetch("/api/audiobooks/prepare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Kitob matnini tahlil qilishda xatolik yuz berdi.");
      }
      const prepared = data as PreparedAudiobookResult;
      setCurrentBook(prepared);
      setActiveChapterIdx(0);
      registerBookInLibrary(prepared);
      window.setTimeout(() => {
        workspaceRef.current?.scrollIntoView({ behavior: quietMode ? "auto" : "smooth", block: "start" });
      }, 120);
    } catch (err) {
      setPrepareError(
        err instanceof Error ? err.message : "PDF faylni qayta ishlashda xatolik yuz berdi."
      );
    } finally {
      setPreparing(false);
    }
  };

  const handlePdfFile = async (file: File | undefined | null) => {
    if (!file) return;
    setPrepareError("");
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setPrepareError("Faqat .pdf formatidagi hujjatlar qo‘llab-quvvatlanadi.");
      return;
    }
    if (file.size > MAX_PDF_MB * 1024 * 1024) {
      setPrepareError(`PDF fayl hajmi ${MAX_PDF_MB} MB dan oshmasligi kerak.`);
      return;
    }

    const kb = Math.round(file.size / 1024);
    setSelectedPdfName(file.name);
    setSelectedPdfSizeText(kb >= 1024 ? `${(file.size / (1024 * 1024)).toFixed(2)} MB` : `${kb} KB`);

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      if (!result) {
        setPrepareError("PDF faylni o‘qib bo‘lmadi.");
        return;
      }
      void runPrepareRequest({ pdfBase64: result, fileName: file.name });
    };
    reader.onerror = () => {
      setPrepareError("PDF faylni o‘qishda kutilmagan xatolik yuz berdi.");
    };
    reader.readAsDataURL(file);
  };

  const handlePdfDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDraggingPdf(false);
    if (preparing) return;
    void handlePdfFile(e.dataTransfer.files?.[0]);
  };

  const handleManualPrepare = () => {
    const clean = manualText.trim();
    if (clean.length < 25) {
      setPrepareError("Kamida 25 ta belgidan iborat matn kiriting yoki namuna matnni yuklang.");
      return;
    }
    void runPrepareRequest({
      rawText: clean,
      fileName: manualTitle.trim() || "O‘quv Konspekti",
    });
  };

  const handleLoadPreset = (preset: AudiobookSamplePreset) => {
    setActiveTab("text");
    setManualTitle(preset.title);
    setManualText(preset.text);
    setPrepareError("");
  };

  const handleUpdateChapterText = (nextText: string) => {
    if (!currentBook || !activeChapter) return;
    setCurrentBook({
      ...currentBook,
      chapters: currentBook.chapters.map((ch, idx) =>
        idx === activeChapterIdx ? { ...ch, cleanedText: nextText } : ch
      ),
    });
  };

  const handlePolishActiveChapter = async () => {
    if (!currentBook || !activeChapter || !activeChapter.cleanedText.trim()) return;
    setPolishingChapter(true);
    setNarrateError("");
    try {
      const res = await fetch("/api/audiobooks/prepare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rawText: activeChapter.cleanedText,
          fileName: activeChapter.title,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Bob matnini silliqlashda xatolik yuz berdi.");
      }
      const prepared = data as PreparedAudiobookResult;
      const mergedCleaned = prepared.chapters.map((c) => c.cleanedText).join("\n\n").trim();
      const mergedFixes = prepared.chapters.flatMap((c) => c.fixesApplied);
      if (mergedCleaned) {
        setCurrentBook({
          ...currentBook,
          chapters: currentBook.chapters.map((ch, idx) =>
            idx === activeChapterIdx
              ? {
                  ...ch,
                  cleanedText: mergedCleaned,
                  fixesApplied: Array.from(new Set([...ch.fixesApplied, ...mergedFixes])),
                }
              : ch
          ),
        });
      }
    } catch (err) {
      setNarrateError(err instanceof Error ? err.message : "AI tahrirlash amalga oshmadi.");
    } finally {
      setPolishingChapter(false);
    }
  };

  const handleCopyChapter = async () => {
    if (!activeChapter?.cleanedText) return;
    try {
      await navigator.clipboard.writeText(activeChapter.cleanedText);
      setCopiedChapter(true);
      window.setTimeout(() => setCopiedChapter(false), 1800);
    } catch {
      // ignore clipboard errors gracefully
    }
  };

  const stopVoicePreview = () => {
    if (previewAudioRef.current) {
      previewAudioRef.current.pause();
      previewAudioRef.current.currentTime = 0;
    }
    setPlayingPreviewVoiceId(null);
  };

  const stopBrowserSpeech = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setBrowserSpeechActive(false);
  };

  const toggleBrowserSpeech = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (browserSpeechActive) {
      stopBrowserSpeech();
      return;
    }
    stopVoicePreview();
    if (audioRef.current) {
      audioRef.current.pause();
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = playbackRate;
    utterance.volume = muted ? 0 : volume;
    utterance.onend = () => setBrowserSpeechActive(false);
    utterance.onerror = () => setBrowserSpeechActive(false);
    setBrowserSpeechActive(true);
    window.speechSynthesis.speak(utterance);
  };

  const handlePreviewVoice = async (voiceId: string) => {
    if (playingPreviewVoiceId === voiceId) {
      stopVoicePreview();
      return;
    }

    const persona = getVoicePersonaById(voiceId);
    const previewKey = `${persona.id}:${selectedToneId}:${selectedEmotionId}:${humanReactions ? "r1" : "r0"}:${warmMasteringEnabled ? "warm" : "raw"}:r${customRateDeltaPct}:p${customPitchDeltaHz}`;
    setSelectedVoiceId(voiceId);
    setPreviewError("");

    const cachedPreview = previewUrlMapRef.current[previewKey];
    if (cachedPreview && previewAudioRef.current) {
      stopVoicePreview();
      previewAudioRef.current.src = cachedPreview.blobUrl;
      previewAudioRef.current.playbackRate = 1;
      setPlayingPreviewVoiceId(voiceId);
      await previewAudioRef.current.play().catch(() => setPlayingPreviewVoiceId(null));
      return;
    }

    setLoadingPreviewVoiceId(voiceId);
    try {
      stopVoicePreview();
      const res = await fetch("/api/audiobooks/narrate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: persona.sampleText,
          voiceId: persona.id,
          toneId: selectedToneId,
          emotionId: selectedEmotionId,
          humanReactions,
          highQuality: highQualityStudio,
          customRateDeltaPct,
          customPitchDeltaHz,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.audioBase64) {
        throw new Error(data?.error || "Ovoz namunasini tinglashda xatolik yuz berdi.");
      }
      const mastered = await masterAudioForStudio(
        data.audioBase64,
        data.mimeType || "audio/mpeg",
        {
          voiceId: persona.id,
          gender: persona.gender,
          toneId: selectedToneId,
          emotionId: selectedEmotionId,
          humanReactions,
          warmMasteringEnabled,
        }
      );
      createdUrlsRef.current.push(mastered.blobUrl);
      previewUrlMapRef.current[previewKey] = mastered;
      if (previewAudioRef.current) {
        previewAudioRef.current.src = mastered.blobUrl;
        previewAudioRef.current.playbackRate = 1;
        setPlayingPreviewVoiceId(voiceId);
        await previewAudioRef.current.play();
      }
    } catch (err) {
      setPlayingPreviewVoiceId(null);
      setPreviewError(err instanceof Error ? err.message : "Ovoz namunasi ishlamadi.");
    } finally {
      setLoadingPreviewVoiceId(null);
    }
  };

  const narrateChapterAt = async (chapterIndex: number) => {
    if (!currentBook) return;
    const chapter = currentBook.chapters[chapterIndex];
    if (!chapter || !chapter.cleanedText.trim()) return;

    stopVoicePreview();
    const cacheKey = buildChapterCacheKey(
      chapter,
      selectedVoiceId,
      selectedToneId,
      selectedEmotionId,
      humanReactions,
      highQualityStudio,
      warmMasteringEnabled,
      customRateDeltaPct,
      customPitchDeltaHz
    );

    const cachedAudio = audioMap[cacheKey];
    if (cachedAudio) {
      setActiveAudioUrl(cachedAudio.blobUrl);
      setActiveAudioMime(cachedAudio.mimeType);
      setActiveTimeline(cachedAudio.peaksTimeline);
      setActiveFps(cachedAudio.fps);
      if (cachedAudio.durationSec > 0) setDuration(cachedAudio.durationSec);
      setActiveAudioLabel(`${chapter.title} · ${selectedVoice.name.split(" · ")[0]}`);
      setCurrentTime(0);
      window.setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.src = cachedAudio.blobUrl;
          audioRef.current.playbackRate = playbackRate;
          audioRef.current.volume = muted ? 0 : volume;
          void audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
        }
      }, 40);
      return;
    }

    setNarrating(true);
    setNarrateError("");
    try {
      const res = await fetch("/api/audiobooks/narrate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: chapter.cleanedText,
          voiceId: selectedVoiceId,
          toneId: selectedToneId,
          emotionId: selectedEmotionId,
          humanReactions,
          highQuality: highQualityStudio,
          customRateDeltaPct,
          customPitchDeltaHz,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.audioBase64) {
        throw new Error(data?.error || "Bobni ovozlashtirishda xatolik yuz berdi.");
      }
      if (data.prosodySummary) {
        setLastProsodySummary(data.prosodySummary as ExpressiveProsodySummary);
      }
      const mastered = await masterAudioForStudio(
        data.audioBase64,
        data.mimeType || "audio/mpeg",
        {
          voiceId: selectedVoiceId,
          gender: selectedVoice.gender,
          toneId: selectedToneId,
          emotionId: selectedEmotionId,
          humanReactions,
          warmMasteringEnabled,
        }
      );
      createdUrlsRef.current.push(mastered.blobUrl);
      setAudioMap((prev) => ({ ...prev, [cacheKey]: mastered }));
      setActiveAudioUrl(mastered.blobUrl);
      setActiveAudioMime(mastered.mimeType);
      setActiveTimeline(mastered.peaksTimeline);
      setActiveFps(mastered.fps);
      if (mastered.durationSec > 0) setDuration(mastered.durationSec);
      setActiveAudioLabel(`${chapter.title} · ${selectedVoice.name.split(" · ")[0]}`);
      setCurrentTime(0);
      window.setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.src = mastered.blobUrl;
          audioRef.current.playbackRate = playbackRate;
          audioRef.current.volume = muted ? 0 : volume;
          void audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
        }
      }, 50);
    } catch (err) {
      setNarrateError(
        err instanceof Error ? err.message : "Ovozlashtirish xizmatiga ulanib bo‘lmadi."
      );
    } finally {
      setNarrating(false);
    }
  };

  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (!audio || !activeAudioUrl) return;
    if (audio.paused) {
      void audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const seekBy = (delta: number) => {
    const audio = audioRef.current;
    if (!audio || !activeAudioUrl) return;
    const next = Math.min(audio.duration || duration || 0, Math.max(0, audio.currentTime + delta));
    audio.currentTime = next;
    setCurrentTime(next);
  };

  const handleScrub = (e: ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setCurrentTime(val);
    if (audioRef.current) {
      audioRef.current.currentTime = val;
    }
  };

  const handleDeleteSaved = (id: string) => {
    const next = savedLibrary.filter((b) => b.id !== id);
    setSavedLibrary(next);
    persistSavedLibrary(next);
  };

  const accordionEntries: AccordionEntry[] = useMemo(() => {
    if (!currentBook) return [];
    const items: AccordionEntry[] = [];
    if (currentBook.fixSummary.length > 0) {
      items.push({
        id: "summary-fixes",
        title: "Sun’iy intellekt tuzatgan umumiy xatolar",
        subtitle: `${currentBook.fixSummary.length} ta muharrirlik va fonetika yaxshilanishi`,
        icon: <Sparkles className="w-4 h-4" />,
        content: (
          <ul className="space-y-1.5 list-disc pl-4">
            {currentBook.fixSummary.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        ),
      });
    }
    if (activeChapter && activeChapter.fixesApplied.length > 0) {
      items.push({
        id: `chapter-fixes-${activeChapter.id}`,
        title: `${activeChapter.title} — imlo va urg‘u tuzatishlari`,
        subtitle: `${activeChapter.fixesApplied.length} ta nuqta tabiiy nutqqa moslandi`,
        icon: <Wand2 className="w-4 h-4" />,
        content: (
          <ul className="space-y-1.5 list-disc pl-4">
            {activeChapter.fixesApplied.map((fix, i) => (
              <li key={i}>{fix}</li>
            ))}
          </ul>
        ),
      });
    }
    return items;
  }, [currentBook, activeChapter]);

  const tabItems: Array<{ id: StudioTab; label: string; icon: typeof FileUp }> = [
    { id: "pdf", label: "PDF yuklash", icon: FileUp },
    { id: "text", label: "Matn kiritish", icon: FileText },
    { id: "library", label: `Saqlangan kitoblar (${savedLibrary.length})`, icon: BookOpenCheck },
  ];

  const progressPct = duration > 0 ? Math.min(100, Math.round((currentTime / duration) * 100)) : 0;

  return (
    <div className="space-y-6 pb-10">
      <audio
        ref={previewAudioRef}
        className="hidden"
        onEnded={() => setPlayingPreviewVoiceId(null)}
        onPause={() => setPlayingPreviewVoiceId(null)}
      />
      <audio
        ref={audioRef}
        className="hidden"
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          setIsPlaying(false);
          if (autoNextChapter && currentBook && activeChapterIdx + 1 < currentBook.chapters.length) {
            const nextIdx = activeChapterIdx + 1;
            setActiveChapterIdx(nextIdx);
            void narrateChapterAt(nextIdx);
          }
        }}
      />

      <SectionHero
        titlebarLabel="O‘quv Platformasi · Audio Kitoblar Studiyasi"
        titlebarCounter={`${AUDIOBOOK_VOICES.length} ta insoniy ovoz`}
        titlebarIcon={Headphones}
        badge="AI Muharrir & Tabiiy Ovoz"
        title="PDF darslik va kitoblarni 100% tabiiy insoniy audiokitobga aylantiring"
        description="PDF hujjatni yuklang yoki matn kiriting — sun’iy intellekt avval OCR, imlo va qisqartma xatolarini to‘g‘rilaydi, so‘ngra tabiiy nafas pauzalari bilan haqiqiy studiya suxandoni kabi o‘qib beradi."
        stats={[
          { label: "Ovoz turlari", value: "6 ta tabiiy", accent: "neon" },
          { label: "Imlo muharrir", value: "Bepul + OCR", accent: "gold" },
          { label: "Format", value: "PDF → Audio", accent: "ink" },
        ]}
        primaryAction={{
          label: "PDF fayl yuklash",
          icon: UploadCloud,
          onClick: () => {
            setActiveTab("pdf");
            pdfInputRef.current?.click();
          },
        }}
        secondaryActions={
          <>
            <Button
              variant="secondary"
              leftIcon={<Sparkles className="w-4 h-4" />}
              onClick={() => handleLoadPreset(AUDIOBOOK_SAMPLE_PRESETS[0])}
            >
              Namuna matnni sinab ko‘rish
            </Button>
            <Button variant="ghost" onClick={onBack}>
              Asosiy sahifaga qaytish
            </Button>
          </>
        }
        imageUrl={audioStudioHeroImg}
        imageAlt="Yorug‘ studiya stolida ochiq kitob va simsiz quloqchin"
        imageTitle="Jonli Audio Studiya"
        imageSubtitle="O‘zbekcha o‘, g‘, tutuq belgisi va pauzalarni tabiiy talaffuz qiladi"
        compact
      />

      {/* Unified Studio Toolbar */}
      <Toolbar aria-label="Audio studiya boshqaruv paneli">
        <ToolbarGroup className="p-1 rounded-2xl bg-[var(--royal-surface-2)]/80 border border-[var(--royal-border)]/70">
          {tabItems.map((tab) => {
            const TabIcon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? "text-white"
                    : "text-[var(--royal-muted)] hover:text-[var(--royal-ink)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={quietMode ? undefined : "audiobook-studio-tab-pill"}
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-[var(--btn-grad-from)] to-[var(--btn-grad-to)] shadow-sm"
                  />
                )}
                <TabIcon className="relative z-10 w-3.5 h-3.5" aria-hidden="true" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </ToolbarGroup>

        <ToolbarGroup>
          <ToolbarDivider />
          <Tooltip content="Tezkor sinov uchun o‘zbekcha namuna matnni tahrirchiga yuklaydi">
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Wand2 className="w-3.5 h-3.5" />}
              onClick={() => handleLoadPreset(AUDIOBOOK_SAMPLE_PRESETS[0])}
            >
              Namuna yuklash
            </Button>
          </Tooltip>

          <Popover
            title="Tabiiy ovoz siri"
            trigger={(open) => (
              <Button
                variant="glass"
                size="sm"
                leftIcon={<Info className="w-3.5 h-3.5 text-[var(--royal-neon-accent)]" />}
                aria-expanded={open}
              >
                Qanday ishlaydi?
              </Button>
            )}
          >
            <div className="space-y-2 text-xs text-[var(--royal-muted)] leading-relaxed">
              <p className="font-semibold text-[var(--royal-ink)]">
                100% tabiiy insoniy o‘qish 3 bosqichda:
              </p>
              <p>1. PDF dan matn ajratiladi va AI muharrir uzilgan so‘zlar, apostroflar hamda qisqartmalarni tuzatadi.</p>
              <p>2. Matn mantiqiy boblarga bo‘linadi — kerak bo‘lsa matnni qo‘lda tahrirlashingiz mumkin.</p>
              <p>3. 6 ta studiya ovozidan birini tanlab, bobni jonli studiya audio sifatida tinglaysiz yoki yuklab olasiz.</p>
            </div>
          </Popover>
        </ToolbarGroup>
      </Toolbar>

      {/* Input / Library Stage */}
      <Card variant="window" className="space-y-4">
        <input
          ref={pdfInputRef}
          type="file"
          accept=".pdf,application/pdf"
          disabled={preparing}
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            void handlePdfFile(file);
          }}
          className="sr-only"
          aria-label="PDF kitob tanlash"
        />

        {activeTab === "pdf" && (
          <div className="space-y-4">
            <div
              onDragOver={(e) => {
                e.preventDefault();
                if (!preparing) setDraggingPdf(true);
              }}
              onDragLeave={() => setDraggingPdf(false)}
              onDrop={handlePdfDrop}
              className={`relative overflow-hidden rounded-[22px] border-2 border-dashed p-6 sm:p-8 text-center transition-all duration-300 ${
                draggingPdf
                  ? "border-[var(--btn-grad-from)] bg-[var(--btn-grad-from)]/10 scale-[1.006] shadow-[0_20px_42px_-16px_var(--royal-neon-glow)]"
                  : "border-[var(--royal-border)] bg-[var(--royal-surface-2)]/65 hover:border-[var(--btn-grad-from)]/60"
              }`}
            >
              <div
                className={`mx-auto w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0ea5e9]/18 to-[#4f46e5]/18 border border-[var(--btn-grad-from)]/35 flex items-center justify-center text-[var(--royal-neon-accent)] mb-3.5 transition-transform duration-300 ${
                  draggingPdf ? "scale-110" : ""
                }`}
              >
                {preparing ? (
                  <Loader2 className="w-7 h-7 animate-spin" aria-hidden="true" />
                ) : (
                  <UploadCloud className="w-7 h-7" aria-hidden="true" />
                )}
              </div>

              <h3 className="font-display text-base sm:text-lg font-bold text-[var(--royal-ink)]">
                {preparing
                  ? prepareStages[prepareStageIdx]
                  : "PDF darslik yoki kitob faylini shu yerga tashlang"}
              </h3>
              <p className="text-xs sm:text-[13px] text-[var(--royal-muted)] mt-1.5 max-w-xl mx-auto leading-relaxed">
                {selectedPdfName
                  ? `Tanlangan fayl: ${selectedPdfName} (${selectedPdfSizeText})`
                  : `Maksimal hajm ${MAX_PDF_MB} MB · Skaner qilingan yoki matnli PDF hujjatlardagi imlo va belgilarni AI avtomatik tozalaydi.`}
              </p>

              {preparing && (
                <div className="mt-4 max-w-md mx-auto grid grid-cols-3 gap-2">
                  {[0, 1, 2].map((step) => (
                    <div
                      key={step}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        step <= prepareStageIdx
                          ? "bg-gradient-to-r from-[var(--btn-grad-from)] to-[var(--royal-neon-accent)]"
                          : "bg-[var(--royal-border)]"
                      }`}
                    />
                  ))}
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                <Button
                  variant="primary"
                  loading={preparing}
                  leftIcon={<FileUp className="w-4 h-4" />}
                  onClick={() => pdfInputRef.current?.click()}
                >
                  {preparing ? "Tayyorlanmoqda..." : "PDF fayl tanlash"}
                </Button>
                <Button
                  variant="secondary"
                  disabled={preparing}
                  leftIcon={<Sparkles className="w-4 h-4" />}
                  onClick={() => handleLoadPreset(AUDIOBOOK_SAMPLE_PRESETS[0])}
                >
                  Namuna matn bilan test qilish
                </Button>
              </div>
            </div>
          </div>
        )}

        {activeTab === "text" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--royal-muted)]">
                Tezkor o‘quv namunalari:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {AUDIOBOOK_SAMPLE_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    disabled={preparing}
                    onClick={() => handleLoadPreset(preset)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      manualTitle === preset.title
                        ? "border-[var(--btn-grad-from)] bg-[var(--btn-grad-from)]/12 text-[var(--royal-ink)]"
                        : "border-[var(--royal-border)] bg-[var(--royal-surface-2)]/70 text-[var(--royal-muted)] hover:text-[var(--royal-ink)] hover:border-[var(--btn-grad-from)]/45"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <FloatingInput
              label="Kitob yoki konspekt nomi"
              value={manualTitle}
              onChange={(e) => setManualTitle(e.target.value)}
              clearable
              onClear={() => setManualTitle("")}
              leadingIcon={<BookOpenCheck className="w-4 h-4" />}
            />

            <FloatingTextarea
              label="O‘qiladigan matnni kiriting (PDF dan nusxa ko‘chirilgan bo‘lsa ham mayli)"
              rows={7}
              maxLength={45000}
              showCharCount
              value={manualText}
              onChange={(e) => setManualText(e.target.value)}
              helperText="Sun’iy intellekt uzilgan so‘zlarni, noto‘g‘ri apostroflarni, birliklarni va qisqartmalarni avtomatik tuzatadi."
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-mono-num text-[var(--royal-muted)]">
                {manualText.trim()
                  ? `${manualText.trim().split(/\s+/).length} ta so‘z kiritildi`
                  : "Matn kiritilmagan"}
              </span>

              <Button
                variant="primary"
                loading={preparing}
                leftIcon={<Wand2 className="w-4 h-4" />}
                onClick={handleManualPrepare}
              >
                {preparing ? "AI tuzatmoqda..." : "AI bilan tozalash va boblar tuzish"}
              </Button>
            </div>
          </div>
        )}

        {activeTab === "library" && (
          <div className="space-y-3">
            {savedLibrary.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[var(--royal-border)] p-8 text-center">
                <Headphones className="w-8 h-8 text-[var(--royal-muted)] mx-auto mb-2 opacity-65" />
                <p className="text-sm font-semibold text-[var(--royal-ink)]">
                  Saqlangan audiokitoblar hozircha yo‘q
                </p>
                <p className="text-xs text-[var(--royal-muted)] mt-1">
                  PDF yuklang yoki namuna matnni tayyorlang — kitob avtomatik shu kutubxonada saqlanadi.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {savedLibrary.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/75 p-4 flex items-start justify-between gap-3 transition-all hover:border-[var(--btn-grad-from)]/45"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[var(--royal-ink)] truncate">
                        {item.bookTitle}
                      </div>
                      <div className="text-[11px] font-mono-num text-[var(--royal-muted)] mt-1">
                        {item.chapters.length} ta bob · {item.totalFixesCount} ta AI tuzatish ·{" "}
                        {item.detectedLanguage}
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => {
                            setCurrentBook(item);
                            setActiveChapterIdx(0);
                            setSelectedVoiceId(item.voiceId || AUDIOBOOK_VOICES[0].id);
                            setSelectedToneId(item.toneId || AUDIOBOOK_TONE_PRESETS[0].id);
                          }}
                        >
                          Studiyada ochish
                        </Button>
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-label={`${item.bookTitle} kitobini o‘chirish`}
                      onClick={() => handleDeleteSaved(item.id)}
                      className="p-2 rounded-xl royal-btn-ghost text-[var(--royal-bad)] cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {prepareError && (
          <div
            role="alert"
            className="rounded-2xl border border-[var(--royal-bad)]/40 bg-[var(--royal-bad-bg)] px-4 py-3 flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-[var(--royal-bad)]"
          >
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{prepareError}</span>
          </div>
        )}
      </Card>

      {/* Voice & Tone Studio Selector */}
      <Card variant="default" className="space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--royal-neon-accent)]">
              Insoniy Ovoz Tanlovi
            </div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--royal-ink)] mt-0.5">
              6 ta tabiiy studiya ovozi va 4 xil ijro ohangi
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Voice gender filter pills */}
            <div
              role="group"
              aria-label="Ovoz jinsi bo‘yicha filtrlash"
              className="inline-flex p-1 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/80"
            >
              {(
                [
                  { id: "all", label: "Barchasi (6)" },
                  { id: "female", label: "Ayol (3)" },
                  { id: "male", label: "Erkak (3)" },
                ] as const
              ).map((gf) => (
                <button
                  key={gf.id}
                  type="button"
                  onClick={() => setGenderFilter(gf.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                    genderFilter === gf.id
                      ? "bg-[var(--btn-grad-from)] text-white shadow-sm"
                      : "text-[var(--royal-muted)] hover:text-[var(--royal-ink)]"
                  }`}
                >
                  {gf.label}
                </button>
              ))}
            </div>

            <div className="hidden sm:inline-flex items-center gap-2">
              <Sticker icon={Mic2} label="6 ta insoniy ovoz" sublabel="Nafasli talaffuz" tone="blue" />
              <Sticker icon={Sparkles} label="AI Imlo Nazorati" sublabel="Xatosiz o‘qish" tone="emerald" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {visibleVoices.map((voice) => {
            const active = voice.id === selectedVoiceId;
            const isLoadingPreview = loadingPreviewVoiceId === voice.id;
            const isPlayingPreview = playingPreviewVoiceId === voice.id;
            return (
              <motion.div
                key={voice.id}
                layout
                transition={{ duration: 0.2 }}
                className={`rounded-[20px] border p-4 transition-all flex flex-col justify-between gap-3 ${
                  active
                    ? "border-[var(--btn-grad-from)] bg-[var(--royal-surface)] shadow-[0_14px_30px_-14px_var(--royal-neon-glow)] ring-2 ring-[var(--btn-grad-from)]/25"
                    : "border-[var(--royal-border)] bg-[var(--royal-surface-2)]/70 hover:border-[var(--btn-grad-from)]/45"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedVoiceId(voice.id)}
                  className="text-left space-y-2.5 cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`relative w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-xs shrink-0 shadow-sm ${
                          isPlayingPreview && !quietMode ? "ring-4 ring-sky-400/35" : ""
                        }`}
                        style={{ backgroundColor: voice.accentColor }}
                      >
                        {isPlayingPreview ? (
                          <AudioWaveform className="w-4 h-4 studio-eq-bar" aria-hidden="true" />
                        ) : (
                          <Mic2 className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-[13.5px] font-bold text-[var(--royal-ink)] truncate">
                          {voice.name}
                        </div>
                        <div className="text-[11px] text-[var(--royal-muted)] truncate">
                          {voice.timbreLabel}
                        </div>
                      </div>
                    </div>
                    {active && (
                      <CheckCircle2
                        className="w-4 h-4 text-[var(--btn-grad-from)] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <p className="text-[11.5px] text-[var(--royal-muted)] leading-relaxed">
                    {voice.description}
                  </p>

                  <div className="text-[10.5px] font-medium text-[var(--royal-neon-accent)]">
                    Mos yo‘nalishlar: {voice.bestFor.join(" · ")}
                  </div>
                </button>

                <div className="pt-2.5 border-t border-[var(--royal-border)]/70 flex items-center justify-between gap-2">
                  <span className="text-[10.5px] font-mono-num font-semibold text-[var(--royal-muted)]">
                    {voice.genderLabel}
                  </span>
                  <Button
                    variant={isPlayingPreview ? "primary" : "outline"}
                    size="sm"
                    loading={isLoadingPreview}
                    leftIcon={
                      isPlayingPreview ? (
                        <Square className="w-3 h-3 fill-current" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )
                    }
                    onClick={() => void handlePreviewVoice(voice.id)}
                  >
                    {isPlayingPreview ? "To‘xtatish" : "Ovozni eshitish"}
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {previewError && (
          <p role="alert" className="text-xs font-medium text-[var(--royal-bad)]">
            {previewError}
          </p>
        )}

        {/* Tone presets + Studio quality switches */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {AUDIOBOOK_TONE_PRESETS.map((tone) => {
              const selected = tone.id === selectedToneId;
              return (
                <button
                  key={tone.id}
                  type="button"
                  onClick={() => setSelectedToneId(tone.id)}
                  className={`rounded-2xl border p-3 text-left transition-all cursor-pointer ${
                    selected
                      ? "border-[var(--btn-grad-from)] bg-[var(--btn-grad-from)]/10 ring-1 ring-[var(--btn-grad-from)]/25"
                      : "border-[var(--royal-border)] bg-[var(--royal-surface-2)]/65 hover:border-[var(--btn-grad-from)]/45"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[var(--royal-ink)]">{tone.label}</span>
                    {selected && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[var(--btn-grad-from)] shrink-0" aria-hidden="true" />
                    )}
                  </div>
                  <div className="text-[11px] text-[var(--royal-muted)] mt-0.5 leading-snug">
                    {tone.description}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5 space-y-2.5">
            <SwitchControl
              label="Insoniy his-hayajon va reaksiyalar"
              description="Undov, hayrat (voy, ajoyib, afsus), dialog va nafas pauzalarini haqiqiy insondek ijro etadi"
              checked={humanReactions}
              onChange={setHumanReactions}
            />
            <SwitchControl
              label="Studiya mikrofon akustikasi (Issiq EQ)"
              description="44.1 kHz kondensator mikrofon, iliq ko‘krak tembri, xona nafasi va studiya kompressiyasi"
              checked={warmMasteringEnabled}
              onChange={setWarmMasteringEnabled}
            />
            <SwitchControl
              label="Studiya HD ovoz (96 kbps)"
              description="Yuqori tiniqlikdagi bepul va cheklovsiz studiya oqimi"
              checked={highQualityStudio}
              onChange={setHighQualityStudio}
            />
            <SwitchControl
              label="Keyingi bobga avtomatik o‘tish"
              description="Bob tugaganda navbatdagi bobni avtomatik o‘qiydi"
              checked={autoNextChapter}
              onChange={setAutoNextChapter}
            />
          </div>
        </div>

        {/* Expressive Emotion Presets (6 Human Moods) */}
        <div className="rounded-2xl border border-[var(--royal-border)]/80 bg-[var(--royal-surface-2)]/55 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold text-[var(--royal-ink)]">
                His-hayajon va Ijro Reaksiyasi
              </div>
              <p className="text-[11px] text-[var(--royal-muted)]">
                Ovozning hissiy kayfiyatini va nafas to‘xtamlarini matn mazmuniga moslang
              </p>
            </div>
            <span className="text-[11px] font-mono-num font-semibold text-[var(--royal-neon-accent)]">
              Faol: {selectedEmotion.label}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {AUDIOBOOK_EMOTIONS.map((emo) => {
              const selected = emo.id === selectedEmotionId;
              return (
                <button
                  key={emo.id}
                  type="button"
                  data-testid={`emotion-${emo.id}`}
                  onClick={() => setSelectedEmotionId(emo.id)}
                  className={`rounded-2xl border p-3 text-left transition-all cursor-pointer ${
                    selected
                      ? "border-[var(--btn-grad-from)] bg-[var(--btn-grad-from)]/10 ring-1 ring-[var(--btn-grad-from)]/25"
                      : "border-[var(--royal-border)] bg-[var(--royal-surface)]/75 hover:border-[var(--btn-grad-from)]/45"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[var(--royal-ink)]">{emo.label}</span>
                    {selected && (
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-[var(--btn-grad-from)] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div className="text-[11px] text-[var(--royal-muted)] mt-0.5 leading-snug">
                    {emo.description}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Expressive Voice Director Controls */}
        <div className="rounded-2xl border border-[var(--royal-border)]/80 bg-[var(--royal-surface-2)]/65 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[var(--royal-neon-accent)]" aria-hidden="true" />
              <span className="text-xs font-bold text-[var(--royal-ink)]">
                Ovoz Rejissyori &amp; Intonatsiya Sozlamasi
              </span>
            </div>
            {(customPitchDeltaHz !== 0 || customRateDeltaPct !== 0) && (
              <button
                type="button"
                onClick={() => {
                  setCustomPitchDeltaHz(0);
                  setCustomRateDeltaPct(0);
                }}
                className="text-[11px] font-semibold text-[var(--royal-neon-accent)] hover:underline cursor-pointer"
              >
                Standart holatga qaytarish
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="voice-pitch-slider" className="font-semibold text-[var(--royal-muted)]">
                  Ohang chuqurligi (Tonalnost)
                </label>
                <span className="font-mono-num font-bold text-[var(--royal-ink)] tabular-nums">
                  {customPitchDeltaHz > 0 ? `+${customPitchDeltaHz}` : customPitchDeltaHz} Hz
                </span>
              </div>
              <input
                id="voice-pitch-slider"
                type="range"
                min={-4}
                max={4}
                step={1}
                value={customPitchDeltaHz}
                onChange={(e) => setCustomPitchDeltaHz(Number(e.target.value))}
                className="studio-slider"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="voice-rate-slider" className="font-semibold text-[var(--royal-muted)]">
                  Nutq sur’ati (Tezlik)
                </label>
                <span className="font-mono-num font-bold text-[var(--royal-ink)] tabular-nums">
                  {customRateDeltaPct > 0 ? `+${customRateDeltaPct}` : customRateDeltaPct}%
                </span>
              </div>
              <input
                id="voice-rate-slider"
                type="range"
                min={-10}
                max={10}
                step={1}
                value={customRateDeltaPct}
                onChange={(e) => setCustomRateDeltaPct(Number(e.target.value))}
                className="studio-slider"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Prepared Book Chapters, AI Inspector & Editor */}
      {currentBook && activeChapter && (
        <div ref={workspaceRef} className="space-y-4">
          <Card variant="window" className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--royal-ok)]">
                  O‘qishga Tayyor Kitob · {currentBook.detectedLanguage}
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--royal-ink)] mt-0.5">
                  {currentBook.bookTitle}
                </h3>
                <p className="text-xs text-[var(--royal-muted)] mt-0.5">
                  {currentBook.chapters.length} ta bob · {currentBook.totalCharacters.toLocaleString()} ta belgi ·{" "}
                  {currentBook.totalFixesCount} ta AI tuzatish bajarildi
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  loading={polishingChapter}
                  leftIcon={<Sparkles className="w-3.5 h-3.5" />}
                  onClick={() => void handlePolishActiveChapter()}
                >
                  {polishingChapter ? "Silliqlanmoqda..." : "AI qayta silliqlash"}
                </Button>
                <Button
                  variant="primary"
                  size="lg"
                  loading={narrating}
                  leftIcon={<AudioWaveform className="w-4 h-4" />}
                  onClick={() => void narrateChapterAt(activeChapterIdx)}
                >
                  {narrating ? "Ovozlashtirilmoqda..." : "Ushbu bobni ovozlashtirish"}
                </Button>
              </div>
            </div>

            {currentBook.chapters.length > 1 && (
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  {currentBook.chapters.map((ch, idx) => {
                    const isCurrent = idx === activeChapterIdx;
                    const cached = Boolean(
                      audioMap[
                        buildChapterCacheKey(
                          ch,
                          selectedVoiceId,
                          selectedToneId,
                          selectedEmotionId,
                          humanReactions,
                          highQualityStudio,
                          warmMasteringEnabled,
                          customRateDeltaPct,
                          customPitchDeltaHz
                        )
                      ]
                    );
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => setActiveChapterIdx(idx)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                          isCurrent
                            ? "border-[var(--btn-grad-from)] bg-[var(--btn-grad-from)] text-white shadow-sm"
                            : "border-[var(--royal-border)] bg-[var(--royal-surface-2)]/70 text-[var(--royal-ink)] hover:border-[var(--btn-grad-from)]/45"
                        }`}
                      >
                        {cached && (
                          <CheckCircle2
                            className={`w-3.5 h-3.5 ${isCurrent ? "text-emerald-200" : "text-[var(--royal-ok)]"}`}
                            aria-hidden="true"
                          />
                        )}
                        <span className="truncate max-w-[200px]">{ch.title}</span>
                      </button>
                    );
                  })}
                </div>
                <Pagination
                  currentPage={activeChapterIdx + 1}
                  totalPages={currentBook.chapters.length}
                  onPageChange={(page) => setActiveChapterIdx(page - 1)}
                  summaryText={`Bob ${activeChapterIdx + 1} / ${currentBook.chapters.length} · ~${activeChapter.estimatedMinutes} daqiqa`}
                  layoutKey="audiobook-chapters"
                />
              </div>
            )}

            {/* Docked Airly Glass Audio Player (never overlaps text or cards) */}
            <AnimatePresence>
              {(activeAudioUrl || narrating) && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="airly-glass airly-sheen rounded-[22px] p-4 sm:p-5 border border-[var(--btn-grad-from)]/35 shadow-[0_18px_38px_-18px_var(--royal-neon-glow)] space-y-3.5"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0 lg:max-w-[260px]">
                      <button
                        type="button"
                        disabled={narrating || !activeAudioUrl}
                        onClick={togglePlayPause}
                        aria-label={isPlaying ? "Pauza" : "Tinglash"}
                        className="w-11 h-11 rounded-2xl royal-btn-primary flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-55"
                      >
                        {narrating ? (
                          <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                        ) : isPlaying ? (
                          <Pause className="w-5 h-5" aria-hidden="true" />
                        ) : (
                          <Play className="w-5 h-5 translate-x-0.5" aria-hidden="true" />
                        )}
                      </button>

                      <div className="min-w-0">
                        <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--royal-neon-accent)]">
                          {narrating ? "Studiya ovoz yozmoqda..." : isPlaying ? "Jonli ijro etilmoqda" : "Tayyor audio"}
                        </div>
                        <div className="text-sm font-bold text-[var(--royal-ink)] truncate">
                          {activeAudioLabel || activeChapter?.title || "Audio Kitob"}
                        </div>
                      </div>
                    </div>

                    {/* Live FFT Studio Waveform & Scrubber */}
                    <div className="flex items-center gap-3.5 flex-1 min-w-0">
                      <svg
                        viewBox="0 0 192 40"
                        className="hidden sm:block w-36 h-9 shrink-0 text-[var(--btn-grad-from)]"
                        aria-hidden="true"
                      >
                        {WAVE_BARS.map((bar, i) => {
                          const liveAmp = liveSpectrumBars[i] ?? bar.pct / 100;
                          const barHeight = Math.max(6, Math.round(liveAmp * 34));
                          const y = Math.round((40 - barHeight) / 2);
                          return (
                            <rect
                              key={i}
                              x={i * 8}
                              y={y}
                              width={4}
                              height={barHeight}
                              rx={2}
                              fill="currentColor"
                              opacity={isPlaying ? 0.94 : 0.42}
                            />
                          );
                        })}
                      </svg>

                      <div className="flex-1 min-w-[180px] space-y-1.5">
                        <input
                          type="range"
                          min={0}
                          max={Math.max(1, duration || 1)}
                          step={0.5}
                          value={Math.min(currentTime, duration || currentTime)}
                          onChange={handleScrub}
                          aria-label="Audio vaqtini surish"
                          className="studio-slider"
                        />
                        <div className="flex items-center justify-between gap-3 font-mono-num text-[11px] text-[var(--royal-muted)] tabular-nums">
                          <span className="shrink-0">{formatAudioTime(currentTime)}</span>
                          <span className="shrink-0 font-semibold text-[var(--royal-neon-accent)]">
                            {progressPct}%
                          </span>
                          <span className="shrink-0">{formatAudioTime(duration)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Controls Bar: -15s, +15s, Speed, Volume, Download */}
                  <div className="pt-2.5 border-t border-[var(--royal-border)]/70 flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        disabled={!activeAudioUrl}
                        onClick={() => seekBy(-15)}
                        aria-label="15 soniya orqaga"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>15s</span>
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        disabled={!activeAudioUrl}
                        onClick={() => seekBy(15)}
                        aria-label="15 soniya oldinga"
                      >
                        <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>15s</span>
                      </Button>

                      <div className="inline-flex rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)] p-0.5">
                        {PLAYBACK_RATES.map((rate) => (
                          <button
                            key={rate}
                            type="button"
                            onClick={() => setPlaybackRate(rate)}
                            className={`px-2 py-1 rounded-lg font-mono-num text-[11px] font-bold cursor-pointer transition-colors ${
                              playbackRate === rate
                                ? "bg-[var(--btn-grad-from)] text-white"
                                : "text-[var(--royal-muted)] hover:text-[var(--royal-ink)]"
                            }`}
                          >
                            {rate}x
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)]">
                        <button
                          type="button"
                          onClick={() => setMuted((m) => !m)}
                          aria-label={muted ? "Ovozni yoqish" : "Ovozni o‘chirish"}
                          className="text-[var(--royal-ink)] hover:text-[var(--btn-grad-from)] cursor-pointer"
                        >
                          {muted || volume === 0 ? (
                            <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                        </button>
                        <input
                          type="range"
                          min={0}
                          max={1}
                          step={0.05}
                          value={muted ? 0 : volume}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            setMuted(val === 0);
                            setVolume(val);
                          }}
                          aria-label="Ovoz balandligi"
                          className="studio-slider !w-20"
                        />
                      </div>

                      {activeAudioUrl && (() => {
                        const downloadExt = activeAudioMime.includes("wav") ? "wav" : "mp3";
                        return (
                          <a
                            href={activeAudioUrl}
                            download={`${(activeChapter?.title || "audiokitob").replace(/\s+/g, "_")}.${downloadExt}`}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl royal-btn-download text-xs"
                          >
                            <Download className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{downloadExt.toUpperCase()} yuklash</span>
                          </a>
                        );
                      })()}
                    </div>
                  </div>

                  {/* Unboxed Typographic Expressive Prosody Telemetry */}
                  {lastProsodySummary && (
                    <div className="pt-2 border-t border-[var(--royal-border)]/50 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-num text-[var(--royal-muted)] tabular-nums">
                      <span>
                        {lastProsodySummary.turnsCount} ta intonatsiya segmenti ·{" "}
                        {lastProsodySummary.pausesCount} ta nafas pauzasi ·{" "}
                        {lastProsodySummary.questionsCount} ta so‘roq ohangi ·{" "}
                        {lastProsodySummary.reactionsCount ?? 0} ta his-hayajon reaksiyasi
                      </span>
                      <span className="text-[var(--royal-neon-accent)] font-semibold">
                        {selectedEmotion.label} · {warmMasteringEnabled ? "Issiq studiya EQ faol" : "Standart chiqish"}
                      </span>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {narrateError && (
              <div
                role="alert"
                className="rounded-2xl border border-[var(--royal-bad)]/40 bg-[var(--royal-bad-bg)] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs font-medium text-[var(--royal-bad)]"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{narrateError}</span>
                </div>
                {typeof window !== "undefined" && "speechSynthesis" in window && activeChapter?.cleanedText && (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => toggleBrowserSpeech(activeChapter.cleanedText)}
                    leftIcon={browserSpeechActive ? <Square className="w-3 h-3 fill-current" /> : <Volume2 className="w-3.5 h-3.5" />}
                  >
                    {browserSpeechActive ? "Brauzer ovozini to‘xtatish" : "Brauzer ovozida tinglash"}
                  </Button>
                )}
              </div>
            )}

            <div className="rounded-2xl border border-[var(--royal-border)] bg-[var(--royal-surface-2)]/70 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-bold text-[var(--royal-ink)]">{activeChapter.title}</div>
                  {activeChapter.summary && (
                    <div className="text-xs text-[var(--royal-muted)] mt-0.5">{activeChapter.summary}</div>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 rounded-xl bg-[var(--royal-surface)] border border-[var(--royal-border)] font-mono-num text-[11px] font-bold text-[var(--royal-neon-accent)]">
                    {activeChapterStats.words} so‘z · ~{activeChapter.estimatedMinutes} daqiqa · {selectedTone.label}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    leftIcon={
                      copiedChapter ? (
                        <Check className="w-3.5 h-3.5 text-[var(--royal-ok)]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )
                    }
                    onClick={() => void handleCopyChapter()}
                  >
                    {copiedChapter ? "Nusxalandi" : "Nusxa olish"}
                  </Button>
                </div>
              </div>

              <FloatingTextarea
                label="Tahrirlanadigan bob matni (AI tuzatgan versiya)"
                rows={8}
                value={activeChapter.cleanedText}
                onChange={(e) => handleUpdateChapterText(e.target.value)}
                helperText="O‘zingiz istagan so‘zga vergul yoki urg‘u qo‘shsangiz, ovoz o‘sha pauzani aynan ijro etadi."
              />
            </div>

            {accordionEntries.length > 0 && (
              <AccordionGroup items={accordionEntries} defaultOpenIds={["summary-fixes"]} />
            )}
          </Card>
        </div>
      )}
    </div>
  );
}
