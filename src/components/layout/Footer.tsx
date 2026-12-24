import Link from 'next/link';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  FOOTER_LEFT_LINKS,
  FOOTER_RIGHT_LINKS,
  RESTAURANT_PROFILE,
} from '@/data/restaurant';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Container } from '@/components/ui/Container';
import { FooterNavLink } from '@/components/layout/FooterNavLink';

export function Footer() {
  const currentYear = 2026;
  const whatsappUrl = `https://wa.me/${RESTAURANT_PROFILE.whatsappDigits}`;

  return (
    <footer className="relative z-20 bg-obsidian pb-10 pt-24 text-ivory sm:pt-32">
      <Container>
        {/* Top-aligned symmetrical 3-column grid */}
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-[1fr_auto_1fr] md:gap-10 lg:gap-16">
          {/* Left column */}
          <nav
            aria-label="Footer navigation left"
            className="flex flex-col items-center gap-2 text-center md:items-start md:text-left"
          >
            {FOOTER_LEFT_LINKS.map((link) => (
              <FooterNavLink
                key={link.href}
                label={link.label}
                href={link.href}
              />
            ))}
          </nav>

          {/* Center emblem + Tamil identity + 4 circular outline links */}
          <div className="flex flex-col items-center gap-6 text-center">
            <Link
              href="/"
              aria-label={`${RESTAURANT_PROFILE.name} Home`}
              className="rounded-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-obsidian"
            >
              <BrandLogo size={88} theme="dark" />
            </Link>

            <div className="space-y-1.5">
              <p className="font-display text-2xl font-medium text-ivory">
                {RESTAURANT_PROFILE.name}
              </p>
              <p className="font-tamil text-sm text-peach-glow">
                {RESTAURANT_PROFILE.tamilName}
                <span className="mx-2 font-display italic text-ivory-muted" aria-hidden="true">
                  ·
                </span>
                <span className="font-display italic">
                  {RESTAURANT_PROFILE.tamilTagline}
                </span>
              </p>
            </div>

            <div className="flex items-center justify-center gap-3.5 pt-1">
              <a
                href={RESTAURANT_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Thennan Cholai on Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/35 text-ivory transition-colors hover:border-gold hover:text-gold"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href={RESTAURANT_PROFILE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Thennan Cholai on Google Maps"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/35 text-ivory transition-colors hover:border-gold hover:text-gold"
              >
                <MapPin className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
              <a
                href={RESTAURANT_PROFILE.phoneHref}
                aria-label={`Call Thennan Cholai at ${RESTAURANT_PROFILE.phone}`}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/35 text-ivory transition-colors hover:border-gold hover:text-gold"
              >
                <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Thennan Cholai on WhatsApp"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/35 text-ivory transition-colors hover:border-gold hover:text-gold"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column (mirror-aligned right on desktop) */}
          <nav
            aria-label="Footer navigation right"
            className="flex flex-col items-center gap-2 text-center md:items-end md:text-right"
          >
            {FOOTER_RIGHT_LINKS.map((link) => (
              <FooterNavLink
                key={link.href}
                label={link.label}
                href={link.href}
              />
            ))}
          </nav>
        </div>

        {/* Bottom 3-column utility strip */}
        <div className="mt-16 grid grid-cols-1 gap-4 border-t border-hairline-dark pt-7 text-center font-sans text-[13px] leading-relaxed text-ivory-muted md:grid-cols-3 md:text-left">
          <p>
            &copy; {currentYear} {RESTAURANT_PROFILE.legalEntity}. All rights
            reserved.
          </p>
          <p className="md:text-center">
            {RESTAURANT_PROFILE.locality}, {RESTAURANT_PROFILE.city} ·{' '}
            <span className="tabular-nums-data">
              {RESTAURANT_PROFILE.operatingHours}
            </span>
          </p>
          <p className="md:text-right">
            Frontend demo preview using publicly listed details and dine-in
            menu cards.
          </p>
        </div>
      </Container>
    </footer>
  );
}
