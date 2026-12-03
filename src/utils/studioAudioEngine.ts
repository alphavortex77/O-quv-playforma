import type { AudiobookEmotionId, AudiobookToneId } from "./audiobookUtils";

/**
 * Offline 44.1 kHz Studio Condenser Microphone & Wooden Booth Mastering Engine.
 * Transforms Edge Neural speech into intimate, radio-grade human studio recordings:
 * - Upsamples to 44.1 kHz before analog saturation to eliminate 24 kHz metallic edge
 * - Persona-tailored chest warmth + hollow/nasal midrange cleanup (-2.2 dB @ 435 Hz)
 * - Neural vocoder sibilance & buzz de-harsher (4.55 kHz dip + 6.4 kHz velvet air roll-off)
 * - Gentle 2nd-harmonic tube microphone warmth + broadcast leveling compressor
 * - True decorrelated warm cedar-wood acoustic booth reflections (55 ms diffuse IR)
 * - Microscopic continuous studio room air (-65 dBFS) so inter-paragraph pauses feel alive
 */

export interface StudioMasteringOptions {
  voiceId: string;
  gender: "female" | "male";
  toneId: AudiobookToneId;
  emotionId?: AudiobookEmotionId;
  humanReactions?: boolean;
  warmMasteringEnabled: boolean;
}

export interface MasteredStudioAudio {
  blobUrl: string;
  mimeType: string;
  durationSec: number;
  /** 24-band normalized amplitude frames sampled at ~15 fps (each frame has 24 floats in [0.16, 1]) */
  peaksTimeline: number[][];
  fps: number;
}

function base64ToUint8Array(base64: string): Uint8Array {
  const binary = window.atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function createSoftTubeWarmthCurve(amount = 1.35): Float32Array<ArrayBuffer> {
  const samples = 2048;
  const curve = new Float32Array(new ArrayBuffer(samples * 4));
  const norm = Math.tanh(amount);
  for (let i = 0; i < samples; i++) {
    const x = (i * 2) / samples - 1;
    // Ultra-gentle asymmetric vacuum-tube warmth adding rich natural lower harmonics
    curve[i] = Math.tanh((x + 0.02 * x * x) * amount) / norm;
  }
  return curve;
}

/**
 * Generates a decorrelated, low-pass absorbed studio booth impulse response (55 ms)
 * free of periodic sine comb-filtering so room tone sounds like warm wood & acoustic foam.
 */
function buildWarmStudioBoothImpulse(ctx: BaseAudioContext, durationSec = 0.055): AudioBuffer {
  const length = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  let seed = 0x517cc1b7;
  let lp = 0;
  const tapOffsets = [0.006, 0.013, 0.021, 0.032, 0.044].map((t) =>
    Math.min(length - 1, Math.floor(t * ctx.sampleRate))
  );

  for (let i = 0; i < length; i++) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const white = (seed / 0xffffffff) * 2 - 1;
    const t = i / length;
    const decay = Math.pow(1 - t, 3.8);
    // Steep one-pole acoustic absorption filter for dark warm cedar wood decay
    lp = lp * 0.74 + white * 0.26;
    let sample = lp * decay * 0.14;
    for (let k = 0; k < tapOffsets.length; k++) {
      if (i === tapOffsets[k]) {
        sample += (k % 2 === 0 ? 1 : -1) * 0.16 * Math.pow(0.76, k);
      }
    }
    data[i] = sample;
  }
  return buffer;
}

function encodeAudioBufferToWavBlob(buffer: AudioBuffer, targetPeak = 0.89): Blob {
  const numChannels = 1;
  const sampleRate = buffer.sampleRate;
  const samples = buffer.getChannelData(0);

  let peak = 0;
  for (let i = 0; i < samples.length; i++) {
    const abs = Math.abs(samples[i]);
    if (abs > peak) peak = abs;
  }
  const scale = peak > 0.01 ? Math.min(1.65, targetPeak / peak) : 1;

  const dataByteLength = samples.length * numChannels * 2;
  const wav = new ArrayBuffer(44 + dataByteLength);
  const view = new DataView(wav);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, "RIFF");
  view.setUint32(4, 36 + dataByteLength, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChannels * 2, true);
  view.setUint16(32, numChannels * 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, dataByteLength, true);

  const fadeSamples = Math.min(Math.floor(sampleRate * 0.012), Math.floor(samples.length / 4));
  let roomSeed = 0x243f6a88;
  let roomLp = 0;
  let offset = 44;

  for (let i = 0; i < samples.length; i++) {
    let env = 1;
    if (i < fadeSamples) {
      env = i / fadeSamples;
    } else if (i > samples.length - fadeSamples) {
      env = (samples.length - i) / fadeSamples;
    }

    // Microscopic pink-filtered studio air (-65 dBFS) so silence gaps never drop to eerie dead-air
    roomSeed = (roomSeed * 1664525 + 1013904223) >>> 0;
    const white = (roomSeed / 0xffffffff) * 2 - 1;
    roomLp = roomLp * 0.86 + white * 0.14;
    const studioAir = roomLp * 0.00055 * env;

    const clamped = Math.max(-1, Math.min(1, samples[i] * scale * env + studioAir));
    view.setInt16(offset, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
    offset += 2;
  }

  return new Blob([wav], { type: "audio/wav" });
}

