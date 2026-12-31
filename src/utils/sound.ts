// Custom Web Audio synthesizer melodies & evolving cosmic ambient soundscapes.
// On by default (unlocked cleanly on first user gesture when autoplay is paused). Zero external audio files.

import {
  CASSETTE_PHRASE_MIDI,
  DISCOVERY_ARPEGGIO_MIDI,
  getChapterSoundscape,
  getStretchNoteFreq,
  midiToFreq,
  pickNextMelodyIndex,
  type ChapterSoundscape,
} from './audioScore';
import type { ChapterId } from './universeState';

interface AmbientGraph {
  masterGain: GainNode;
  dryGain: GainNode;
  wetGain: GainNode;
  delayL: DelayNode;
  delayR: DelayNode;
  feedbackL: GainNode;
  feedbackR: GainNode;
  padOscs: OscillatorNode[];
  padSubOsc: OscillatorNode;
  padGain: GainNode;
  padFilter: BiquadFilterNode;
  lfoOsc: OscillatorNode;
  lfoGain: GainNode;
  noiseSource: AudioBufferSourceNode;
  noiseGain: GainNode;
}

let audioCtx: AudioContext | null = null;
let graph: AmbientGraph | null = null;
let melodyTimer: number | null = null;
let cassetteTimer: number | null = null;
let activeChapter: ChapterId = 'arrival';
let currentScaleIndex = 2;
let soundActive = false;
let pendingEntryMotif = false;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
    audioCtx.addEventListener('statechange', () => {
      if (audioCtx?.state === 'running' && soundActive && pendingEntryMotif) {
        pendingEntryMotif = false;
        applySoundscapeForChapter(activeChapter, true);
        scheduleNextMelodyNote();
      }
    });
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function createSoftNoiseBuffer(ctx: AudioContext): AudioBuffer {
  const length = ctx.sampleRate * 3;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  // Gentle pink-ish noise so the cosmic wind bed feels velvety instead of hissy.
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  for (let i = 0; i < length; i += 1) {
    const white = Math.random() * 2 - 1;
    b0 = 0.997 * b0 + white * 0.029;
    b1 = 0.985 * b1 + white * 0.032;
    b2 = 0.95 * b2 + white * 0.048;
    data[i] = (b0 + b1 + b2 + white * 0.015) * 0.4;
  }
  return buffer;
}

function ensureAmbientGraph(ctx: AudioContext): AmbientGraph {
  if (graph) return graph;

  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
  masterGain.connect(ctx.destination);

  // Subtle stereo ping-pong shimmer space for dreamy depth
  const dryGain = ctx.createGain();
  dryGain.gain.value = 0.85;
  dryGain.connect(masterGain);

  const wetGain = ctx.createGain();
  wetGain.gain.value = 0.34;

  const delayFilter = ctx.createBiquadFilter();
  delayFilter.type = 'lowpass';
  delayFilter.frequency.value = 1850;
  delayFilter.connect(wetGain);
  wetGain.connect(masterGain);

  const delayL = ctx.createDelay(1.2);
  const delayR = ctx.createDelay(1.2);
  delayL.delayTime.value = 0.38;
  delayR.delayTime.value = 0.56;

  const feedbackL = ctx.createGain();
  const feedbackR = ctx.createGain();
  feedbackL.gain.value = 0.32;
  feedbackR.gain.value = 0.28;

  delayL.connect(feedbackL);
  feedbackL.connect(delayR);
  delayR.connect(feedbackR);
  feedbackR.connect(delayL);

  delayL.connect(delayFilter);
  delayR.connect(delayFilter);

  // Evolving cosmic pad bed
  const padFilter = ctx.createBiquadFilter();
  padFilter.type = 'lowpass';
  padFilter.Q.value = 1.4;
  padFilter.frequency.value = 340;

  const padGain = ctx.createGain();
  padGain.gain.value = 0.0001;

  padFilter.connect(padGain);
  padGain.connect(dryGain);
  padGain.connect(delayL);

  // Slow breathing LFO modulating the pad filter cutoff
  const lfoOsc = ctx.createOscillator();
  lfoOsc.type = 'sine';
  lfoOsc.frequency.value = 0.09; // ~11-second cosmic breath cycle
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 95;
  lfoOsc.connect(lfoGain);
  lfoGain.connect(padFilter.frequency);
  lfoOsc.start();

  const initial = getChapterSoundscape(activeChapter);
  const detunes = [-5, 0, 6];
  const padOscs = initial.padChord.map((freq, idx) => {
    const osc = ctx.createOscillator();
    osc.type = idx === 1 ? 'triangle' : 'sine';
    osc.frequency.value = freq;
    osc.detune.value = detunes[idx] ?? 0;
    const voiceGain = ctx.createGain();
    voiceGain.gain.value = idx === 1 ? 0.36 : 0.48;
    osc.connect(voiceGain);
    voiceGain.connect(padFilter);
    osc.start();
    return osc;
  });

  // Gentle deep sub octave underneath for midnight warmth
  const padSubOsc = ctx.createOscillator();
  padSubOsc.type = 'sine';
  padSubOsc.frequency.value = initial.padChord[0] * 0.5;
  const subGain = ctx.createGain();
  subGain.gain.value = 0.25;
  padSubOsc.connect(subGain);
  subGain.connect(padFilter);
  padSubOsc.start();

  // Velvety cosmic room noise bed
  const noiseSource = ctx.createBufferSource();
  noiseSource.buffer = createSoftNoiseBuffer(ctx);
  noiseSource.loop = true;
  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = 'lowpass';
  noiseFilter.frequency.value = 520;
  const noiseGain = ctx.createGain();
  noiseGain.gain.value = 0.011;
  noiseSource.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(masterGain);
  noiseSource.start();

  graph = {
    masterGain,
    dryGain,
    wetGain,
    delayL,
    delayR,
    feedbackL,
    feedbackR,
    padOscs,
    padSubOsc,
    padGain,
    padFilter,
    lfoOsc,
    lfoGain,
    noiseSource,
    noiseGain,
  };
  return graph;
}

