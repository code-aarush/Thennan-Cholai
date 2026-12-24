'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import {
  HEADER_LEFT_LINKS,
  HEADER_RIGHT_LINKS,
  RESTAURANT_PROFILE,
} from '@/data/restaurant';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { MobileNav } from '@/components/layout/MobileNav';

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';

  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const deltaY = currentY - lastScrollY.current;

      setIsScrolled(currentY > 12);

      if (currentY <= 80 || menuOpen) {
        setIsHidden(false);
      } else if (deltaY > 8) {
        setIsHidden(true);
      } else if (deltaY < -8) {
        setIsHidden(false);
      }

      lastScrollY.current = currentY;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [menuOpen]);

  const useSolidSurface = isScrolled || !isHome;

  const surfaceClass = useSolidSurface
    ? 'bg-cream/92 backdrop-blur-sm border-b border-sand-border/70 text-charcoal'
    : 'bg-transparent border-b border-transparent text-charcoal';

  const visibilityClass =
    isHidden && !menuOpen
      ? '-translate-y-full pointer-events-none'
      : 'translate-y-0';

  const renderDesktopLink = (label: string, href: string) => {
    const isActive =
      href === '/' ? pathname === '/' : pathname.startsWith(href);

    return (
      <Link
        key={href}
        href={href}
        aria-current={isActive ? 'page' : undefined}
        className={`relative inline-flex min-h-[44px] items-center font-sans text-[13px] font-medium tracking-[0.06em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 ${
          isActive
            ? 'text-burgundy'
            : 'text-charcoal hover:text-burgundy'
        }`}
      >
        <span>{label}</span>
        {isActive ? (
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-2 h-[1.5px] bg-burgundy"
          />
        ) : null}
      </Link>
    );
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[transform,background-color,border-color] duration-300 ease-out ${visibilityClass} ${surfaceClass}`}
      >
        <div className="mx-auto grid h-16 max-w-[1280px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 sm:px-8 lg:h-[84px] lg:gap-12 lg:px-12">
          {/* Left slot: mobile Menu trigger OR desktop 3 links */}
          <div className="flex items-center justify-self-start lg:justify-self-end">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-charcoal/25 text-charcoal transition-colors hover:border-burgundy hover:text-burgundy lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </button>

            <nav
              aria-label="Primary navigation left"
              className="hidden items-center gap-10 lg:flex"
            >
              {HEADER_LEFT_LINKS.map((link) =>
                renderDesktopLink(link.label, link.href)
              )}
            </nav>
          </div>

          {/* Center slot: Official Thennan Cholai crest */}
          <Link
            href="/"
            aria-label={`${RESTAURANT_PROFILE.name} Home`}
            className="inline-flex min-h-[44px] items-center justify-self-center rounded-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
          >
            <BrandLogo size={46} priority />
          </Link>

          {/* Right slot: mobile Reserve link OR desktop 3 links */}
          <div className="flex items-center justify-self-end lg:justify-self-start">
            <Link
              href="/reserve"
              aria-current={pathname === '/reserve' ? 'page' : undefined}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-charcoal/25 px-4 font-sans text-xs font-medium tracking-[0.06em] text-charcoal transition-colors hover:border-burgundy hover:text-burgundy lg:hidden"
            >
              Reserve
            </Link>

            <nav
              aria-label="Primary navigation right"
              className="hidden items-center gap-10 lg:flex"
            >
              {HEADER_RIGHT_LINKS.map((link) =>
                renderDesktopLink(link.label, link.href)
              )}
            </nav>
          </div>
        </div>
      </header>

      <MobileNav isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
