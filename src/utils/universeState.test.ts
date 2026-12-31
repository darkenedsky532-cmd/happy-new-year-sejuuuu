import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canUnlockSuitcaseBonus,
  claimSuitcaseBonus,
  completeLastMessage,
  createInitialState,
  discoverSticker,
  elongateWord,
  evaluateSecretUnlock,
  getChapterEvolutionHint,
  getExploredPlayableCount,
  getHiddenClueCount,
  getKeepsakeCount,
  interactGalaxyObject,
  loadUniverseState,
  markChapterVisited,
  openSuitcase,
  recordLetterStretch,
  tapQuietItem,
} from './universeState';

test('initial state starts clean and locked', () => {
  const s = createInitialState();
  assert.equal(s.hasEntered, false);
  assert.equal(getExploredPlayableCount(s), 0);
  assert.equal(getHiddenClueCount(s), 0);
  assert.equal(getKeepsakeCount(s), 0);
  assert.equal(s.secretUnlocked, false);
  assert.equal(s.soundEnabled, true);
});

test('opening suitcase and visiting two other chapters unlocks suitcase return bonus', () => {
  let s = openSuitcase(createInitialState());
  assert.equal(s.suitcaseOpened, true);
  assert.equal(canUnlockSuitcaseBonus(s), false);
  assert.equal(getChapterEvolutionHint(s, 'suitcase'), null);

  s = markChapterVisited(s, 'stickers');
  assert.equal(canUnlockSuitcaseBonus(s), false);

  s = markChapterVisited(s, 'galaxy');
  assert.equal(canUnlockSuitcaseBonus(s), true);
  assert.equal(getChapterEvolutionHint(s, 'suitcase'), 'New note inside the lining');

  s = claimSuitcaseBonus(s);
  assert.equal(s.suitcaseBonusFound, true);
  assert.equal(getHiddenClueCount(s), 1);
  assert.equal(getChapterEvolutionHint(s, 'suitcase'), null);
});

test('volcano unlocks hidden clue on 3rd eruption and batcat sets companion flag', () => {
  let s = createInitialState();
  s = interactGalaxyObject(s, 'volcano');
  s = interactGalaxyObject(s, 'volcano');
  assert.equal(s.volcanoEruptions, 2);
  assert.equal(s.volcanoSecretFound, false);
  assert.equal(getChapterEvolutionHint(s, 'galaxy'), 'Try poking the volcano again');

  s = interactGalaxyObject(s, 'volcano');
  assert.equal(s.volcanoEruptions, 3);
  assert.equal(s.volcanoSecretFound, true);

  s = interactGalaxyObject(s, 'batcat');
  assert.equal(s.batcatMet, true);
  assert.equal(getHiddenClueCount(s), 2);
});

test('secret room unlocks via 4 chapters OR 3 hidden clues OR last message + 3 chapters', () => {
  let byClues = createInitialState();
  byClues = interactGalaxyObject(byClues, 'batcat');
  byClues = discoverSticker(byClues, 'cloud');
  byClues = { ...byClues, hubStarFound: true };
  assert.equal(getHiddenClueCount(byClues), 3);
  assert.equal(evaluateSecretUnlock(byClues), true);

  let byChapters = createInitialState();
  byChapters = markChapterVisited(byChapters, 'suitcase');
  byChapters = markChapterVisited(byChapters, 'stickers');
  byChapters = markChapterVisited(byChapters, 'galaxy');
  assert.equal(byChapters.secretUnlocked, false);
  byChapters = markChapterVisited(byChapters, 'future');
  assert.equal(byChapters.secretUnlocked, true);
  assert.equal(getChapterEvolutionHint(byChapters, 'secret'), 'Ready to open');

  let byHeart = createInitialState();
  byHeart = markChapterVisited(byHeart, 'suitcase');
  byHeart = markChapterVisited(byHeart, 'galaxy');
  byHeart = completeLastMessage(byHeart, 'sticker');
  assert.equal(byHeart.secretUnlocked, true);
});

test('elongateWord stretches familiar Sejuu words deterministically', () => {
  assert.equal(elongateWord('ouu', 0), 'ouu');
  assert.equal(elongateWord('ouu', 3), 'ouuuuuuuu');
  assert.equal(elongateWord('Seju', 2), 'Sejuuuuu');
  assert.equal(elongateWord('extra letters', 2), 'extra lettersssss');
  assert.equal(elongateWord('heyy', 1), 'heyyyy');
  assert.equal(elongateWord('ouu', 99), 'ou' + 'u'.repeat(25));
});

test('keepsake count increments across playful and quiet milestones', () => {
  let s = createInitialState();
  s = openSuitcase(s);
  s = recordLetterStretch(s, 6);
  s = interactGalaxyObject(s, 'knife');
  s = interactGalaxyObject(s, 'honey');
  s = tapQuietItem(s, 'bubble');
  assert.equal(getKeepsakeCount(s), 4);
  s = tapQuietItem(s, 'listen');
  assert.equal(getKeepsakeCount(s), 5);
});

test('loadUniverseState handles corrupted, partial, or empty JSON safely', () => {
  assert.deepEqual(loadUniverseState(null), createInitialState());
  assert.deepEqual(loadUniverseState('not valid json'), createInitialState());

  const restored = loadUniverseState(
    JSON.stringify({
      hasEntered: true,
      visitedChapters: ['suitcase', 'stickers', 42],
      discoveredStickers: ['crown', 'invalid_sticker'],
      maxLetterStretch: 99,
      lastMessageChoice: 'sticker',
      lastMessageCompleted: true,
      futureNote: 'more chai and chaos',
    }),
  );

  assert.equal(restored.hasEntered, true);
  assert.deepEqual(restored.visitedChapters, ['suitcase', 'stickers']);
  assert.deepEqual(restored.discoveredStickers, ['crown']);
  assert.equal(restored.maxLetterStretch, 12);
  assert.equal(restored.lastMessageChoice, 'sticker');
  assert.equal(restored.futureNote, 'more chai and chaos');
  assert.equal(restored.soundEnabled, true);

  const muted = loadUniverseState(JSON.stringify({ soundEnabled: false }));
  assert.equal(muted.soundEnabled, false);
});
