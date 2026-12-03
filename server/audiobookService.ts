import type { GoogleGenAI } from "@google/genai";
import { Type } from "@google/genai";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import { extractText } from "unpdf";
import {
  AUDIOBOOK_TONE_PRESETS,
  AUDIOBOOK_VOICES,
  type AudiobookEmotionId,
  type AudiobookToneId,
  type ExpressiveProsodySummary,
  type PreparedAudiobookChapter,
  type PreparedAudiobookResult,
  buildDeterministicAudiobookResult,
  buildExpressiveSpeechSegments,
  createSilentMp3GapBuffer,
  estimateReadingMinutes,
  getEmotionPresetById,
  getTonePresetById,
  getVoicePersonaById,
  normalizeUzbekForNaturalSpeech,
  splitTextIntoTtsChunks,
} from "../src/utils/audiobookUtils.ts";

const MAX_PDF_BYTES = 18 * 1024 * 1024;
const MAX_EXTRACT_CHARS = 70_000;

function isTransientUpstreamError(err: unknown): boolean {
  const status = typeof (err as { status?: unknown })?.status === "number"
    ? (err as { status: number }).status
    : 0;
  const msg = (err instanceof Error ? err.message : String(err ?? "")).toLowerCase();
  return (
    status === 503 ||
    status === 429 ||
    status === 500 ||
    msg.includes("unavailable") ||
    msg.includes("high demand") ||
    msg.includes("503") ||
    msg.includes("429")
  );
}

interface AiPreparedPayload {
  bookTitle: string;
  detectedLanguage: string;
  fixSummary: string[];
  chapters: Array<{
    title: string;
    summary: string;
    cleanedText: string;
    fixesApplied: string[];
  }>;
}

const PREPARED_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    bookTitle: { type: Type.STRING },
    detectedLanguage: { type: Type.STRING },
    fixSummary: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    chapters: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          summary: { type: Type.STRING },
          cleanedText: { type: Type.STRING },
          fixesApplied: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
        required: ["title", "summary", "cleanedText", "fixesApplied"],
      },
    },
  },
  required: ["bookTitle", "detectedLanguage", "fixSummary", "chapters"],
};

