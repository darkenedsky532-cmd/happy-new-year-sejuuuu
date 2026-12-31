import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, ArrowUpRight, Sparkles } from 'lucide-react';
import { CHAPTER_META } from '../../data/universeContent';
import {
  getChapterEvolutionHint,
  getExploredPlayableCount,
  getHiddenClueCount,
  getKeepsakeCount,
  TOTAL_KEEPSAKES,
  type ChapterId,
  type UniverseState,
} from '../../utils/universeState';
import { BatcatArt } from '../illustrations/GalaxyArtifacts';
import { StickerArt } from '../illustrations/Stickers';
import { DoodleStar, WashiTape } from '../ScrapbookDoodles';

interface UniverseHubProps {
  state: UniverseState;
  onOpenChapter: (id: ChapterId) => void;
  onDiscoverHubStar: () => void;
}

const ROW_TAPES = ['#fae7a5', '#ded5ee', '#f1cdd0', '#f6d6bb', '#d4e3cc', '#fae7a5', '#f1cdd0'];
const ROW_TILTS = ['-rotate-[0.6deg]', 'rotate-[0.5deg]', '-rotate-[0.4deg]', 'rotate-[0.6deg]', '-rotate-[0.5deg]', 'rotate-[0.4deg]', '-rotate-[0.6deg]'];
const NODE_PASTELS = ['#f6d6bb', '#ded5ee', '#f1cdd0', '#d8e4ec', '#ded5ee', '#d4e3cc', '#fae7a5'];