function extractWaveformTimeline(buffer: AudioBuffer, barCount = 24, fps = 15): number[][] {
  const channel = buffer.getChannelData(0);
  const durationSec = Math.max(0.1, buffer.duration);
  const totalFrames = Math.max(1, Math.ceil(durationSec * fps));
  const samplesPerFrame = Math.max(1, Math.floor(buffer.sampleRate / fps));
  const subSliceLen = Math.max(8, Math.floor(samplesPerFrame / barCount));

  const timeline: number[][] = [];
  for (let f = 0; f < totalFrames; f++) {
    const frameStart = f * samplesPerFrame;
    const frameBars: number[] = [];
    for (let b = 0; b < barCount; b++) {
      const sliceStart = frameStart + Math.floor((b / barCount) * samplesPerFrame);
      const sliceEnd = Math.min(channel.length, sliceStart + subSliceLen);
      let sumSq = 0;
      let count = 0;
      for (let i = sliceStart; i < sliceEnd; i += 2) {
        const s = channel[i];
        sumSq += s * s;
        count++;
      }
      const rms = count > 0 ? Math.sqrt(sumSq / count) : 0;
      const spectralTilt = 1 - Math.abs(b - barCount * 0.42) / (barCount * 1.15);
      const val = Math.max(0.16, Math.min(1, rms * 3.8 * (0.72 + 0.42 * spectralTilt) + 0.14));
      frameBars.push(Number(val.toFixed(3)));
    }
    timeline.push(frameBars);
  }
  return timeline;
}

export function sampleTimelineBars(
  timeline: readonly number[][] | undefined,
  currentTimeSec: number,
  fps = 15,
  fallbackBars: readonly number[]
): number[] {
  if (!timeline || timeline.length === 0) return [...fallbackBars];
  const frameIdx = Math.min(
    timeline.length - 1,
    Math.max(0, Math.floor(currentTimeSec * fps))
  );
  return timeline[frameIdx] ?? [...fallbackBars];
}

function getPersonaAcousticProfile(
  voiceId: string,
  gender: "female" | "male",
  toneId: AudiobookToneId,
  emotionId?: AudiobookEmotionId
) {
  let chestFreq = gender === "male" ? 132 : 168;
  let chestGain = 2.6;
  let presenceFreq = 2550;
  let presenceGain = 1.9;
  let deHarshGain = -2.5;
  let airShelfGain = -4.1;

  if (voiceId === "voice-bobur") {
    chestFreq = 118;
    chestGain = 4.4;
    presenceFreq = 2350;
    presenceGain = 2.1;
  } else if (voiceId === "voice-jasur") {
    chestFreq = 132;
    chestGain = 3.5;
    presenceFreq = 2480;
    presenceGain = 2.0;
  } else if (voiceId === "voice-sevara") {
    chestFreq = 175;
    chestGain = 3.1;
    presenceFreq = 2250;
    presenceGain = 1.4;
    deHarshGain = -3.1;
    airShelfGain = -4.8;
  } else if (voiceId === "voice-madina") {
    chestFreq = 172;
    chestGain = 1.9;
    presenceFreq = 2750;
    presenceGain = 2.3;
    deHarshGain = -2.2;
  } else if (voiceId === "voice-azamat") {
    chestFreq = 148;
    chestGain = 2.3;
    presenceFreq = 2650;
    presenceGain = 2.1;
  }

  if (toneId === "podkast" || toneId === "suxandon") {
    presenceGain += 0.35;
  }

  if (emotionId === "dramatik" || emotionId === "mulohaza") {
    chestGain += 0.7;
    airShelfGain -= 0.4;
  } else if (emotionId === "quvonch" || emotionId === "hayrat") {
    presenceGain += 0.45;
  } else if (emotionId === "samimiy") {
    chestGain += 0.4;
    deHarshGain -= 0.3;
  }

  return { chestFreq, chestGain, presenceFreq, presenceGain, deHarshGain, airShelfGain };
}