export async function prepareAudiobookFromInput(
  ai: GoogleGenAI | null,
  input: {
    pdfBase64?: string;
    fileName?: string;
    rawText?: string;
  }
): Promise<PreparedAudiobookResult> {
  const fileName = (input.fileName || "Kitob.pdf").trim().slice(0, 140);
  let extractedText = typeof input.rawText === "string" ? input.rawText.trim() : "";
  let pdfBuffer: Buffer | null = null;
  let usedMultimodalPdf = false;

  if (typeof input.pdfBase64 === "string" && input.pdfBase64.trim().length > 0) {
    const cleanedB64 = input.pdfBase64
      .trim()
      .replace(/^data:application\/pdf;base64,/, "");
    pdfBuffer = Buffer.from(cleanedB64, "base64");
    if (pdfBuffer.length === 0 || pdfBuffer.length > MAX_PDF_BYTES) {
      throw new Error("PDF fayl hajmi 18 MB dan oshmasligi va bo‘sh bo‘lmasligi kerak.");
    }

    try {
      const pdfResult = await extractText(new Uint8Array(pdfBuffer), { mergePages: true });
      const rawExtracted = Array.isArray(pdfResult.text)
        ? pdfResult.text.join("\n\n")
        : String(pdfResult.text ?? "");
      if (rawExtracted.trim().length >= 40) {
        extractedText = rawExtracted.trim();
      } else {
        usedMultimodalPdf = true;
      }
    } catch {
      usedMultimodalPdf = true;
    }
  }

  if (!usedMultimodalPdf && extractedText.length < 25) {
    throw new Error("Matn juda qisqa yoki PDF fayldan matn ajratib olinmadi.");
  }

  const normalizedSource = normalizeUzbekForNaturalSpeech(
    extractedText.slice(0, MAX_EXTRACT_CHARS)
  );

  // Instant, zero-latency deterministic cleanup for typed text and text-layered PDFs
  if (!usedMultimodalPdf && normalizedSource.length >= 25) {
    return buildDeterministicAudiobookResult(extractedText, fileName);
  }

  // If no Gemini API key is configured for image-only scanned PDFs, guide the user clearly
  if (!ai) {
    if (normalizedSource.length >= 25) {
      return buildDeterministicAudiobookResult(extractedText, fileName);
    }
    throw new Error(
      "Skanerlangan rasm ko‘rinishidagi PDF matnsiz bo‘lib chiqdi. Matnli PDF yuklang yoki matnni qo‘lda kiriting."
    );
  }

  const editorInstruction = `Siz tajribali o‘zbek adabiy muharriri, diktor va audiokitob rejissyorisiz.
Vazifangiz — PDF fayldan olingan xom matnni tinglovchi uchun 100% jonli inson ovozida o‘qishga tayyor, xatosiz, ravon va tabiiy nafas pauzalariga ega audiokitob boblariga aylantirish.`;

  const contents = usedMultimodalPdf && pdfBuffer
    ? [
        {
          role: "user" as const,
          parts: [
            {
              inlineData: {
                mimeType: "application/pdf",
                data: pdfBuffer.toString("base64"),
              },
            },
            {
              text: `Ushbu PDF hujjatni ("${fileName}") diqqat bilan o‘qing, barcha OCR/imlo/format va qisqartma xatolarini tuzatib, tabiiy inson ovozida o‘qishga tayyor audiokitob boblari shaklida JSON qaytaring.`,
            },
          ],
        },
      ]
    : `Fayl nomi: "${fileName}"\n\nQuyidagi matnni tahlil qilib barcha xatolarini tuzating va audiokitob boblariga ajrating:\n\n${normalizedSource}`;

  const modelsToTry = ["gemini-4-hydrogen", "gemini-3.1-flash-lite"] as const;
  let aiResponseText = "";
  let lastError: unknown = null;

  for (const model of modelsToTry) {
    try {
      const aiResponse = await Promise.race([
        ai.models.generateContent({
          model,
          contents,
          config: {
            systemInstruction: editorInstruction,
            responseMimeType: "application/json",
            responseSchema: PREPARED_RESPONSE_SCHEMA,
          },
        }),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error("AI timeout")), 9000)
        ),
      ]);
      const candidate = (aiResponse.text ?? "").trim();
      if (candidate) {
        aiResponseText = candidate;
        break;
      }
    } catch (err) {
      lastError = err;
      if (!isTransientUpstreamError(err)) {
        break;
      }
    }
  }

  if (!aiResponseText) {
    if (normalizedSource.length >= 25) {
      return buildDeterministicAudiobookResult(extractedText, fileName);
    }
    throw (lastError instanceof Error ? lastError : new Error("Matnni tahlil qilib bo‘lmadi."));
  }

  let parsed: Partial<AiPreparedPayload>;
  try {
    parsed = JSON.parse(aiResponseText) as Partial<AiPreparedPayload>;
  } catch {
    if (normalizedSource.length >= 25) {
      return buildDeterministicAudiobookResult(extractedText, fileName);
    }
    throw new Error("Tayyorlangan matn tuzilmasini o‘qishda xatolik yuz berdi.");
  }

  const chaptersRaw = Array.isArray(parsed.chapters) ? parsed.chapters : [];
  if (chaptersRaw.length === 0) {
    if (normalizedSource.length >= 25) {
      return buildDeterministicAudiobookResult(extractedText, fileName);
    }
    throw new Error("Matndan audiokitob boblari shakllantirilmadi.");
  }

  const chapters: PreparedAudiobookChapter[] = chaptersRaw
    .map((ch, idx) => {
      const cleanedText = normalizeUzbekForNaturalSpeech(String(ch?.cleanedText ?? ""));
      return {
        id: `chapter-${idx + 1}`,
        index: idx + 1,
        title: String(ch?.title || `${idx + 1}-bob`).trim(),
        summary: String(ch?.summary || "").trim(),
        cleanedText,
        estimatedMinutes: estimateReadingMinutes(cleanedText),
        fixesApplied: Array.isArray(ch?.fixesApplied)
          ? ch.fixesApplied.map((f) => String(f)).filter(Boolean)
          : [],
      };
    })
    .filter((ch) => ch.cleanedText.length > 0);

  if (chapters.length === 0) {
    if (normalizedSource.length >= 25) {
      return buildDeterministicAudiobookResult(extractedText, fileName);
    }
    throw new Error("Tozalangan bob matnlari bo‘sh chiqdi.");
  }

  const totalCharacters = chapters.reduce((acc, c) => acc + c.cleanedText.length, 0);
  const fixSummary = Array.isArray(parsed.fixSummary)
    ? parsed.fixSummary.map((s) => String(s)).filter(Boolean)
    : [];

  return {
    bookTitle:
      String(parsed.bookTitle || fileName.replace(/\.pdf$/i, "")).trim() ||
      "Akademik Audio Kitob",
    detectedLanguage: String(parsed.detectedLanguage || "O‘zbek tili").trim(),
    totalCharacters,
    totalFixesCount:
      fixSummary.length +
      chapters.reduce((acc, ch) => acc + ch.fixesApplied.length, 0),
    fixSummary,
    chapters,
  };
}

