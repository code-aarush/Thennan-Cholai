'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import type { NavLink } from '@/types';
import { Button } from '@/components/ui/Button';
import { BrandLogo } from '@/components/ui/BrandLogo';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  onReserve: () => void;
  links: readonly NavLink[];
  activeSection: string;
}

export function MobileNav({
  isOpen,
  onClose,
  onReserve,
  links,
  activeSection,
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
      className="fixed inset-0 z-50 flex flex-col bg-obsidian text-ivory lg:hidden"
    >
      <div className="flex h-16 items-center justify-between border-b border-gold/20 px-5 sm:px-8">
        <div className="flex items-center gap-2.5">
          <BrandLogo size={36} />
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
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-ivory transition-colors hover:bg-ivory/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <X className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      <nav
        aria-label="Mobile primary"
        className="flex flex-1 flex-col justify-between px-5 py-8 sm:px-8"
      >
        <ul className="space-y-2">
          <li>
            <Link
              href="/#act-arrival"
              onClick={onClose}
              className={`block rounded-sm px-3 py-3 font-display text-2xl transition-colors ${
                activeSection === 'act-arrival'
                  ? 'text-gold'
                  : 'text-ivory hover:text-gold'
              }`}
            >
              The Arrival
            </Link>
          </li>
          {links.map((link) => {
            const sectionId = link.href.replace('/#', '');
            const isActive = activeSection === sectionId;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className={`block rounded-sm px-3 py-3 font-display text-2xl transition-colors ${
                    isActive ? 'text-gold' : 'text-ivory hover:text-gold'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="space-y-4 border-t border-gold/20 pt-6">
          <Button
            type="button"
            variant="gold"
            size="lg"
            className="w-full"
            onClick={() => {
              onClose();
              onReserve();
            }}
          >
            Reserve a Table
          </Button>
          <p className="text-xs leading-relaxed text-ivory-muted">
            {RESTAURANT_PROFILE.city} · {RESTAURANT_PROFILE.tagline}
          </p>
        </div>
      </nav>
    </div>
  );
}
