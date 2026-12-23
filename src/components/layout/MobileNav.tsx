'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, X } from 'lucide-react';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import type { NavLink } from '@/types';
import { Button } from '@/components/ui/Button';
import { KolamDivider } from '@/components/ui/KolamDivider';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  onReserve: () => void;
  links: readonly NavLink[];
  pathname: string;
}

export function MobileNav({
  isOpen,
  onClose,
  onReserve,
  links,
  pathname,
}: MobileNavProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="fixed inset-0 z-50 flex flex-col overscroll-contain bg-red-deep text-ivory kolam-pulli-red lg:hidden"
    >
      <div className="flex h-16 items-center justify-between border-b border-peach-glow/20 bg-red-brand/90 px-5 sm:px-8">
        <div className="flex items-center gap-2.5">
          <Image
            src={RESTAURANT_PROFILE.logoSrc}
            alt={`${RESTAURANT_PROFILE.name} emblem`}
            width={36}
            height={36}
            className="h-9 w-9 rounded-sm border border-peach-glow/45 object-cover"
          />
          <div>
            <span className="font-display text-xl font-semibold tracking-tight text-ivory">
              {RESTAURANT_PROFILE.name}
            </span>
            <span className="ml-2 font-tamil text-xs text-peach-glow">
              {RESTAURANT_PROFILE.tamilName}
            </span>
          </div>
        </div>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm text-peach-glow transition-colors hover:bg-peach-glow/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach-glow"
        >
          <X className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      <nav
        aria-label="Mobile primary"
        className="flex flex-1 flex-col justify-between overflow-y-auto px-5 py-7 sm:px-8"
      >
        <div>
          <ul className="space-y-2">
            {links.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[48px] items-center justify-between rounded-sm px-3 py-2 font-display text-2xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach-glow ${
                      isActive
                        ? 'bg-red-brand text-peach-glow'
                        : 'text-ivory hover:bg-red-brand/50 hover:text-peach-glow'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rotate-45 bg-peach-accent"
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/reserve"
                onClick={onClose}
                aria-current={pathname.startsWith('/reserve') ? 'page' : undefined}
                className={`flex min-h-[48px] items-center justify-between rounded-sm px-3 py-2 font-display text-2xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach-glow ${
                  pathname.startsWith('/reserve')
                    ? 'bg-red-brand text-peach-glow'
                    : 'text-ivory hover:bg-red-brand/50 hover:text-peach-glow'
                }`}
              >
                <span>Table &amp; Tent Booking</span>
                {pathname.startsWith('/reserve') ? (
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rotate-45 bg-peach-accent"
                  />
                ) : null}
              </Link>
            </li>
          </ul>

          <div className="py-5">
            <KolamDivider variant="peach" />
          </div>
        </div>

        <div className="space-y-4 border-t border-peach-glow/20 pt-5">
          <Button
            type="button"
            variant="peach"
            size="lg"
            className="w-full font-semibold"
            onClick={() => {
              onClose();
              onReserve();
            }}
          >
            Reserve a Table Now
          </Button>
          <a
            href={RESTAURANT_PROFILE.phoneHref}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm border border-peach-glow/40 px-4 py-2.5 text-sm font-medium text-peach-glow transition-colors hover:bg-peach-glow/10"
          >
            <Phone className="h-4 w-4 text-peach-glow" aria-hidden="true" />
            Call {RESTAURANT_PROFILE.phone}
          </a>
          <p className="text-xs leading-relaxed text-peach-muted">
            {RESTAURANT_PROFILE.locality}, {RESTAURANT_PROFILE.city} · Open{' '}
            {RESTAURANT_PROFILE.operatingHours}
          </p>
        </div>
      </nav>
    </div>
  );
}
