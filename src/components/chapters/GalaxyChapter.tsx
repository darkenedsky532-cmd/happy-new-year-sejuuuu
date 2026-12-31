import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { GALAXY_ITEMS } from '../../data/universeContent';
import {
  BatcatArt,
  CassetteArt,
  ChuzaaArt,
  HoneyArt,
  KnifeArt,
  VolcanoArt,
} from '../illustrations/GalaxyArtifacts';
import { WashiTape } from '../ScrapbookDoodles';
import type { ChapterId, GalaxyObjectId, UniverseState } from '../../utils/universeState';

interface GalaxyChapterProps {
  state: UniverseState;
  onInteractObject: (id: GalaxyObjectId) => void;
  onCassetteToggle: (spinning: boolean) => void;
  onNavigate: (id: ChapterId) => void;
}

const ERUPTION_PARTICLES = ['OUUU', 'BOOM', '✦', 'AHAHA', 'VOLCANO', '★', 'NOOO', '✦'];
const POLAROID_TILTS = ['-rotate-[1.4deg]', 'rotate-[1.2deg]', '-rotate-[0.9deg]', 'rotate-[1.5deg]', '-rotate-[1.2deg]', 'rotate-[0.9deg]'];
const POLAROID_TAPES = ['#f1cdd0', '#f6d6bb', '#ded5ee', '#fae7a5', '#d4e3cc', '#fae7a5'];
const POLAROID_BG = ['#fdf1f2', '#fbf0e4', '#f2eef9', '#fff8df', '#eef4ea', '#fff6dc'];

