export type ChapterId =
  | 'arrival'
  | 'hub'
  | 'suitcase'
  | 'stickers'
  | 'galaxy'
  | 'last-message'
  | 'gyaan'
  | 'future'
  | 'secret';

export type PlayableChapterId = Exclude<ChapterId, 'arrival' | 'hub' | 'secret'>;

export type GalaxyObjectId = 'knife' | 'volcano' | 'batcat' | 'honey' | 'cassette' | 'chuzaa';

export type StickerId = 'crown' | 'teacup' | 'megaphone' | 'brain' | 'loaf' | 'cloud';

export type LastMessageChoice = 'text' | 'reaction' | 'sticker';

export interface UniverseState {
  hasEntered: boolean;
  visitedChapters: ChapterId[];
  suitcaseOpened: boolean;
  suitcaseBonusFound: boolean;
  discoveredStickers: StickerId[];
  stickerRepliesSent: number;
  maxLetterStretch: number;
  discoveredGalaxy: GalaxyObjectId[];
  volcanoEruptions: number;
  volcanoSecretFound: boolean;
  batcatMet: boolean;
  lastMessageChoice: LastMessageChoice | null;
  lastMessageCompleted: boolean;
  gyaanSwitchedToListen: boolean;
  quietBubbleTapped: boolean;
  quietListenTapped: boolean;
  futurePageIndex: number;
  futureNote: string;
  hubStarFound: boolean;
  secretUnlocked: boolean;
  secretVisited: boolean;
  soundEnabled: boolean;
}

export const STORAGE_KEY = 'another_chapter_2027_sejuu_v1';

export const PLAYABLE_CHAPTERS: PlayableChapterId[] = [
  'suitcase',
  'stickers',
  'galaxy',
  'last-message',
  'gyaan',
  'future',
];

export const ALL_STICKERS: StickerId[] = [
  'crown',
  'teacup',
  'megaphone',
  'brain',
  'loaf',
  'cloud',
];

export const ALL_GALAXY_OBJECTS: GalaxyObjectId[] = [
  'knife',
  'volcano',
  'batcat',
  'honey',
  'cassette',
  'chuzaa',
];

export function createInitialState(): UniverseState {
  return {
    hasEntered: false,
    visitedChapters: [],
    suitcaseOpened: false,
    suitcaseBonusFound: false,
    discoveredStickers: [],
    stickerRepliesSent: 0,
    maxLetterStretch: 0,
    discoveredGalaxy: [],
    volcanoEruptions: 0,
    volcanoSecretFound: false,
    batcatMet: false,
    lastMessageChoice: null,
    lastMessageCompleted: false,
    gyaanSwitchedToListen: false,
    quietBubbleTapped: false,
    quietListenTapped: false,
    futurePageIndex: 0,
    futureNote: '',
    hubStarFound: false,
    secretUnlocked: false,
    secretVisited: false,
    soundEnabled: true,
  };
}

function addUnique<T>(list: T[], item: T): T[] {
  return list.includes(item) ? list : [...list, item];
}

export function getHiddenClueCount(state: UniverseState): number {
  let count = 0;
  if (state.suitcaseBonusFound) count += 1;
  if (state.volcanoSecretFound) count += 1;
  if (state.batcatMet) count += 1;
  if (state.discoveredStickers.includes('cloud')) count += 1;
  if (state.hubStarFound) count += 1;
  return count;
}

export function getKeepsakeCount(state: UniverseState): number {
  let count = 0;
  if (state.suitcaseOpened) count += 1;
  if (state.discoveredStickers.length >= ALL_STICKERS.length) count += 1;
  if (state.maxLetterStretch >= 5) count += 1;
  if (state.discoveredGalaxy.includes('knife')) count += 1;
  if (state.discoveredGalaxy.includes('volcano')) count += 1;
  if (state.batcatMet) count += 1;
  if (state.discoveredGalaxy.includes('honey')) count += 1;
  if (state.discoveredGalaxy.includes('cassette')) count += 1;
  if (state.lastMessageCompleted) count += 1;
  if (state.quietBubbleTapped && state.quietListenTapped) count += 1;
  return count;
}

export const TOTAL_KEEPSAKES = 10;

export function getExploredPlayableCount(state: UniverseState): number {
  return PLAYABLE_CHAPTERS.filter((id) => state.visitedChapters.includes(id)).length;
}

export function canUnlockSuitcaseBonus(state: UniverseState): boolean {
  const otherChapters = state.visitedChapters.filter(
    (id) => id !== 'arrival' && id !== 'hub' && id !== 'suitcase' && id !== 'secret',
  );
  return state.suitcaseOpened && otherChapters.length >= 2;
}

