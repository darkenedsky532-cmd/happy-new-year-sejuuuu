import type { ChapterId } from './universeState';

export interface ChapterSoundscape {
  id: ChapterId;
  label: string;
  /** Pad drone fundamental frequencies (Hz) */
  padChord: number[];
  /** Lowpass filter resting cutoff (Hz) */
  filterCutoff: number;
  /** Filter breathing LFO depth (Hz) */
  filterDepth: number;
  /** Relative pad gain (kept delicate so melodies & interactions breathe) */
  padGain: number;
  /** Melodic note pool (MIDI note numbers) */
  melodyScale: number[];
  /** Signature ordered motif played gently on entering the chapter (MIDI) */
  entryMotif: number[];
  /** Minimum / maximum gap between generative melody notes (ms) */
  noteIntervalMs: [number, number];
  /** Probability a beat triggers a soft harmonic note (0..1) */
  noteDensity: number;
  /** Voice character for generative melody notes */
  voice: 'musicbox' | 'felt' | 'pluck' | 'bell';
}

export function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

/**
 * Hand-crafted harmonic worlds for every chapter in Sejuu's 2027 universe.
 * Designed to stay warm, intimate, and free of harsh dissonance.
 */
export const CHAPTER_SOUNDSCAPES: Record<ChapterId, ChapterSoundscape> = {
  arrival: {
    id: 'arrival',
    label: 'Midnight Mist',
    padChord: [midiToFreq(50), midiToFreq(57), midiToFreq(61)], // D3, A3, C#4
    filterCutoff: 300,
    filterDepth: 95,
    padGain: 0.042,
    melodyScale: [62, 66, 69, 73, 76, 78], // Dmaj9 shimmer
    entryMotif: [62, 69, 73],
    noteIntervalMs: [2100, 3400],
    noteDensity: 0.72,
    voice: 'bell',
  },
  hub: {
    id: 'hub',
    label: 'Starlight Drift',
    padChord: [midiToFreq(48), midiToFreq(55), midiToFreq(59)], // C3, G3, B3
    filterCutoff: 380,
    filterDepth: 110,
    padGain: 0.04,
    melodyScale: [60, 64, 67, 71, 74, 76], // Cmaj9
    entryMotif: [67, 71, 74],
    noteIntervalMs: [1700, 2900],
    noteDensity: 0.76,
    voice: 'musicbox',
  },
  suitcase: {
    id: 'suitcase',
    label: 'Delulu Mystery',
    padChord: [midiToFreq(53), midiToFreq(60), midiToFreq(64)], // F3, C4, E4
    filterCutoff: 410,
    filterDepth: 120,
    padGain: 0.038,
    melodyScale: [65, 69, 72, 74, 76, 79], // Fmaj9 curious
    entryMotif: [65, 69, 72, 76],
    noteIntervalMs: [1300, 2400],
    noteDensity: 0.82,
    voice: 'musicbox',
  },
  stickers: {
    id: 'stickers',
    label: 'Playful Bounce',
    padChord: [midiToFreq(55), midiToFreq(62), midiToFreq(64)], // G3, D4, E4
    filterCutoff: 500,
    filterDepth: 140,
    padGain: 0.034,
    melodyScale: [67, 69, 71, 74, 76, 79, 81], // G major pentatonic
    entryMotif: [67, 71, 74, 79],
    noteIntervalMs: [850, 1550],
    noteDensity: 0.86,
    voice: 'pluck',
  },
  galaxy: {
    id: 'galaxy',
    label: 'Cosmic Orbit',
    padChord: [midiToFreq(45), midiToFreq(52), midiToFreq(55)], // A2, E3, G3
    filterCutoff: 360,
    filterDepth: 150,
    padGain: 0.045,
    melodyScale: [64, 67, 69, 71, 74, 76, 79], // Am11 / Dorian stars
    entryMotif: [64, 69, 74, 76],
    noteIntervalMs: [1350, 2500],
    noteDensity: 0.75,
    voice: 'bell',
  },
  'last-message': {
    id: 'last-message',
    label: 'Quiet Hours',
    padChord: [midiToFreq(48), midiToFreq(52), midiToFreq(59)], // C3, E3, B3
    filterCutoff: 270,
    filterDepth: 65,
    padGain: 0.036,
    melodyScale: [60, 62, 64, 67, 71, 72], // intimate Cmaj7
    entryMotif: [71, 67, 64],
    noteIntervalMs: [2400, 4000],
    noteDensity: 0.62,
    voice: 'felt',
  },
  gyaan: {
    id: 'gyaan',
    label: 'Just Listen',
    padChord: [midiToFreq(51), midiToFreq(58), midiToFreq(62)], // Eb3, Bb3, D4
    filterCutoff: 290,
    filterDepth: 70,
    padGain: 0.038,
    melodyScale: [63, 65, 67, 70, 74, 75], // warm Ebmaj9
    entryMotif: [63, 67, 70],
    noteIntervalMs: [2200, 3800],
    noteDensity: 0.65,
    voice: 'felt',
  },
  future: {
    id: 'future',
    label: '2027 Horizon',
    padChord: [midiToFreq(50), midiToFreq(57), midiToFreq(62)], // D3, A3, D4
    filterCutoff: 440,
    filterDepth: 120,
    padGain: 0.044,
    melodyScale: [62, 64, 66, 69, 73, 74, 78], // open hopeful Dmaj9
    entryMotif: [62, 66, 69, 74],
    noteIntervalMs: [1500, 2600],
    noteDensity: 0.8,
    voice: 'bell',
  },
  secret: {
    id: 'secret',
    label: 'Hidden Constellation',
    padChord: [midiToFreq(52), midiToFreq(59), midiToFreq(63)], // E3, B3, D#4
    filterCutoff: 460,
    filterDepth: 135,
    padGain: 0.045,
    melodyScale: [64, 68, 71, 75, 76, 80, 83], // shimmering Emaj9
    entryMotif: [64, 71, 75, 80],
    noteIntervalMs: [1650, 2900],
    noteDensity: 0.82,
    voice: 'musicbox',
  },
};

