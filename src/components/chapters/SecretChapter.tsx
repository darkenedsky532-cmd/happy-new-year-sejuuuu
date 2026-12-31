import { motion } from 'framer-motion';
import { Lock, Compass, RotateCcw } from 'lucide-react';
import { BatcatArt } from '../illustrations/GalaxyArtifacts';
import { DoodleStar, WashiTape } from '../ScrapbookDoodles';
import {
  getExploredPlayableCount,
  getHiddenClueCount,
  type ChapterId,
  type UniverseState,
} from '../../utils/universeState';

interface SecretChapterProps {
  state: UniverseState;
  onNavigate: (id: ChapterId) => void;
  onOpenReset: () => void;
}

export function SecretChapter({ state, onNavigate, onOpenReset }: SecretChapterProps) {
  const explored = getExploredPlayableCount(state);
  const clues = getHiddenClueCount(state);

  if (!state.secretUnlocked) {
    return (
      <main className="relative z-10 mx-auto flex min-h-[calc(100dvh-3.5rem)] w-full max-w-xl flex-col items-center justify-center px-5 py-12 text-center">
        <div className="paper-shadow relative -rotate-[1deg] rounded-2xl border border-dashed border-[#a99282] bg-[#fffdf8] p-8 pt-10">
          <WashiTape color="#f1cdd0" angle={-2} className="absolute -top-2.5 left-1/2 -translate-x-1/2" />
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#755d50]/20 bg-[#fae7a5]/60">
            <Lock className="h-6 w-6 text-[#9a6340]" />
          </div>
          <h1 className="font-display mt-5 text-3xl font-semibold text-[#423128]">
            Almost awake.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#755d50] sm:text-base">
            Explore a little more and this pocket unlocks on its own. Visit 4 chapters or uncover 3 hidden clues.
          </p>
          <p className="font-hand mt-4 text-xl font-semibold text-[#9a6340]">
            {explored} / 4 chapters · {clues} / 3 clues
          </p>
          <button
            type="button"
            onClick={() => onNavigate('hub')}
            className="paper-shadow-sm mx-auto mt-7 flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#5a4235]/20 bg-[#fae7a5] px-6 py-2.5 text-sm font-bold text-[#423128] transition-all hover:-translate-y-0.5 hover:bg-[#f6d6bb]"
          >
            <Compass className="h-4 w-4 text-[#9a6340]" />
            <span>Return to map</span>
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="relative z-10 mx-auto flex min-h-[calc(100dvh-3.5rem)] w-full max-w-2xl flex-col items-center justify-center px-5 py-14 text-center">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="paper-shadow relative flex w-full flex-col items-center rounded-2xl border border-[#755d50]/18 bg-[#fffdf8] px-6 py-10 pt-12 sm:px-10"
      >
        {/* Inner delicate stitched scrapbook border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-xl border border-dashed border-[#9a6340]/25"
        />

        <WashiTape color="#fae7a5" angle={-2} className="absolute -top-2.5 left-1/2 -translate-x-1/2" />
        <DoodleStar size={22} color="#f1cdd0" className="absolute left-6 top-6 -rotate-12" />
        <DoodleStar size={20} color="#fae7a5" className="absolute right-6 top-7 rotate-12" />

        <p className="font-hand text-xl font-semibold text-[#9a6340]">
          Chapter 07 · The Secret Room
        </p>

        {/* Hand-drawn pastel constellation heart pocket */}
        <div className="relative my-7">
          <svg width="160" height="100" viewBox="0 0 160 100" fill="none" aria-hidden="true">
            <path
              d="M28 58 L56 26 L80 50 L104 26 L132 58 L80 86 Z"
              stroke="#9a6340"
              strokeWidth="1.8"
              strokeOpacity="0.65"
              strokeDasharray="4 3"
              fill="#f1cdd0"
              fillOpacity="0.32"
            />
            {[
              [28, 58],
              [56, 26],
              [80, 50],
              [104, 26],
              [132, 58],
              [80, 86],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="3.6" fill="#fae7a5" stroke="#5a4235" strokeWidth="1.2" />
            ))}
          </svg>
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2">
            <BatcatArt size={52} float={false} />
          </div>
        </div>

        <h1 className="font-display text-balance mt-5 text-[clamp(2rem,5vw,2.9rem)] leading-[1.2] font-semibold text-[#423128]">
          Some things become special without being planned.
        </h1>

        <p className="font-display mt-4 text-xl font-medium italic text-[#9a6340] sm:text-2xl">
          Glad our paths crossed, Sejuuu.
        </p>

        <p className="font-hand mt-6 text-xl font-semibold text-[#755d50]">
          Made with love, by Rishu.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('hub')}
            className="paper-shadow-sm flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#5a4235]/20 bg-[#fae7a5] px-6 py-2.5 text-sm font-bold text-[#423128] transition-all hover:-translate-y-0.5 hover:bg-[#f6d6bb]"
          >
            <Compass className="h-4 w-4 text-[#9a6340]" />
            <span>Back to our scrapbook</span>
          </button>
          <button
            type="button"
            onClick={onOpenReset}
            className="flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#755d50]/20 bg-[#fffdf8] px-5 py-2.5 text-sm font-semibold text-[#755d50] transition-colors hover:bg-[#f1cdd0]/45 hover:text-[#423128]"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Start over</span>
          </button>
        </div>
      </motion.div>
    </main>
  );
}
