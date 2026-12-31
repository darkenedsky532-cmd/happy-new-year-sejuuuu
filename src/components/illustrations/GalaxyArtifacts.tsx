import { motion } from 'framer-motion';

export function BatcatArt({
  size = 96,
  excited = false,
  float = true,
  className = '',
}: {
  size?: number;
  excited?: boolean;
  float?: boolean;
  className?: string;
}) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      className={excited || !float ? className : `animate-gentle-float ${className}`}
      animate={excited ? { y: [0, -10, 0], rotate: [0, -4, 4, 0] } : undefined}
      transition={{ duration: 0.45 }}
      aria-hidden="true"
    >
      {/* Left scalloped bat wing */}
      <motion.path
        d="M37 64 C18 46 8 56 12 72 C20 67 24 72 28 77 C33 72 36 74 40 76 Z"
        fill="#a394be"
        stroke="#4a372d"
        strokeWidth="2"
        style={{ transformOrigin: '38px 66px' }}
        animate={excited ? { rotate: [0, -22, 12, 0] } : undefined}
        transition={{ duration: 0.4 }}
      />
      {/* Right scalloped bat wing */}
      <motion.path
        d="M83 64 C102 46 112 56 108 72 C100 67 96 72 92 77 C87 72 84 74 80 76 Z"
        fill="#a394be"
        stroke="#4a372d"
        strokeWidth="2"
        style={{ transformOrigin: '82px 66px' }}
        animate={excited ? { rotate: [0, 22, -12, 0] } : undefined}
        transition={{ duration: 0.4 }}
      />
      {/* Cat body (soft charcoal-lavender plush) */}
      <ellipse cx="60" cy="76" rx="22" ry="22" fill="#6b5c78" stroke="#4a372d" strokeWidth="2.1" />
      {/* Cozy cream tummy patch */}
      <ellipse cx="60" cy="80" rx="11" ry="12" fill="#f7f0e6" opacity="0.7" />
      {/* Curled tail */}
      <path d="M78 88 C94 94 97 81 89 78" stroke="#4a372d" strokeWidth="2.5" strokeLinecap="round" />
      {/* Pointy ears */}
      <path d="M41 52 L44 26 L56 42 Z" fill="#6b5c78" stroke="#4a372d" strokeWidth="2.1" strokeLinejoin="round" />
      <path d="M79 52 L76 26 L64 42 Z" fill="#6b5c78" stroke="#4a372d" strokeWidth="2.1" strokeLinejoin="round" />
      <path d="M45 45 L46 33 L52 41 Z" fill="#f1cdd0" />
      <path d="M75 45 L74 33 L68 41 Z" fill="#f1cdd0" />
      {/* Head */}
      <circle cx="60" cy="54" r="21" fill="#6b5c78" stroke="#4a372d" strokeWidth="2.1" />
      {/* Big curious butter-yellow eyes */}
      <g>
        <circle cx="51" cy="53" r="4.6" fill="#fae7a5" stroke="#4a372d" strokeWidth="1" />
        <circle cx="69" cy="53" r="4.6" fill="#fae7a5" stroke="#4a372d" strokeWidth="1" />
        <circle cx="52.2" cy="52" r="1.8" fill="#423128" />
        <circle cx="70.2" cy="52" r="1.8" fill="#423128" />
        <circle cx="50" cy="51.2" r="1" fill="#fffdf8" />
        <circle cx="68" cy="51.2" r="1" fill="#fffdf8" />
      </g>
      {/* Cute rosy cheeks */}
      <circle cx="44" cy="58" r="2.8" fill="#f1cdd0" opacity="0.65" />
      <circle cx="76" cy="58" r="2.8" fill="#f1cdd0" opacity="0.65" />
      {/* Tiny peach nose & smile */}
      <path d="M58 59 L62 59 L60 61.5 Z" fill="#f6b8a2" />
      <path d="M56 64 Q60 66.5 64 64" stroke="#fffdf8" strokeWidth="1.9" strokeLinecap="round" />
      {/* Tiny butter collar bowtie */}
      <path d="M54 73 L60 76 L54 79 Z M66 73 L60 76 L66 79 Z" fill="#fae7a5" stroke="#4a372d" strokeWidth="1.2" strokeLinejoin="round" />
    </motion.svg>
  );
}