function playSynthNote(
  freq: number,
  voice: ChapterSoundscape['voice'],
  volume = 0.055,
  duration = 1.6,
  whenOffset = 0,
): void {
  if (!soundActive) return;
  const ctx = getContext();
  if (!ctx) return;
  const g = ensureAmbientGraph(ctx);
  const start = ctx.currentTime + whenOffset;

  const osc = ctx.createOscillator();
  const overtone = ctx.createOscillator();
  const noteGain = ctx.createGain();
  const overtoneGain = ctx.createGain();

  if (voice === 'musicbox') {
    osc.type = 'sine';
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, start);
    overtoneGain.gain.value = 0.16;
  } else if (voice === 'felt') {
    osc.type = 'triangle';
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 0.5, start);
    overtoneGain.gain.value = 0.2;
  } else if (voice === 'pluck') {
    osc.type = 'triangle';
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 1.5, start);
    overtoneGain.gain.value = 0.09;
    duration = Math.min(duration, 0.72);
  } else {
    // crystalline bell
    osc.type = 'sine';
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 3, start);
    overtoneGain.gain.value = 0.08;
  }

  osc.frequency.setValueAtTime(freq, start);

  // Lowpass shaping so notes stay mellow and cozy on phone speakers
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(voice === 'felt' ? 920 : 2100, start);
  filter.frequency.exponentialRampToValueAtTime(voice === 'felt' ? 420 : 880, start + duration);

  const attack = voice === 'felt' ? 0.045 : 0.015;
  noteGain.gain.setValueAtTime(0.0001, start);
  noteGain.gain.exponentialRampToValueAtTime(volume, start + attack);
  noteGain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(filter);
  overtone.connect(overtoneGain);
  overtoneGain.connect(filter);
  filter.connect(noteGain);

  noteGain.connect(g.dryGain);
  noteGain.connect(g.delayL);

  osc.start(start);
  overtone.start(start);
  osc.stop(start + duration + 0.08);
  overtone.stop(start + duration + 0.08);
}

function clearMelodyTimer(): void {
  if (melodyTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(melodyTimer);
    melodyTimer = null;
  }
}