export function evaluateSecretUnlock(state: UniverseState): boolean {
  if (state.secretUnlocked) return true;
  const explored = getExploredPlayableCount(state);
  const clues = getHiddenClueCount(state);
  return explored >= 4 || clues >= 3 || (state.lastMessageCompleted && explored >= 3);
}

export function withDerivedFlags(state: UniverseState): UniverseState {
  const unlocked = evaluateSecretUnlock(state);
  if (unlocked === state.secretUnlocked) {
    return state;
  }
  return { ...state, secretUnlocked: unlocked };
}

export function markChapterVisited(state: UniverseState, chapter: ChapterId): UniverseState {
  const next: UniverseState = {
    ...state,
    visitedChapters: addUnique(state.visitedChapters, chapter),
    secretVisited: chapter === 'secret' ? true : state.secretVisited,
  };
  return withDerivedFlags(next);
}

export function openSuitcase(state: UniverseState): UniverseState {
  const next: UniverseState = {
    ...state,
    suitcaseOpened: true,
    visitedChapters: addUnique(state.visitedChapters, 'suitcase'),
  };
  return withDerivedFlags(next);
}

export function claimSuitcaseBonus(state: UniverseState): UniverseState {
  if (!canUnlockSuitcaseBonus(state)) return state;
  return withDerivedFlags({
    ...state,
    suitcaseBonusFound: true,
  });
}

export function discoverSticker(state: UniverseState, sticker: StickerId): UniverseState {
  return withDerivedFlags({
    ...state,
    discoveredStickers: addUnique(state.discoveredStickers, sticker),
    stickerRepliesSent: state.stickerRepliesSent + 1,
    visitedChapters: addUnique(state.visitedChapters, 'stickers'),
  });
}

export function recordLetterStretch(state: UniverseState, stretchLevel: number): UniverseState {
  const clamped = Math.max(0, Math.min(12, Math.round(stretchLevel)));
  if (clamped <= state.maxLetterStretch) return state;
  return withDerivedFlags({
    ...state,
    maxLetterStretch: clamped,
  });
}

export function interactGalaxyObject(state: UniverseState, objectId: GalaxyObjectId): UniverseState {
  const eruptions = objectId === 'volcano' ? state.volcanoEruptions + 1 : state.volcanoEruptions;
  const volcanoSecretFound = state.volcanoSecretFound || eruptions >= 3;
  const batcatMet = state.batcatMet || objectId === 'batcat';

  return withDerivedFlags({
    ...state,
    discoveredGalaxy: addUnique(state.discoveredGalaxy, objectId),
    volcanoEruptions: eruptions,
    volcanoSecretFound,
    batcatMet,
    visitedChapters: addUnique(state.visitedChapters, 'galaxy'),
  });
}

export function completeLastMessage(
  state: UniverseState,
  choice: LastMessageChoice,
): UniverseState {
  return withDerivedFlags({
    ...state,
    lastMessageChoice: choice,
    lastMessageCompleted: true,
    visitedChapters: addUnique(state.visitedChapters, 'last-message'),
  });
}

export function toggleGyaanMode(state: UniverseState): UniverseState {
  return withDerivedFlags({
    ...state,
    gyaanSwitchedToListen: !state.gyaanSwitchedToListen,
    visitedChapters: addUnique(state.visitedChapters, 'gyaan'),
  });
}

export function tapQuietItem(state: UniverseState, item: 'bubble' | 'listen'): UniverseState {
  return withDerivedFlags({
    ...state,
    quietBubbleTapped: item === 'bubble' ? true : state.quietBubbleTapped,
    quietListenTapped: item === 'listen' ? true : state.quietListenTapped,
    visitedChapters: addUnique(state.visitedChapters, 'gyaan'),
  });
}

export function elongateWord(word: string, stretchLevel: number): string {
  const level = Math.max(0, Math.min(12, Math.round(stretchLevel)));
  if (level === 0) return word;
  if (word.toLowerCase() === 'ouu') {
    return 'ou' + 'u'.repeat(1 + level * 2);
  }
  if (word.toLowerCase() === 'seju') {
    return 'Sej' + 'u'.repeat(1 + level * 2);
  }
  if (word.toLowerCase() === 'heyy') {
    return 'he' + 'y'.repeat(2 + level * 2);
  }
  if (word.toLowerCase() === 'extra letters') {
    return 'extra letter' + 's'.repeat(1 + level * 2);
  }
  const lastChar = word.slice(-1) || '';
  return word + lastChar.repeat(level * 2);
}