export async function masterAudioForStudio(
  audioBase64: string,
  mimeType: string,
  options: StudioMasteringOptions
): Promise<MasteredStudioAudio> {
  const rawBytes = base64ToUint8Array(audioBase64);
  const rawBlob = new Blob([rawBytes.buffer as ArrayBuffer], { type: mimeType || "audio/mpeg" });

  if (typeof window === "undefined") {
    return {
      blobUrl: "",
      mimeType,
      durationSec: 0,
      peaksTimeline: [],
      fps: 15,
    };
  }

  const OfflineCtx =
    window.OfflineAudioContext ||
    (window as unknown as { webkitOfflineAudioContext?: typeof OfflineAudioContext })
      .webkitOfflineAudioContext;

  if (!OfflineCtx) {
    return {
      blobUrl: URL.createObjectURL(rawBlob),
      mimeType: mimeType || "audio/mpeg",
      durationSec: 0,
      peaksTimeline: [],
      fps: 15,
    };
  }

  try {
    const tempCtx = new OfflineCtx(1, 1, 24000);
    const arrayCopy = new ArrayBuffer(rawBytes.byteLength);
    new Uint8Array(arrayCopy).set(rawBytes);
    const decoded = await tempCtx.decodeAudioData(arrayCopy);
    const fps = 15;

    if (!options.warmMasteringEnabled) {
      return {
        blobUrl: URL.createObjectURL(rawBlob),
        mimeType: mimeType || "audio/mpeg",
        durationSec: decoded.duration,
        peaksTimeline: extractWaveformTimeline(decoded, 24, fps),
        fps,
      };
    }

    // Render DSP at crisp 44.1 kHz so tube harmonics and studio reverb remain silky with zero aliasing
    const targetRate = 44100;
    const targetLength = Math.max(1, Math.ceil(decoded.duration * targetRate));
    const offline = new OfflineCtx(1, targetLength, targetRate);
    const src = offline.createBufferSource();
    src.buffer = decoded;

    const profile = getPersonaAcousticProfile(
      options.voiceId,
      options.gender,
      options.toneId,
      options.emotionId
    );

    // 1. Clean sub-rumble filter (preserves deep chest fundamental)
    const hpf = offline.createBiquadFilter();
    hpf.type = "highpass";
    hpf.frequency.value = 78;
    hpf.Q.value = 0.7;

    // 2. Persona-calibrated chest warmth low-shelf
    const warmthShelf = offline.createBiquadFilter();
    warmthShelf.type = "lowshelf";
    warmthShelf.frequency.value = profile.chestFreq;
    warmthShelf.gain.value = profile.chestGain;

    // 3. Remove hollow/cardboard TTS midrange resonance (~435 Hz)
    const boxyCut = offline.createBiquadFilter();
    boxyCut.type = "peaking";
    boxyCut.frequency.value = 435;
    boxyCut.Q.value = 1.35;
    boxyCut.gain.value = -2.2;

    // 4. Close-mic presence & Uzbek consonant diction clarity
    const clarityPeak = offline.createBiquadFilter();
    clarityPeak.type = "peaking";
    clarityPeak.frequency.value = profile.presenceFreq;
    clarityPeak.Q.value = 0.85;
    clarityPeak.gain.value = profile.presenceGain;

    // 5. Neural vocoder de-harsher & velvet air shelf (eliminates metallic TTS hiss)
    const deHarshDip = offline.createBiquadFilter();
    deHarshDip.type = "peaking";
    deHarshDip.frequency.value = 4550;
    deHarshDip.Q.value = 1.25;
    deHarshDip.gain.value = profile.deHarshGain;

    const airSmoothShelf = offline.createBiquadFilter();
    airSmoothShelf.type = "highshelf";
    airSmoothShelf.frequency.value = 6400;
    airSmoothShelf.gain.value = profile.airShelfGain;

    // 6. Gentle large-diaphragm tube mic preamp warmth
    const tubeWarmth = offline.createWaveShaper();
    tubeWarmth.curve = createSoftTubeWarmthCurve(1.35);
    tubeWarmth.oversample = "2x";

    // 7. Broadcast vocal leveling compressor
    const compressor = offline.createDynamicsCompressor();
    compressor.threshold.value = -20;
    compressor.knee.value = 20;
    compressor.ratio.value = 2.4;
    compressor.attack.value = 0.009;
    compressor.release.value = 0.18;

    // 8. Diffuse 55ms warm cedar acoustic studio booth reflections
    const convolver = offline.createConvolver();
    convolver.buffer = buildWarmStudioBoothImpulse(offline, 0.055);
    const dryGain = offline.createGain();
    dryGain.gain.value = 0.955;
    const wetGain = offline.createGain();
    wetGain.gain.value = 0.048;

    src.connect(hpf);
    hpf.connect(warmthShelf);
    warmthShelf.connect(boxyCut);
    boxyCut.connect(clarityPeak);
    clarityPeak.connect(deHarshDip);
    deHarshDip.connect(airSmoothShelf);
    airSmoothShelf.connect(tubeWarmth);
    tubeWarmth.connect(compressor);

    compressor.connect(dryGain);
    compressor.connect(convolver);
    convolver.connect(wetGain);

    dryGain.connect(offline.destination);
    wetGain.connect(offline.destination);

    src.start(0);
    const rendered = await offline.startRendering();
    const wavBlob = encodeAudioBufferToWavBlob(rendered, 0.89);
    const peaksTimeline = extractWaveformTimeline(rendered, 24, fps);

    return {
      blobUrl: URL.createObjectURL(wavBlob),
      mimeType: "audio/wav",
      durationSec: rendered.duration,
      peaksTimeline,
      fps,
    };
  } catch {
    return {
      blobUrl: URL.createObjectURL(rawBlob),
      mimeType: mimeType || "audio/mpeg",
      durationSec: 0,
      peaksTimeline: [],
      fps: 15,
    };
  }
}
