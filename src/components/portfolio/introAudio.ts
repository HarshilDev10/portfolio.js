import keystrokesWav from "@/assets/keystrokes.wav";

/**
 * Web Audio engine using real extracted keystroke slices from the user's
 * keyboard recording (keystrokes.wav), plus a smooth curtain-slide sound.
 */

const SLICE_COUNT = 8;
const SLICE_DURATION = 0.075;

let sharedCtx: AudioContext | null = null;
let cachedSoftNoise: AudioBuffer | null = null;
let keystrokeBuffer: AudioBuffer | null = null;
let preloadPromise: Promise<void> | null = null;
let sliceCursor = 0;

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx || sharedCtx.state === "closed") {
    sharedCtx = new AudioCtx();
    cachedSoftNoise = null;
    keystrokeBuffer = null;
    preloadPromise = null;
  }
  return sharedCtx;
}

export function preloadKeystrokes(): Promise<void> {
  const ctx = getContext();
  if (!ctx) return Promise.resolve();
  if (keystrokeBuffer) return Promise.resolve();
  if (preloadPromise) return preloadPromise;

  preloadPromise = fetch(keystrokesWav)
    .then((res) => res.arrayBuffer())
    .then((arr) => ctx.decodeAudioData(arr))
    .then((decoded) => {
      keystrokeBuffer = decoded;
    })
    .catch(() => {
      preloadPromise = null;
    });

  return preloadPromise;
}

function getSoftNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (cachedSoftNoise && cachedSoftNoise.sampleRate === ctx.sampleRate) {
    return cachedSoftNoise;
  }
  const length = ctx.sampleRate;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.04 * white) / 1.04;
    data[i] = last * 2.4;
  }
  cachedSoftNoise = buffer;
  return buffer;
}

export async function unlockIntroAudio(): Promise<boolean> {
  const ctx = getContext();
  if (!ctx) return false;
  preloadKeystrokes();
  try {
    if (ctx.state === "suspended") {
      await ctx.resume();
    }
    return ctx.state === "running";
  } catch {
    return false;
  }
}

export function isIntroAudioRunning(): boolean {
  return !!sharedCtx && sharedCtx.state === "running";
}

/**
 * Plays one real isolated keystroke slice from keystrokes.wav in sync with each typed letter.
 */
export function playKeystrokeSound(isSpace = false, isAccent = false): void {
  const ctx = getContext();
  if (!ctx || ctx.state !== "running" || !keystrokeBuffer) return;

  const idx = sliceCursor % SLICE_COUNT;
  sliceCursor += 1 + (Math.random() > 0.65 ? 1 : 0);

  const offset = idx * SLICE_DURATION;
  if (offset + SLICE_DURATION > keystrokeBuffer.duration) return;

  const src = ctx.createBufferSource();
  src.buffer = keystrokeBuffer;

  // Spacebar sounds slightly deeper; letters have subtle natural rate variation
  const rate = isSpace
    ? 0.85 + Math.random() * 0.04
    : (isAccent ? 1.02 : 0.98) + (Math.random() - 0.5) * 0.06;
  src.playbackRate.setValueAtTime(rate, ctx.currentTime);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(isSpace ? 0.5 : 0.72, ctx.currentTime);

  src.connect(gain);
  gain.connect(ctx.destination);
  src.start(ctx.currentTime, offset, SLICE_DURATION);
}

/**
 * Plays a smooth, silky curtain slide & air-whoosh sound (~0.85s).
 */
export function playCurtainSound(durationSec = 0.85): void {
  const ctx = getContext();
  if (!ctx || ctx.state !== "running") return;

  const now = ctx.currentTime;
  const end = now + durationSec;

  const src = ctx.createBufferSource();
  src.buffer = getSoftNoiseBuffer(ctx);
  src.loop = true;

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.Q.setValueAtTime(0.85, now);
  filter.frequency.setValueAtTime(180, now);
  filter.frequency.exponentialRampToValueAtTime(720, now + durationSec * 0.4);
  filter.frequency.exponentialRampToValueAtTime(210, end);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.28, now + durationSec * 0.25);
  gain.gain.exponentialRampToValueAtTime(0.001, end);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  src.start(now);
  src.stop(end + 0.03);
}
