import type { StickerId } from '../../utils/universeState';

interface StickerArtProps {
  id: StickerId;
  size?: number;
  className?: string;
}

/**
 * Original custom SVG die-cut stickers designed exclusively for Sejuu's Sticker Dimension.
 * Zero copyrighted packs, zero external images.
 */
export function StickerArt({ id, size = 84, className = '' }: StickerArtProps) {
  switch (id) {
    case 'crown':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          {/* Die-cut milk-paper sticker border */}
          <path
            d="M19 69 C11 54 13 31 28 24 C34 15 44 14 50 21 C57 12 69 14 74 25 C89 31 90 54 81 70 C74 82 61 85 50 85 C39 85 26 81 19 69Z"
            fill="#fffdf8"
            stroke="#c9b4a2"
            strokeWidth="1.6"
          />
          <circle cx="50" cy="57" r="24" fill="#f1cdd0" stroke="#4a372d" strokeWidth="2.2" />
          {/* Tilted butter-yellow crown */}
          <path
            d="M32 35 L38 23 L48 31 L56 20 L65 32 L71 25 L66 40 L35 40 Z"
            fill="#fae7a5"
            stroke="#4a372d"
            strokeWidth="2"
            strokeLinejoin="round"
            transform="rotate(-9 50 32)"
          />
          {/* Side-eye smirk */}
          <path d="M39 54 C42 52 46 52 48 54" stroke="#4a372d" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="44" cy="56" r="2.2" fill="#4a372d" />
          <path d="M55 54 C58 52 62 52 64 54" stroke="#4a372d" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="60" cy="56" r="2.2" fill="#4a372d" />
          <circle cx="37" cy="63" r="3.6" fill="#e99a9e" opacity="0.55" />
          <circle cx="64" cy="63" r="3.6" fill="#e99a9e" opacity="0.55" />
          <path d="M44 65 Q51 69 57 63" stroke="#4a372d" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'teacup':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
          <rect x="12" y="14" width="76" height="72" rx="34" fill="#fffdf8" stroke="#c9b4a2" strokeWidth="1.6" />
          <ellipse cx="50" cy="70" rx="26" ry="7" fill="#d4e3cc" />
          {/* Steam puffs */}
          <path d="M42 29 C39 24 45 21 42 17" stroke="#b9a8d8" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M53 27 C50 22 57 19 53 15" stroke="#d9a566" strokeWidth="2.4" strokeLinecap="round" />
          {/* Cup body */}
          <path
            d="M28 40 H68 V54 C68 65 59 71 48 71 C37 71 28 65 28 54 V40Z"
            fill="#ded5ee"
            stroke="#4a372d"
            strokeWidth="2.2"
          />
          <path d="M68 45 C77 45 77 59 67 59" stroke="#4a372d" strokeWidth="4.6" strokeLinecap="round" />
          <path d="M68 45 C76 45 76 59 67 59" stroke="#ded5ee" strokeWidth="2" strokeLinecap="round" />
          {/* Calm wide eyes */}
          <circle cx="42" cy="52" r="2.7" fill="#4a372d" />
          <circle cx="55" cy="52" r="2.7" fill="#4a372d" />
          <circle cx="41" cy="51" r="0.9" fill="#fffdf8" />
          <circle cx="54" cy="51" r="0.9" fill="#fffdf8" />
          <path d="M46 59 Q48.5 61 51 59" stroke="#4a372d" strokeWidth="2" strokeLinecap="round" />
          <text x="50" y="36" textAnchor="middle" fill="#4a372d" fontSize="9" fontWeight="700" fontFamily="Nunito">
            ...
          </text>
        </svg>
      );

    case 'megaphone':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
          <circle cx="50" cy="50" r="38" fill="#fffdf8" stroke="#c9b4a2" strokeWidth="1.6" />
          {/* Cute pastel duck/bird shouting politely */}
          <circle cx="42" cy="49" r="18" fill="#cce0eb" stroke="#4a372d" strokeWidth="2" />
          <circle cx="47" cy="44" r="2.7" fill="#4a372d" />
          <circle cx="48" cy="43" r="0.9" fill="#fffdf8" />
          <ellipse cx="41" cy="51" rx="3.4" ry="2" fill="#f1cdd0" />
          {/* Beak */}
          <path d="M58 45 L68 41 L66 52 Z" fill="#fae7a5" stroke="#4a372d" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Tiny megaphone */}
          <path d="M60 56 L75 46 V64 L60 56Z" fill="#f6d6bb" stroke="#4a372d" strokeWidth="2" strokeLinejoin="round" />
          {/* Tiny gentle sound arcs */}
          <path d="M78 49 C80 52 80 56 78 59" stroke="#6d8ea3" strokeWidth="2.2" strokeLinecap="round" />
          <text x="50" y="75" textAnchor="middle" fill="#4a372d" fontSize="6.6" fontWeight="800" fontFamily="Nunito">
            NOT SHOUTING
          </text>
        </svg>
      );

    case 'brain':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
          <rect x="14" y="14" width="72" height="72" rx="32" fill="#fffdf8" stroke="#c9b4a2" strokeWidth="1.6" />
          <circle cx="50" cy="45" r="21" fill="#fae7a5" opacity="0.45" />
          <path
            d="M36 47 C31 42 33 32 42 30 C45 23 56 23 59 30 C68 31 70 42 65 47 C69 54 64 62 55 62 H45 C36 62 31 54 36 47Z"
            fill="#d4e3cc"
            stroke="#4a372d"
            strokeWidth="2.2"
          />
          {/* Happy focused eyes */}
          <path d="M41 46 Q44 43 47 46" stroke="#4a372d" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M53 46 Q56 43 59 46" stroke="#4a372d" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M46 54 Q50 57 54 54" stroke="#4a372d" strokeWidth="2.1" strokeLinecap="round" />
          {/* Up arrow */}
          <path d="M50 29 L50 20 M46 24 L50 20 L54 24" stroke="#9a6340" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <text x="50" y="75" textAnchor="middle" fill="#4a372d" fontSize="7.4" fontWeight="800" fontFamily="Nunito">
            LVL. 99
          </text>
        </svg>
      );

    case 'loaf':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
          <ellipse cx="50" cy="52" rx="40" ry="34" fill="#fffdf8" stroke="#c9b4a2" strokeWidth="1.6" />
          {/* Round dramatic loaf cat */}
          <path
            d="M27 56 C27 38 37 31 50 31 C63 31 73 38 73 56 C73 62 66 65 50 65 C34 65 27 62 27 56Z"
            fill="#f6d6bb"
            stroke="#4a372d"
            strokeWidth="2.2"
          />
          {/* Tiny ears */}
          <path d="M32 39 L35 28 L43 34 Z" fill="#f6d6bb" stroke="#4a372d" strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M68 39 L65 28 L57 34 Z" fill="#f6d6bb" stroke="#4a372d" strokeWidth="2.1" strokeLinejoin="round" />
          {/* Unimpressed flat eyes */}
          <line x1="39" y1="48" x2="46" y2="48" stroke="#4a372d" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="54" y1="48" x2="61" y2="48" stroke="#4a372d" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="35" cy="53" r="2.6" fill="#f1cdd0" />
          <circle cx="65" cy="53" r="2.6" fill="#f1cdd0" />
          <path d="M48 54 Q50 56 52 54" stroke="#4a372d" strokeWidth="2" strokeLinecap="round" />
          <text x="50" y="76" textAnchor="middle" fill="#4a372d" fontSize="6.6" fontWeight="800" fontFamily="Nunito">
            NO WORDS
          </text>
        </svg>
      );

    case 'cloud':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
          <circle cx="50" cy="52" r="38" fill="#fffdf8" stroke="#c9b4a2" strokeWidth="1.6" />
          <path
            d="M28 59 C21 59 20 49 27 45 C28 35 37 29 46 32 C53 25 67 29 68 40 C76 42 76 54 69 59 H28Z"
            fill="#ded5ee"
            stroke="#4a372d"
            strokeWidth="2.2"
          />
          <circle cx="42" cy="47" r="2.8" fill="#4a372d" />
          <circle cx="57" cy="47" r="2.8" fill="#4a372d" />
          <circle cx="43" cy="46" r="1" fill="#fffdf8" />
          <circle cx="58" cy="46" r="1" fill="#fffdf8" />
          <path d="M47 52 Q50 56 53 52" stroke="#4a372d" strokeWidth="2.1" strokeLinecap="round" />
          <text x="50" y="75" textAnchor="middle" fill="#4a372d" fontSize="7.2" fontWeight="800" fontFamily="Nunito">
            OUUUUUU
          </text>
        </svg>
      );
  }
}