export function GalaxyChapter({
  state,
  onInteractObject,
  onCassetteToggle,
  onNavigate,
}: GalaxyChapterProps) {
  const [activeId, setActiveId] = useState<GalaxyObjectId | null>(null);
  const [burstKey, setBurstKey] = useState<Record<string, number>>({});
  const [cassetteSpinning, setCassetteSpinning] = useState(false);

  useEffect(() => {
    return () => {
      onCassetteToggle(false);
    };
  }, [onCassetteToggle]);

  const handleTap = (id: GalaxyObjectId) => {
    setActiveId(id);
    setBurstKey((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    if (id === 'cassette') {
      setCassetteSpinning((prev) => {
        const next = !prev;
        onCassetteToggle(next);
        return next;
      });
    }
    onInteractObject(id);
  };

  const activeMeta = activeId ? GALAXY_ITEMS.find((i) => i.id === activeId) : null;

  return (
    <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-16 pt-8 sm:px-6 lg:pt-10">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="font-hand text-xl font-semibold text-[#b06c72]">
            Chapter 03 · The Inside Joke Galaxy
          </p>
          <h1 className="font-display text-balance mt-1 text-[clamp(2rem,4.5vw,3rem)] leading-[1.1] font-semibold text-[#423128]">
            Strange objects only two people understand.
          </h1>
          <p className="mt-2 text-sm text-[#755d50] sm:text-base">
            Tap every little keepsake. A couple of them react differently when you poke them more than once.
          </p>
        </div>

        <span className="font-hand text-lg font-semibold text-[#755d50]">
          {state.discoveredGalaxy.length} / {GALAXY_ITEMS.length} explored
        </span>
      </div>

      {/* Selected artifact lined-paper readout note */}
      <AnimatePresence mode="wait">
        {activeMeta ? (
          <motion.div
            key={`${activeMeta.id}-${burstKey[activeMeta.id] ?? 0}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="paper-shadow lined-paper relative mt-6 rounded-2xl border border-[#755d50]/18 p-5 pt-7 sm:p-6 sm:pt-7"
          >
            <WashiTape color="#fae7a5" angle={-1.5} className="absolute -top-2.5 left-10" />
            <div className="flex flex-wrap items-center justify-between gap-2 font-hand text-lg font-semibold" style={{ color: activeMeta.accent }}>
              <span>{activeMeta.title}</span>
              {activeMeta.id === 'volcano' && (
                <span>eruptions: {state.volcanoEruptions}</span>
              )}
              {activeMeta.id === 'cassette' && (
                <span>
                  {cassetteSpinning
                    ? state.soundEnabled
                      ? 'playing music-box melody ♪'
                      : 'reels spinning (audio muted)'
                    : 'reels paused'}
                </span>
              )}
            </div>
            <p className="font-display mt-1.5 text-xl leading-snug font-medium text-[#423128] sm:text-2xl">
              {activeMeta.id === 'volcano' && state.volcanoSecretFound
                ? 'Okay, super eruption unlocked! Something behind the volcano cracked open...'
                : activeMeta.message}
            </p>
            <p className="mt-1.5 text-sm text-[#755d50]">
              {activeMeta.id === 'volcano' && state.volcanoSecretFound
                ? 'Hidden clue found — it brings the Secret Room closer to unlocking.'
                : activeMeta.subline}
            </p>
          </motion.div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-[#a99282] bg-[#fffdf8]/75 px-5 py-4 text-sm font-medium text-[#755d50]">
            Pick any Polaroid below to wake it up.
          </div>
        )}
      </AnimatePresence>

      {/* Tilted Polaroid Scrapbook Grid */}
      <section aria-label="Inside joke artifacts" className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {GALAXY_ITEMS.map((item, idx) => {
          const explored = state.discoveredGalaxy.includes(item.id);
          const selected = activeId === item.id;
          const bKey = burstKey[item.id] ?? 0;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleTap(item.id)}
              aria-label={`Interact with ${item.title}`}
              className={`paper-shadow group relative flex min-h-[228px] cursor-pointer flex-col items-center justify-between rounded-xl border bg-[#fffdf8] p-4 pb-5 pt-6 text-center transition-all duration-200 hover:rotate-0 hover:-translate-y-1 active:scale-[0.98] ${
                selected
                  ? 'border-[#9a6340]/55 rotate-0 ring-2 ring-[#fae7a5]'
                  : explored
                    ? `border-[#755d50]/20 ${POLAROID_TILTS[idx % POLAROID_TILTS.length]}`
                    : `border-[#755d50]/14 ${POLAROID_TILTS[idx % POLAROID_TILTS.length]}`
              }`}
            >
              <WashiTape
                color={POLAROID_TAPES[idx % POLAROID_TAPES.length]}
                angle={idx % 2 === 0 ? -4 : 4}
                width="w-16"
                className="absolute -top-2.5 left-1/2 -translate-x-1/2"
              />

              {/* Playful knife emoji burst */}
              {item.id === 'knife' && bKey > 0 && (
                <motion.div
                  key={`knife-${bKey}`}
                  initial={{ opacity: 1, y: 12 }}
                  animate={{ opacity: 0, y: -38 }}
                  transition={{ duration: 1.15 }}
                  className="pointer-events-none absolute left-1/2 top-4 z-20 -translate-x-1/2 whitespace-nowrap text-lg"
                >
                  🔪🔪🔪🔪🔪😊
                </motion.div>
              )}

              {/* Volcano eruption particle burst */}
              {item.id === 'volcano' && bKey > 0 && (
                <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center" aria-hidden="true">
                  {ERUPTION_PARTICLES.map((particle, pIdx) => {
                    const angle = (pIdx / ERUPTION_PARTICLES.length) * Math.PI * 2;
                    const dx = Math.cos(angle) * 76;
                    const dy = Math.sin(angle) * 58 - 22;
                    return (
                      <motion.span
                        key={`p-${bKey}-${pIdx}`}
                        initial={{ opacity: 1, x: 0, y: 0, scale: 0.6 }}
                        animate={{ opacity: 0, x: dx, y: dy, scale: 1.1 }}
                        transition={{ duration: 0.85, ease: 'easeOut' }}
                        className="absolute text-xs font-extrabold"
                        style={{ color: pIdx % 2 === 0 ? '#9a6340' : '#7a6899' }}
                      >
                        {particle}
                      </motion.span>
                    );
                  })}
                </div>
              )}

              {/* Inner Polaroid photo square */}
              <div
                className="flex h-32 w-full items-center justify-center rounded-lg border border-[#755d50]/10"
                style={{ backgroundColor: POLAROID_BG[idx % POLAROID_BG.length] }}
              >
                {item.id === 'knife' && <KnifeArt bonk={bKey > 0 && selected} />}
                {item.id === 'volcano' && <VolcanoArt erupting={bKey > 0 && selected} />}
                {item.id === 'batcat' && <BatcatArt excited={bKey > 0 && selected} />}
                {item.id === 'honey' && <HoneyArt glowing={bKey > 0 && selected} />}
                {item.id === 'cassette' && <CassetteArt spinning={cassetteSpinning} />}
                {item.id === 'chuzaa' && <ChuzaaArt hopping={bKey > 0 && selected} />}
              </div>

              {/* Handwritten Polaroid caption */}
              <div className="w-full pt-3">
                <h2 className="font-display text-lg font-semibold text-[#423128]">{item.title}</h2>
                <div className="mt-0.5 flex flex-wrap items-center justify-center gap-1.5 text-xs font-semibold text-[#755d50]">
                  <span className="font-hand text-base">{explored ? 'discovered!' : 'tap to inspect'}</span>
                  {item.id === 'volcano' && state.volcanoSecretFound && (
                    <span className="inline-flex items-center gap-1 text-[#9a6340]">
                      · <Sparkles className="h-3 w-3" /> clue found
                    </span>
                  )}
                  {item.id === 'batcat' && state.batcatMet && (
                    <span className="text-[#7a6899]">· companion unlocked</span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </section>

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
          onClick={() => onNavigate('last-message')}
          className="paper-shadow-sm flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#5a4235]/20 bg-[#f6d6bb] px-6 py-2.5 text-sm font-bold text-[#423128] transition-all hover:-translate-y-0.5 hover:bg-[#fae7a5]"
        >
          <span>Next: The Little Things</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </main>
  );
}
