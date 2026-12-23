import type { ReactNode } from 'react';

type FrameTone = 'red-on-light' | 'peach-on-red';

interface KolamFrameProps {
  tone?: FrameTone;
  children: ReactNode;
  className?: string;
}

function CornerKolam({
  tone,
  positionClass,
  rotation,
}: {
  tone: FrameTone;
  positionClass: string;
  rotation: number;
}) {
  const stroke = tone === 'peach-on-red' ? '#FFE8C2' : '#80210D';
  const dot = tone === 'peach-on-red' ? '#EA9044' : '#EA9044';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none absolute h-8 w-8 transition-transform duration-500 group-hover/kolam:scale-105 ${positionClass}`}
    >
      <g
        transform={`rotate(${rotation} 22 22)`}
        style={{ transformOrigin: '22px 22px' }}
      >
        <path
          d="M 4 32 V 8 C 4 5.8 5.8 4 8 4 H 32"
          stroke={stroke}
          strokeOpacity="0.85"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M 10 24 C 10 14, 14 10, 24 10 C 17 10, 17 17, 10 17"
          stroke={dot}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="9.5" cy="9.5" r="2" fill={dot} />
        <circle cx="29" cy="9.5" r="1.5" fill={stroke} fillOpacity="0.65" />
        <circle cx="9.5" cy="29" r="1.5" fill={stroke} fillOpacity="0.65" />
      </g>
    </svg>
  );
}

export function KolamFrame({
  tone = 'red-on-light',
  children,
  className = '',
}: KolamFrameProps) {
  const borderClass =
    tone === 'peach-on-red'
      ? 'border-peach-glow/30'
      : 'border-peach-border';

  return (
    <div
      className={`group/kolam relative border ${borderClass} p-3 sm:p-4 ${className}`.trim()}
    >
      <CornerKolam tone={tone} positionClass="top-1.5 left-1.5" rotation={0} />
      <CornerKolam tone={tone} positionClass="top-1.5 right-1.5" rotation={90} />
      <CornerKolam tone={tone} positionClass="bottom-1.5 right-1.5" rotation={180} />
      <CornerKolam tone={tone} positionClass="bottom-1.5 left-1.5" rotation={270} />
      {children}
    </div>
  );
}
