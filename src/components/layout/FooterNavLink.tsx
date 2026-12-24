'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface FooterNavLinkProps {
  label: string;
  href: string;
}

export function FooterNavLink({ label, href }: FooterNavLinkProps) {
  const pathname = usePathname();
  const isExternal = href.startsWith('http://') || href.startsWith('https://');
  const isActive =
    !isExternal && (href === '/' ? pathname === '/' : pathname.startsWith(href));

  const classes = `inline-flex min-h-[44px] items-center font-display text-2xl font-normal leading-snug tracking-[0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
    isActive ? 'text-gold' : 'text-ivory hover:text-gold'
  }`;

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {label}
      </a>
    );
  }

  return (
    <Link
      href={href}
      aria-current={isActive ? 'page' : undefined}
      className={classes}
    >
      {label}
    </Link>
  );
}
