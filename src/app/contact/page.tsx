import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Clock, MapPin, Phone } from 'lucide-react';
import { VIDEO_REELS } from '@/data/media';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import { BusinessInquiryForm } from '@/components/inquiries/BusinessInquiryForm';
import { Container } from '@/components/ui/Container';
import { GhostCtaButton } from '@/components/ui/GhostCtaButton';
import { KolamWatermark } from '@/components/ui/KolamWatermark';

export const metadata: Metadata = {
  title: 'Contact & Directions',
  description:
    'Find Thennan Cholai on Saravanampatti to Thudiyalur Road, Chinnavedampatti, Coimbatore. Opening hours, phone (+91 93637 72939), map, and inquiries.',
};

export default function ContactPage() {
  return (
    <main id="main-content" className="flex flex-1 flex-col bg-cream pt-16 lg:pt-[84px]">
      {/* Editorial Hero */}
      <section className="relative overflow-clip pb-14 pt-16 text-center lg:pb-20 lg:pt-24">
        <KolamWatermark className="absolute left-1/2 top-4 w-[360px] -translate-x-1/2 opacity-[0.08] sm:w-[460px]" />
        <Container className="relative z-10">
          <p className="font-tamil text-sm font-medium text-burgundy">
            {RESTAURANT_PROFILE.tamilName} · {RESTAURANT_PROFILE.landmark}
          </p>
          <h1 className="mx-auto mt-4 max-w-4xl font-display text-[clamp(2.9rem,6vw,5rem)] font-medium leading-[1.03] tracking-[-0.02em] text-charcoal">
            Visit &amp; <span className="text-burgundy">Contact</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl font-sans text-base leading-relaxed text-muted">
            Walk in with family or call ahead for private bamboo tents, group
            pavilions, and outdoor projection lawn gatherings.
          </p>
        </Container>
      </section>

      {/* 2-Column Info + Entrance Photo */}
      <section className="pb-20 lg:pb-28">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-16">
            <div className="space-y-8 lg:col-span-6">
              <div className="space-y-6 border-t border-sand-border pt-6">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-burgundy" strokeWidth={1.6} aria-hidden="true" />
                  <div className="space-y-1">
                    <h2 className="font-display text-2xl font-medium text-charcoal">
                      Location
                    </h2>
                    <p className="font-sans text-[15px] leading-relaxed text-muted">
                      {RESTAURANT_PROFILE.streetAddress} -{' '}
                      <span className="tabular-nums-data">{RESTAURANT_PROFILE.pinCode}</span>
                    </p>
                    <p className="font-sans text-xs text-muted">
                      {RESTAURANT_PROFILE.pinCodeNote} · Plus Code:{' '}
                      <span className="tabular-nums-data">{RESTAURANT_PROFILE.plusCode}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-t border-sand-border pt-6">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-burgundy" strokeWidth={1.6} aria-hidden="true" />
                  <div className="space-y-1">
                    <h2 className="font-display text-2xl font-medium text-charcoal">
                      Hours
                    </h2>
                    <p className="tabular-nums-data font-sans text-[15px] text-charcoal">
                      {RESTAURANT_PROFILE.operatingHours}
                    </p>
                    <p className="tabular-nums-data font-sans text-xs text-muted">
                      Happy Hours: {RESTAURANT_PROFILE.happyHours}
                    </p>
                    <p className="font-sans text-xs text-muted">
                      {RESTAURANT_PROFILE.districtHoursNote}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-t border-sand-border pt-6">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-burgundy" strokeWidth={1.6} aria-hidden="true" />
                  <div className="space-y-1">
                    <h2 className="font-display text-2xl font-medium text-charcoal">
                      Direct Desk
                    </h2>
                    <a
                      href={RESTAURANT_PROFILE.phoneHref}
                      className="tabular-nums-data inline-flex min-h-[44px] items-center font-sans text-base font-medium text-burgundy hover:underline"
                    >
                      {RESTAURANT_PROFILE.phone}
                    </a>
                    <p className="font-sans text-xs text-muted">
                      Free ample parking · Wheelchair-accessible entrance
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-6">
                <GhostCtaButton
                  label="Open in Google Maps"
                  href={RESTAURANT_PROFILE.googleMapsUrl}
                />
                <GhostCtaButton label="Reserve a Table" href="/reserve" />
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-none border border-sand-border bg-sand">
                <iframe
                  title="Thennan Cholai Chinnavedampatti Google Maps location"
                  src={RESTAURANT_PROFILE.googleMapsEmbedUrl}
                  width={800}
                  height={500}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-none bg-obsidian lg:aspect-auto lg:h-full lg:min-h-[560px]">
                <Image
                  src="/media/photos/10-night-entrance.webp"
                  alt="Night storefront view of Thennan Cholai with glowing Tamil signage and veranda seating"
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Full-Width Obsidian-Crimson Inquiry Band */}
      <section className="bg-obsidian py-20 text-ivory lg:py-28">
        <Container size="narrow">
          <BusinessInquiryForm
            defaultType="general"
            heading="Write to Thennan Cholai"
          />
        </Container>
      </section>

      {/* Creator & Official Reel Strip */}
      <section className="bg-cream py-20 text-charcoal lg:py-24">
        <Container>
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <h2 className="font-display text-3xl font-medium sm:text-4xl">
                Because Words Aren&apos;t Always Enough
              </h2>
              <p className="font-sans text-sm text-muted">
                Preview our evening tents and signature wok preparations in the
                gallery.
              </p>
            </div>
            <GhostCtaButton label="Open Gallery Reels" href="/gallery" />
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {VIDEO_REELS.map((reel) => (
              <Link
                key={reel.id}
                href="/gallery"
                className="group flex flex-col gap-2"
              >
                <div className="relative aspect-[9/14] w-full overflow-hidden rounded-none bg-obsidian">
                  <Image
                    src={reel.posterSrc ?? '/media/stills/night-tour.jpg'}
                    alt={reel.alt}
                    fill
                    sizes="(min-width: 1024px) 22vw, 46vw"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <p className="font-sans text-xs font-medium text-charcoal group-hover:text-burgundy">
                  {reel.title}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