function scheduleNextMelodyNote(): void {
  clearMelodyTimer();
  if (!soundActive || typeof window === 'undefined') return;
  if (typeof document !== 'undefined' && document.hidden) {
    melodyTimer = window.setTimeout(scheduleNextMelodyNote, 1500);
    return;
  }

  const sc = getChapterSoundscape(activeChapter);
  const [minMs, maxMs] = sc.noteIntervalMs;
  const waitMs = minMs + Math.random() * (maxMs - minMs);

  melodyTimer = window.setTimeout(() => {
    if (!soundActive) return;
    if (Math.random() < sc.noteDensity) {
      currentScaleIndex = pickNextMelodyIndex(currentScaleIndex, sc.melodyScale.length);
      const midi = sc.melodyScale[currentScaleIndex];
      const freq = midiToFreq(midi);
      const octaveLift = Math.random() < 0.22 ? 2 : 1;
      const vol = sc.voice === 'pluck' ? 0.036 : sc.voice === 'felt' ? 0.04 : 0.032;
      const dur = sc.voice === 'pluck' ? 0.65 : sc.voice === 'felt' ? 2.4 : 2.0;
      playSynthNote(freq * octaveLift, sc.voice, vol, dur);

      // Occasional quiet harmony fifth/third glow
      if (Math.random() < 0.26) {
        const harmonyMidi = sc.melodyScale[(currentScaleIndex + 2) % sc.melodyScale.length];
        playSynthNote(midiToFreq(harmonyMidi), sc.voice, vol * 0.52, dur * 1.25, 0.24);
      }
    }
    scheduleNextMelodyNote();
  }, waitMs);
}

function applySoundscapeForChapter(chapter: ChapterId, playMotif: boolean): void {
  if (!soundActive) return;
  const ctx = getContext();
  if (!ctx) return;
  const g = ensureAmbientGraph(ctx);
  const sc = getChapterSoundscape(chapter);
  const now = ctx.currentTime;

  sc.padChord.forEach((freq, idx) => {
    if (g.padOscs[idx]) {
      g.padOscs[idx].frequency.setTargetAtTime(freq, now, 0.9);
    }
  });
  g.padSubOsc.frequency.setTargetAtTime(sc.padChord[0] * 0.5, now, 1.0);
  g.padFilter.frequency.setTargetAtTime(sc.filterCutoff, now, 0.8);
  g.lfoGain.gain.setTargetAtTime(sc.filterDepth, now, 0.8);
  g.padGain.gain.setTargetAtTime(sc.padGain, now, 0.85);

  if (playMotif) {
    sc.entryMotif.forEach((midi, i) => {
      playSynthNote(
        midiToFreq(midi),
        sc.voice,
        sc.voice === 'felt' ? 0.045 : 0.036,
        sc.voice === 'pluck' ? 0.8 : 1.9,
        0.08 + i * 0.22,
      );
    });
  }
}

/**
 * Sync the continuous cosmic ambient soundscape & melodic generator with app state.
 * Pass `fromGesture: true` from click/key handlers so AudioContext is only created
 * after a user gesture (avoiding browser autoplay console warnings).
 */
export function syncAmbientSoundscape(
  enabled: boolean,
  chapter: ChapterId,
  fromGesture = false,
): void {
  const chapterChanged = chapter !== activeChapter;
  const wasActive = soundActive;
  activeChapter = chapter;
  soundActive = enabled;

  if (!enabled) {
    pendingEntryMotif = false;
    clearMelodyTimer();
    stopCassetteMelody();
    if (graph && audioCtx) {
      const now = audioCtx.currentTime;
      graph.masterGain.gain.setTargetAtTime(0.0001, now, 0.22);
      graph.padGain.gain.setTargetAtTime(0.0001, now, 0.22);
    }
    return;
  }

  // Wait for first user gesture before creating the AudioContext
  if (!audioCtx && !fromGesture) {
    pendingEntryMotif = true;
    return;
  }

  const ctx = getContext();
  if (!ctx) return;
  const hadGraph = Boolean(graph);
  const g = ensureAmbientGraph(ctx);
  const now = ctx.currentTime;
  g.masterGain.gain.setTargetAtTime(0.92, now, 0.35);

  const shouldPlayMotif = !hadGraph || !wasActive || chapterChanged || pendingEntryMotif;
  if (ctx.state === 'suspended') {
    pendingEntryMotif = true;
    if (!hadGraph || !wasActive || chapterChanged) {
      applySoundscapeForChapter(chapter, false);
    }
    return;
  }

  if (shouldPlayMotif) {
    pendingEntryMotif = false;
    applySoundscapeForChapter(chapter, true);
    scheduleNextMelodyNote();
  }
}

export function stopCassetteMelody(): void {
  if (cassetteTimer !== null && typeof window !== 'undefined') {
    window.clearInterval(cassetteTimer);
    cassetteTimer = null;
  }
}

