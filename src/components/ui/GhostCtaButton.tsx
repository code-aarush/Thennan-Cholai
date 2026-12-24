import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface GhostCtaButtonProps {
  label: string;
  href?: string;
  onClick?: () => void;
  theme?: 'light' | 'dark';
  className?: string;
  ariaLabel?: string;
}

/**
 * Editorial circular-outline link/button styled as ( ↗ ) Label.
 * Provides a calm, non-boxy CTA aligned with the Rameshwaram reference.
 */
export function GhostCtaButton({
  label,
  href,
  onClick,
  theme = 'light',
  className = '',
  ariaLabel,
}: GhostCtaButtonProps) {
  const isDark = theme === 'dark';
  const circleClasses = isDark
    ? 'border-ivory/45 text-ivory group-hover:border-gold group-hover:text-gold'
    : 'border-charcoal/40 text-charcoal group-hover:border-burgundy group-hover:text-burgundy';
  const textClasses = isDark
    ? 'text-ivory group-hover:text-gold'
    : 'text-charcoal group-hover:text-burgundy';
  const focusRing = isDark ? 'focus-visible:ring-gold' : 'focus-visible:ring-burgundy';

  const content = (
    <>
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${circleClasses}`}
        aria-hidden="true"
      >
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          strokeWidth={1.5}
        />
      </span>
      <span
        className={`font-sans text-sm font-medium tracking-[0.04em] transition-colors duration-200 ${textClasses}`}
      >
        {label}
      </span>
    </>
  );

  const sharedClasses =
    `group inline-flex min-h-[44px] items-center gap-3.5 rounded-full pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${focusRing} ${className}`.trim();

  if (href) {
    const isExternal = href.startsWith('http://') || href.startsWith('https://');
    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          className={sharedClasses}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} aria-label={ariaLabel} className={sharedClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={sharedClasses}
    >
      {content}
    </button>
  );
}
