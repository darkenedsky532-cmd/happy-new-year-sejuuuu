import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Ear, MessageCircle } from 'lucide-react';
import { GYAAN_LINES } from '../../data/universeContent';
import { WashiTape } from '../ScrapbookDoodles';
import type { ChapterId, UniverseState } from '../../utils/universeState';

interface GyaanChapterProps {
  state: UniverseState;
  onToggleGyaan: () => void;
  onTapQuiet: (item: 'bubble' | 'listen') => void;
  onNavigate: (id: ChapterId) => void;
}

export function GyaanChapter({
  state,
  onToggleGyaan,
  onTapQuiet,
  onNavigate,
}: GyaanChapterProps) {
  const [visibleLines, setVisibleLines] = useState(state.quietBubbleTapped ? GYAAN_LINES.length : 3);
  const bothTapped = state.quietBubbleTapped && state.quietListenTapped;

  return (
    <main className="relative z-10 mx-auto w-full max-w-3xl px-5 pb-20 pt-10 sm:px-6 lg:pt-12">
      <div className="text-center">
        <p className="font-hand text-xl font-semibold text-[#7a6899]">
          Chapter 05 · The Gyaan Incident
        </p>
        <h1 className="font-display text-balance mt-2 text-[clamp(2rem,4.5vw,3rem)] leading-[1.15] font-semibold text-[#423128]">
          The gyaan distribution system 🫠
        </h1>
      </div>

      {/* Cute butter-yellow taped toggle slip */}
      <div className="paper-shadow-sm relative mx-auto mt-7 flex max-w-md -rotate-[1deg] items-center justify-between gap-4 rounded-2xl border border-[#755d50]/16 bg-[#fff6d6] px-5 py-4 pt-5">
        <WashiTape color="#f1cdd0" angle={2} width="w-16" className="absolute -top-2.5 left-1/2 -translate-x-1/2" />
        <div className="min-w-0">
          <div className="font-hand text-base font-semibold text-[#9a6340]">rishu&apos;s brain default</div>
          <div className="text-sm font-bold text-[#423128]">
            {state.gyaanSwitchedToListen ? 'Just listen mode' : 'Emergency lecture mode'}
          </div>
        </div>
        <button
          type="button"
          onClick={onToggleGyaan}
          className={`min-h-[40px] shrink-0 cursor-pointer rounded-full border border-[#5a4235]/20 px-4 py-1.5 text-xs font-bold transition-colors ${
            state.gyaanSwitchedToListen
              ? 'bg-[#d4e3cc] text-[#423128]'
              : 'bg-[#ded5ee] text-[#423128] hover:bg-[#f1cdd0]'
          }`}
        >
          {state.gyaanSwitchedToListen ? 'Switch back' : 'Turn off gyaan'}
        </button>
      </div>

      {/* Honest handwritten letter feel on lined cream paper */}
      <article className="paper-shadow lined-paper relative mt-9 rotate-[0.4deg] rounded-2xl border border-[#755d50]/18 p-6 pt-9 sm:p-10 sm:pt-10">
        <WashiTape color="#ded5ee" angle={-2} className="absolute -top-2.5 left-10" />
        <div className="space-y-4 text-[15px] leading-[1.85] text-[#423128] sm:text-base">
          {GYAAN_LINES.slice(0, visibleLines).map((line, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              {line}
            </motion.p>
          ))}
        </div>

        {visibleLines < GYAAN_LINES.length && (
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setVisibleLines((v) => Math.min(GYAAN_LINES.length, v + 2))}
              className="paper-shadow-sm min-h-[42px] cursor-pointer rounded-full border border-[#5a4235]/18 bg-[#fae7a5] px-5 py-2 text-xs font-bold text-[#423128] transition-all hover:-translate-y-0.5 hover:bg-[#f6d6bb]"
            >
              Read next lines
            </button>
            <button
              type="button"
              onClick={() => setVisibleLines(GYAAN_LINES.length)}
              className="min-h-[42px] cursor-pointer px-3 py-2 text-xs font-semibold text-[#755d50] hover:text-[#423128]"
            >
              Show whole message
            </button>
          </div>
        )}
      </article>

      {/* The Quiet Interaction — two gently tilted pastel note cards */}
      <section aria-label="Quiet reflection interaction" className="mt-12 text-center">
        <p className="font-hand text-xl font-semibold text-[#755d50]">tap both gently</p>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onTapQuiet('bubble')}
            aria-label="Tap conversation bubble note"
            className={`paper-shadow-sm relative flex min-h-[152px] -rotate-[1.2deg] cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border p-6 pt-7 transition-all hover:rotate-0 hover:-translate-y-0.5 ${
              state.quietBubbleTapped
                ? 'border-[#9a6340]/40 bg-[#fff3cc]'
                : 'border-[#755d50]/16 bg-[#fffdf8] hover:bg-[#fff8df]'
            }`}
          >
            <WashiTape color="#fae7a5" angle={-3} width="w-14" className="absolute -top-2 left-1/2 -translate-x-1/2 h-4" />
            <MessageCircle className="h-7 w-7 text-[#9a6340]" />
            <span className="font-display text-lg font-medium text-[#423128]">
              {state.quietBubbleTapped
                ? 'Sometimes, you don’t need answers.'
                : 'Conversation bubble'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onTapQuiet('listen')}
            aria-label="Tap listening note"
            className={`paper-shadow-sm relative flex min-h-[152px] rotate-[1.2deg] cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border p-6 pt-7 transition-all hover:rotate-0 hover:-translate-y-0.5 ${
              state.quietListenTapped
                ? 'border-[#7a6899]/40 bg-[#ebe4f7]'
                : 'border-[#755d50]/16 bg-[#fffdf8] hover:bg-[#f4f0fa]'
            }`}
          >
            <WashiTape color="#ded5ee" angle={3} width="w-14" className="absolute -top-2 left-1/2 -translate-x-1/2 h-4" />
            <Ear className="h-7 w-7 text-[#7a6899]" />
            <span className="font-display text-lg font-medium text-[#423128]">
              {state.quietListenTapped
                ? 'Sometimes, you just need someone who stays.'
                : 'Listening'}
            </span>
          </button>
        </div>

        {bothTapped && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="font-display text-balance mx-auto mt-10 max-w-xl text-2xl leading-relaxed italic text-[#423128]"
          >
            &ldquo;And for once, you don&apos;t have to be the person who keeps the conversation alive.&rdquo;
          </motion.p>
        )}
      </section>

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
          onClick={() => onNavigate('future')}
          className="paper-shadow-sm flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#5a4235]/20 bg-[#d4e3cc] px-6 py-2.5 text-sm font-bold text-[#423128] transition-all hover:-translate-y-0.5 hover:bg-[#fae7a5]"
        >
          <span>Next: 2027</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </main>
  );
}
