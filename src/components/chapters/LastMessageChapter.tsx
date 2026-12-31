import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { StickerArt } from '../illustrations/Stickers';
import { DoodleStar, WashiTape } from '../ScrapbookDoodles';
import type { ChapterId, LastMessageChoice, UniverseState } from '../../utils/universeState';

interface LastMessageChapterProps {
  state: UniverseState;
  onComplete: (choice: LastMessageChoice) => void;
  onNavigate: (id: ChapterId) => void;
}

const STORY_STEPS = [
  { sender: 'rishu' as const, text: 'okay i should probably sleep soon' },
  { sender: 'sejuu' as const, text: 'haan go sleep properly' },
  { sender: 'rishu' as const, text: 'goodnight sejuuu' },
  { sender: 'rishu' as const, text: '— conversation could just end here —', system: true },
];

export function LastMessageChapter({ state, onComplete, onNavigate }: LastMessageChapterProps) {
  const [phase, setPhase] = useState<'chat' | 'pause' | 'question'>(
    state.lastMessageCompleted ? 'question' : 'chat',
  );
  const [visibleCount, setVisibleCount] = useState(state.lastMessageCompleted ? STORY_STEPS.length : 1);
  const [picked, setPicked] = useState<LastMessageChoice | null>(state.lastMessageChoice);

  const handleChoose = (choice: LastMessageChoice) => {
    setPicked(choice);
    onComplete(choice);
    setPhase('pause');
  };

  return (
    <main className="relative z-10 mx-auto flex min-h-[calc(100dvh-3.5rem)] w-full max-w-3xl flex-col items-center justify-center px-5 py-12">
      <div className="mb-8 text-center">
        <p className="font-hand text-xl font-semibold text-[#5b7d9a]">
          Chapter 04 · The Little Things About You
        </p>
        {phase === 'chat' && (
          <h1 className="font-display text-balance mt-2 text-[clamp(1.9rem,4.5vw,2.8rem)] leading-[1.15] font-semibold text-[#423128]">
            The last message.
          </h1>
        )}
      </div>

      <AnimatePresence mode="wait">
        {phase === 'chat' && (
          <motion.section
            key="chat-phase"
            initial={{ opacity: 0, y: 12, rotate: -0.5 }}
            animate={{ opacity: 1, y: 0, rotate: -0.5 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45 }}
            aria-label="Late night conversation"
            className="paper-shadow relative w-full max-w-lg rounded-2xl border border-[#755d50]/16 bg-[#fffdf8] p-5 pt-8 sm:p-7 sm:pt-8"
          >
            <WashiTape color="#f6d6bb" angle={-2} className="absolute -top-2.5 left-1/2 -translate-x-1/2" />

            <div className="flex flex-col gap-3">
              {STORY_STEPS.slice(0, visibleCount).map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className={
                    line.system
                      ? 'font-hand my-2 text-center text-lg text-[#755d50]'
                      : line.sender === 'sejuu'
                        ? 'max-w-[82%] self-end rounded-2xl border border-[#755d50]/15 bg-[#f6d6bb]/65 px-4 py-2.5 text-sm font-medium text-[#423128]'
                        : 'max-w-[82%] self-start rounded-2xl border border-[#755d50]/12 bg-[#f2e8d6] px-4 py-2.5 text-sm font-medium text-[#423128]'
                  }
                >
                  {line.text}
                </motion.div>
              ))}
            </div>

            {visibleCount < STORY_STEPS.length ? (
              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => Math.min(STORY_STEPS.length, c + 1))}
                  className="paper-shadow-sm min-h-[44px] cursor-pointer rounded-full border border-[#5a4235]/20 bg-[#fae7a5] px-6 py-2.5 text-sm font-bold text-[#423128] transition-all hover:-translate-y-0.5 hover:bg-[#f6d6bb]"
                >
                  Next message
                </button>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-7 border-t border-dashed border-[#755d50]/25 pt-5 text-center"
              >
                <p className="text-sm leading-relaxed text-[#755d50]">
                  Still, somehow, you usually leave something behind so nobody feels ignored. Pick how this ends:
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleChoose('text')}
                    className="min-h-[44px] cursor-pointer rounded-full border border-[#5a4235]/15 bg-[#d8e4ec] px-4 py-2 text-sm font-bold text-[#423128] transition-transform hover:-translate-y-0.5 hover:bg-[#c5d7e3]"
                  >
                    Leave a quick text
                  </button>
                  <button
                    type="button"
                    onClick={() => handleChoose('reaction')}
                    className="min-h-[44px] cursor-pointer rounded-full border border-[#5a4235]/15 bg-[#fae7a5] px-4 py-2 text-sm font-bold text-[#423128] transition-transform hover:-translate-y-0.5 hover:bg-[#f5dc84]"
                  >
                    Leave a reaction
                  </button>
                  <button
                    type="button"
                    onClick={() => handleChoose('sticker')}
                    className="min-h-[44px] cursor-pointer rounded-full border border-[#5a4235]/15 bg-[#ded5ee] px-4 py-2 text-sm font-bold text-[#423128] transition-transform hover:-translate-y-0.5 hover:bg-[#cfc2e6]"
                  >
                    Drop a sticker
                  </button>
                </div>
              </motion.div>
            )}
          </motion.section>
        )}

        {phase === 'pause' && (
          <motion.section
            key="pause-phase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="paper-shadow lined-paper relative flex w-full max-w-xl rotate-[0.5deg] flex-col items-center rounded-2xl border border-[#755d50]/16 px-6 py-10 text-center sm:px-10"
          >
            <WashiTape color="#f1cdd0" angle={2} className="absolute -top-2.5 left-1/2 -translate-x-1/2" />

            {/* Echo of the chosen final message softly settling */}
            <motion.div
              initial={{ opacity: 0.95, scale: 1 }}
              animate={{ opacity: 0.65, scale: 0.95 }}
              transition={{ duration: 1.2 }}
              className="mb-8"
            >
              {picked === 'sticker' ? (
                <StickerArt id="teacup" size={76} />
              ) : (
                <div className="rounded-2xl border border-[#755d50]/15 bg-[#f6d6bb]/65 px-5 py-2.5 text-sm font-semibold text-[#423128]">
                  {picked === 'reaction' ? '🫂' : 'goodnight, sleep well okay?'}
                </div>
              )}
            </motion.div>

            <h1 className="font-display text-balance text-[clamp(1.7rem,4.4vw,2.45rem)] leading-[1.32] font-medium text-[#423128]">
              You&apos;re always finding a way to make sure someone doesn&apos;t feel ignored.
            </h1>

            <button
              type="button"
              onClick={() => setPhase('question')}
              className="paper-shadow-sm mt-10 min-h-[44px] cursor-pointer rounded-full border border-[#5a4235]/20 bg-[#fffdf8] px-6 py-2.5 text-sm font-bold text-[#423128] transition-all hover:-translate-y-0.5 hover:bg-[#fae7a5]"
            >
              Tap to continue
            </button>
          </motion.section>
        )}

        {phase === 'question' && (
          <motion.section
            key="question-phase"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="paper-shadow lined-paper relative flex w-full max-w-xl -rotate-[0.4deg] flex-col items-center rounded-2xl border border-[#755d50]/16 px-6 py-10 text-center sm:px-10"
          >
            <WashiTape color="#f6d6bb" angle={-2} className="absolute -top-2.5 left-1/2 -translate-x-1/2" />
            <DoodleStar size={20} color="#fae7a5" className="mb-4" />

            <p className="text-base leading-relaxed text-[#755d50] sm:text-lg">
              You&apos;re always finding a way to make sure someone doesn&apos;t feel ignored.
            </p>

            <h1 className="font-display text-balance mt-5 text-[clamp(1.85rem,4.6vw,2.7rem)] leading-[1.26] font-semibold italic text-[#423128]">
              But I wonder... who makes sure you feel heard?
            </h1>

            <p className="mt-7 max-w-md text-sm leading-relaxed text-[#755d50]">
              Not because anything is wrong with you. Just because people who care that quietly deserve to be checked on, too.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setVisibleCount(1);
                  setPhase('chat');
                }}
                className="min-h-[44px] cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-[#755d50] hover:bg-[#755d50]/10 hover:text-[#423128]"
              >
                Replay scene
              </button>
              <button
                type="button"
                onClick={() => onNavigate('gyaan')}
                className="paper-shadow-sm flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#5a4235]/20 bg-[#ded5ee] px-6 py-2.5 text-sm font-bold text-[#423128] transition-all hover:-translate-y-0.5 hover:bg-[#fae7a5]"
              >
                <span>Next: One honest admission</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}
