let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === "suspended") {
    sharedCtx.resume().catch(() => {
      // ignore autoplay blocks
    });
  }
  return sharedCtx;
}

function playTone(
  freq: number,
  durationSec: number,
  type: OscillatorType = "sine",
  gainPeak = 0.06,
  delaySec = 0
) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const start = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + durationSec + 0.02);
  } catch {
    // ignore Web Audio failure
  }
}

export function playTacticalClick(enabled: boolean) {
  if (!enabled) return;
  playTone(680, 0.045, "triangle", 0.035, 0);
}

export function playAnswerFeedback(enabled: boolean, isCorrect: boolean, streak = 1) {
  if (!enabled) return;
  if (isCorrect) {
    const pitchBoost = Math.min(streak - 1, 6) * 38;
    playTone(523.25 + pitchBoost, 0.11, "triangle", 0.055, 0);
    playTone(783.99 + pitchBoost, 0.17, "sine", 0.06, 0.065);
  } else {
    playTone(210, 0.14, "sawtooth", 0.04, 0);
    playTone(165, 0.18, "sawtooth", 0.035, 0.09);
  }
}

export function playFiftyFiftyScan(enabled: boolean) {
  if (!enabled) return;
  playTone(440, 0.08, "sine", 0.045, 0);
  playTone(660, 0.09, "sine", 0.045, 0.07);
  playTone(880, 0.12, "triangle", 0.05, 0.14);
}

export function playMissionComplete(enabled: boolean, passed: boolean) {
  if (!enabled) return;
  if (passed) {
    playTone(523.25, 0.12, "triangle", 0.05, 0);
    playTone(659.25, 0.12, "triangle", 0.05, 0.09);
    playTone(783.99, 0.15, "triangle", 0.055, 0.18);
    playTone(1046.5, 0.28, "sine", 0.06, 0.28);
  } else {
    playTone(392, 0.14, "triangle", 0.045, 0);
    playTone(349.23, 0.22, "triangle", 0.045, 0.12);
  }
}
