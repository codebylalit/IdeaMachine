type ThemeSoundMode = "light" | "dark";

interface SoothingTone {
  delay: number;
  frequency: number;
  attack: number;
  duration: number;
  gain: number;
}

interface SoothingThemeProfile {
  tapStartHz: number;
  tapEndHz: number;
  breezeStartHz: number;
  breezeEndHz: number;
  breezeDuration: number;
  breezeGain: number;
  notes: readonly SoothingTone[];
}

const SOOTHING_PROFILES: Record<ThemeSoundMode, SoothingThemeProfile> = {
  light: {
    // Soft cushion tap -> warm morning paper breeze -> gentle felt A-maj6 bloom (A3-F#4)
    tapStartHz: 145,
    tapEndHz: 92,
    breezeStartHz: 340,
    breezeEndHz: 860,
    breezeDuration: 0.46,
    breezeGain: 0.035,
    notes: [
      {
        delay: 0.015,
        frequency: 220.0, // A3
        attack: 0.028,
        duration: 0.62,
        gain: 0.055,
      },
      {
        delay: 0.095,
        frequency: 277.18, // C#4
        attack: 0.032,
        duration: 0.68,
        gain: 0.05,
      },
      {
        delay: 0.165,
        frequency: 329.63, // E4
        attack: 0.035,
        duration: 0.72,
        gain: 0.042,
      },
      {
        delay: 0.22,
        frequency: 369.99, // F#4 gentle warm sunlit overtone
        attack: 0.045,
        duration: 0.75,
        gain: 0.028,
      },
    ],
  },
  dark: {
    // Muted felt tap -> calm dusk ink wash -> deep warm descending chord (D4-A3)
    tapStartHz: 125,
    tapEndHz: 76,
    breezeStartHz: 760,
    breezeEndHz: 260,
    breezeDuration: 0.5,
    breezeGain: 0.038,
    notes: [
      {
        delay: 0.015,
        frequency: 329.63, // E4 soft evening breath
        attack: 0.03,
        duration: 0.6,
        gain: 0.045,
      },
      {
        delay: 0.095,
        frequency: 293.66, // D4
        attack: 0.035,
        duration: 0.68,
        gain: 0.052,
      },
      {
        delay: 0.175,
        frequency: 220.0, // A3 warm grounding resolution
        attack: 0.04,
        duration: 0.78,
        gain: 0.058,
      },
      {
        delay: 0.175,
        frequency: 146.83, // D3 soft velvet sub warmth
        attack: 0.05,
        duration: 0.82,
        gain: 0.04,
      },
    ],
  },
};

type WindowWithAudio = Window & {
  webkitAudioContext?: typeof AudioContext;
};

let sharedContext: AudioContext | null = null;
let sharedNoiseBuffer: AudioBuffer | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;

  const AudioCtx =
    window.AudioContext || (window as WindowWithAudio).webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedContext || sharedContext.state === "closed") {
    sharedContext = new AudioCtx();
    sharedNoiseBuffer = null;
  }

  if (sharedContext.state === "suspended") {
    void sharedContext.resume().catch(() => {});
  }

  return sharedContext;
}

/**
 * Generates and caches a smoothed Brownian/pink noise buffer so the brush
 * wash sounds airy and papery with zero high-frequency harshness.
 */
function getVelvetNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (sharedNoiseBuffer && sharedNoiseBuffer.sampleRate === ctx.sampleRate) {
    return sharedNoiseBuffer;
  }

  const length = Math.floor(ctx.sampleRate * 0.65);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const channel = buffer.getChannelData(0);

  let last = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.04 * white) / 1.04;
    channel[i] = last * 2.2;
  }

  sharedNoiseBuffer = buffer;
  return buffer;
}

function scheduleFeltTap(
  ctx: AudioContext,
  destination: AudioNode,
  now: number,
  startHz: number,
  endHz: number
): void {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(startHz, now);
  osc.frequency.exponentialRampToValueAtTime(endHz, now + 0.024);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.045, now + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);

  osc.connect(gain);
  gain.connect(destination);
  osc.start(now);
  osc.stop(now + 0.04);
}

function scheduleSoftBreeze(
  ctx: AudioContext,
  destination: AudioNode,
  now: number,
  profile: SoothingThemeProfile
): void {
  const start = now + 0.01;
  const end = start + profile.breezeDuration;

  const source = ctx.createBufferSource();
  source.buffer = getVelvetNoiseBuffer(ctx);

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.Q.setValueAtTime(0.9, start);
  filter.frequency.setValueAtTime(profile.breezeStartHz, start);
  filter.frequency.exponentialRampToValueAtTime(profile.breezeEndHz, end);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(profile.breezeGain, start + 0.1);
  gain.gain.exponentialRampToValueAtTime(0.0001, end);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(destination);
  source.start(start);
  source.stop(end + 0.03);
}

function scheduleSoothingTone(
  ctx: AudioContext,
  destination: AudioNode,
  now: number,
  note: SoothingTone
): void {
  const start = now + note.delay;
  const peakTime = start + note.attack;
  const end = start + note.duration;

  const osc = ctx.createOscillator();
  osc.type = "sine";
  osc.frequency.setValueAtTime(note.frequency, start);

  // Subtle warm low-pass softening
  const warmFilter = ctx.createBiquadFilter();
  warmFilter.type = "lowpass";
  warmFilter.frequency.setValueAtTime(920, start);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(note.gain, peakTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, end);

  osc.connect(warmFilter);
  warmFilter.connect(gain);
  gain.connect(destination);
  osc.start(start);
  osc.stop(end + 0.03);
}

/**
 * Plays a soothing, low-fatigue felt chord bloom and soft paper breeze
 * synchronized with Idea Machine's chalk-wipe theme transition.
 */
export function playThemeSwitchSound(targetMode: ThemeSoundMode): boolean {
  try {
    const ctx = getAudioContext();
    if (!ctx) return false;

    const now = ctx.currentTime;
    const profile = SOOTHING_PROFILES[targetMode];

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.88, now);

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-18, now);
    compressor.knee.setValueAtTime(14, now);
    compressor.ratio.setValueAtTime(3.5, now);
    compressor.attack.setValueAtTime(0.006, now);
    compressor.release.setValueAtTime(0.2, now);

    master.connect(compressor);
    compressor.connect(ctx.destination);

    scheduleFeltTap(ctx, master, now, profile.tapStartHz, profile.tapEndHz);
    scheduleSoftBreeze(ctx, master, now, profile);

    for (const note of profile.notes) {
      scheduleSoothingTone(ctx, master, now, note);
    }

    return true;
  } catch {
    return false;
  }
}
