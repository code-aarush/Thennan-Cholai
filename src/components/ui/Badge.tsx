import type { ReactNode } from 'react';

type BadgeVariant = 'veg' | 'non-veg' | 'egg' | 'peach' | 'red-on-dark' | 'neutral';

interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  veg: 'border-veg/35 bg-veg/10 text-veg',
  'non-veg': 'border-red-brand/35 bg-red-brand/10 text-red-brand',
  egg: 'border-peach-accent/60 bg-peach-warm text-ink',
  peach: 'border-peach-accent/60 bg-peach-warm text-ink',
  'red-on-dark': 'border-peach-glow/40 bg-red-deep/75 text-peach-glow',
  neutral: 'border-peach-border bg-peach-soft text-ink',
};

export function Badge({
  variant = 'neutral',
  children,
  className = '',
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-0.5 font-sans text-xs font-medium ${VARIANT_CLASSES[variant]} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
