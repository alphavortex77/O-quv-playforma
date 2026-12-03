import assert from "node:assert/strict";
import test from "node:test";
import {
  AUDIOBOOK_EMOTIONS,
  AUDIOBOOK_SAMPLE_PRESETS,
  AUDIOBOOK_VOICES,
  buildDeterministicAudiobookResult,
  buildExpressiveSpeechSegments,
  computeEdgeProsody,
  concatenateWavBuffers,
  createSilentMp3GapBuffer,
  filterVoicesByGender,
  formatAudiobookApiError,
  getEmotionPresetById,
  getTonePresetById,
  getVoicePersonaById,
  injectNaturalUzbekBreathCues,
  normalizeUzbekForNaturalSpeech,
  splitTextIntoTtsChunks,
} from "./audiobookUtils";

function makeFakeWav(pcmBytes: number[]): Uint8Array {
  const buf = new Uint8Array(44 + pcmBytes.length);
  const headerText = [
    0x52, 0x49, 0x46, 0x46, // RIFF
    0, 0, 0, 0, // ChunkSize placeholder
    0x57, 0x41, 0x56, 0x45, // WAVE
    0x66, 0x6d, 0x74, 0x20, // fmt
    16, 0, 0, 0, // Subchunk1Size
    1, 0, // PCM
    1, 0, // Mono
    0xc0, 0x5d, 0, 0, // 24000 Hz
    0x80, 0xbb, 0, 0, // ByteRate
    2, 0, // BlockAlign
    16, 0, // BitsPerSample
    0x64, 0x61, 0x74, 0x61, // data
    0, 0, 0, 0, // Subchunk2Size placeholder
  ];
  buf.set(headerText, 0);
  const view = new DataView(buf.buffer);
  view.setUint32(4, 36 + pcmBytes.length, true);
  view.setUint32(40, pcmBytes.length, true);
  buf.set(pcmBytes, 44);
  return buf;
}

test("normalizeUzbekForNaturalSpeech fixes PDF hyphenation, apostrophes, Roman centuries, units, and symbols", () => {
  const noisy = "IX-XII asrlar hamda XXI asrda O'zbekiston\u00a0va   g'urur:   ta'lim-\nning 100 % natijasi § 50 va № 12, tezlik 340 m/s yoki 90 km/soat, 15 sm va h.k. va b.";
  const cleaned = normalizeUzbekForNaturalSpeech(noisy);
  assert.ok(cleaned.includes("To‘qqizinchi va o‘n ikkinchi asrlar"));
  assert.ok(cleaned.includes("yigirma birinchi asrda"));
  assert.ok(cleaned.includes("O‘zbekiston"));
  assert.ok(cleaned.includes("g‘urur"));
  assert.ok(cleaned.includes("ta’lim") || cleaned.includes("ta‘lim"));
  assert.ok(cleaned.includes("ta’limning") || cleaned.includes("ta‘limning"));
  assert.ok(cleaned.includes("100 foiz"));
  assert.ok(cleaned.includes("50-modda"));
  assert.ok(cleaned.includes("12-raqamli"));
  assert.ok(cleaned.includes("340 metr sekund"));
  assert.ok(cleaned.includes("90 kilometr soat"));
  assert.ok(cleaned.includes("15 santimetr"));
  assert.ok(cleaned.includes("va hokazo"));
  assert.ok(cleaned.includes("va boshqalar"));
});

test("splitTextIntoTtsChunks preserves sentences under maxChars", () => {
  const sample = Array.from({ length: 12 }, (_, i) => `${i + 1}-jumla bu tabiiy matn bo‘lib o‘quvchilar uchun tayyorlandi.`).join(" ");
  const chunks = splitTextIntoTtsChunks(sample, 220);
  assert.ok(chunks.length >= 3);
  for (const chunk of chunks) {
    assert.ok(chunk.length <= 220, `chunk exceeded 220 chars: ${chunk.length}`);
  }
});

