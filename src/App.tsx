import { useCallback, useEffect, useState } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { StarfieldBackdrop } from './components/StarfieldBackdrop';
import { TopNav } from './components/TopNav';
import { ResetModal } from './components/ResetModal';
import { ArrivalChapter } from './components/chapters/ArrivalChapter';
import { UniverseHub } from './components/chapters/UniverseHub';
import { SuitcaseChapter } from './components/chapters/SuitcaseChapter';
import { StickerChapter } from './components/chapters/StickerChapter';
import { GalaxyChapter } from './components/chapters/GalaxyChapter';
import { LastMessageChapter } from './components/chapters/LastMessageChapter';
import { GyaanChapter } from './components/chapters/GyaanChapter';
import { FutureChapter } from './components/chapters/FutureChapter';
import { SecretChapter } from './components/chapters/SecretChapter';
import {
  ALL_STICKERS,
  claimSuitcaseBonus,
  clearUniverseStateFromStorage,
  completeLastMessage,
  createInitialState,
  discoverSticker,
  getExploredPlayableCount,
  getKeepsakeCount,
  interactGalaxyObject,
  markChapterVisited,
  openSuitcase,
  readUniverseStateFromStorage,
  recordLetterStretch,
  saveUniverseState,
  tapQuietItem,
  toggleGyaanMode,
  TOTAL_KEEPSAKES,
  withDerivedFlags,
  type ChapterId,
  type GalaxyObjectId,
  type LastMessageChoice,
  type StickerId,
  type UniverseState,
} from './utils/universeState';
import {
  getActiveSoundscapeLabel,
  playBatcatFlutter,
  playDiscoveryArpeggio,
  playHoneyGlow,
  playLatchClick,
  playPop,
  playQuietResolutionChord,
  playSoftChime,
  playSoftRumble,
  playStickerMelodyNote,
  playStretchNote,
  playSuitcaseRevealMelody,
  setCassetteMelodyPlaying,
  stopCassetteMelody,
  syncAmbientSoundscape,
} from './utils/sound';

const CHAPTER_ACCENTS: Record<ChapterId, string> = {
  arrival: '#fae7a5',
  hub: '#d4e3cc',
  suitcase: '#f6d6bb',
  stickers: '#ded5ee',
  galaxy: '#f1cdd0',
  'last-message': '#f6d6bb',
  gyaan: '#ded5ee',
  future: '#d4e3cc',
  secret: '#fae7a5',
};