/**
 * Gentle nostalgic music-box loop when the Cassette relic is spun with sound enabled.
 */
export function setCassetteMelodyPlaying(enabled: boolean, spinning: boolean): void {
  stopCassetteMelody();
  if (!enabled || !spinning || typeof window === 'undefined') return;
  soundActive = true;
  let step = 0;
  const playStep = () => {
    if (!soundActive) {
      stopCassetteMelody();
      return;
    }
    const midi = CASSETTE_PHRASE_MIDI[step % CASSETTE_PHRASE_MIDI.length];
    playSynthNote(midiToFreq(midi), 'musicbox', 0.044, 1.55);
    step += 1;
  };
  playStep();
  cassetteTimer = window.setInterval(playStep, 720);
}

/** Tactile & melodic interaction effects */

export function playSoftChime(enabled: boolean, pitch = 520, duration = 0.28): void {
  if (!enabled) return;
  soundActive = true;
  playSynthNote(pitch, 'bell', 0.042, Math.max(0.45, duration * 3.2));
}

export function playLatchClick(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(240, now);
  osc.frequency.exponentialRampToValueAtTime(92, now + 0.085);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.068, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.11);
}

export function playSuitcaseRevealMelody(enabled: boolean): void {
  if (!enabled) return;
  soundActive = true;
  playLatchClick(true);
  const notes = [65, 69, 72, 76]; // warm Fmaj7 unlatch flourish
  notes.forEach((m, i) => {
    playSynthNote(midiToFreq(m), 'musicbox', 0.046, 1.6, 0.12 + i * 0.11);
  });
}

export function playDiscoveryArpeggio(enabled: boolean): void {
  if (!enabled) return;
  soundActive = true;
  DISCOVERY_ARPEGGIO_MIDI.forEach((m, i) => {
    playSynthNote(midiToFreq(m), 'bell', 0.042, 2.1, i * 0.1);
  });
}

export function playPop(enabled: boolean, freq = 360): void {
  if (!enabled) return;
  soundActive = true;
  playSynthNote(freq, 'pluck', 0.048, 0.42);
}

export function playStickerMelodyNote(enabled: boolean, index = 0): void {
  if (!enabled) return;
  soundActive = true;
  const scale = [67, 69, 71, 74, 76, 79]; // G major pentatonic
  const midi = scale[Math.abs(index) % scale.length];
  playSynthNote(midiToFreq(midi), 'pluck', 0.052, 0.52);
  playSynthNote(midiToFreq(midi + 7), 'musicbox', 0.026, 0.9, 0.07);
}

export function playStretchNote(enabled: boolean, level: number): void {
  if (!enabled) return;
  soundActive = true;
  playSynthNote(getStretchNoteFreq(level), 'pluck', 0.048, 0.56);
}

export function playBatcatFlutter(enabled: boolean): void {
  if (!enabled) return;
  soundActive = true;
  playSynthNote(midiToFreq(71), 'musicbox', 0.042, 0.55, 0);
  playSynthNote(midiToFreq(76), 'musicbox', 0.045, 0.72, 0.09);
  playSynthNote(midiToFreq(79), 'bell', 0.032, 1.1, 0.19);
}

export function playHoneyGlow(enabled: boolean): void {
  if (!enabled) return;
  soundActive = true;
  [62, 66, 69, 76].forEach((m, i) => {
    playSynthNote(midiToFreq(m), 'felt', 0.038, 2.2, i * 0.08);
  });
}

export function playQuietResolutionChord(enabled: boolean): void {
  if (!enabled) return;
  soundActive = true;
  [51, 58, 63, 67, 70].forEach((m, i) => {
    playSynthNote(midiToFreq(m), 'felt', 0.038, 3.0, i * 0.14);
  });
}

export function playSoftRumble(enabled: boolean): void {
  if (!enabled) return;
  soundActive = true;
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(115, now);
  osc.frequency.exponentialRampToValueAtTime(48, now + 0.34);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.085, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.42);
  // Playful volcanic ember sparkle notes
  [67, 71, 74, 79].forEach((m, i) => {
    playSynthNote(midiToFreq(m), 'pluck', 0.034, 0.65, 0.08 + i * 0.06);
  });
}

export function getActiveSoundscapeLabel(chapter: ChapterId): string {
  return getChapterSoundscape(chapter).label;
}