export function getChapterEvolutionHint(state: UniverseState, chapter: ChapterId): string | null {
  if (chapter === 'suitcase' && canUnlockSuitcaseBonus(state) && !state.suitcaseBonusFound) {
    return 'New note inside the lining';
  }
  if (chapter === 'galaxy' && state.discoveredGalaxy.includes('volcano') && !state.volcanoSecretFound) {
    return 'Try poking the volcano again';
  }
  if (chapter === 'stickers' && state.discoveredStickers.length > 0 && state.discoveredStickers.length < ALL_STICKERS.length) {
    return `${ALL_STICKERS.length - state.discoveredStickers.length} sticker${ALL_STICKERS.length - state.discoveredStickers.length === 1 ? '' : 's'} left`;
  }
  if (chapter === 'secret' && state.secretUnlocked && !state.secretVisited) {
    return 'Ready to open';
  }
  return null;
}

export function loadUniverseState(raw: string | null): UniverseState {
  if (!raw) return createInitialState();
  try {
    const parsed = JSON.parse(raw) as Partial<UniverseState>;
    if (!parsed || typeof parsed !== 'object') return createInitialState();
    const base = createInitialState();
    const merged: UniverseState = {
      ...base,
      hasEntered: Boolean(parsed.hasEntered),
      visitedChapters: Array.isArray(parsed.visitedChapters)
        ? (parsed.visitedChapters.filter((x) => typeof x === 'string') as ChapterId[])
        : [],
      suitcaseOpened: Boolean(parsed.suitcaseOpened),
      suitcaseBonusFound: Boolean(parsed.suitcaseBonusFound),
      discoveredStickers: Array.isArray(parsed.discoveredStickers)
        ? (parsed.discoveredStickers.filter((x) => ALL_STICKERS.includes(x as StickerId)) as StickerId[])
        : [],
      stickerRepliesSent:
        typeof parsed.stickerRepliesSent === 'number' && Number.isFinite(parsed.stickerRepliesSent)
          ? Math.max(0, parsed.stickerRepliesSent)
          : 0,
      maxLetterStretch:
        typeof parsed.maxLetterStretch === 'number' && Number.isFinite(parsed.maxLetterStretch)
          ? Math.max(0, Math.min(12, parsed.maxLetterStretch))
          : 0,
      discoveredGalaxy: Array.isArray(parsed.discoveredGalaxy)
        ? (parsed.discoveredGalaxy.filter((x) => ALL_GALAXY_OBJECTS.includes(x as GalaxyObjectId)) as GalaxyObjectId[])
        : [],
      volcanoEruptions:
        typeof parsed.volcanoEruptions === 'number' && Number.isFinite(parsed.volcanoEruptions)
          ? Math.max(0, parsed.volcanoEruptions)
          : 0,
      volcanoSecretFound: Boolean(parsed.volcanoSecretFound),
      batcatMet: Boolean(parsed.batcatMet),
      lastMessageChoice:
        parsed.lastMessageChoice === 'text' ||
        parsed.lastMessageChoice === 'reaction' ||
        parsed.lastMessageChoice === 'sticker'
          ? parsed.lastMessageChoice
          : null,
      lastMessageCompleted: Boolean(parsed.lastMessageCompleted),
      gyaanSwitchedToListen: Boolean(parsed.gyaanSwitchedToListen),
      quietBubbleTapped: Boolean(parsed.quietBubbleTapped),
      quietListenTapped: Boolean(parsed.quietListenTapped),
      futurePageIndex:
        typeof parsed.futurePageIndex === 'number' && Number.isFinite(parsed.futurePageIndex)
          ? Math.max(0, Math.min(3, Math.floor(parsed.futurePageIndex)))
          : 0,
      futureNote: typeof parsed.futureNote === 'string' ? parsed.futureNote.slice(0, 280) : '',
      hubStarFound: Boolean(parsed.hubStarFound),
      secretUnlocked: Boolean(parsed.secretUnlocked),
      secretVisited: Boolean(parsed.secretVisited),
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
    };
    return withDerivedFlags(merged);
  } catch {
    return createInitialState();
  }
}

export function saveUniverseState(state: UniverseState): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  } catch {
    // Ignore storage quota errors on private browsing modes.
  }
}

export function readUniverseStateFromStorage(): UniverseState {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return loadUniverseState(window.localStorage.getItem(STORAGE_KEY));
    }
  } catch {
    return createInitialState();
  }
  return createInitialState();
}

export function clearUniverseStateFromStorage(): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors.
  }
}
