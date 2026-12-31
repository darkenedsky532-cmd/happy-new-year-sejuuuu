import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { SuitcaseArt } from '../illustrations/SuitcaseArt';
import { BatcatArt } from '../illustrations/GalaxyArtifacts';
import { WashiTape } from '../ScrapbookDoodles';
import {
  canUnlockSuitcaseBonus,
  type ChapterId,
  type UniverseState,
} from '../../utils/universeState';

interface SuitcaseChapterProps {
  state: UniverseState;
  onOpenSuitcase: () => void;
  onClaimBonus: () => void;
  onNavigate: (id: ChapterId) => void;
}

export function SuitcaseChapter({
  state,
  onOpenSuitcase,
  onClaimBonus,
  onNavigate,
}: SuitcaseChapterProps) {
  const bonusAvailable = canUnlockSuitcaseBonus(state);

  return (
    <main className="relative z-10 mx-auto flex min-h-[calc(100dvh-3.5rem)] w-full max-w-4xl flex-col items-center justify-center px-5 py-10 text-center">
      <p className="font-hand text-xl font-semibold text-[#9a6340]">
        Chapter 01 · The Unexpected Beginning
      </p>

      <h1 className="font-display text-balance mt-2 text-[clamp(1.9rem,4.5vw,3rem)] leading-[1.12] font-semibold text-[#423128]">
        Classified: the beginning of something unexpected.
      </h1>

      <p className="mt-3 max-w-md text-sm text-[#755d50] sm:text-base">
        {state.suitcaseOpened
          ? 'The latches gave way. Not exactly a normal first text.'
          : 'Tap the suitcase to unlatch it and see what started all of this.'}
      </p>

      <div className="paper-shadow relative my-8 -rotate-[1deg] rounded-2xl border border-[#755d50]/15 bg-[#fffdf8] px-5 pb-4 pt-5 transition-transform hover:rotate-0">
        <WashiTape color="#f6d6bb" angle={3} className="absolute -top-2.5 left-1/2 -translate-x-1/2" />
        <SuitcaseArt
          opened={state.suitcaseOpened}
          onClick={!state.suitcaseOpened ? onOpenSuitcase : undefined}
          ariaLabel="Open the classified suitcase"
        />
        {state.batcatMet && (
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            className="pointer-events-none absolute -right-4 bottom-0 sm:-right-10"
          >
            <BatcatArt size={56} />
          </motion.div>
        )}
      </div>

      {!state.suitcaseOpened ? (
        <button
          type="button"
          onClick={onOpenSuitcase}
          className="paper-shadow-sm flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-[#5a4235]/20 bg-[#f6d6bb] px-7 py-3 text-sm font-bold text-[#423128] transition-all hover:-translate-y-0.5 hover:bg-[#fae7a5] active:translate-y-0"
        >
          <span>Open the suitcase</span>
        </button>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key="opened-note"
            initial={{ opacity: 0, y: 18, rotate: 0.6 }}
            animate={{ opacity: 1, y: 0, rotate: 0.6 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="paper-shadow lined-paper relative w-full max-w-xl rounded-2xl border border-[#755d50]/18 p-6 pt-8 text-left sm:p-8 sm:pt-9"
          >
            <WashiTape color="#fae7a5" angle={-2} className="absolute -top-2.5 left-1/2 -translate-x-1/2" />

            <div className="flex items-center justify-between gap-2 border-b border-dashed border-[#9a6340]/30 pb-2.5 text-sm font-semibold text-[#9a6340]">
              <span className="font-hand text-lg">DELULU ENTRY PASS</span>
              <span className="font-hand text-lg">origin · unserious</span>
            </div>

            <p className="font-display mt-5 text-xl leading-relaxed font-medium text-[#423128] sm:text-2xl">
              &ldquo;Imagine meeting someone through the most unserious conversation possible... and somehow, here we are.&rdquo;
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#755d50]">
              Pretending to be a smuggler in the delulu really had no business turning into a friendship this good. No notes. 10/10 accidental decision.
            </p>

            {/* Return-visit world evolution secret slip */}
            {bonusAvailable && (
              <div className="mt-6 border-t border-dashed border-[#755d50]/20 pt-5">
                {!state.suitcaseBonusFound ? (
                  <button
                    type="button"
                    onClick={onClaimBonus}
                    className="flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-xl border border-[#7a6899]/35 bg-[#ded5ee]/55 px-4 py-3 text-left text-sm font-semibold text-[#423128] transition-colors hover:bg-[#ded5ee]/80"
                  >
                    <span className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-[#7a6899]" />
                      Something slipped behind the lining
                    </span>
                    <span className="text-xs font-bold text-[#7a6899]">Read</span>
                  </button>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="-rotate-[0.6deg] rounded-xl border border-[#7a6899]/25 bg-[#ded5ee]/40 p-4"
                  >
                    <div className="font-hand text-base font-semibold text-[#7a6899]">
                      hidden slip found
                    </div>
                    <p className="mt-1 text-sm text-[#423128]">
                      update: still the best accidental smuggling incident of all time. glad you didn&apos;t leave that text on seen.
                    </p>
                  </motion.div>
                )}
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onNavigate('hub')}
                className="min-h-[44px] cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-[#755d50] transition-colors hover:bg-[#755d50]/10 hover:text-[#423128]"
              >
                Back to map
              </button>
              <button
                type="button"
                onClick={() => onNavigate('stickers')}
                className="paper-shadow-sm flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#5a4235]/20 bg-[#ded5ee] px-6 py-2.5 text-sm font-bold text-[#423128] transition-all hover:-translate-y-0.5 hover:bg-[#fae7a5]"
              >
                <span>Next: Sticker Dimension</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </main>
  );
}
