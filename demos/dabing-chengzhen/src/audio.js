// Synthesized sound effects and a tiny chiptune backing track. WebAudio only, no files.
// Nothing makes noise (or even creates an AudioContext) until unlock() is called from a user gesture;
// every call before that is a safe no-op.

const MUTE_KEY = "vcc-pie-muted";

function readMuted() {
  try { return localStorage.getItem(MUTE_KEY) === "1"; } catch { return false; }
}

let ctx = null;
let master = null; // master gain → compressor → limiter → destination
let sfxBus = null;
let musicBus = null;
let noiseBuf = null;
let muted = readMuted();
let musicWanted = false;
const lastPlayed = new Map();

function setupGraph() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  ctx = new AC();
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -18;
  comp.knee.value = 12;
  comp.ratio.value = 4;
  comp.attack.value = 0.004;
  comp.release.value = 0.2;
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -3;
  limiter.knee.value = 0;
  limiter.ratio.value = 20;
  limiter.attack.value = 0.001;
  limiter.release.value = 0.08;
  master = ctx.createGain();
  master.gain.value = muted ? 0 : 0.8;
  sfxBus = ctx.createGain();
  sfxBus.gain.value = 0.55;
  musicBus = ctx.createGain();
  musicBus.gain.value = 0.16;
  sfxBus.connect(master);
  musicBus.connect(master);
  master.connect(comp);
  comp.connect(limiter);
  limiter.connect(ctx.destination);
  // One second of white noise, reused for hats, hits and whooshes.
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const data = noiseBuf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return true;
}

const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

/** One enveloped oscillator note. */
function tone(freq, { at = 0, dur = 0.12, type = "square", vol = 0.3, slide = 0, attack = 0.005, bus = sfxBus, detune = 0 } = {}) {
  const t = ctx.currentTime + at;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, slide), t + dur);
  if (detune) osc.detune.value = detune;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g);
  g.connect(bus);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

/** A burst of filtered noise. */
function noise({ at = 0, dur = 0.1, vol = 0.3, freq = 3000, q = 0.8, type = "bandpass", sweep = 0, bus = sfxBus, when = null } = {}) {
  const t = when ?? ctx.currentTime + at;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;
  const f = ctx.createBiquadFilter();
  f.type = type;
  f.frequency.setValueAtTime(freq, t);
  if (sweep) f.frequency.exponentialRampToValueAtTime(sweep, t + dur);
  f.Q.value = q;
  const g = ctx.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f);
  f.connect(g);
  g.connect(bus);
  src.start(t, Math.random() * 0.5);
  src.stop(t + dur + 0.02);
}

const arp = (notes, step, opts) => notes.forEach((n, i) => tone(midi(n), { ...opts, at: (opts?.at || 0) + i * step }));

