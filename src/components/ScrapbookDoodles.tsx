import React from 'react';

interface WashiTapeProps {
  color?: string;
  className?: string;
  angle?: number;
  width?: string;
}

/** Translucent striped pastel washi tape strip for taping notes & Polaroids */
export function WashiTape({
  color = '#fae7a5',
  className = '',
  angle = -3,
  width = 'w-20',
}: WashiTapeProps) {
  return (
    <span
      aria-hidden="true"
      className={`washi-stripes pointer-events-none block h-5 rounded-[2px] opacity-85 shadow-sm ${width} ${className}`}
      style={{
        backgroundColor: color,
        transform: `rotate(${angle}deg)`,
        clipPath: 'polygon(3% 0%, 97% 2%, 100% 50%, 96% 100%, 2% 97%, 0% 48%)',
      }}
    />
  );
}

/** Delicate draped fairy lights strung across the top of the cozy room */
export function FairyLights() {
  const bulbs = [
    { x: 6, y: 12, color: '#fae7a5', dur: '3.8s', delay: '0s' },
    { x: 16, y: 21, color: '#f6d6bb', dur: '4.6s', delay: '0.7s' },
    { x: 26, y: 25, color: '#fff3c4', dur: '4.1s', delay: '1.2s' },
    { x: 37, y: 20, color: '#f1cdd0', dur: '5.0s', delay: '0.3s' },
    { x: 48, y: 13, color: '#fae7a5', dur: '3.9s', delay: '1.5s' },
    { x: 59, y: 21, color: '#ded5ee', dur: '4.7s', delay: '0.9s' },
    { x: 70, y: 25, color: '#fff3c4', dur: '4.3s', delay: '0.2s' },
    { x: 81, y: 20, color: '#d4e3cc', dur: '4.8s', delay: '1.1s' },
    { x: 92, y: 11, color: '#fae7a5', dur: '3.7s', delay: '0.5s' },
  ];

  return (
    <div className="pointer-events-none absolute left-0 right-0 top-0 z-0 h-14 overflow-hidden opacity-85" aria-hidden="true">
      <svg viewBox="0 0 100 32" preserveAspectRatio="none" className="h-full w-full">
        <path
          d="M-2 6 Q 24 34, 48 12 Q 74 34, 102 6"
          fill="none"
          stroke="#b8a18e"
          strokeWidth="0.35"
          strokeOpacity="0.65"
        />
      </svg>
      {bulbs.map((b, i) => (
        <span
          key={i}
          className="animate-twinkle absolute rounded-full"
          style={
            {
              left: `${b.x}%`,
              top: `${b.y}px`,
              width: '9px',
              height: '9px',
              transform: 'translate(-50%, 0)',
              backgroundColor: b.color,
              boxShadow: `0 0 10px ${b.color}, 0 0 4px rgba(255, 240, 175, 0.9)`,
              border: '1px solid rgba(154, 99, 64, 0.18)',
              '--twinkle-dur': b.dur,
              '--twinkle-delay': b.delay,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

/** Cute hand-drawn little star doodle */
export function DoodleStar({
  size = 20,
  color = '#f0c45f',
  className = '',
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 2.5 L17 10.2 L25.2 11 L18.8 16.4 L20.6 24.4 L14 20 L7.4 24.4 L9.2 16.4 L2.8 11 L11 10.2 Z"
        fill={color}
        stroke="#755d50"
        strokeWidth="1.2"
        strokeLinejoin="round"
        opacity="0.88"
      />
    </svg>
  );
}

/** Cute soft illustrated cloud doodle */
export function DoodleCloud({
  size = 56,
  color = '#fffdf8',
  className = '',
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg width={size} height={size * 0.62} viewBox="0 0 64 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 33 C7 33 5 24 12 20 C12 11 21 6 30 9 C35 3 47 6 48 15 C56 17 57 27 50 32 C46 34 19 34 14 33Z"
        fill={color}
        stroke="#a99282"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="26" cy="22" r="1.4" fill="#755d50" />
      <circle cx="37" cy="22" r="1.4" fill="#755d50" />
      <path d="M29.5 26 Q31.5 28 33.5 26" stroke="#755d50" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

/** Hand-drawn smiley sticker doodle */
export function DoodleSmiley({
  size = 30,
  color = '#fae7a5',
  className = '',
}: {
  size?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <circle cx="18" cy="18" r="15" fill={color} stroke="#755d50" strokeWidth="1.5" />
      <circle cx="13" cy="15" r="1.8" fill="#423128" />
      <circle cx="23" cy="15" r="1.8" fill="#423128" />
      <circle cx="10" cy="20" r="2.2" fill="#f1cdd0" opacity="0.85" />
      <circle cx="26" cy="20" r="2.2" fill="#f1cdd0" opacity="0.85" />
      <path d="M12.5 22 Q18 26.5 23.5 22" stroke="#423128" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/** Hand-drawn curved arrow doodle */
export function DoodleArrow({
  size = 44,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg width={size} height={size * 0.7} viewBox="0 0 56 38" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 10 C18 6, 36 12, 46 29"
        stroke="#9a6340"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeDasharray="3.5 3"
      />
      <path
        d="M39 27 L47 30 L48 21"
        stroke="#9a6340"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
