import { motion } from 'framer-motion';

interface SuitcaseArtProps {
  opened: boolean;
  compact?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
}

export function SuitcaseArt({ opened, compact = false, onClick, ariaLabel }: SuitcaseArtProps) {
  const width = compact ? 180 : 280;
  const height = compact ? 150 : 220;

  const content = (
    <div className="relative flex flex-col items-center justify-center select-none">
      {/* Warm golden glow when opened */}
      <motion.div
        initial={false}
        animate={{ opacity: opened ? 0.85 : 0.3, scale: opened ? 1.1 : 0.88 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute top-4 h-36 w-52 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(250, 231, 165, 0.72) 0%, rgba(246, 214, 187, 0.35) 55%, transparent 80%)',
        }}
      />

      <svg
        width={width}
        height={height}
        viewBox="0 0 280 220"
        fill="none"
        className="relative z-10 overflow-visible"
        aria-hidden="true"
      >
        {/* Soft brown desk shadow */}
        <ellipse cx="140" cy="196" rx="90" ry="11" fill="#755d50" opacity="0.16" />

        {/* Lower suitcase body (warm vintage peach-tan leather) */}
        <rect x="44" y="92" width="192" height="96" rx="16" fill="#ecc7a8" stroke="#5a4235" strokeWidth="2.4" />
        {/* Soft bottom shade */}
        <path d="M46 164 H234 V172 C234 180 228 186 220 186 H60 C52 186 46 180 46 172 Z" fill="#dfaf8c" opacity="0.55" />
        {/* Cozy pastel gingham/pink lining glimpse when opened */}
        <rect
          x="52"
          y="98"
          width="176"
          height="26"
          rx="8"
          fill="#f1cdd0"
          stroke="#5a4235"
          strokeWidth="1.2"
          strokeOpacity="0.25"
          opacity={opened ? 1 : 0}
        />

        {/* Leather/caramel straps */}
        <rect x="82" y="92" width="14" height="96" fill="#9a6340" stroke="#5a4235" strokeWidth="1.4" />
        <rect x="184" y="92" width="14" height="96" fill="#9a6340" stroke="#5a4235" strokeWidth="1.4" />
        <rect x="80" y="132" width="18" height="12" rx="3" fill="#fae7a5" stroke="#5a4235" strokeWidth="1.6" />
        <rect x="182" y="132" width="18" height="12" rx="3" fill="#fae7a5" stroke="#5a4235" strokeWidth="1.6" />

        {/* Corner patches */}
        <path d="M44 172 C44 181 51 188 60 188 H66 V174 H44Z" fill="#9a6340" opacity="0.72" />
        <path d="M236 172 C236 181 229 188 220 188 H214 V174 H236Z" fill="#9a6340" opacity="0.72" />

        {/* Cute stitched mini flower sticker on the corner */}
        <circle cx="212" cy="122" r="9" fill="#d4e3cc" stroke="#5a4235" strokeWidth="1.3" />
        <circle cx="212" cy="122" r="3" fill="#fae7a5" stroke="#5a4235" strokeWidth="1" />

        {/* Stamped travel tag */}
        <g transform="rotate(-5 140 152)">
          <rect x="106" y="134" width="68" height="34" rx="4" fill="#fffdf8" stroke="#9a6340" strokeWidth="1.4" strokeDasharray="3 2" />
          <text
            x="140"
            y="149"
            textAnchor="middle"
            fill="#423128"
            fontSize="7.8"
            fontWeight="700"
            letterSpacing="0.06em"
            fontFamily="Nunito"
          >
            CLASSIFIED
          </text>
          <text
            x="140"
            y="161"
            textAnchor="middle"
            fill="#9a6340"
            fontSize="6.6"
            fontWeight="700"
            fontFamily="Nunito"
          >
            DELULU DEPT
          </text>
        </g>

        {/* Animated upper lid */}
        <motion.g
          initial={false}
          animate={{
            rotate: opened ? -28 : 0,
            y: opened ? -34 : 0,
            x: opened ? -12 : 0,
          }}
          transition={{ type: 'spring', stiffness: 150, damping: 16 }}
          style={{ transformOrigin: '48px 94px' }}
        >
          {/* Handle */}
          <path
            d="M112 72 V58 C112 52 117 48 123 48 H157 C163 48 168 52 168 58 V72"
            stroke="#5a4235"
            strokeWidth="8.5"
            strokeLinecap="round"
          />
          <path
            d="M112 72 V58 C112 52 117 48 123 48 H157 C163 48 168 52 168 58 V72"
            stroke="#9a6340"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          {/* Lid shell */}
          <path
            d="M44 86 C44 76 52 68 62 68 H218 C228 68 236 76 236 86 V100 H44 V86Z"
            fill="#f4d7bd"
            stroke="#5a4235"
            strokeWidth="2.4"
          />
          {/* Latches */}
          <rect x="80" y="92" width="18" height="14" rx="3" fill="#fae7a5" stroke="#5a4235" strokeWidth="1.6" />
          <rect x="182" y="92" width="18" height="14" rx="3" fill="#fae7a5" stroke="#5a4235" strokeWidth="1.6" />
          {/* Tiny stitched line */}
          <line x1="56" y1="80" x2="224" y2="80" stroke="#755d50" strokeOpacity="0.32" strokeWidth="1.5" strokeDasharray="5 5" />
          {/* Tiny dusty-pink heart stamp */}
          <circle cx="67" cy="84" r="6" fill="#f1cdd0" stroke="#5a4235" strokeWidth="1" opacity="0.85" />
        </motion.g>

        {/* Little stars popping out when lid opens */}
        {opened && (
          <motion.g
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.45 }}
          >
            <path
              d="M140 58 L143.5 69 L154 72 L143.5 75 L140 86 L136.5 75 L126 72 L136.5 69 Z"
              fill="#fae7a5"
              stroke="#5a4235"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <circle cx="112" cy="82" r="4" fill="#f1cdd0" stroke="#5a4235" strokeWidth="1.1" />
            <circle cx="170" cy="78" r="3.6" fill="#ded5ee" stroke="#5a4235" strokeWidth="1.1" />
            <circle cx="156" cy="56" r="2.6" fill="#d4e3cc" stroke="#5a4235" strokeWidth="0.9" />
          </motion.g>
        )}
      </svg>
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel || (opened ? 'Suitcase is open' : 'Open the classified suitcase')}
        className="group cursor-pointer rounded-3xl p-2 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
      >
        {content}
      </button>
    );
  }

  return content;
}