const SFX = {
  click() { tone(1400, { dur: 0.05, type: "triangle", vol: 0.25 }); },
  start() { arp([60, 64, 67, 72], 0.06, { dur: 0.16, type: "square", vol: 0.16 }); },
  countdown() { tone(midi(69), { dur: 0.16, type: "square", vol: 0.18 }); },
  go() {
    arp([72, 76, 79], 0.05, { dur: 0.14, type: "square", vol: 0.15 });
    tone(midi(84), { at: 0.15, dur: 0.35, type: "square", vol: 0.16 });
  },
  coin() {
    tone(midi(83), { dur: 0.06, type: "square", vol: 0.12 });
    tone(midi(88), { at: 0.055, dur: 0.18, type: "square", vol: 0.12 });
  },
  gold() {
    arp([84, 88, 91, 96], 0.04, { dur: 0.14, type: "triangle", vol: 0.22 });
    tone(midi(96), { at: 0.16, dur: 0.3, type: "sine", vol: 0.12 });
  },
  doll({ level = 0 } = {}) {
    const base = 67 + Math.min(4, Math.max(0, level)) * 3;
    tone(midi(base - 12), { dur: 0.08, type: "triangle", vol: 0.25 }); // wooden "pop"
    noise({ dur: 0.05, vol: 0.12, freq: 1800, q: 3 });
    arp([base, base + 4, base + 7, base + 12], 0.045, { at: 0.04, dur: 0.12, type: "square", vol: 0.1 });
  },
  hit() {
    tone(220, { dur: 0.28, type: "sawtooth", vol: 0.2, slide: 70 });
    noise({ dur: 0.18, vol: 0.22, freq: 900, q: 0.7, type: "lowpass" });
  },
  smash() {
    noise({ dur: 0.16, vol: 0.3, freq: 2500, sweep: 400, q: 1 });
    tone(160, { dur: 0.14, type: "square", vol: 0.16, slide: 60 });
    tone(midi(79), { at: 0.06, dur: 0.1, type: "square", vol: 0.1 });
  },
  skill() {
    noise({ dur: 0.35, vol: 0.14, freq: 400, sweep: 5000, q: 1.5 });
    tone(midi(60), { dur: 0.36, type: "sawtooth", vol: 0.1, slide: midi(84) });
    arp([72, 79, 84], 0.07, { at: 0.12, dur: 0.18, type: "square", vol: 0.1 });
  },
  shield() {
    tone(midi(76), { dur: 0.3, type: "sine", vol: 0.25, detune: 6 });
    tone(midi(83), { at: 0.03, dur: 0.3, type: "sine", vol: 0.18, detune: -6 });
    noise({ dur: 0.12, vol: 0.08, freq: 6000, q: 2 });
  },
  combo({ level = 1 } = {}) {
    const n = 72 + Math.min(12, Math.max(0, Math.round(level))) * 2;
    tone(midi(n), { dur: 0.08, type: "square", vol: 0.12 });
    tone(midi(n + 7), { at: 0.06, dur: 0.14, type: "square", vol: 0.12 });
  },
  buff() { arp([67, 71, 74, 79], 0.05, { dur: 0.18, type: "triangle", vol: 0.2 }); },
  tick() { tone(1800, { dur: 0.03, type: "square", vol: 0.07 }); },
  goal() {
    const seq = [[72, 0], [76, 0.1], [79, 0.2], [84, 0.3], [79, 0.45], [84, 0.55]];
    seq.forEach(([n, at]) => tone(midi(n), { at, dur: 0.22, type: "square", vol: 0.14 }));
    [72, 76, 79, 84].forEach((n) => tone(midi(n), { at: 0.68, dur: 0.9, type: "triangle", vol: 0.12 }));
    noise({ at: 0.68, dur: 0.6, vol: 0.08, freq: 8000, q: 0.5, type: "highpass" });
  },
  win() {
    const seq = [67, 72, 76, 79, 76, 79, 84];
    seq.forEach((n, i) => tone(midi(n), { at: i * 0.11, dur: 0.2, type: "square", vol: 0.13 }));
    [60, 64, 67, 72].forEach((n) => tone(midi(n), { at: 0.8, dur: 1.1, type: "triangle", vol: 0.12 }));
  },
  lose() {
    // A gentle "aww" — descending but warm, ends on a hopeful major chord.
    [72, 69, 67, 64].forEach((n, i) => tone(midi(n), { at: i * 0.14, dur: 0.22, type: "triangle", vol: 0.18 }));
    [60, 64, 67].forEach((n) => tone(midi(n), { at: 0.6, dur: 0.7, type: "sine", vol: 0.12 }));
  },
};

// ---------- music: bass + arpeggio + soft hat, 118 bpm, pentatonic I–vi–IV–V ----------
const BPM = 118;
const STEP = 60 / BPM / 4; // 16th notes
// Chords as [bass root, arpeggio notes] (arps stay on C major pentatonic: C D E G A).
const PROG = [
  [36, [60, 64, 67, 72, 67, 64, 69, 67]], // C
  [45, [57, 60, 64, 69, 64, 60, 67, 64]], // Am
  [41, [57, 60, 65, 69, 65, 60, 67, 64]], // F (with pentatonic passing tones)
  [43, [55, 62, 67, 71, 67, 62, 69, 67]], // G
];
const MELODY = [ // sparse lead over 4 bars of 16 steps: [step, midi]
  [0, 76], [3, 79], [6, 81], [10, 79], [14, 76],
  [16, 72], [20, 76], [24, 74], [28, 72],
  [32, 69], [35, 72], [38, 74], [42, 76],
  [48, 74], [51, 76], [54, 79], [58, 74], [62, 72],
];
let musicTimer = 0;
let nextTime = 0;
let stepIdx = 0;

