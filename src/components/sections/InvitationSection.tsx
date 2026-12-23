'use client';

import Image from 'next/image';
import { CalendarDays, Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import { useReservation } from '@/components/reservation/ReservationContext';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { KolamFrame } from '@/components/ui/KolamFrame';
import { KolamDivider } from '@/components/ui/KolamDivider';

export function InvitationSection() {
  const { openReservation } = useReservation();

  return (
    <section id="act-invitation" aria-label="Reservations, Events & Location">
      {/* Banner: Table Bookings & Private Lawn Events */}
      <div className="relative overflow-hidden bg-red-deep py-20 text-ivory md:py-28">
        <Image
          src="/media/photos/09-lawn-golden-hour.webp"
          alt="Golden hour view across the Thennan Cholai lawn, tents, and outdoor screen wall"
          fill
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-red-deep/90 via-red-brand/70 to-red-deep/95"
        />

        <Container size="narrow" className="relative z-10 text-center">
          <Reveal>
            <KolamFrame
              tone="peach-on-red"
              className="rounded-sm bg-red-deep/70 p-6 sm:p-10"
            >
              <SectionHeading
                tamilLabel="விருந்து மற்றும் விழாக்கள்"
                eyebrow="Tables, Group Tents & Lawn Events"
                title="Reserve Dinner or Host a Gathering on the Lawn"
                description="Book a private bamboo tent for family dinner, or use our open-air lawn and outdoor projection wall for birthdays, doctors' meets, and corporate dinners."
                align="center"
                theme="dark"
              />
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
                <Button
                  type="button"
                  variant="peach"
                  size="lg"
                  className="font-semibold"
                  onClick={() => openReservation('private-tent')}
                >
                  Reserve a Tent or Table
                </Button>
                <Button href="/inquiries" variant="outline-light" size="lg">
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  Event &amp; Catering Inquiry
                </Button>
              </div>
            </KolamFrame>
          </Reveal>
        </Container>
      </div>

      {/* Verified Location & Visit Card */}
      <div className="bg-white-canvas py-16 md:py-24">
        <Container>
          <div className="pb-12">
            <KolamDivider variant="red" />
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="overflow-hidden rounded-sm border border-peach-border bg-peach-soft p-2 lg:col-span-6">
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[2px] bg-red-deep">
                <Image
                  src="/media/photos/07-entrance.webp"
                  alt="Entrance and signage of Thennan Cholai on Saravanampatti to Thudiyalur Road"
                  fill
                  sizes="(max-width: 1024px) 100vw, 580px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <SectionHeading
                tamilLabel="எங்களைத் தேடி வர"
                eyebrow="Visit Us in Coimbatore"
                title={RESTAURANT_PROFILE.locality}
                description={`Located near ${RESTAURANT_PROFILE.landmark} with free on-site parking and wheelchair-accessible seating.`}
              />

              <dl className="space-y-4 border-y border-peach-border py-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-red-brand"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-ink">Address</dt>
                    <dd className="text-ink-muted">
                      {RESTAURANT_PROFILE.streetAddress},{' '}
                      {RESTAURANT_PROFILE.pinCode} (Plus Code:{' '}
                      {RESTAURANT_PROFILE.plusCode})
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-red-brand"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-ink">
                      Operating &amp; Happy Hours
                    </dt>
                    <dd className="text-ink-muted">
                      {RESTAURANT_PROFILE.operatingHours} · Happy Hours{' '}
                      {RESTAURANT_PROFILE.happyHours}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-red-brand"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-semibold text-ink">
                      Phone &amp; WhatsApp Desk
                    </dt>
                    <dd>
                      <a
                        href={RESTAURANT_PROFILE.phoneHref}
                        className="font-medium text-red-brand underline underline-offset-4 hover:text-red-hover"
                      >
                        {RESTAURANT_PROFILE.phone}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="flex flex-wrap gap-3">
                <Button
                  href={RESTAURANT_PROFILE.googleMapsUrl}
                  variant="primary"
                  size="lg"
                >
                  Open in Google Maps
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href="/contact" variant="outline" size="lg">
                  Hours, Parking &amp; Reviews
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
