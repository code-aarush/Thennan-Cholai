'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MapPin, Phone, X } from 'lucide-react';
import { ALL_NAV_LINKS, RESTAURANT_PROFILE } from '@/data/restaurant';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Button } from '@/components/ui/Button';
import { useDialogLifecycle } from '@/hooks/useDialogLifecycle';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const pathname = usePathname();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useDialogLifecycle({
    isOpen,
    onClose,
    initialFocusRef: closeButtonRef,
  });

  if (!isOpen) return null;

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto overscroll-contain bg-obsidian text-ivory lg:hidden"
    >
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-hairline-dark px-5 sm:px-8">
        <span className="font-tamil text-sm text-peach-glow">
          {RESTAURANT_PROFILE.tamilName}
        </span>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:border-gold hover:text-gold"
        >
          <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-1 flex-col items-center justify-between gap-10 px-6 py-10 text-center">
        <div className="flex flex-col items-center gap-3">
          <BrandLogo size={64} theme="dark" />
          <p className="font-tamil text-sm text-peach-glow">
            {RESTAURANT_PROFILE.tamilTagline}
          </p>
        </div>

        <nav aria-label="Mobile menu" className="flex w-full max-w-xs flex-col gap-1">
          {ALL_NAV_LINKS.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex min-h-[48px] items-center justify-center border-b border-hairline-dark/70 font-display text-3xl font-normal tracking-[-0.01em] transition-colors ${
                  isActive ? 'text-gold' : 'text-ivory hover:text-gold'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex w-full max-w-xs flex-col items-center gap-5">
          <Button
            href="/reserve"
            variant="gold"
            size="lg"
            onClick={onClose}
            className="w-full"
          >
            Reserve a Table
          </Button>
          <div className="flex flex-col items-center gap-2 font-sans text-xs text-ivory-muted">
            <a
              href={RESTAURANT_PROFILE.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 hover:text-gold"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="tabular-nums-data">{RESTAURANT_PROFILE.phone}</span>
            </a>
            <a
              href={RESTAURANT_PROFILE.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 hover:text-gold"
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{RESTAURANT_PROFILE.landmark}, Coimbatore</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
