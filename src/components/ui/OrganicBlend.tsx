interface OrganicBlendProps {
  position: 'top' | 'bottom';
  colorClass?: string;
  className?: string;
}

/**
 * Seamless feathered deckled contour bridging #FDF5EC cream and #120705 obsidian-crimson
 * horizons with >= 2px bleed to avoid sub-pixel hairline gaps.
 */
export function OrganicBlend({
  position,
  colorClass = 'text-obsidian',
  className = '',
}: OrganicBlendProps) {
  const isTop = position === 'top';
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 z-10 overflow-hidden leading-none ${
        isTop ? '-top-[2px] rotate-180' : '-bottom-[2px]'
      } ${colorClass} ${className}`.trim()}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="block h-12 w-full sm:h-16 lg:h-24"
        fill="currentColor"
      >
        <path d="M0,78 C84,62 162,94 256,82 C348,70 434,36 534,48 C638,60 726,96 842,84 C956,72 1044,30 1158,42 C1268,54 1358,86 1440,68 L1440,122 L0,122 Z" />
      </svg>
    </div>
  );
}
