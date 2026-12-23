import Image from 'next/image';
import Link from 'next/link';
import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { FOOTER_LINKS, RESTAURANT_PROFILE } from '@/data/restaurant';
import { Container } from '@/components/ui/Container';
import { KolamDivider } from '@/components/ui/KolamDivider';

export function Footer() {
  return (
    <footer className="border-t-2 border-peach-accent/55 bg-gradient-to-b from-red-brand to-red-deep text-ivory kolam-pulli-red">
      <Container className="py-12 md:py-16">
        <div className="pb-10">
          <KolamDivider variant="peach" />
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="rounded-sm border border-peach-glow/45 bg-red-deep p-0.5">
                <Image
                  src={RESTAURANT_PROFILE.logoSrc}
                  alt={`${RESTAURANT_PROFILE.name} emblem`}
                  width={52}
                  height={52}
                  className="h-12 w-12 rounded-[2px] object-cover"
                />
              </div>
              <div>
                <p className="font-display text-2xl font-semibold tracking-tight text-ivory">
                  {RESTAURANT_PROFILE.name}
                </p>
                <p className="font-tamil text-sm text-peach-glow">
                  {RESTAURANT_PROFILE.tamilName} · {RESTAURANT_PROFILE.tagline}
                </p>
              </div>
            </div>

            <p className="text-sm text-peach-muted">
              {RESTAURANT_PROFILE.category}
            </p>

            <div className="space-y-2.5 text-sm text-peach-muted">
              <p className="flex items-start gap-2">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-peach-glow"
                  aria-hidden="true"
                />
                <span>
                  {RESTAURANT_PROFILE.streetAddress} ({RESTAURANT_PROFILE.pinCode})
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Clock
                  className="h-4 w-4 shrink-0 text-peach-glow"
                  aria-hidden="true"
                />
                <span>{RESTAURANT_PROFILE.operatingHours}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone
                  className="h-4 w-4 shrink-0 text-peach-glow"
                  aria-hidden="true"
                />
                <a
                  href={RESTAURANT_PROFILE.phoneHref}
                  className="text-ivory underline-offset-4 hover:text-peach-glow hover:underline"
                >
                  {RESTAURANT_PROFILE.phone}
                </a>
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-peach-glow">
              Courtyard &amp; Dining Pages
            </h2>
            <ul className="mt-4 space-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-[40px] items-center text-sm text-ivory/90 transition-colors hover:text-peach-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach-glow"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-peach-glow">
              Kitchen Standard &amp; Channels
            </h2>
            <p className="text-sm leading-relaxed text-peach-muted">
              {RESTAURANT_PROFILE.kitchenPledge}. Average dining budget{' '}
              <span className="tabular-nums text-ivory">
                {RESTAURANT_PROFILE.costForTwo}
              </span>
              .
            </p>
            <p className="text-xs text-peach-muted">
              Rated{' '}
              <span className="tabular-nums text-ivory">
                {RESTAURANT_PROFILE.ratings[0]?.rating}/5
              </span>{' '}
              across{' '}
              <span className="tabular-nums text-ivory">
                {RESTAURANT_PROFILE.ratings[0]?.count.toLocaleString('en-IN')}
              </span>{' '}
              Google Maps reviews.
            </p>
            <div className="flex flex-wrap gap-4 pt-2 text-sm">
              <a
                href={RESTAURANT_PROFILE.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-peach-glow underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach-glow"
              >
                Google Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={RESTAURANT_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-peach-glow underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach-glow"
              >
                {RESTAURANT_PROFILE.instagramHandle}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-peach-glow/20 pt-6 text-xs text-peach-muted sm:flex-row sm:items-center">
          <p>
            {RESTAURANT_PROFILE.legalEntity} · {RESTAURANT_PROFILE.name} (
            {RESTAURANT_PROFILE.tamilName})
          </p>
          <p>
            Chinnavedampatti, Coimbatore · Free Ample Parking · Happy Hours{' '}
            {RESTAURANT_PROFILE.happyHours}
          </p>
        </div>
      </Container>
    </footer>
  );
}