export function UniverseHub({ state, onOpenChapter, onDiscoverHubStar }: UniverseHubProps) {
  const [batcatMessage, setBatcatMessage] = useState<string | null>(null);
  const explored = getExploredPlayableCount(state);
  const keepsakes = getKeepsakeCount(state);
  const hiddenClues = getHiddenClueCount(state);

  const handleBatcatTap = () => {
    const lines = [
      'hi sejuuu. i followed you here.',
      'psst... did you poke the volcano three times yet?',
      state.secretUnlocked
        ? 'the secret pocket is awake now. go look!'
        : 'keep exploring. the little star on the map is hiding something.',
    ];
    setBatcatMessage(lines[Math.floor(Math.random() * lines.length)]);
  };

  // Trail lines connecting the 7 chapter stickers
  const edges: [number, number][] = [
    [0, 2],
    [1, 2],
    [2, 3],
    [2, 4],
    [3, 5],
    [4, 5],
    [0, 6],
    [1, 6],
  ];

  return (
    <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col px-4 pb-16 pt-8 sm:px-6 lg:pt-11">
      {/* Intro heading + handwritten progress note */}
      <div className="flex flex-col gap-4 border-b border-dashed border-[#755d50]/25 pb-7 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-hand text-xl font-semibold text-[#9a6340]">
            Another chapter we didn&apos;t plan
          </p>
          <h1 className="font-display text-balance mt-1 text-[clamp(2rem,4.5vw,3.1rem)] leading-[1.1] font-semibold text-[#423128]">
            Pick any page to explore.
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#755d50] sm:text-base">
            It remembers where you&apos;ve been. Coming back to places after exploring other chapters can reveal little extras.
          </p>
        </div>

        <div className="paper-shadow-sm inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 self-start rounded-xl border border-[#755d50]/15 bg-[#fffdf8] px-4 py-2 text-xs font-semibold text-[#755d50] md:self-auto -rotate-[0.8deg]">
          <span className="text-[#423128]">{explored} / 6 chapters</span>
          <span aria-hidden="true">·</span>
          <span>{keepsakes} / {TOTAL_KEEPSAKES} keepsakes</span>
          <span aria-hidden="true">·</span>
          <span>{hiddenClues} / 5 clues</span>
        </div>
      </div>

      {/* Two-page open scrapbook spread */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Page: Dot-grid Scrapbook Map */}
        <section
          aria-label="Scrapbook memory map"
          className="paper-shadow dot-grid relative rounded-2xl border border-[#755d50]/18 bg-[#fffdf8] p-4 pt-6 lg:col-span-6 lg:-rotate-[0.6deg]"
        >
          <WashiTape color="#d4e3cc" angle={-2} className="absolute -top-2.5 left-1/2 -translate-x-1/2" />

          <div className="mb-2 flex items-center justify-between px-2 pt-1">
            <span className="font-hand text-xl font-semibold text-[#423128]">our little map</span>
            <span className="text-xs font-semibold text-[#755d50]">
              {state.secretUnlocked ? 'All pages open!' : 'Tap any sticker node'}
            </span>
          </div>

          <div className="relative aspect-[5/4] w-full">
            {/* Hidden clickable bonus golden star doodle */}
            <button
              type="button"
              onClick={onDiscoverHubStar}
              aria-label={state.hubStarFound ? 'Hidden star discovered' : 'Inspect little golden star'}
              className="hover-wiggle absolute left-[36%] top-[17%] z-20 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full"
            >
              <DoodleStar
                size={state.hubStarFound ? 28 : 22}
                color={state.hubStarFound ? '#fae7a5' : '#f5d98a'}
                className={state.hubStarFound ? 'drop-shadow-sm' : 'opacity-85'}
              />
            </button>

            {/* Hand-drawn dashed trail lines */}
            <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
              {edges.map(([a, b]) => {
                const start = CHAPTER_META[a];
                const end = CHAPTER_META[b];
                const lit =
                  state.visitedChapters.includes(start.id) || state.visitedChapters.includes(end.id);
                return (
                  <line
                    key={`${a}-${b}`}
                    x1={start.coords.x}
                    y1={start.coords.y}
                    x2={end.coords.x}
                    y2={end.coords.y}
                    stroke={lit ? '#9a6340' : '#b8a596'}
                    strokeOpacity={lit ? 0.55 : 0.35}
                    strokeWidth={lit ? '0.65' : '0.45'}
                    strokeDasharray="1.8 1.8"
                  />
                );
              })}
            </svg>

            {/* World-evolution mini sticker tucked in corner */}
            {state.discoveredStickers.length >= 2 && (
              <div className="pointer-events-none absolute bottom-2 left-2 -rotate-12 opacity-90">
                <StickerArt id="crown" size={44} />
              </div>
            )}

            {/* Sticker nodes */}
            {CHAPTER_META.map((ch, idx) => {
              const visited = state.visitedChapters.includes(ch.id);
              const isSecret = ch.id === 'secret';
              const locked = isSecret && !state.secretUnlocked;
              const hint = getChapterEvolutionHint(state, ch.id);

              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onOpenChapter(ch.id)}
                  style={{ left: `${ch.coords.x}%`, top: `${ch.coords.y}%` }}
                  aria-label={`${ch.title}${visited ? ' (visited)' : ''}${locked ? ' (locked)' : ''}`}
                  className="hover-wiggle group absolute z-10 flex min-h-[44px] min-w-[44px] -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center gap-1 rounded-xl p-1"
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full border-2 text-xs font-bold shadow-sm transition-transform group-hover:scale-110 ${
                      locked
                        ? 'border-dashed border-[#a99282] bg-[#f2e8d6] text-[#755d50]'
                        : visited
                          ? 'border-[#5a4235] text-[#423128]'
                          : 'border-[#755d50]/55 text-[#423128]'
                    }`}
                    style={
                      !locked
                        ? {
                            backgroundColor: NODE_PASTELS[idx % NODE_PASTELS.length],
                            boxShadow: hint ? `0 0 0 3px ${NODE_PASTELS[idx % NODE_PASTELS.length]}90` : undefined,
                          }
                        : undefined
                    }
                  >
                    {locked ? <Lock className="h-3.5 w-3.5" /> : ch.number}
                  </span>
                  <span className="whitespace-nowrap rounded-md border border-[#755d50]/15 bg-[#fffdf8]/95 px-2 py-0.5 text-[11px] font-bold text-[#423128] shadow-xs">
                    {ch.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Batcat recurring companion inside hub */}
          {state.batcatMet && (
            <div className="mt-2 flex items-center justify-end gap-3 border-t border-dashed border-[#755d50]/20 pt-3">
              {batcatMessage && (
                <motion.p
                  key={batcatMessage}
                  initial={{ opacity: 0, x: 6 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="font-hand rounded-xl bg-[#ded5ee]/55 px-3 py-1 text-right text-lg text-[#423128]"
                >
                  {batcatMessage}
                </motion.p>
              )}
              <button
                type="button"
                onClick={handleBatcatTap}
                aria-label="Talk to Batcat companion"
                className="hover-wiggle flex cursor-pointer items-center gap-1 rounded-xl p-1"
              >
                <BatcatArt size={46} />
              </button>
            </div>
          )}
        </section>

        {/* Right Page: Slightly tilted taped paper-scrap chapter tabs */}
        <section aria-label="Chapters list" className="flex flex-col gap-3.5 lg:col-span-6">
          {CHAPTER_META.map((ch, idx) => {
            const visited = state.visitedChapters.includes(ch.id);
            const isSecret = ch.id === 'secret';
            const locked = isSecret && !state.secretUnlocked;
            const hint = getChapterEvolutionHint(state, ch.id);

            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onOpenChapter(ch.id)}
                className={`paper-shadow-sm group relative flex min-h-[76px] w-full cursor-pointer items-start justify-between gap-4 rounded-2xl border border-[#755d50]/15 bg-[#fffdf8] px-5 py-4 text-left transition-all duration-200 hover:rotate-0 hover:-translate-y-0.5 hover:bg-[#fffaf0] ${ROW_TILTS[idx % ROW_TILTS.length]}`}
              >
                {/* Tiny colored tape corner */}
                <WashiTape
                  color={ROW_TAPES[idx % ROW_TAPES.length]}
                  angle={idx % 2 === 0 ? -6 : 5}
                  width="w-12"
                  className="absolute -top-2 right-7 h-3.5 opacity-80"
                />

                <div className="flex min-w-0 items-start gap-3.5">
                  <span
                    className="font-hand mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#755d50]/20 text-base font-bold text-[#423128]"
                    style={{ backgroundColor: locked ? '#f2e8d6' : NODE_PASTELS[idx % NODE_PASTELS.length] }}
                  >
                    {locked ? <Lock className="h-3.5 w-3.5 text-[#755d50]" /> : ch.number}
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-display text-lg font-semibold text-[#423128] transition-colors group-hover:text-[#9a6340]">
                      {ch.title}
                    </h2>
                    <p className="mt-0.5 text-sm text-[#755d50]">{ch.subtitle}</p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs font-semibold">
                      <span className={visited ? 'text-[#9a6340]' : 'text-[#755d50]/80'}>
                        {locked
                          ? 'Locked — explore 4 chapters or 3 clues'
                          : visited
                            ? 'Visited'
                            : 'Unopened'}
                      </span>
                      {hint && !locked && (
                        <>
                          <span aria-hidden="true" className="text-[#755d50]/45">
                            ·
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#ded5ee]/55 px-2 py-0.5 text-[#423128]">
                            <Sparkles className="h-3 w-3 text-[#7a6899]" />
                            {hint}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f2e8d6]/70 text-[#755d50] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#423128]">
                  {locked ? <Lock className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                </span>
              </button>
            );
          })}

          {state.hubStarFound && (
            <p className="font-hand pt-2 text-center text-lg font-semibold text-[#9a6340]">
              You found the little golden star on the map! Clue counted ✨
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
