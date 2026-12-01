type ThemeSoundMode = "light" | "dark";

interface BouncyNote {
  delay: number;
  frequency: number;
  duration: number;
  gain: number;
  type: OscillatorType;
  pitchScoop?: number;
  sparkleGain?: number;
}

interface PlayfulThemeProfile {
  popStartHz: number;
  popMidHz: number;
  popEndHz: number;
  sweepStartHz: number;
  sweepEndHz: number;
  sweepDuration: number;
  sweepGain: number;
  notes: readonly BouncyNote[];
}

const PLAYFUL_THEME_PROFILES: Record<ThemeSoundMode, PlayfulThemeProfile> = {
  light: {
    // Cheerful sticker pop -> brisk chalkboard wipe up -> sunny pentatonic bounce
    popStartHz: 260,
    popMidHz: 680,
    popEndHz: 520,
    sweepStartHz: 380,
    sweepEndHz: 2900,
    sweepDuration: 0.42,
    sweepGain: 0.08,
    notes: [
      {
        delay: 0.035,
        frequency: 523.25, // C5
        duration: 0.16,
        gain: 0.075,
        type: "triangle",
        pitchScoop: 0.92,
      },
      {
        delay: 0.09,
        frequency: 659.25, // E5
        duration: 0.18,
        gain: 0.08,
        type: "triangle",
        pitchScoop: 0.94,
      },
      {
        delay: 0.145,
        frequency: 783.99, // G5
        duration: 0.24,
        gain: 0.085,
        type: "sine",
        pitchScoop: 0.95,
        sparkleGain: 0.022,
      },
      {
        delay: 0.21,
        frequency: 1046.5, // C6 playful twinkle
        duration: 0.34,
        gain: 0.05,
        type: "sine",
        sparkleGain: 0.015,
      },
    ],
  },
  dark: {
    // Bouncy cap-pop -> silky chalk/ink wash down -> groovy cozy twilight bounce
    popStartHz: 480,
    popMidHz: 220,
    popEndHz: 330,
    sweepStartHz: 2400,
    sweepEndHz: 280,
    sweepDuration: 0.45,
    sweepGain: 0.09,
    notes: [
      {
        delay: 0.035,
        frequency: 783.99, // G5
        duration: 0.16,
        gain: 0.068,
        type: "triangle",
        pitchScoop: 1.05,
      },
      {
        delay: 0.095,
        frequency: 659.25, // E5
        duration: 0.19,
        gain: 0.075,
        type: "triangle",
        pitchScoop: 1.04,
      },
      {
        delay: 0.155,
        frequency: 523.25, // C5
        duration: 0.3,
        gain: 0.085,
        type: "sine",
        pitchScoop: 1.03,
        sparkleGain: 0.016,
      },
      {
        delay: 0.155,
        frequency: 196.0, // G3 warm marimba bass pluck
        duration: 0.34,
        gain: 0.075,
        type: "sine",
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
 * Generates and caches a textured pink-noise buffer so chalk-wipe and
 * paper-brush gestures work offline with zero network assets.
 */
function getChalkNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (sharedNoiseBuffer && sharedNoiseBuffer.sampleRate === ctx.sampleRate) {
    return sharedNoiseBuffer;
  }

  const length = Math.floor(ctx.sampleRate * 0.55);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const channel = buffer.getChannelData(0);

  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99765 * b0 + white * 0.099046;
    b1 = 0.963 * b1 + white * 0.2965164;
    b2 = 0.57 * b2 + white * 1.0526913;
    channel[i] = (b0 + b1 + b2 + white * 0.1848) * 0.14;
  }

  sharedNoiseBuffer = buffer;
  return buffer;
}

function schedulePlayfulPop(
  ctx: AudioContext,
  destination: AudioNode,
  now: number,
  profile: PlayfulThemeProfile
): void {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(profile.popStartHz, now);
  osc.frequency.exponentialRampToValueAtTime(profile.popMidHz, now + 0.022);
  osc.frequency.exponentialRampToValueAtTime(profile.popEndHz, now + 0.044);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.115, now + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.048);

  osc.connect(gain);
  gain.connect(destination);
  osc.start(now);
  osc.stop(now + 0.055);
}

function scheduleChalkWipe(
  ctx: AudioContext,
  destination: AudioNode,
  now: number,
  profile: PlayfulThemeProfile
): void {
  const start = now + 0.015;
  const end = start + profile.sweepDuration;

  const source = ctx.createBufferSource();
  source.buffer = getChalkNoiseBuffer(ctx);

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.Q.setValueAtTime(1.5, start);
  filter.frequency.setValueAtTime(profile.sweepStartHz, start);
  filter.frequency.exponentialRampToValueAtTime(profile.sweepEndHz, end);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(profile.sweepGain, start + 0.075);
  gain.gain.exponentialRampToValueAtTime(0.0001, end);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(destination);
  source.start(start);
  source.stop(end + 0.02);
}

function scheduleBouncyNote(
  ctx: AudioContext,
  destination: AudioNode,
  now: number,
  note: BouncyNote
): void {
  const start = now + note.delay;
  const stop = start + note.duration + 0.02;

  const osc = ctx.createOscillator();
  osc.type = note.type;

  const startFreq = note.frequency * (note.pitchScoop ?? 1);
  osc.frequency.setValueAtTime(startFreq, start);
  if (note.pitchScoop && note.pitchScoop !== 1) {
    osc.frequency.exponentialRampToValueAtTime(note.frequency, start + 0.022);
  }

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(3200, start);
  filter.frequency.exponentialRampToValueAtTime(1350, stop);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(note.gain, start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + note.duration);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(destination);
  osc.start(start);
  osc.stop(stop);

  if (note.sparkleGain) {
    const sparkle = ctx.createOscillator();
    sparkle.type = "sine";
    sparkle.frequency.setValueAtTime(note.frequency * 2, start);

    const sparkleGain = ctx.createGain();
    sparkleGain.gain.setValueAtTime(0.0001, start);
    sparkleGain.gain.linearRampToValueAtTime(note.sparkleGain, start + 0.008);
    sparkleGain.gain.exponentialRampToValueAtTime(
      0.0001,
      start + note.duration * 0.65
    );

    sparkle.connect(sparkleGain);
    sparkleGain.connect(destination);
    sparkle.start(start);
    sparkle.stop(stop);
  }
}

/**
 * Plays a playful tactile pop + radial chalk-wipe swoosh + bouncy studio
 * chime matched to Idea Machine's light/dark theme transition.
 */
export function playThemeSwitchSound(targetMode: ThemeSoundMode): boolean {
  try {
    const ctx = getAudioContext();
    if (!ctx) return false;

    const now = ctx.currentTime;
    const profile = PLAYFUL_THEME_PROFILES[targetMode];

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.92, now);

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-16, now);
    compressor.knee.setValueAtTime(12, now);
    compressor.ratio.setValueAtTime(4, now);
    compressor.attack.setValueAtTime(0.003, now);
    compressor.release.setValueAtTime(0.15, now);

    master.connect(compressor);
    compressor.connect(ctx.destination);

    schedulePlayfulPop(ctx, master, now, profile);
    scheduleChalkWipe(ctx, master, now, profile);

    for (const note of profile.notes) {
      scheduleBouncyNote(ctx, master, now, note);
    }

    return true;
  } catch {
    return false;
  }
}