test("concatenateWavBuffers merges two WAV clips with valid single RIFF header and total PCM sizes", () => {
  const clip1 = makeFakeWav([1, 2, 3, 4]);
  const clip2 = makeFakeWav([5, 6, 7, 8, 9, 10]);
  const merged = concatenateWavBuffers([clip1, clip2]);

  assert.equal(merged.length, 44 + 10);
  const view = new DataView(merged.buffer, merged.byteOffset, merged.byteLength);
  assert.equal(view.getUint32(4, true), 44 + 10 - 8);
  assert.equal(view.getUint32(40, true), 10);
  assert.deepEqual(Array.from(merged.slice(44)), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
});

test("voice and tone catalogs filter cleanly by gender and return valid defaults", () => {
  assert.ok(AUDIOBOOK_VOICES.length >= 6);
  assert.equal(filterVoicesByGender("all").length, AUDIOBOOK_VOICES.length);
  assert.ok(filterVoicesByGender("female").every((v) => v.gender === "female"));
  assert.ok(filterVoicesByGender("male").every((v) => v.gender === "male"));
  assert.ok(AUDIOBOOK_SAMPLE_PRESETS.length >= 3);
  const fallback = getVoicePersonaById("missing-id");
  assert.equal(fallback.id, AUDIOBOOK_VOICES[0].id);
  const tone = getTonePresetById("akademik");
  assert.equal(tone.id, "akademik");
});

test("buildDeterministicAudiobookResult produces cleaned chapters and human fixes summary", () => {
  const result = buildDeterministicAudiobookResult(
    "O'zbekiston Konstitutsiyasi § 50 va 100 % kafolatlar va b.",
    "Darslik.pdf"
  );
  assert.equal(result.bookTitle, "Darslik");
  assert.equal(result.chapters.length, 1);
  assert.ok(result.chapters[0].cleanedText.includes("50-modda"));
  assert.ok(result.chapters[0].cleanedText.includes("va boshqalar"));
  assert.ok(result.fixSummary.length >= 2);
});

test("formatAudiobookApiError converts raw 503 JSON errors into clean Uzbek text", () => {
  const err = new Error('{"error":{"code":503,"status":"UNAVAILABLE"}}');
  const formatted = formatAudiobookApiError(err);
  assert.equal(formatted.status, 503);
  assert.ok(!formatted.message.includes("{"));
  assert.ok(formatted.message.includes("AI ovoz studiyasi"));
});

test("formatAudiobookApiError maps 429 RESOURCE_EXHAUSTED quota errors to status 429 with guidance", () => {
  const err = new Error('{"error":{"code":429,"status":"RESOURCE_EXHAUSTED","message":"Quota exceeded"}}');
  const formatted = formatAudiobookApiError(err);
  assert.equal(formatted.status, 429);
  assert.ok(!formatted.message.includes("{"));
  assert.ok(formatted.message.includes("Settings > Secrets"));
});

test("computeEdgeProsody yields distinct valid rate and pitch strings for personas and tones", () => {
  const dilnoza = getVoicePersonaById("voice-dilnoza");
  const bobur = getVoicePersonaById("voice-bobur");
  const hikoyachi = getTonePresetById("hikoyachi");
  const podkast = getTonePresetById("podkast");

  const p1 = computeEdgeProsody(dilnoza, hikoyachi);
  const p2 = computeEdgeProsody(bobur, podkast);
  assert.match(p1.rate, /^[+-]\d+%$/);
  assert.match(p1.pitch, /^[+-]\d+Hz$/);
  assert.notEqual(`${p1.rate}:${p1.pitch}`, `${p2.rate}:${p2.pitch}`);
});

test("buildExpressiveSpeechSegments detects greetings, questions, exclamations, asides, and paragraph breath pauses", () => {
  const persona = getVoicePersonaById("voice-dilnoza");
  const tone = getTonePresetById("hikoyachi");
  const sample =
    "Assalomu alaykum! Bugun siz bilan asosiy qonuniyatni ko‘rib chiqamizmi?\n\n" +
    "Bu mavzu juda muhim (ayniqsa imtihon paytida ko‘p uchraydigan savollar uchun).";

  const { segments, summary } = buildExpressiveSpeechSegments({
    text: sample,
    persona,
    tone,
    customRateDeltaPct: 2,
    customPitchDeltaHz: -1,
  });

  assert.ok(segments.length >= 3);
  assert.equal(summary.questionsCount, 1);
  assert.equal(summary.asidesCount, 1);
  assert.ok(summary.pausesCount >= 1);
  assert.ok(segments.some((s) => s.intent === "question"));
  assert.ok(segments.some((s) => s.intent === "aside"));
  assert.ok(segments.some((s) => s.pauseAfterMs >= 240));
});

test("createSilentMp3GapBuffer creates compliant MPEG-2 Layer III frames for 48k and 96k", () => {
  const buf96 = createSilentMp3GapBuffer(360, true);
  assert.equal(buf96.length % 288, 0);
  assert.equal(buf96[0], 0xff);
  assert.equal(buf96[1], 0xf3);
  assert.equal(buf96[2], 0xa4);
  assert.equal(buf96[3], 0xc4);

  const buf48 = createSilentMp3GapBuffer(240, false);
  assert.equal(buf48.length % 144, 0);
  assert.equal(buf48[0], 0xff);
  assert.equal(buf48[1], 0xf3);
  assert.equal(buf48[2], 0x64);
  assert.equal(buf48[3], 0xc4);
});

test("normalizeUzbekForNaturalSpeech fixes mid-word o'/g' okina, broken syllables, and area/temperature units", () => {
  const input =
    "To'g'ri yondashuv bo'limi yomg'ir ostida 120 m² va 4 km² maydonda 24°C da ko'rildi. IX-XII asrlarda Konsti-tutsiyaning asoslari o'rganildi.";
  const cleaned = normalizeUzbekForNaturalSpeech(input);
  assert.ok(cleaned.includes("To‘g‘ri"));
  assert.ok(cleaned.includes("bo‘limi"));
  assert.ok(cleaned.includes("yomg‘ir"));
  assert.ok(cleaned.includes("ko‘rildi"));
  assert.ok(cleaned.includes("kvadrat metr"));
  assert.ok(cleaned.includes("kvadrat kilometr"));
  assert.ok(cleaned.includes("gradus Selsiy"));
  assert.ok(cleaned.includes(". To‘qqizinchi va o‘n ikkinchi asrlarda"));
  assert.ok(cleaned.includes("Konstitutsiyaning"));
});

test("computeEdgeProsody clamps neural pitch inside [-4Hz, +4Hz] organic vocoder envelope", () => {
  const bobur = getVoicePersonaById("voice-bobur");
  const akademik = getTonePresetById("akademik");
  const madina = getVoicePersonaById("voice-madina");
  const podkast = getTonePresetById("podkast");

  const low = computeEdgeProsody(bobur, akademik, -10, -8);
  const high = computeEdgeProsody(madina, podkast, 10, 8);
  assert.ok(low.pitchVal >= -4 && low.pitchVal <= 4, `pitchVal out of bounds: ${low.pitchVal}`);
  assert.ok(high.pitchVal >= -4 && high.pitchVal <= 4, `pitchVal out of bounds: ${high.pitchVal}`);
});

test("buildExpressiveSpeechSegments coalesces adjacent paragraph sentences while giving asides softer vocal volume", () => {
  const persona = getVoicePersonaById("voice-dilnoza");
  const tone = getTonePresetById("hikoyachi");
  const text =
    "Assalomu alaykum! Birinchi izoh matni beriladi. Ikkinchi izoh ham yonida keladi. " +
    "Endi esa asosiy savolni o‘rtaga tashlaymizmi (ayniqsa imtihonda ko‘p so‘raladigan qism)?\n\n" +
    "Yangi xatboshi sokin davom etadi.";

  const { segments } = buildExpressiveSpeechSegments({
    text,
    persona,
    tone,
  });

  const mergedNarrative = segments.find(
    (s) => s.text.includes("Birinchi izoh") && s.text.includes("Ikkinchi izoh")
  );
  assert.ok(mergedNarrative, "Adjacent paragraph sentences should coalesce cleanly");
  const asideSeg = segments.find((s) => s.intent === "aside");
  assert.ok(asideSeg, "Parenthetical aside should be preserved as a separate gentle turn");
  assert.ok(asideSeg.volume.startsWith("-"), `Aside volume should soften: ${asideSeg.volume}`);
});

test("injectNaturalUzbekBreathCues adds gentle comma breathing before logical connectors without doubling commas", () => {
  const raw = "Biz tez o‘rgandik chunki misollar aniq edi, ammo savollar murakkab edi lekin yechimi topildi.";
  const paced = injectNaturalUzbekBreathCues(raw);
  assert.ok(paced.includes("o‘rgandik, chunki"));
  assert.ok(paced.includes("edi, lekin"));
  assert.ok(!paced.includes(",,"));
});

test("AUDIOBOOK_EMOTIONS offers 6 presets and humanReactions detects Uzbek reactions, dialogues, and dramatic pauses", () => {
  assert.equal(AUDIOBOOK_EMOTIONS.length, 6);
  const hayrat = getEmotionPresetById("hayrat");
  assert.equal(hayrat.id, "hayrat");

  const persona = getVoicePersonaById("voice-dilnoza");
  const tone = getTonePresetById("hikoyachi");
  const sample =
    'Tasavvur qiling, tungi rasadxonada kutilmagan yulduz chaqnadi! "Qarang, bu haqiqiy kashfiyot!" dedi ustoz.\n\n' +
    "Afsuski, eski qaydlar yo‘qolgan edi...";

  const expressive = buildExpressiveSpeechSegments({
    text: sample,
    persona,
    tone,
    emotionId: "hayrat",
    humanReactions: true,
  });

  assert.ok(expressive.summary.reactionsCount >= 2);
  assert.ok(expressive.segments.some((s) => s.intent === "reaction" || s.intent === "dialogue"));
  assert.ok(
    expressive.segments.every((s) => {
      const hz = Number(s.pitch.replace("Hz", ""));
      return hz >= -4 && hz <= 4;
    }),
    "All emotion segments must stay inside [-4Hz, +4Hz] organic vocoder envelope"
  );

  const neutral = buildExpressiveSpeechSegments({
    text: sample,
    persona,
    tone,
    emotionId: "tabiiy",
    humanReactions: false,
  });
  assert.equal(neutral.summary.reactionsCount, 0);
});
