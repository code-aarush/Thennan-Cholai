import type { ReactNode } from 'react';

type BadgeVariant = 'veg' | 'non-veg' | 'gold' | 'neutral';

interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  veg: 'border-veg/30 bg-veg/10 text-veg',
  'non-veg': 'border-burgundy/30 bg-burgundy/10 text-burgundy',
  gold: 'border-gold/40 bg-gold/15 text-gold',
  neutral: 'border-sand-border bg-sand text-charcoal',
};

export function Badge({
  variant = 'neutral',
  children,
  className = '',
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] ${VARIANT_CLASSES[variant]} ${className}`.trim()}
    >
      {children}
    </span>
  );
}

