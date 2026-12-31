import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CASSETTE_PHRASE_MIDI,
  CHAPTER_SOUNDSCAPES,
  DISCOVERY_ARPEGGIO_MIDI,
  getChapterSoundscape,
  getStretchNoteFreq,
  midiToFreq,
  pickNextMelodyIndex,
} from './audioScore';
import type { ChapterId } from './universeState';

test('midiToFreq converts standard pitches accurately', () => {
  assert.ok(Math.abs(midiToFreq(69) - 440) < 0.001);
  assert.ok(Math.abs(midiToFreq(57) - 220) < 0.001);
  assert.ok(Math.abs(midiToFreq(81) - 880) < 0.001);
});

test('every chapter has a valid custom cosmic soundscape definition', () => {
  const chapters: ChapterId[] = [
    'arrival',
    'hub',
    'suitcase',
    'stickers',
    'galaxy',
    'last-message',
    'gyaan',
    'future',
    'secret',
  ];

  for (const id of chapters) {
    const sc = getChapterSoundscape(id);
    assert.equal(sc.id, id);
    assert.equal(sc.padChord.length, 3);
    assert.ok(sc.melodyScale.length >= 5);
    assert.ok(sc.entryMotif.length >= 3);
    assert.ok(sc.filterCutoff >= 200 && sc.filterCutoff <= 800);
    assert.ok(sc.noteIntervalMs[0] < sc.noteIntervalMs[1]);
    assert.ok(sc.padGain > 0 && sc.padGain <= 0.08);
  }
  assert.equal(Object.keys(CHAPTER_SOUNDSCAPES).length, chapters.length);
});

test('pickNextMelodyIndex stays inside scale bounds and steps musically', () => {
  const len = 6;
  const values = [0, 0.25, 0.5, 0.7, 0.85, 0.99];
  for (const r of values) {
    for (let idx = 0; idx < len; idx += 1) {
      const next = pickNextMelodyIndex(idx, len, () => r);
      assert.ok(next >= 0 && next < len, `Expected ${next} in [0, ${len - 1}]`);
    }
  }
  assert.equal(pickNextMelodyIndex(0, 1, () => 0.1), 0);
});

test('stretch notes rise monotonically across pentatonic steps', () => {
  let prev = getStretchNoteFreq(0);
  for (let i = 1; i <= 12; i += 1) {
    const cur = getStretchNoteFreq(i);
    assert.ok(cur > prev, `Expected freq at ${i} (${cur}) > prev (${prev})`);
    prev = cur;
  }
  assert.equal(getStretchNoteFreq(99), getStretchNoteFreq(12));
  assert.equal(getStretchNoteFreq(-5), getStretchNoteFreq(0));
});

test('cassette and discovery motifs contain valid MIDI notes', () => {
  assert.ok(CASSETTE_PHRASE_MIDI.length >= 6);
  assert.ok(DISCOVERY_ARPEGGIO_MIDI.length >= 4);
  for (const n of [...CASSETTE_PHRASE_MIDI, ...DISCOVERY_ARPEGGIO_MIDI]) {
    assert.ok(n >= 48 && n <= 90);
  }
});
