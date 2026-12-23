import Link from 'next/link';
import { ExternalLink, MapPin } from 'lucide-react';
import { FOOTER_LINKS, RESTAURANT_PROFILE } from '@/data/restaurant';
import { Container } from '@/components/ui/Container';
import { BrandLogo } from '@/components/ui/BrandLogo';

export function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-obsidian text-ivory">
      <Container className="py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-3.5">
              <BrandLogo size={68} />
              <div>
                <p className="font-display text-2xl font-semibold tracking-tight text-ivory">
                  {RESTAURANT_PROFILE.name}
                </p>
                <p className="font-tamil text-sm text-peach-glow">
                  {RESTAURANT_PROFILE.tamilName} · {RESTAURANT_PROFILE.tagline}
                </p>
              </div>
            </div>
            <p className="text-sm text-ivory-muted">
              {RESTAURANT_PROFILE.category}
            </p>
            <p className="inline-flex items-center gap-1.5 text-sm text-ivory-muted">
              <MapPin className="h-4 w-4 text-gold" aria-hidden="true" />
              {RESTAURANT_PROFILE.city}, {RESTAURANT_PROFILE.region}
            </p>
          </div>

          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block text-sm text-ivory/90 transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Demonstration &amp; Attribution
            </h2>
            <p className="text-sm leading-relaxed text-ivory-muted">
              {RESTAURANT_PROFILE.demoNotice}
            </p>
            <p className="text-xs leading-relaxed text-ivory-muted/80">
              {RESTAURANT_PROFILE.rightsNotice}
            </p>
            <div className="flex flex-wrap gap-4 pt-1 text-sm">
              <a
                href={RESTAURANT_PROFILE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-gold underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                Google Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={RESTAURANT_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-gold underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                {RESTAURANT_PROFILE.instagramHandle}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-ivory/10 pt-6 text-xs text-ivory-muted sm:flex-row sm:items-center">
          <p>
            {RESTAURANT_PROFILE.name} ({RESTAURANT_PROFILE.tamilName}) — Website
            Demonstration
          </p>
          <p>Static local demo · No live reservations or payments</p>
        </div>
      </Container>
    </footer>
  );
}

