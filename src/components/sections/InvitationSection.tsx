'use client';

import Image from 'next/image';
import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import { useReservation } from '@/components/reservation/ReservationContext';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

export function InvitationSection() {
  const { openReservation } = useReservation();

  return (
    <section id="act-invitation" aria-label="The Invitation & Location">
      {/* Reservation Banner */}
      <div className="relative overflow-hidden bg-forest-deep py-20 text-ivory md:py-28">
        <Image
          src="/media/photos/08-evening-palms.webp"
          alt="Evening coconut palms at Thennan Cholai"
          fill
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-forest-deep/85 via-forest-deep/70 to-forest-deep/90"
        />

        <Container size="narrow" className="relative z-10 text-center">
          <Reveal>
            <SectionHeading
              eyebrow="Act 05 · The Invitation"
              title="Plan Your Evening Under the Palms"
              description="Preview a table request for our outdoor garden lawn or private tent pavilions. (Interactive demonstration — live booking pending client setup.)"
              align="center"
              theme="dark"
            />
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
              <Button
                type="button"
                variant="gold"
                size="lg"
                onClick={() => openReservation('garden-lawn')}
              >
                Reserve a Garden Table
              </Button>
              <Button
                type="button"
                variant="outline-light"
                size="lg"
                onClick={() => openReservation('private-tent')}
              >
                Request a Private Tent
              </Button>
            </div>
          </Reveal>
        </Container>
      </div>

      {/* Location & Honest Pending Placeholders */}
      <div className="bg-cream py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="overflow-hidden rounded-lg border border-sand-border bg-forest-deep lg:col-span-6">
              <div className="relative aspect-[3/2] w-full">
                <Image
                  src="/media/photos/07-entrance.webp"
                  alt="Entrance and signage of Thennan Cholai in Coimbatore"
                  fill
                  sizes="(max-width: 1024px) 100vw, 580px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <SectionHeading
                eyebrow="Visit Us"
                title={`${RESTAURANT_PROFILE.city}, ${RESTAURANT_PROFILE.region}`}
                description="Verified Google Maps Place reference is linked below. Exact street address, phone, and operating hours are pending client confirmation."
              />

              <dl className="space-y-4 border-y border-sand-border py-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-burgundy"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-forest">Address</dt>
                    <dd className="text-muted">
                      {RESTAURANT_PROFILE.streetAddress ??
                        `${RESTAURANT_PROFILE.city} — Exact street address pending client confirmation`}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-burgundy"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-forest">
                      Operating Hours
                    </dt>
                    <dd className="text-muted">
                      {RESTAURANT_PROFILE.operatingHours ??
                        'Pending client confirmation'}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-burgundy"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-forest">
                      Phone &amp; WhatsApp
                    </dt>
                    <dd className="text-muted">
                      {RESTAURANT_PROFILE.phone ?? 'Pending client confirmation'}
                    </dd>
                  </div>
                </div>
              </dl>

              <Button
                href={RESTAURANT_PROFILE.googleMapsUrl}
                variant="primary"
                size="lg"
              >
                Open in Google Maps
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}

