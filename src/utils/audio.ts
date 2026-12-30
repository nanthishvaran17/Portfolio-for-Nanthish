// Client-side sound synthesizer using Web Audio API

let isAudioEnabled = false;

if (typeof window !== "undefined") {
  try {
    const savedSetting = localStorage.getItem("cyber-sound-enabled");
    isAudioEnabled = savedSetting === "true";
  } catch {}
}

export function getAudioEnabled(): boolean {
  return isAudioEnabled;
}

export function setAudioEnabled(enabled: boolean): void {
  isAudioEnabled = enabled;
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem("cyber-sound-enabled", String(enabled));
    } catch {}
  }
}

let context: AudioContext | null = null;
function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
  try {
    if (!AudioCtx) return null;
    if (!context || context.state === "closed") context = new AudioCtx();
    if (context?.state === "suspended") void context.resume().catch(() => {});
    return context;
  } catch {
    return null;
  }
}

export function playKeyPress() {
  if (!isAudioEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.connect(gain);
  gain.connect(ctx.destination);

  // Short high-pitched tick/click
  osc.type = "sine";
  osc.frequency.setValueAtTime(1200 + Math.random() * 400, ctx.currentTime);

  gain.gain.setValueAtTime(0.015, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.05);

  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.05);
}

export function playEnterPress() {
  if (!isAudioEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.type = "triangle";
  osc.frequency.setValueAtTime(800, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.1);

  gain.gain.setValueAtTime(0.03, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.1);

  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.15);
}

export function playSwoosh() {
  if (!isAudioEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.type = "sine";
  osc.frequency.setValueAtTime(200, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(1000, ctx.currentTime + 0.35);

  gain.gain.setValueAtTime(0.03, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);

  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.4);
}

export function playSuccess() {
  if (!isAudioEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Note 1
  const osc1 = ctx.createOscillator();
  const gain1 = ctx.createGain();
  osc1.connect(gain1);
  gain1.connect(ctx.destination);
  osc1.type = "sine";
  osc1.frequency.setValueAtTime(587.33, now); // D5
  gain1.gain.setValueAtTime(0.03, now);
  gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
  osc1.start(now);
  osc1.stop(now + 0.16);

  // Note 2
  const osc2 = ctx.createOscillator();
  const gain2 = ctx.createGain();
  osc2.connect(gain2);
  gain2.connect(ctx.destination);
  osc2.type = "sine";
  osc2.frequency.setValueAtTime(880, now + 0.1); // A5
  gain2.gain.setValueAtTime(0.03, now + 0.1);
  gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
  osc2.start(now + 0.1);
  osc2.stop(now + 0.31);
}

export function playAlert() {
  if (!isAudioEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(220, now);
  osc.frequency.linearRampToValueAtTime(440, now + 0.1);
  osc.frequency.linearRampToValueAtTime(220, now + 0.2);
  osc.frequency.linearRampToValueAtTime(440, now + 0.3);

  gain.gain.setValueAtTime(0.04, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);

  osc.start(now);
  osc.stop(now + 0.41);
}
