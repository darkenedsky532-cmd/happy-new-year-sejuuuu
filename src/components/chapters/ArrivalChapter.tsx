import { motion } from 'framer-motion';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { SuitcaseArt } from '../illustrations/SuitcaseArt';
import { StickerArt } from '../illustrations/Stickers';
import { BatcatArt } from '../illustrations/GalaxyArtifacts';
import { DoodleArrow, DoodleSmiley, DoodleStar, WashiTape } from '../ScrapbookDoodles';
import type { UniverseState } from '../../utils/universeState';

interface ArrivalChapterProps {
  state: UniverseState;
  onEnter: () => void;
  onToggleSound: () => void;
}

export function ArrivalChapter({ state, onEnter, onToggleSound }: ArrivalChapterProps) {
  const showStickers = state.discoveredStickers.length > 0;
  const showBatcat = state.batcatMet;

  return (
    <main className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 py-12 text-center">
      <button
        type="button"
        onClick={onToggleSound}
        aria-label={state.soundEnabled ? 'Mute audio' : 'Enable audio'}
        aria-pressed={state.soundEnabled}
        title={state.soundEnabled ? 'Mute gentle audio' : 'Play cozy music & melodies'}
        className={`fixed right-4 top-4 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border transition-all hover:scale-105 active:scale-95 ${
          state.soundEnabled
            ? 'border-[#9a6340]/30 bg-[#fae7a5] text-[#423128] shadow-sm'
            : 'border-[#755d50]/20 bg-[#fffdf8]/90 text-[#755d50] shadow-sm hover:bg-[#fae7a5]/50 hover:text-[#423128]'
        }`}
      >
        {state.soundEnabled ? (
          <Volume2 className="h-4 w-4 text-[#9a6340]" />
        ) : (
          <VolumeX className="h-4 w-4" />
        )}
      </button>

      {/* World-evolution stickers pinned on the desk when returning */}
      {showStickers && (
        <motion.div
          initial={{ opacity: 0, rotate: -14 }}
          animate={{ opacity: 0.92, rotate: -12 }}
          className="pointer-events-none fixed left-6 top-16 hidden sm:block lg:left-16 lg:top-20"
        >
          <StickerArt id="crown" size={76} />
        </motion.div>
      )}
      {showStickers && state.discoveredStickers.length >= 2 && (
        <motion.div
          initial={{ opacity: 0, rotate: 12 }}
          animate={{ opacity: 0.88, rotate: 10 }}
          className="pointer-events-none fixed bottom-10 right-6 hidden sm:block lg:bottom-16 lg:right-20"
        >
          <StickerArt id="megaphone" size={72} />
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="flex max-w-xl flex-col items-center"
      >
        <div className="font-hand mb-3 inline-flex items-center gap-2 rounded-full bg-[#fae7a5]/75 px-4 py-1 text-lg font-semibold text-[#5a4235] -rotate-[1.5deg] shadow-xs">
          <span>2027 · for sejuuu</span>
          <DoodleStar size={16} color="#fffdf8" />
        </div>

        {/* Cozy tilted Polaroid-style paper frame around the suitcase */}
        <div className="relative my-5">
          {/* Handwritten pointer note on desktop/tablet */}
          <div className="pointer-events-none absolute -left-24 top-8 hidden flex-col items-end -rotate-6 sm:flex">
            <span className="font-hand text-xl font-semibold text-[#9a6340]">
              psst, open me!
            </span>
            <DoodleArrow size={42} className="-mr-2 -mt-1" />
          </div>

          {/* Cute smiley doodle tucked on top-right corner */}
          <div className="pointer-events-none absolute -right-2 -top-3 z-20 rotate-12 sm:-right-7 sm:-top-4">
            <DoodleSmiley size={36} color="#fae7a5" />
          </div>

          <div className="paper-shadow relative rotate-[1.2deg] rounded-2xl border border-[#755d50]/15 bg-[#fffdf8] px-5 pb-6 pt-5 transition-transform duration-300 hover:rotate-0 sm:px-7">
            <WashiTape color="#f6d6bb" angle={-4} className="absolute -top-2.5 left-1/2 -translate-x-1/2" />
            <div className="rounded-xl bg-[#f7efe0] px-2 pt-2">
              <div className="animate-gentle-float">
                <SuitcaseArt opened={state.suitcaseOpened} onClick={onEnter} ariaLabel="Enter the universe" />
              </div>
            </div>
            <p className="font-hand mt-2.5 text-lg text-[#755d50]">
              tap the little suitcase to peek inside
            </p>
          </div>

          {showBatcat && (
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              className="pointer-events-none absolute -bottom-3 -right-5 z-20 sm:-right-10"
            >
              <BatcatArt size={58} />
            </motion.div>
          )}
        </div>

        <h1 className="font-display text-balance mt-4 text-[clamp(2.5rem,6.5vw,4.1rem)] leading-[1.08] font-semibold tracking-tight text-[#423128]">
          Heyyy, Sejuuu.
        </h1>

        <p className="mt-4 max-w-md text-balance text-base leading-relaxed text-[#755d50] sm:text-lg">
          I made something for you. But this time, don&apos;t expect a normal New Year wish.
        </p>

        <button
          type="button"
          onClick={onEnter}
          className="paper-shadow-sm mt-8 flex min-h-[50px] cursor-pointer items-center gap-2.5 rounded-full border border-[#5a4235]/20 bg-[#fae7a5] px-8 py-3 text-sm font-bold text-[#423128] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f6d6bb] active:translate-y-0 active:scale-[0.98]"
        >
          <span>Open our scrapbook</span>
          <ArrowRight className="h-4 w-4 text-[#9a6340]" />
        </button>

        <p className="font-hand mt-5 text-lg text-[#755d50]">
          {state.hasEntered
            ? 'it remembered right where you left off ✨'
            : 'best explored slowly. made with love, by rishu.'}
        </p>
      </motion.div>
    </main>
  );
}