function scheduleStep(i, t) {
  const bar = Math.floor(i / 16) % PROG.length;
  const s = i % 16;
  const [root, arpNotes] = PROG[bar];
  const at = t - ctx.currentTime;
  if (s % 2 === 0) {
    const n = s % 8 === 6 ? root + 12 : root;
    tone(midi(n), { at, dur: STEP * 1.6, type: "triangle", vol: 0.55, bus: musicBus });
  }
  tone(midi(arpNotes[s % 8] + 12), { at, dur: STEP * 0.9, type: "square", vol: 0.12, bus: musicBus });
  if (s % 4 === 2) noise({ when: t, dur: 0.04, vol: 0.18, freq: 9000, q: 0.6, type: "highpass", bus: musicBus });
  else if (s % 2 === 1) noise({ when: t, dur: 0.02, vol: 0.06, freq: 10000, q: 0.6, type: "highpass", bus: musicBus });
  if (s === 4 || s === 12) noise({ when: t, dur: 0.09, vol: 0.2, freq: 1600, q: 0.7, bus: musicBus }); // soft snare
  const loopStep = i % 64;
  for (const [ms, n] of MELODY) {
    if (ms === loopStep) tone(midi(n), { at, dur: STEP * 2.4, type: "triangle", vol: 0.3, bus: musicBus });
  }
}

function musicTick() {
  if (!ctx) return;
  // After tab throttling, don't burst-play every missed note.
  if (nextTime < ctx.currentTime - 0.05) nextTime = ctx.currentTime + 0.05;
  while (nextTime < ctx.currentTime + 0.15) {
    scheduleStep(stepIdx, nextTime);
    stepIdx++;
    nextTime += STEP;
  }
}

function startMusic() {
  if (!ctx || musicTimer) return;
  stepIdx = 0;
  nextTime = ctx.currentTime + 0.08;
  musicBus.gain.cancelScheduledValues(ctx.currentTime);
  musicBus.gain.setValueAtTime(0.16, ctx.currentTime);
  musicTick();
  musicTimer = setInterval(musicTick, 25);
}

function stopMusic() {
  if (!musicTimer) return;
  clearInterval(musicTimer);
  musicTimer = 0;
  if (ctx) {
    // Quick fade so already-scheduled notes don't cut off with a click.
    const t = ctx.currentTime;
    musicBus.gain.cancelScheduledValues(t);
    musicBus.gain.setValueAtTime(musicBus.gain.value, t);
    musicBus.gain.linearRampToValueAtTime(0.0001, t + 0.2);
  }
}

export const audio = {
  unlock() {
    try {
      if (!ctx && !setupGraph()) return;
      if (ctx.state === "suspended") ctx.resume();
      if (musicWanted) startMusic();
    } catch { /* audio is optional */ }
  },
  sfx(name, opts) {
    if (!ctx || muted || ctx.state !== "running") return;
    const fn = SFX[name];
    if (!fn) return;
    const now = performance.now();
    const key = opts && opts.level != null ? `${name}:${opts.level}` : name;
    if (now - (lastPlayed.get(key) || 0) < 40) return;
    lastPlayed.set(key, now);
    try { fn(opts || {}); } catch { /* ignore */ }
  },
  music(on) {
    musicWanted = !!on;
    if (!ctx) return;
    if (on) startMusic(); else stopMusic();
  },
  setMuted(value) {
    muted = !!value;
    try { localStorage.setItem(MUTE_KEY, muted ? "1" : "0"); } catch { /* ignore */ }
    if (ctx && master) {
      const t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.setTargetAtTime(muted ? 0 : 0.8, t, 0.03);
    }
  },
  get muted() { return muted; },
};