export default function App() {
  const [state, setState] = useState<UniverseState>(() => {
    const initial = readUniverseStateFromStorage();
    return initial;
  });

  const [chapter, setChapter] = useState<ChapterId>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return 'hub';
      }
    }
    return 'arrival';
  });

  const [resetOpen, setResetOpen] = useState(false);

  // Persist local exploration progress
  useEffect(() => {
    saveUniverseState(state);
  }, [state]);

  // Sync evolving cosmic ambient soundscape with active chapter & sound toggle
  useEffect(() => {
    syncAmbientSoundscape(state.soundEnabled, chapter);
  }, [state.soundEnabled, chapter]);

  // If audio was saved ON across reloads, unlock gently on the first user gesture
  useEffect(() => {
    if (!state.soundEnabled) return;
    const unlock = () => {
      syncAmbientSoundscape(true, chapter);
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, [state.soundEnabled, chapter]);

  // Cleanup audio timers on unmount
  useEffect(() => {
    return () => {
      syncAmbientSoundscape(false, 'arrival');
      stopCassetteMelody();
    };
  }, []);

  // Smooth scroll back to top when switching chapters
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [chapter]);

  const handleCassetteToggle = useCallback(
    (spinning: boolean) => {
      setCassetteMelodyPlaying(state.soundEnabled, spinning);
    },
    [state.soundEnabled],
  );

  const navigate = (next: ChapterId) => {
    if (next !== 'galaxy') {
      stopCassetteMelody();
    }
    setChapter(next);
    if (next !== 'arrival' && next !== 'hub') {
      setState((prev) => markChapterVisited(prev, next));
    }
    if (next === 'secret') {
      playDiscoveryArpeggio(state.soundEnabled);
    }
  };

  const handleEnter = () => {
    setState((prev) => ({ ...prev, hasEntered: true }));
    setChapter('hub');
    playSoftChime(state.soundEnabled, 520, 0.28);
  };

  const handleOpenSuitcase = () => {
    setState((prev) => openSuitcase(prev));
    playSuitcaseRevealMelody(state.soundEnabled);
  };

  const handleClaimSuitcaseBonus = () => {
    setState((prev) => claimSuitcaseBonus(prev));
    playDiscoveryArpeggio(state.soundEnabled);
  };

  const handleDiscoverSticker = (id: StickerId) => {
    setState((prev) => discoverSticker(prev, id));
    playStickerMelodyNote(state.soundEnabled, ALL_STICKERS.indexOf(id));
  };

  const handleStretchWord = (level: number) => {
    setState((prev) => recordLetterStretch(prev, level));
    playStretchNote(state.soundEnabled, level);
  };

  const handleGalaxyInteract = (id: GalaxyObjectId) => {
    setState((prev) => interactGalaxyObject(prev, id));
    if (id === 'volcano') {
      playSoftRumble(state.soundEnabled);
    } else if (id === 'cassette') {
      playLatchClick(state.soundEnabled);
    } else if (id === 'batcat') {
      playBatcatFlutter(state.soundEnabled);
    } else if (id === 'honey') {
      playHoneyGlow(state.soundEnabled);
    } else {
      playPop(state.soundEnabled, 380);
    }
  };

  const handleLastMessageComplete = (choice: LastMessageChoice) => {
    setState((prev) => completeLastMessage(prev, choice));
    playHoneyGlow(state.soundEnabled);
  };

  const handleToggleGyaan = () => {
    setState((prev) => toggleGyaanMode(prev));
    playPop(state.soundEnabled, 340);
  };

  const handleTapQuiet = (item: 'bubble' | 'listen') => {
    const next = tapQuietItem(state, item);
    setState(next);
    if (next.quietBubbleTapped && next.quietListenTapped) {
      playQuietResolutionChord(next.soundEnabled);
    } else {
      playSoftChime(next.soundEnabled, item === 'bubble' ? 460 : 540, 0.34);
    }
  };

  const handleDiscoverHubStar = () => {
    setState((prev) => withDerivedFlags({ ...prev, hubStarFound: true }));
    playDiscoveryArpeggio(state.soundEnabled);
  };

  const handleToggleSound = () => {
    const next = !state.soundEnabled;
    syncAmbientSoundscape(next, chapter);
    if (!next) {
      stopCassetteMelody();
    }
    setState((prev) => ({ ...prev, soundEnabled: next }));
  };

  const handleConfirmReset = () => {
    syncAmbientSoundscape(false, 'arrival');
    stopCassetteMelody();
    clearUniverseStateFromStorage();
    setState(createInitialState());
    setResetOpen(false);
    setChapter('arrival');
  };

  const exploredCount = getExploredPlayableCount(state);
  const keepsakesCount = getKeepsakeCount(state);
  const warmth = state.lastMessageCompleted || chapter === 'future' || chapter === 'secret' ? 1 : 0;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full overflow-x-clip bg-[#fbf6ec] text-[#423128]">
        <StarfieldBackdrop warmth={warmth} accentColor={CHAPTER_ACCENTS[chapter]} />

        {chapter !== 'arrival' && (
          <TopNav
            currentChapter={chapter}
            exploredCount={exploredCount}
            keepsakesCount={keepsakesCount}
            totalKeepsakes={TOTAL_KEEPSAKES}
            soundEnabled={state.soundEnabled}
            soundscapeLabel={getActiveSoundscapeLabel(chapter)}
            onGoHub={() => navigate('hub')}
            onToggleSound={handleToggleSound}
            onOpenReset={() => setResetOpen(true)}
          />
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={chapter}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10"
          >
            {chapter === 'arrival' && (
              <ArrivalChapter
                state={state}
                onEnter={handleEnter}
                onToggleSound={handleToggleSound}
              />
            )}

            {chapter === 'hub' && (
              <UniverseHub
                state={state}
                onOpenChapter={navigate}
                onDiscoverHubStar={handleDiscoverHubStar}
              />
            )}

            {chapter === 'suitcase' && (
              <SuitcaseChapter
                state={state}
                onOpenSuitcase={handleOpenSuitcase}
                onClaimBonus={handleClaimSuitcaseBonus}
                onNavigate={navigate}
              />
            )}

            {chapter === 'stickers' && (
              <StickerChapter
                state={state}
                onDiscoverSticker={handleDiscoverSticker}
                onStretchWord={handleStretchWord}
                onNavigate={navigate}
              />
            )}

            {chapter === 'galaxy' && (
              <GalaxyChapter
                state={state}
                onInteractObject={handleGalaxyInteract}
                onCassetteToggle={handleCassetteToggle}
                onNavigate={navigate}
              />
            )}

            {chapter === 'last-message' && (
              <LastMessageChapter
                state={state}
                onComplete={handleLastMessageComplete}
                onNavigate={navigate}
              />
            )}

            {chapter === 'gyaan' && (
              <GyaanChapter
                state={state}
                onToggleGyaan={handleToggleGyaan}
                onTapQuiet={handleTapQuiet}
                onNavigate={navigate}
              />
            )}

            {chapter === 'future' && (
              <FutureChapter
                state={state}
                onChangePage={(idx) => setState((prev) => ({ ...prev, futurePageIndex: idx }))}
                onUpdateNote={(note) => setState((prev) => ({ ...prev, futureNote: note }))}
                onNavigate={navigate}
              />
            )}

            {chapter === 'secret' && (
              <SecretChapter
                state={state}
                onNavigate={navigate}
                onOpenReset={() => setResetOpen(true)}
              />
            )}
          </motion.div>
        </AnimatePresence>

        <ResetModal
          open={resetOpen}
          onCancel={() => setResetOpen(false)}
          onConfirm={handleConfirmReset}
        />
      </div>
    </MotionConfig>
  );
}
