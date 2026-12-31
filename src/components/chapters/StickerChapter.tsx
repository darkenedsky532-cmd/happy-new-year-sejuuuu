import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { STICKER_ITEMS, STRETCH_WORDS } from '../../data/universeContent';
import { StickerArt } from '../illustrations/Stickers';
import { DoodleStar, WashiTape } from '../ScrapbookDoodles';
import {
  elongateWord,
  type ChapterId,
  type StickerId,
  type UniverseState,
} from '../../utils/universeState';

interface ChatBubble {
  id: number;
  sender: 'sejuu' | 'rishu';
  stickerId?: StickerId;
  text: string;
}

interface StickerChapterProps {
  state: UniverseState;
  onDiscoverSticker: (id: StickerId) => void;
  onStretchWord: (level: number) => void;
  onNavigate: (id: ChapterId) => void;
}

const STICKER_TILTS = ['-rotate-2', 'rotate-2', '-rotate-1', 'rotate-[2.5deg]', '-rotate-[2.5deg]', 'rotate-1'];

export function StickerChapter({
  state,
  onDiscoverSticker,
  onStretchWord,
  onNavigate,
}: StickerChapterProps) {
  const [selectedSticker, setSelectedSticker] = useState<StickerId>('crown');
  const [chatFeed, setChatFeed] = useState<ChatBubble[]>([
    { id: 1, sender: 'rishu', text: 'sent you a whole paragraph explaining my point...' },
  ]);
  const [wordIndex, setWordIndex] = useState(0);
  const [stretchLevel, setStretchLevel] = useState(2);

  const activeWord = STRETCH_WORDS[wordIndex];
  const stretchedText = elongateWord(activeWord.base, stretchLevel);
  const activeMeta = STICKER_ITEMS.find((s) => s.id === selectedSticker) ?? STICKER_ITEMS[0];

  const handleStickerTap = (id: StickerId) => {
    setSelectedSticker(id);
    onDiscoverSticker(id);
    const meta = STICKER_ITEMS.find((s) => s.id === id);
    if (!meta) return;

    setChatFeed((prev) => {
      const nextId = (prev[prev.length - 1]?.id ?? 0) + 1;
      const updated: ChatBubble[] = [
        ...prev,
        { id: nextId, sender: 'sejuu', stickerId: id, text: meta.reveal },
        { id: nextId + 1, sender: 'rishu', text: meta.replyFromRishu },
      ];
      return updated.slice(-5);
    });
  };

  const handleStretchMore = () => {
    const next = Math.min(10, stretchLevel + 1);
    setStretchLevel(next);
    onStretchWord(next);
  };

  const stretchReaction =
    stretchLevel >= 8
      ? 'okay stoppppp that is way too many letters 😭'
      : stretchLevel >= 5
        ? 'classic sejuuu energy detected'
        : stretchLevel >= 3
          ? 'getting warmer... keep going'
          : 'tap Stretch to lengthen it';

  return (
    <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-12 pt-6 sm:px-6 lg:pt-8">
      <div className="max-w-2xl">
        <p className="font-hand text-xl font-semibold text-[#7a6899]">
          Chapter 02 · The Sticker Dimension
        </p>
        <h1 className="font-display text-balance mt-1 text-[clamp(1.85rem,4vw,2.75rem)] leading-[1.1] font-semibold text-[#423128]">
          Whole conversations without typing a single word.
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#755d50] sm:text-base">
          Some people teach you new languages. You taught me how to reply with one absurd sticker and walk away.
        </p>
      </div>

      {/* Two-page playful sticker journal spread */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Interactive Dot-Grid Chat Diary */}
        <section
          aria-label="Interactive sticker conversation"
          className="paper-shadow dot-grid relative flex flex-col rounded-2xl border border-[#755d50]/16 bg-[#fffdf8] p-4 pt-6 sm:p-5 sm:pt-7 lg:col-span-7 lg:-rotate-[0.4deg]"
        >
          <WashiTape color="#ded5ee" angle={-2} className="absolute -top-2.5 left-12" />

          <div className="mb-3 flex items-center justify-between border-b border-dashed border-[#755d50]/20 pb-2.5 text-xs font-semibold text-[#755d50]">
            <span className="font-hand text-lg text-[#423128]">late-night sticker thread</span>
            <span>
              {state.discoveredStickers.length} / {STICKER_ITEMS.length} unlocked
            </span>
          </div>

          <div className="flex h-[340px] flex-col gap-2.5 overflow-y-auto pr-1 sm:h-[380px]">
            <AnimatePresence initial={false}>
              {chatFeed.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  className={`flex max-w-[88%] flex-col ${
                    msg.sender === 'sejuu' ? 'self-end items-end' : 'self-start items-start'
                  }`}
                >
                  {msg.stickerId && (
                    <div className="mb-1 drop-shadow-sm">
                      <StickerArt id={msg.stickerId} size={68} />
                    </div>
                  )}
                  <div
                    className={`rounded-2xl border border-[#755d50]/14 px-3.5 py-2 text-sm leading-relaxed text-[#423128] ${
                      msg.sender === 'sejuu' ? 'bg-[#ded5ee]/65' : 'bg-[#f6e8d5]'
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Active sticker quote highlight */}
          <div className="mt-4 rounded-xl border border-[#755d50]/15 bg-[#fff9e8] p-3.5">
            <div className="font-hand text-base font-semibold" style={{ color: activeMeta.accent }}>
              {activeMeta.label} · {activeMeta.mood}
            </div>
            <p className="mt-0.5 text-sm font-semibold text-[#423128]">{activeMeta.reveal}</p>
          </div>
        </section>

        {/* Sticker Sheet + Scratch Pad */}
        <section aria-label="Sticker picker" className="flex flex-col gap-5 lg:col-span-5">
          <div className="paper-shadow relative rounded-2xl border border-[#755d50]/16 bg-[#fffdf8] p-4 pt-6 lg:rotate-[0.6deg]">
            <WashiTape color="#f1cdd0" angle={3} className="absolute -top-2.5 right-10" />
            <div className="mb-3 flex items-center justify-between text-xs font-semibold text-[#755d50]">
              <span>Tap any sticker to send it</span>
              <span className="inline-flex items-center gap-1">
                <DoodleStar size={14} color="#fae7a5" />
                {state.stickerRepliesSent} sent
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {STICKER_ITEMS.map((sticker, idx) => {
                const discovered = state.discoveredStickers.includes(sticker.id);
                const active = selectedSticker === sticker.id;
                return (
                  <motion.button
                    key={sticker.id}
                    type="button"
                    whileTap={{ scale: 0.9, rotate: -6 }}
                    onClick={() => handleStickerTap(sticker.id)}
                    aria-label={`Send ${sticker.label} sticker`}
                    className={`hover-wiggle flex cursor-pointer flex-col items-center justify-center rounded-2xl border p-2 transition-colors ${
                      STICKER_TILTS[idx % STICKER_TILTS.length]
                    } ${
                      active
                        ? 'border-[#7a6899] bg-[#ded5ee]/45 shadow-sm'
                        : discovered
                          ? 'border-[#755d50]/18 bg-[#fbf6ec] hover:bg-[#fae7a5]/35'
                          : 'border-dashed border-[#a99282]/60 bg-[#f7f0e4]/70 hover:bg-[#fae7a5]/25'
                    }`}
                  >
                    <StickerArt id={sticker.id} size={58} />
                    <span className="mt-1 w-full truncate text-center text-[11px] font-bold text-[#423128]">
                      {sticker.shortLabel}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Extra Letterssssss Butter-Yellow Scratch Pad */}
          <div className="paper-shadow relative rounded-2xl border border-[#755d50]/16 bg-[#fff6d6] p-5 pt-6 lg:-rotate-[0.7deg]">
            <WashiTape color="#d4e3cc" angle={-2} className="absolute -top-2.5 left-1/2 -translate-x-1/2" />
            <div className="flex items-center justify-between text-xs">
              <span className="font-hand text-lg font-semibold text-[#9a6340]">the extra letterssssss lab</span>
              <button
                type="button"
                onClick={() => setStretchLevel(1)}
                className="flex cursor-pointer items-center gap-1 rounded-full px-2 py-1 font-semibold text-[#755d50] hover:bg-[#755d50]/10 hover:text-[#423128]"
                aria-label="Reset word stretch"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {STRETCH_WORDS.map((item, idx) => (
                <button
                  key={item.base}
                  type="button"
                  onClick={() => {
                    setWordIndex(idx);
                    setStretchLevel(2);
                  }}
                  className={`min-h-[38px] cursor-pointer rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                    wordIndex === idx
                      ? 'border-[#5a4235]/25 bg-[#f6d6bb] text-[#423128]'
                      : 'border-[#755d50]/15 bg-[#fffdf8] text-[#755d50] hover:text-[#423128]'
                  }`}
                >
                  {item.base}
                </button>
              ))}
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-dashed border-[#9a6340]/35 bg-[#fffdf8] px-4 py-5 text-center">
              <motion.p
                key={`${wordIndex}-${stretchLevel}`}
                initial={{ scale: 0.92 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                className="font-display break-all text-2xl font-semibold text-[#423128] sm:text-3xl"
              >
                {stretchedText}
              </motion.p>
              <p className="mt-2 text-xs font-semibold text-[#755d50]">{stretchReaction}</p>
            </div>

            <button
              type="button"
              onClick={handleStretchMore}
              className="paper-shadow-sm mt-4 flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-full border border-[#5a4235]/20 bg-[#ded5ee] px-5 py-2.5 text-sm font-bold text-[#423128] transition-all hover:-translate-y-0.5 hover:bg-[#f1cdd0] active:translate-y-0"
            >
              Stretch it more
            </button>
          </div>
        </section>
      </div>

      {/* Navigation */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#755d50]/25 pt-6">
        <button
          type="button"
          onClick={() => onNavigate('hub')}
          className="min-h-[44px] cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-[#755d50] hover:bg-[#755d50]/10 hover:text-[#423128]"
        >
          Back to map
        </button>
        <button
          type="button"
          onClick={() => onNavigate('galaxy')}
          className="paper-shadow-sm flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#5a4235]/20 bg-[#f1cdd0] px-6 py-2.5 text-sm font-bold text-[#423128] transition-all hover:-translate-y-0.5 hover:bg-[#fae7a5]"
        >
          <span>Next: Inside Joke Galaxy</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </main>
  );
}
