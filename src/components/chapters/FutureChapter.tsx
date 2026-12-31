import { motion } from 'framer-motion';
import { ArrowRight, Lock, Sparkles } from 'lucide-react';
import { FUTURE_PAGES } from '../../data/universeContent';
import { DoodleStar, WashiTape } from '../ScrapbookDoodles';
import type { ChapterId, UniverseState } from '../../utils/universeState';

interface FutureChapterProps {
  state: UniverseState;
  onChangePage: (index: number) => void;
  onUpdateNote: (note: string) => void;
  onNavigate: (id: ChapterId) => void;
}

export function FutureChapter({
  state,
  onChangePage,
  onUpdateNote,
  onNavigate,
}: FutureChapterProps) {
  const isCustomPage = state.futurePageIndex === FUTURE_PAGES.length;
  const currentPage = !isCustomPage ? FUTURE_PAGES[state.futurePageIndex] : null;

  return (
    <main className="relative z-10 mx-auto w-full max-w-4xl px-5 pb-20 pt-10 sm:px-6 lg:pt-12">
      {/* Fresh diary open doorway visual */}
      <div className="flex flex-col items-center text-center">
        <p className="font-hand text-xl font-semibold text-[#6d8a64]">
          Chapter 06 · The Unwritten Chapter
        </p>

        <div className="relative my-5 flex items-center justify-center" aria-hidden="true">
          <div
            className="absolute h-44 w-44 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(250, 231, 165, 0.65) 0%, rgba(212, 227, 204, 0.35) 55%, transparent 80%)',
            }}
          />
          <svg width="132" height="162" viewBox="0 0 132 164" fill="none" className="relative z-10">
            <path d="M18 156 V66 C18 32 40 12 66 12 C92 12 114 32 114 66 V156 Z" fill="#fffdf8" stroke="#5a4235" strokeWidth="2" />
            <path
              d="M24 156 V66 C24 36 43 18 66 18 C89 18 108 36 108 66 V156"
              fill="#fff3c4"
              stroke="#9a6340"
              strokeWidth="1.6"
            />
            {/* Slightly open sage wooden door panel */}
            <path d="M24 156 L58 144 V30 L24 66 Z" fill="#d4e3cc" stroke="#5a4235" strokeWidth="2" strokeLinejoin="round" />
            {/* Warm sunlit path */}
            <path d="M58 144 L108 156 L92 164 L36 164 Z" fill="#fae7a5" opacity="0.65" />
            <circle cx="48" cy="96" r="2.8" fill="#fae7a5" stroke="#5a4235" strokeWidth="1.2" />
          </svg>
          <DoodleStar size={20} color="#fae7a5" className="absolute -right-2 top-5" />
          <DoodleStar size={16} color="#f1cdd0" className="absolute -left-2 bottom-8" />
        </div>

        <h1 className="font-display text-[clamp(3.2rem,9vw,5.2rem)] leading-none font-semibold tracking-tight text-[#423128]">
          2027
        </h1>
        <p className="text-balance mt-4 max-w-xl text-base leading-relaxed text-[#755d50] sm:text-lg">
          Another year. More ridiculous conversations. More stickers. More inside jokes. More memories we haven&apos;t even imagined yet.
        </p>
      </div>

      {/* Fresh open diary notebook */}
      <section aria-label="2027 blank pages" className="paper-shadow lined-paper relative mt-10 -rotate-[0.4deg] rounded-2xl border border-[#755d50]/18 p-5 pt-8 sm:p-8 sm:pt-9">
        <WashiTape color="#d4e3cc" angle={-2} className="absolute -top-2.5 left-1/2 -translate-x-1/2" />

        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[#755d50]/25 pb-3">
          <span className="font-hand text-xl font-semibold text-[#6d8a64]">open diary</span>
          <div className="flex flex-wrap gap-1.5">
            {FUTURE_PAGES.map((p, idx) => (
              <button
                key={p.title}
                type="button"
                onClick={() => onChangePage(idx)}
                className={`min-h-[36px] cursor-pointer rounded-full border px-3.5 py-1 text-xs font-bold transition-colors ${
                  state.futurePageIndex === idx
                    ? 'border-[#5a4235]/20 bg-[#d4e3cc] text-[#423128]'
                    : 'border-[#755d50]/15 bg-[#fffdf8] text-[#755d50] hover:text-[#423128]'
                }`}
              >
                {idx + 1}
              </button>
            ))}
            <button
              type="button"
              onClick={() => onChangePage(FUTURE_PAGES.length)}
              className={`min-h-[36px] cursor-pointer rounded-full border px-3.5 py-1 text-xs font-bold transition-colors ${
                isCustomPage
                  ? 'border-[#5a4235]/20 bg-[#fae7a5] text-[#423128]'
                  : 'border-[#755d50]/15 bg-[#fffdf8] text-[#755d50] hover:text-[#423128]'
              }`}
            >
              Your page
            </button>
          </div>
        </div>

        {currentPage ? (
          <motion.div
            key={currentPage.title}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="min-h-[120px]"
          >
            <div className="font-hand text-lg font-semibold text-[#9a6340]">{currentPage.title}</div>
            <h2 className="font-display mt-1 text-2xl font-semibold text-[#423128]">
              {currentPage.heading}
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#755d50] sm:text-base">
              {currentPage.body}
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="custom-page"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="min-h-[120px]"
          >
            <label htmlFor="future-note" className="font-display block text-xl font-semibold text-[#423128]">
              Leave a tiny note for 2027
            </label>
            <p className="mt-1 text-xs font-medium text-[#755d50]">
              Saved only on this device. Nobody else sees it.
            </p>
            <textarea
              id="future-note"
              value={state.futureNote}
              onChange={(e) => onUpdateNote(e.target.value)}
              maxLength={280}
              rows={3}
              placeholder="Write something silly, a goal, or just 'ouuuuuu'..."
              className="mt-3 w-full resize-none rounded-xl border border-[#755d50]/20 bg-[#fffdf8] px-4 py-3 text-sm text-[#423128] placeholder:text-[#755d50]/55 focus:border-[#9a6340] focus:outline-none"
            />
          </motion.div>
        )}
      </section>

      {/* Warm New Year wish card */}
      <article className="paper-shadow-sm relative mx-auto mt-12 max-w-2xl rotate-[0.6deg] space-y-4 rounded-2xl border border-[#755d50]/15 bg-[#fff8e3] p-7 pt-9 text-center sm:p-9">
        <WashiTape color="#fae7a5" angle={2} className="absolute -top-2.5 left-1/2 -translate-x-1/2" />
        <h2 className="font-display text-2xl font-semibold text-[#423128] sm:text-3xl">
          Happy New Year, Sejuuu. 🫂
        </h2>
        <p className="text-base leading-relaxed text-[#5a4235]">
          I don&apos;t know what this year has planned for us, but i hope it gives us plenty of reasons to laugh, plenty of random conversations, and a whole lot of memories.
        </p>
        <p className="font-display text-lg font-medium italic text-[#9a6340] sm:text-xl">
          And hey, you don&apos;t have to leave the last message every time. I&apos;ll stay too. 😊
        </p>
      </article>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#755d50]/25 pt-6">
        <button
          type="button"
          onClick={() => onNavigate('hub')}
          className="min-h-[44px] cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-[#755d50] hover:bg-[#755d50]/10 hover:text-[#423128]"
        >
          Back to map
        </button>
        <button
          type="button"
          onClick={() => onNavigate('secret')}
          className="paper-shadow-sm flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#5a4235]/20 bg-[#fae7a5] px-6 py-2.5 text-sm font-bold text-[#423128] transition-all hover:-translate-y-0.5 hover:bg-[#f1cdd0]"
        >
          {state.secretUnlocked ? (
            <>
              <Sparkles className="h-4 w-4 text-[#9a6340]" />
              <span>Open Secret Room</span>
              <ArrowRight className="h-4 w-4" />
            </>
          ) : (
            <>
              <Lock className="h-4 w-4 text-[#755d50]" />
              <span>Secret Room</span>
            </>
          )}
        </button>
      </div>
    </main>
  );
}