export function getChapterSoundscape(chapter: ChapterId): ChapterSoundscape {
  return CHAPTER_SOUNDSCAPES[chapter] ?? CHAPTER_SOUNDSCAPES.hub;
}

/**
 * Gently steps around the scale instead of pure random jumps, so melodies
 * feel lyrical and musical rather than erratic.
 */
export function pickNextMelodyIndex(
  currentIndex: number,
  scaleLength: number,
  rng: () => number = Math.random,
): number {
  if (scaleLength <= 1) return 0;
  const roll = rng();
  let delta = 0;
  if (roll < 0.28) delta = 1;
  else if (roll < 0.56) delta = -1;
  else if (roll < 0.72) delta = 2;
  else if (roll < 0.86) delta = -2;
  else delta = 0;

  const candidate = currentIndex + delta;
  if (candidate < 0) return Math.min(scaleLength - 1, 1);
  if (candidate >= scaleLength) return Math.max(0, scaleLength - 2);
  return candidate;
}

/**
 * Returns the gentle music-box phrase notes for the cassette relic interaction.
 */
export const CASSETTE_PHRASE_MIDI: number[] = [64, 67, 71, 69, 67, 64, 62, 64];

/**
 * Returns the ascending playful discovery arpeggio (MIDI).
 */
export const DISCOVERY_ARPEGGIO_MIDI: number[] = [62, 66, 69, 73, 78];

/**
 * Maps word-stretch intensity (0..12) to a rising pentatonic pitch (Hz).
 */
export function getStretchNoteFreq(level: number): number {
  const pentatonic = [60, 62, 64, 67, 69, 72, 74, 76, 79, 81, 84, 86, 88];
  const clamped = Math.max(0, Math.min(pentatonic.length - 1, Math.round(level)));
  return midiToFreq(pentatonic[clamped]);
}