interface CachedTtsAudio {
  audioBase64: string;
  mimeType: "audio/mpeg";
  chunksCount: number;
  prosodySummary: ExpressiveProsodySummary;
}

const MAX_TTS_CACHE_ITEMS = 64;
const ttsAudioCache = new Map<string, CachedTtsAudio>();

function readTtsCache(key: string): CachedTtsAudio | undefined {
  const hit = ttsAudioCache.get(key);
  if (!hit) return undefined;
  ttsAudioCache.delete(key);
  ttsAudioCache.set(key, hit);
  return hit;
}

function writeTtsCache(key: string, val: CachedTtsAudio): void {
  if (ttsAudioCache.size >= MAX_TTS_CACHE_ITEMS) {
    const oldestKey = ttsAudioCache.keys().next().value;
    if (oldestKey) ttsAudioCache.delete(oldestKey);
  }
  ttsAudioCache.set(key, val);
}

async function synthesizeExpressiveChunkMp3(params: {
  chunkText: string;
  persona: ReturnType<typeof getVoicePersonaById>;
  tone: ReturnType<typeof getTonePresetById>;
  emotionId: AudiobookEmotionId;
  humanReactions: boolean;
  customRateDeltaPct: number;
  customPitchDeltaHz: number;
  highQuality: boolean;
}): Promise<{ buffer: Buffer; summary: ExpressiveProsodySummary }> {
  const format = params.highQuality
    ? OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3
    : OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3;

  const { segments, summary } = buildExpressiveSpeechSegments({
    text: params.chunkText,
    persona: params.persona,
    tone: params.tone,
    emotionId: params.emotionId,
    humanReactions: params.humanReactions,
    customRateDeltaPct: params.customRateDeltaPct,
    customPitchDeltaHz: params.customPitchDeltaHz,
    maxTurns: 12,
  });

  if (segments.length === 0) {
    throw new Error("Ovozga aylantirish uchun matn kiritilmadi.");
  }

  const tts = new MsEdgeTTS();
  try {
    await tts.setMetadata(params.persona.edgeVoiceName, format);
    const segmentBuffers: Buffer[] = [];

    for (const seg of segments) {
      const xmlSafeText = seg.text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
      const { audioStream } = tts.toStream(xmlSafeText, {
        rate: seg.rate,
        pitch: seg.pitch,
        volume: seg.volume,
      });
      const parts: Buffer[] = [];
      for await (const chunk of audioStream) {
        parts.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      }
      const segBuf = Buffer.concat(parts);
      if (segBuf.length === 0) {
        throw new Error("Audio oqimi bo‘sh qaytdi.");
      }
      segmentBuffers.push(segBuf);

      if (seg.pauseAfterMs > 0) {
        const gap = createSilentMp3GapBuffer(seg.pauseAfterMs, params.highQuality);
        if (gap.length > 0) {
          segmentBuffers.push(Buffer.from(gap));
        }
      }
    }

    return {
      buffer: Buffer.concat(segmentBuffers),
      summary,
    };
  } finally {
    try {
      tts.close();
    } catch {
      // ignore close cleanup errors
    }
  }
}

/**
 * Free, zero-API-key, unlimited native Uzbek neural TTS synthesis powered by Edge Neural Voices
 * (uz-UZ-MadinaNeural & uz-UZ-SardorNeural) with sentence-level human prosody,
 * inquisitive/exclamatory inflection, parenthetical softness, and authentic paragraph breath pauses.
 */
