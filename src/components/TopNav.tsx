import { Volume2, VolumeX, Compass, RotateCcw } from 'lucide-react';
import type { ChapterId } from '../utils/universeState';

interface TopNavProps {
  currentChapter: ChapterId;
  exploredCount: number;
  keepsakesCount: number;
  totalKeepsakes: number;
  soundEnabled: boolean;
  soundscapeLabel?: string;
  onGoHub: () => void;
  onToggleSound: () => void;
  onOpenReset: () => void;
}

export function TopNav({
  currentChapter,
  exploredCount,
  keepsakesCount,
  totalKeepsakes,
  soundEnabled,
  soundscapeLabel,
  onGoHub,
  onToggleSound,
  onOpenReset,
}: TopNavProps) {
  return (
    <header className="sticky top-0 z-40 h-14 w-full border-b border-[#755d50]/15 bg-[#fbf6ec]/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6">
        {/* Zone 1: Friendly rounded wordmark */}
        <button
          type="button"
          onClick={onGoHub}
          className="font-display cursor-pointer text-base font-semibold tracking-tight whitespace-nowrap shrink-0 text-[#423128] transition-opacity hover:opacity-75 sm:text-lg"
        >
          Another Chapter
        </button>

        {/* Zone 2: Soft handwritten diary metadata */}
        <div className="hidden items-center gap-2 text-sm text-[#755d50] sm:flex whitespace-nowrap shrink-0">
          {soundEnabled && soundscapeLabel ? (
            <span className="font-hand text-lg font-semibold text-[#9a6340]">♪ {soundscapeLabel}</span>
          ) : currentChapter !== 'hub' ? (
            <>
              <span className="font-hand text-lg">{exploredCount} / 6 chapters</span>
              <span aria-hidden="true">·</span>
              <span className="font-hand text-lg">{keepsakesCount} / {totalKeepsakes} keepsakes</span>
            </>
          ) : (
            <span className="font-hand text-lg text-[#755d50]">2027 · made for sejuuu</span>
          )}
        </div>

        {/* Zone 3: Primary navigation & quiet controls */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          {currentChapter !== 'hub' && (
            <button
              type="button"
              onClick={onGoHub}
              className="flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[#755d50]/18 bg-[#fffdf8] px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 text-[#423128] shadow-sm transition-colors hover:bg-[#fae7a5]/45"
              aria-label="Back to scrapbook map"
            >
              <Compass className="h-3.5 w-3.5 text-[#9a6340]" />
              <span>Map</span>
            </button>
          )}
          <button
            type="button"
            onClick={onToggleSound}
            className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-colors ${
              soundEnabled
                ? 'bg-[#fae7a5]/60 text-[#9a6340]'
                : 'text-[#755d50] hover:bg-[#755d50]/10 hover:text-[#423128]'
            }`}
            aria-label={soundEnabled ? 'Mute audio' : 'Enable audio'}
            aria-pressed={soundEnabled}
            title={soundEnabled ? 'Mute gentle audio' : 'Play cozy music & melodies'}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4 text-[#9a6340]" /> : <VolumeX className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={onOpenReset}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#755d50] transition-colors hover:bg-[#755d50]/10 hover:text-[#423128]"
            aria-label="Reset progress"
            title="Reset progress"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
