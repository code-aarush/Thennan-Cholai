'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { PRIMARY_NAV_LINKS, RESTAURANT_PROFILE } from '@/data/restaurant';
import { useReservation } from '@/components/reservation/ReservationContext';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { MobileNav } from '@/components/layout/MobileNav';

export function Header() {
  const pathname = usePathname();
  const { openReservation } = useReservation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          isScrolled
            ? 'border-peach-border bg-white-canvas/95 text-ink shadow-[0_6px_24px_rgba(42,20,14,0.06)] backdrop-blur-sm'
            : 'border-peach-border/80 bg-white-canvas text-ink'
        }`}
      >
        <Container className="flex h-16 items-center justify-between lg:h-20">
          <Link
            href="/"
            className="group flex items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-brand focus-visible:ring-offset-2 focus-visible:ring-offset-white-canvas"
          >
            <div className="overflow-hidden rounded-sm border border-peach-accent/70 bg-red-brand p-0.5 shadow-sm transition-transform duration-300 group-hover:scale-[1.03]">
              <Image
                src={RESTAURANT_PROFILE.logoSrc}
                alt={`${RESTAURANT_PROFILE.name} emblem`}
                width={42}
                height={42}
                className="h-9 w-9 rounded-[2px] object-cover lg:h-10 lg:w-10"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl font-semibold leading-none tracking-tight text-red-brand transition-colors group-hover:text-red-hover sm:text-2xl">
                {RESTAURANT_PROFILE.name}
              </span>
              <span className="mt-1 font-tamil text-[11px] font-medium leading-none tracking-wide text-ink-muted">
                {RESTAURANT_PROFILE.tamilName} · {RESTAURANT_PROFILE.tagline}
              </span>
            </div>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            <ul className="flex items-center gap-6">
              {PRIMARY_NAV_LINKS.map((link) => {
                const isActive =
                  link.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={`relative inline-flex min-h-[44px] items-center font-sans text-sm font-medium tracking-[0.01em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-brand focus-visible:ring-offset-2 focus-visible:ring-offset-white-canvas ${
                        isActive
                          ? 'text-red-brand after:absolute after:bottom-2 after:left-0 after:h-[2px] after:w-full after:bg-red-brand'
                          : 'text-ink/85 hover:text-red-brand'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={() => openReservation('garden-lawn')}
            >
              Reserve a Table
            </Button>
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => openReservation('garden-lawn')}
              className="inline-flex min-h-[44px] cursor-pointer items-center rounded-sm bg-red-brand px-3.5 py-2 font-sans text-xs font-semibold text-ivory transition-colors hover:bg-red-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-brand focus-visible:ring-offset-2 focus-visible:ring-offset-white-canvas"
            >
              Reserve
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Open navigation menu"
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-sm border border-peach-border bg-peach-soft px-3 text-xs font-medium text-ink transition-colors hover:bg-peach-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-brand focus-visible:ring-offset-2 focus-visible:ring-offset-white-canvas"
            >
              <Menu className="h-4 w-4 text-red-brand" aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </Container>
      </header>

      <MobileNav
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onReserve={() => openReservation('garden-lawn')}
        links={PRIMARY_NAV_LINKS}
        pathname={pathname}
      />
    </>
  );
}