export async function synthesizeAudiobookAudio(input: {
  text: string;
  voiceId?: string;
  toneId?: AudiobookToneId;
  emotionId?: AudiobookEmotionId;
  humanReactions?: boolean;
  highQuality?: boolean;
  customRateDeltaPct?: number;
  customPitchDeltaHz?: number;
}): Promise<{
  audioBase64: string;
  mimeType: "audio/mpeg";
  chunksCount: number;
  prosodySummary: ExpressiveProsodySummary;
}> {
  const persona = getVoicePersonaById(input.voiceId || AUDIOBOOK_VOICES[0].id);
  const tone = getTonePresetById(
    (input.toneId as AudiobookToneId) || AUDIOBOOK_TONE_PRESETS[0].id
  );
  const emotion = getEmotionPresetById(input.emotionId);
  const humanReactions = input.humanReactions !== false;
  const cleanText = normalizeUzbekForNaturalSpeech(input.text);
  if (!cleanText) {
    throw new Error("Ovozga aylantirish uchun matn kiritilmadi.");
  }

  const customRateDeltaPct =
    typeof input.customRateDeltaPct === "number" && Number.isFinite(input.customRateDeltaPct)
      ? Math.max(-14, Math.min(14, Math.round(input.customRateDeltaPct)))
      : 0;
  const customPitchDeltaHz =
    typeof input.customPitchDeltaHz === "number" && Number.isFinite(input.customPitchDeltaHz)
      ? Math.max(-8, Math.min(8, Math.round(input.customPitchDeltaHz)))
      : 0;

  const boundedText = cleanText.slice(0, 6400);
  const highQuality = Boolean(input.highQuality);
  const cacheKey = `v3:${highQuality ? "96k" : "48k"}:${persona.id}:${tone.id}:${emotion.id}:${humanReactions ? "react1" : "react0"}:${customRateDeltaPct}:${customPitchDeltaHz}:${boundedText}`;
  const cached = readTtsCache(cacheKey);
  if (cached) {
    return cached;
  }

  const chunks = splitTextIntoTtsChunks(boundedText, 1800);
  const mp3Buffers: Buffer[] = [];
  const totalSummary: ExpressiveProsodySummary = {
    turnsCount: 0,
    questionsCount: 0,
    emphasisCount: 0,
    asidesCount: 0,
    pausesCount: 0,
    reactionsCount: 0,
  };

  for (let i = 0; i < chunks.length; i++) {
    const chunk = chunks[i];
    let chunkResult: { buffer: Buffer; summary: ExpressiveProsodySummary } | null = null;
    let lastErr: unknown = null;

    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        chunkResult = await synthesizeExpressiveChunkMp3({
          chunkText: chunk,
          persona,
          tone,
          emotionId: emotion.id,
          humanReactions,
          customRateDeltaPct,
          customPitchDeltaHz,
          highQuality,
        });
        break;
      } catch (err) {
        lastErr = err;
        await new Promise((r) => setTimeout(r, 250));
      }
    }

    if (!chunkResult) {
      throw (
        lastErr instanceof Error
          ? lastErr
          : new Error("Ovoz sintez xizmati bilan bog‘lanib bo‘lmadi.")
      );
    }

    mp3Buffers.push(chunkResult.buffer);
    totalSummary.turnsCount += chunkResult.summary.turnsCount;
    totalSummary.questionsCount += chunkResult.summary.questionsCount;
    totalSummary.emphasisCount += chunkResult.summary.emphasisCount;
    totalSummary.asidesCount += chunkResult.summary.asidesCount;
    totalSummary.pausesCount += chunkResult.summary.pausesCount;
    totalSummary.reactionsCount += chunkResult.summary.reactionsCount;

    if (i < chunks.length - 1) {
      const interChunkGap = createSilentMp3GapBuffer(360 + emotion.pauseBoostMs, highQuality);
      if (interChunkGap.length > 0) {
        mp3Buffers.push(Buffer.from(interChunkGap));
        totalSummary.pausesCount += 1;
      }
    }
  }

  const combinedMp3 = Buffer.concat(mp3Buffers);
  const result: CachedTtsAudio = {
    audioBase64: combinedMp3.toString("base64"),
    mimeType: "audio/mpeg",
    chunksCount: chunks.length,
    prosodySummary: totalSummary,
  };
  writeTtsCache(cacheKey, result);
  return result;
}