export function VolcanoArt({ size = 96, erupting = false }: { size?: number; erupting?: boolean }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      animate={erupting ? { x: [0, -4, 4, -3, 3, 0], scale: [1, 1.06, 1] } : undefined}
      transition={{ duration: 0.42 }}
      aria-hidden="true"
    >
      {/* Soft warm glow behind crater */}
      <circle cx="60" cy="36" r={erupting ? 34 : 21} fill="#fae7a5" opacity={erupting ? 0.68 : 0.42} />
      {/* Cute pastel smoke puffs */}
      <motion.g
        animate={erupting ? { y: [0, -14], opacity: [0.95, 0.25] } : undefined}
        transition={{ duration: 0.65 }}
      >
        <circle cx="60" cy="27" r="7" fill="#ded5ee" stroke="#755d50" strokeWidth="1.2" />
        <circle cx="51" cy="31" r="5" fill="#fffdf8" stroke="#755d50" strokeWidth="1.1" />
        <circle cx="69" cy="30" r="5.5" fill="#f1cdd0" stroke="#755d50" strokeWidth="1.1" />
      </motion.g>
      {/* Clay/lavender mountain cone */}
      <path
        d="M18 96 L46 42 H74 L102 96 Z"
        fill="#a88b86"
        stroke="#4a372d"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Shadow ridge */}
      <path d="M60 42 H74 L102 96 H64 Z" fill="#8f726d" opacity="0.5" />
      {/* Cute peach-pink lava drips */}
      <path
        d="M46 42 H74 L70 55 C67 51 64 59 60 55 C56 59 53 50 49 56 Z"
        fill="#f2a294"
        stroke="#4a372d"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <ellipse cx="60" cy="42" rx="14" ry="4" fill="#fae7a5" stroke="#4a372d" strokeWidth="1.4" />
      {/* Ground line */}
      <line x1="12" y1="96" x2="108" y2="96" stroke="#755d50" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 3" />
    </motion.svg>
  );
}

export function KnifeArt({ size = 92, bonk = false }: { size?: number; bonk?: boolean }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      animate={bonk ? { rotate: [0, -24, 18, -10, 0], scale: [1, 1.08, 1] } : undefined}
      transition={{ duration: 0.45 }}
      style={{ transformOrigin: '60px 64px' }}
      aria-hidden="true"
    >
      {/* Soft blush circle */}
      <circle cx="60" cy="60" r="38" fill="#f1cdd0" opacity="0.45" />
      {/* Cute rounded cartoon butter-knife */}
      <g transform="rotate(-38 60 60)">
        {/* Wooden handle */}
        <rect x="20" y="54" width="32" height="14" rx="7" fill="#c99672" stroke="#4a372d" strokeWidth="2.1" />
        <circle cx="30" cy="61" r="2.2" fill="#fae7a5" stroke="#4a372d" strokeWidth="0.9" />
        <circle cx="42" cy="61" r="2.2" fill="#fae7a5" stroke="#4a372d" strokeWidth="0.9" />
        {/* Rounded harmless silver blade */}
        <path
          d="M52 50 H92 C99 50 100 58 95 66 C90 74 75 72 52 72 Z"
          fill="#e9ecf0"
          stroke="#4a372d"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Tiny shine */}
        <path d="M62 55 H84" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" opacity="0.9" />
        {/* Tiny harmless dusty-pink bow */}
        <path d="M51 54 L44 47 C43 52 47 56 51 54Z" fill="#e99fa6" stroke="#4a372d" strokeWidth="1.2" />
        <path d="M51 54 L58 47 C59 52 55 56 51 54Z" fill="#e99fa6" stroke="#4a372d" strokeWidth="1.2" />
        <circle cx="51" cy="54" r="2.5" fill="#fffdf8" stroke="#4a372d" strokeWidth="1.1" />
      </g>
    </motion.svg>
  );
}

export function HoneyArt({ size = 92, glowing = false }: { size?: number; glowing?: boolean }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      animate={glowing ? { scale: [1, 1.08, 1] } : undefined}
      transition={{ duration: 0.45 }}
      aria-hidden="true"
    >
      <circle cx="60" cy="62" r={glowing ? 40 : 30} fill="#fae7a5" opacity={glowing ? 0.65 : 0.42} />
      {/* Jar body */}
      <rect x="33" y="42" width="54" height="52" rx="18" fill="#fffdf8" stroke="#4a372d" strokeWidth="2.2" />
      {/* Golden butter-amber honey inside */}
      <path d="M35 58 Q48 53 60 58 Q72 63 85 58 V76 C85 85 78 92 69 92 H51 C42 92 35 85 35 76 Z" fill="#f2c464" />
      {/* Subtle sheen */}
      <path d="M44 65 V79" stroke="#fff9e8" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      {/* Lid */}
      <rect x="38" y="30" width="44" height="14" rx="6" fill="#d4e3cc" stroke="#4a372d" strokeWidth="2.1" />
      {/* Honey drip over rim */}
      <path d="M48 44 V53 C48 56 53 56 53 53 V44" fill="#f2c464" stroke="#4a372d" strokeWidth="1.2" />
      <circle cx="72" cy="50" r="3" fill="#f2c464" stroke="#4a372d" strokeWidth="1" />
      {/* Tiny paper label */}
      <rect x="46" y="68" width="28" height="14" rx="4" fill="#fffdf8" stroke="#9a6340" strokeWidth="1.1" />
      <text x="60" y="78" textAnchor="middle" fill="#684910" fontSize="6.6" fontWeight="800" fontFamily="Nunito">
        HONEY
      </text>
    </motion.svg>
  );
}

