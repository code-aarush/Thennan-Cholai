import type { ReactNode } from 'react';

type BadgeVariant = 'veg' | 'non-veg' | 'egg' | 'gold' | 'neutral';

interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  veg: 'border-veg/35 bg-veg/10 text-veg',
  'non-veg': 'border-burgundy/35 bg-burgundy/10 text-burgundy',
  egg: 'border-gold/55 bg-peach-glow/40 text-charcoal',
  gold: 'border-gold/50 bg-gold/15 text-charcoal',
  neutral: 'border-sand-border bg-sand text-charcoal',
};

export function Badge({
  variant = 'neutral',
  children,
  className = '',
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[3px] border px-2.5 py-1 font-sans text-[11px] font-medium tracking-[0.06em] ${VARIANT_CLASSES[variant]} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
