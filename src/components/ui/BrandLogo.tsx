import Image from 'next/image';
import { RESTAURANT_PROFILE } from '@/data/restaurant';

interface BrandLogoProps {
  size?: number;
  priority?: boolean;
  className?: string;
}

export function BrandLogo({
  size = 40,
  priority = false,
  className = '',
}: BrandLogoProps) {
  const src = RESTAURANT_PROFILE.logoUrl ?? '/brand/thennan-cholai-logo.jpg';

  return (
    <span
      className={`inline-flex shrink-0 overflow-hidden rounded-sm border border-gold/40 bg-[#80210D] ${className}`.trim()}
      style={{ width: size, height: size }}
    >
      <Image
        src={src}
        alt={`${RESTAURANT_PROFILE.name} — ${RESTAURANT_PROFILE.tagline} official logo`}
        width={size}
        height={size}
        priority={priority}
        className="h-full w-full object-contain"
      />
    </span>
  );
}
