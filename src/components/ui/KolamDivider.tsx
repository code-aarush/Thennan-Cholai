import type { CSSProperties } from 'react';

type KolamVariant = 'red' | 'peach' | 'light';

interface KolamDividerProps {
  variant?: KolamVariant;
  animate?: boolean;
  className?: string;
}

const STROKE_COLORS: Record<KolamVariant, { line: string; dot: string; accent: string }> = {
  red: {
    line: '#80210D',
    dot: '#EA9044',
    accent: '#80210D',
  },
  peach: {
    line: '#FFE8C2',
    dot: '#EA9044',
    accent: '#FFE8C2',
  },
  light: {
    line: '#E5C2A4',
    dot: '#80210D',
    accent: '#EA9044',
  },
};

export function KolamDivider({
  variant = 'red',
  animate = false,
  className = '',
}: KolamDividerProps) {
  const palette = STROKE_COLORS[variant];

  return (
    <div
      aria-hidden="true"
      className={`flex w-full items-center justify-center ${className}`.trim()}
    >
      <svg
        viewBox="0 0 640 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-full max-w-2xl"
      >
        <g>
          {/* Flanking Sikku Kolam horizontal guide rails */}
          <path
            d="M 16 22 H 238 M 402 22 H 624"
            stroke={palette.line}
            strokeOpacity="0.45"
            strokeWidth="1.25"
            strokeLinecap="round"
          />

          {/* Continuous Sikku Kolam central figure-eight & lotus knot */}
          <path
            d="M 248 22 C 260 8, 280 8, 292 22 C 304 36, 336 36, 348 22 C 360 8, 380 8, 392 22 C 380 36, 360 36, 348 22 C 336 8, 304 8, 292 22 C 280 36, 260 36, 248 22 Z"
            stroke={palette.accent}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={animate ? 'kolam-stroke-animate' : undefined}
            style={
              animate
                ? ({ '--kolam-length': 420 } as CSSProperties)
                : undefined
            }
          />

          {/* Central temple diamond */}
          <path
            d="M 320 10 L 332 22 L 320 34 L 308 22 Z"
            stroke={palette.line}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Pulli (Kolam grid dots) */}
          <circle cx="238" cy="22" r="2.2" fill={palette.dot} />
          <circle cx="270" cy="22" r="2.2" fill={palette.dot} />
          <circle cx="320" cy="22" r="3.2" fill={palette.dot} />
          <circle cx="370" cy="22" r="2.2" fill={palette.dot} />
          <circle cx="402" cy="22" r="2.2" fill={palette.dot} />
        </g>
      </svg>
    </div>
  );
}
