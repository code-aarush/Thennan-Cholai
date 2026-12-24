import Image from 'next/image';
import { RESTAURANT_PROFILE } from '@/data/restaurant';

interface BrandLogoProps {
  /** Height in pixels; width scales proportionally to fit the horizontal sikku-kolam crest. */
  size?: number;
  priority?: boolean;
  theme?: 'light' | 'dark';
  className?: string;
}

export function BrandLogo({
  size = 46,
  priority = false,
  theme = 'light',
  className = '',
}: BrandLogoProps) {
  const src = RESTAURANT_PROFILE.logoUrl ?? '/brand/thennan-cholai-logo.jpg';
  const width = Math.round(size * 1.42);
  const borderClass =
    theme === 'dark' ? 'border-gold/35' : 'border-burgundy/25';
  const displayClass =
    className.includes('hidden') || className.includes('block') || className.includes('flex')
      ? ''
      : 'inline-flex';

  return (
    <span
      className={`relative shrink-0 items-center justify-center overflow-hidden rounded-[4px] border bg-burgundy ${displayClass} ${borderClass} ${className}`.trim()}
      style={{ width, height: size }}
    >
      <Image
        src={src}
        alt={`${RESTAURANT_PROFILE.name}: ${RESTAURANT_PROFILE.tagline} official emblem`}
        width={Math.round(width * 1.26)}
        height={Math.round(width * 1.26)}
        loading={priority ? 'eager' : undefined}
        fetchPriority={priority ? 'high' : undefined}
        className="h-auto w-[126%] max-w-none -translate-y-[1%] object-cover object-center"
      />
    </span>
  );
}
