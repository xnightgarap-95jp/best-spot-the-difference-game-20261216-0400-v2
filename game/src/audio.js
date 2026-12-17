// Procedural WebAudio sounds: no audio files, everything is synthesised.
// The context is created lazily on the first user gesture, as browsers require.

let context = null;

function ensureContext() {
  if (context === null) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    context = new AudioCtor();
  }
  if (context.state === 'suspended') context.resume();
  return context;
}

function tone(frequency, startOffset, duration, type, volume) {
  const ctx = ensureContext();
  if (!ctx) return;
  const start = ctx.currentTime + startOffset;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.02);
}

/** Bright two-note chime; pitch rises with the current streak. */
export function playFound(streak) {
  const base = 660 + Math.min(streak, 8) * 40;
  tone(base, 0, 0.16, 'sine', 0.16);
  tone(base * 1.5, 0.07, 0.22, 'sine', 0.14);
}

/** Low dull thud for a wrong click. */
export function playWrong() {
  tone(140, 0, 0.2, 'triangle', 0.18);
  tone(98, 0.02, 0.24, 'sine', 0.14);
}

/** Soft tick when a hint ring appears. */
export function playHint() {
  tone(1180, 0, 0.12, 'sine', 0.08);
  tone(1560, 0.09, 0.14, 'sine', 0.06);
}

/** Little rising arpeggio for finishing a scene. */
export function playWin() {
  [523, 659, 784, 1046].forEach((note, index) => {
    tone(note, index * 0.11, 0.34, 'sine', 0.15);
  });
}

/** Descending notes when the clock runs out. */
export function playTimeUp() {
  [392, 330, 262].forEach((note, index) => {
    tone(note, index * 0.16, 0.3, 'triangle', 0.14);
  });
}
