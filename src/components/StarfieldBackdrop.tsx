import { FairyLights, DoodleCloud, DoodleStar } from './ScrapbookDoodles';

interface StarfieldBackdropProps {
  warmth?: number;
  accentColor?: string;
}

/**
 * Cozy sunlit vanilla-cream scrapbook background with soft pastel watercolor washes,
 * faint dot-grid texture, delicate paper grain, and hanging fairy lights.
 */
export function StarfieldBackdrop({ warmth = 0, accentColor = '#f6d6bb' }: StarfieldBackdropProps) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Warm cream paper base with gentle pastel washes */}
      <div
        className="absolute inset-0 transition-colors duration-1000"
        style={{
          background:
            warmth > 0.5
              ? 'radial-gradient(ellipse 75% 55% at 15% 15%, rgba(250, 231, 165, 0.42), transparent 62%), radial-gradient(ellipse 65% 50% at 88% 82%, rgba(241, 205, 208, 0.36), transparent 60%), linear-gradient(180deg, #fcf7ee 0%, #f8efe0 58%, #f5e9d6 100%)'
              : 'radial-gradient(ellipse 75% 55% at 82% 14%, rgba(222, 213, 238, 0.36), transparent 60%), radial-gradient(ellipse 65% 50% at 14% 80%, rgba(212, 227, 204, 0.34), transparent 60%), linear-gradient(180deg, #fbf6ec 0%, #f6ede0 60%, #f2e8d6 100%)',
        }}
      />

      {/* Soft chapter pastel tint wash (no heavy blur filter for snappy mobile perf) */}
      <div
        className="absolute -top-36 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full opacity-35 transition-colors duration-700"
        style={{
          background: `radial-gradient(circle at center, ${accentColor} 0%, transparent 68%)`,
        }}
      />

      {/* Faint diary dot-grid + delicate paper fiber grain */}
      <div className="dot-grid absolute inset-0 opacity-65" />
      <div className="paper-grain absolute inset-0 opacity-45" />

      {/* Hanging cozy fairy lights */}
      <FairyLights />

      {/* Sparse adorable paper doodles tucked softly into edges */}
      <div className="absolute left-5 top-28 hidden opacity-70 sm:block lg:left-12">
        <DoodleCloud size={58} color="#fffdf8" />
      </div>
      <div className="absolute right-8 top-40 hidden opacity-65 md:block lg:right-16">
        <DoodleStar size={22} color="#fae7a5" />
      </div>
      <div className="absolute bottom-14 left-10 hidden opacity-60 md:block">
        <DoodleStar size={18} color="#f1cdd0" />
      </div>
      <div className="absolute bottom-20 right-10 hidden opacity-70 sm:block lg:right-16">
        <DoodleCloud size={52} color="#fffdf8" />
      </div>
    </div>
  );
}