export function CassetteArt({ size = 104, spinning = false }: { size?: number; spinning?: boolean }) {
  return (
    <svg width={size} height={size * 0.72} viewBox="0 0 140 100" fill="none" aria-hidden="true">
      {/* Retro pastel sage cassette shell */}
      <rect x="8" y="10" width="124" height="80" rx="10" fill="#d4e3cc" stroke="#4a372d" strokeWidth="2.2" />
      {/* Paper label */}
      <rect x="18" y="18" width="104" height="44" rx="5" fill="#fffdf8" stroke="#755d50" strokeWidth="1.2" />
      <rect x="18" y="18" width="104" height="12" rx="4" fill="#f6d6bb" />
      <text x="70" y="27" textAnchor="middle" fill="#423128" fontSize="6.8" fontWeight="800" fontFamily="Nunito">
        SIDE A · HER SONGS
      </text>
      {/* Reel window */}
      <rect x="33" y="34" width="74" height="22" rx="11" fill="#4a372d" />
      {/* Left reel */}
      <g className={spinning ? 'animate-reel-spin' : ''} style={{ transformOrigin: '50px 45px' }}>
        <circle cx="50" cy="45" r="7.5" stroke="#fae7a5" strokeWidth="2" />
        <line x1="50" y1="39" x2="50" y2="51" stroke="#fae7a5" strokeWidth="1.6" />
        <line x1="44" y1="45" x2="56" y2="45" stroke="#fae7a5" strokeWidth="1.6" />
      </g>
      {/* Right reel */}
      <g className={spinning ? 'animate-reel-spin' : ''} style={{ transformOrigin: '90px 45px' }}>
        <circle cx="90" cy="45" r="7.5" stroke="#fae7a5" strokeWidth="2" />
        <line x1="90" y1="39" x2="90" y2="51" stroke="#fae7a5" strokeWidth="1.6" />
        <line x1="84" y1="45" x2="96" y2="45" stroke="#fae7a5" strokeWidth="1.6" />
      </g>
      {/* Bottom trapezoid */}
      <path d="M32 90 L38 74 H102 L108 90" fill="#b7cbb0" stroke="#4a372d" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="50" cy="83" r="2.2" fill="#4a372d" />
      <circle cx="90" cy="83" r="2.2" fill="#4a372d" />
    </svg>
  );
}

export function ChuzaaArt({ size = 90, hopping = false }: { size?: number; hopping?: boolean }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      animate={hopping ? { y: [0, -14, 0], rotate: [0, -6, 6, 0] } : undefined}
      transition={{ duration: 0.45 }}
      aria-hidden="true"
    >
      <circle cx="60" cy="64" r="32" fill="#fae7a5" opacity="0.45" />
      {/* Cozy chick peeking out of cracked shell */}
      <circle cx="60" cy="54" r="20" fill="#fae7a5" stroke="#4a372d" strokeWidth="2.1" />
      {/* Hair tuft */}
      <path d="M55 35 C56 27 61 28 60 35 C63 29 67 31 64 36" stroke="#d49f46" strokeWidth="3" strokeLinecap="round" />
      {/* Cute eyes + blush */}
      <circle cx="53" cy="51" r="2.7" fill="#4a372d" />
      <circle cx="67" cy="51" r="2.7" fill="#4a372d" />
      <circle cx="48" cy="55" r="2.4" fill="#f1cdd0" />
      <circle cx="72" cy="55" r="2.4" fill="#f1cdd0" />
      <path d="M56 56 L64 56 L60 62 Z" fill="#f2a294" stroke="#4a372d" strokeWidth="1" strokeLinejoin="round" />
      {/* Cracked cream shell */}
      <path
        d="M34 72 L44 63 L52 72 L60 62 L68 72 L76 63 L86 72 C85 89 74 96 60 96 C46 96 35 89 34 72Z"
        fill="#fffdf8"
        stroke="#4a372d"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}
