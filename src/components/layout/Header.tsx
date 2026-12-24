'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { PRIMARY_NAV_LINKS, RESTAURANT_PROFILE } from '@/data/restaurant';
import { useReservation } from '@/components/reservation/ReservationContext';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { MobileNav } from '@/components/layout/MobileNav';

const SECTION_IDS = [
  'act-arrival',
  'act-grove',
  'act-table',
  'act-fire',
  'act-invitation',
];

export function Header() {
  const pathname = usePathname();
  const { openReservation } = useReservation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollRatio, setScrollRatio] = useState(0);
  const [activeSection, setActiveSection] = useState('act-arrival');
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 48);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollRatio(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const isHome = pathname === '/';
  const useSolidSurface = !isHome || isScrolled;

  return (
    <>
      <header
        className={`${
          isHome ? 'fixed top-0 left-0 right-0' : 'sticky top-0'
        } z-40 w-full transition-colors duration-300 ${
          useSolidSurface
            ? 'border-b border-gold/20 bg-forest/95 text-ivory backdrop-blur-sm'
            : 'border-b border-transparent bg-gradient-to-b from-forest-deep/85 via-forest-deep/45 to-transparent text-ivory'
        }`}
      >
        <Container className="flex h-16 items-center justify-between lg:h-20">
          <Link
            href="/#act-arrival"
            className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
          >
            <BrandLogo size={42} priority />
            <span className="flex flex-col">
              <span className="font-display text-xl font-semibold leading-none tracking-tight text-ivory transition-colors group-hover:text-gold sm:text-2xl">
                {RESTAURANT_PROFILE.name}
              </span>
              <span className="mt-1 font-tamil text-[11px] leading-none tracking-wide text-peach-glow">
                {RESTAURANT_PROFILE.tamilName} · {RESTAURANT_PROFILE.tagline}
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            <ul className="flex items-center gap-7">
              {PRIMARY_NAV_LINKS.map((link) => {
                const sectionId = link.href.replace('/#', '');
                const isActive = activeSection === sectionId;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`relative py-1 font-sans text-sm font-medium tracking-[0.04em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                        isActive
                          ? 'text-gold after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:bg-gold'
                          : 'text-ivory/90 hover:text-gold'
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
              variant="gold"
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
              className="inline-flex min-h-[44px] items-center rounded-sm bg-gold px-3.5 py-2 font-sans text-xs font-semibold tracking-wide text-obsidian transition-colors hover:bg-gold-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory"
            >
              Reserve
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Open navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-ivory transition-colors hover:bg-ivory/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </Container>

        {/* Understated Scroll Progress Indicator */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-transparent"
        >
          <div
            className="h-full origin-left bg-gold transition-transform duration-75"
            style={{ transform: `scaleX(${scrollRatio.toFixed(4)})` }}
          />
        </div>
      </header>

      <MobileNav
        isOpen={mobileOpen}
        onClose={closeMobile}
        onReserve={() => openReservation('garden-lawn')}
        links={PRIMARY_NAV_LINKS}
        activeSection={activeSection}
      />
    </>
  );
}
