'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Car, Tent, Trees, Users, Utensils } from 'lucide-react';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import type { SeatingZone } from '@/types';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useReservation } from '@/components/reservation/ReservationContext';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { KolamFrame } from '@/components/ui/KolamFrame';
import { KolamDivider } from '@/components/ui/KolamDivider';

gsap.registerPlugin(ScrollTrigger);

interface CourtyardZoneDetail {
  id: string;
  label: string;
  tamilLabel: string;
  zone: SeatingZone;
  ctaLabel: string;
  summary: string;
  notes: readonly string[];
}

const COURTYARD_ZONES: readonly CourtyardZoneDetail[] = [
  {
    id: 'tent',
    label: 'Private 4-Seat Tents',
    tamilLabel: 'தனியார் கூடார இருக்கைகள்',
    zone: 'private-tent',
    ctaLabel: 'Book a Private Tent',
    summary:
      'Individual canvas tents raised on stone plinths with bamboo blinds, ceiling fans, and banana-leaf table settings for families of 2 to 6 guests.',
    notes: [
      'Sheltered bamboo screens & overhead cooling fans',
      'Fresh banana leaf and stainless steel tumbler service',
      'Walkway lighting along the coconut-palm perimeter',
    ],
  },
  {
    id: 'lawn',
    label: 'Open-Air Grove Lawn',
    tamilLabel: 'தென்னந்தோப்பு திறந்தவெளி',
    zone: 'garden-lawn',
    ctaLabel: 'Reserve Open-Air Table',
    summary:
      'Breezy central lawn seating surrounded by coconut palms, family play space with kids ride-on toys, and sightlines toward the evening projection wall.',
    notes: [
      'Quiet open palm shade for lunch and breeze-cooled dinners',
      'Adjacent kids play zone visible from family tables',
      'Wheelchair-accessible pathway from the main reception veranda',
    ],
  },
  {
    id: 'group',
    label: 'Group Pavilions (8+ Guests)',
    tamilLabel: 'குழு விருந்து கூடாரம்',
    zone: 'group-tent',
    ctaLabel: 'Book a Group Pavilion',
    summary:
      'Double-table granite-top pavilions and connected lawn clusters built for extended families, birthday dinners, and visiting medical or corporate teams.',
    notes: [
      'Long granite tables accommodating 8 or more guests together',
      'Free ample on-site parking for multiple cars and vans',
      'Priority pre-set banana-leaf courses for larger bookings',
    ],
  },
];

export function GroveJourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { openReservation } = useReservation();
  const [selectedSpaceId, setSelectedSpaceId] = useState<string>('tent');

  const activeSpace =
    COURTYARD_ZONES.find((z) => z.id === selectedSpaceId) ?? COURTYARD_ZONES[0];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-grove-intro]', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-grove-header]',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('[data-tent-primary]', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-tent-section]',
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('[data-tent-secondary]', {
        y: 44,
        opacity: 0,
        duration: 0.85,
        delay: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-tent-section]',
          start: 'top 78%',
          once: true,
        },
      });

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const pinEl = pinWrapperRef.current;
        if (!pinEl) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinEl,
            start: 'top 14%',
            end: '+=85%',
            pin: true,
            scrub: 0.6,
          },
        });

        tl.fromTo(
          '[data-grove-frame]',
          { scale: 0.94, rotateX: 3 },
          { scale: 1, rotateX: 0, duration: 0.45, ease: 'none' }
        )
          .to('[data-grove-evening]', { opacity: 1, duration: 0.45, ease: 'none' })
          .to(
            '[data-grove-day-label]',
            { opacity: 0, y: -8, duration: 0.25, ease: 'none' },
            '<'
          )
          .fromTo(
            '[data-grove-evening-label]',
            { opacity: 0, y: 8 },
            { opacity: 1, y: 0, duration: 0.3, ease: 'none' },
            '-=0.15'
          );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const googleRating = RESTAURANT_PROFILE.ratings[0];

  return (
    <section
      ref={sectionRef}
      id="act-grove"
      aria-label="Enter the Grove"
      className="relative overflow-hidden"
    >
      {/* Part A: Daylight -> Dusk Coconut Grove Stage on Soft Peach */}
      <div className="border-y border-peach-border bg-peach-soft py-16 md:py-24">
        <Container>
          <div data-grove-header className="mx-auto max-w-3xl">
            <div data-grove-intro>
              <SectionHeading
                tamilLabel="பசுமைத் தோட்டம்"
                eyebrow="The Setting · Chinnavedampatti"
                title="From Sunlit Coconut Lawn to Lantern-Lit Tents"
                description="Built on Oor Gounder Thottam along the Saravanampatti to Thudiyalur corridor, Thennan Cholai seats families and groups across an open-air lawn, private bamboo tents, and a covered reception veranda."
                align="center"
              />
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 border-y border-peach-border py-4 text-sm font-medium text-ink">
              {RESTAURANT_PROFILE.highlights.map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 rotate-45 bg-red-brand"
                    aria-hidden="true"
                  />
                  {item}
                </span>
              ))}
              {googleRating ? (
                <span className="inline-flex items-center gap-2 tabular-nums">
                  <span
                    className="h-1.5 w-1.5 rotate-45 bg-red-brand"
                    aria-hidden="true"
                  />
                  {googleRating.rating}/5 ({googleRating.count.toLocaleString('en-IN')}{' '}
                  Google Reviews)
                </span>
              ) : null}
            </div>
          </div>

          <div
            ref={pinWrapperRef}
            className="mt-12 md:mt-16"
            style={{ perspective: '1200px' }}
          >
            <div
              data-grove-frame
              className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-peach-border bg-white-canvas p-2 shadow-sm sm:p-2.5"
            >
              <div className="relative h-full w-full overflow-hidden rounded-[2px] bg-red-deep">
                <Image
                  src="/media/photos/05-garden-daylight.webp"
                  alt="Daylight view of the Thennan Cholai coconut-grove lawn with kids ride-on toys and tent pavilions"
                  fill
                  sizes="(max-width: 768px) 100vw, 1200px"
                  className="object-cover"
                />

                <div
                  data-grove-evening
                  className="pointer-events-none absolute inset-0 opacity-0"
                >
                  <Image
                    src="/media/photos/08-evening-palms.webp"
                    alt="Evening coconut palms and outdoor projector event on the lawn"
                    fill
                    sizes="(max-width: 768px) 100vw, 1200px"
                    className="object-cover"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-red-deep/90 via-transparent to-transparent"
                />

                <div className="absolute bottom-4 left-4 right-4 flex flex-col justify-between gap-2 sm:bottom-6 sm:left-8 sm:right-8 sm:flex-row sm:items-end">
                  <div className="relative min-h-[2.25rem]">
                    <p
                      data-grove-day-label
                      className="font-display text-xl text-ivory sm:text-2xl"
                    >
                      Daylight · Open-Air Lawn &amp; Family Play Area
                    </p>
                    <p
                      data-grove-evening-label
                      className="pointer-events-none absolute inset-0 font-display text-xl text-peach-glow opacity-0 sm:text-2xl"
                    >
                      Dusk · Illuminated Palms &amp; Lawn Gatherings
                    </p>
                  </div>
                  <span className="font-sans text-xs font-medium text-peach-glow">
                    {RESTAURANT_PROFILE.landmark} · {RESTAURANT_PROFILE.city}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Part B: Interactive Private Tent & Lawn Seating Explorer on Ivory White */}
      <div data-tent-section className="bg-white-canvas py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="grid grid-cols-12 items-center gap-4 lg:col-span-6">
              <div data-tent-primary className="col-span-7">
                <KolamFrame tone="red-on-light" className="rounded-sm bg-peach-soft">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2px] bg-red-deep">
                    <Image
                      src="/media/photos/03-tent-dining.webp"
                      alt="Warmly lit private tent pavilion for four guests at night"
                      fill
                      sizes="(max-width: 1024px) 60vw, 360px"
                      className="object-cover"
                    />
                  </div>
                </KolamFrame>
              </div>

              <div
                data-tent-secondary
                className="col-span-5 overflow-hidden rounded-sm border border-peach-border bg-peach-soft p-2 shadow-sm"
              >
                <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[2px] bg-red-deep">
                  <Image
                    src="/media/photos/14-tent-interior-setup.webp"
                    alt="Granite table inside a bamboo-lined tent laid with fresh banana leaves"
                    fill
                    sizes="(max-width: 1024px) 40vw, 280px"
                    className="object-cover"
                  />
                </div>
                <p className="mt-2 px-1 text-xs font-medium text-ink-muted">
                  Banana-leaf table service inside bamboo tents
                </p>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <SectionHeading
                tamilLabel="இருக்கை வகைகள்"
                eyebrow="Dining Spaces"
                title="Private Tents for Four, Group Pavilions for Eight or More"
                description="Choose how your family or group prefers to be seated across our Chinnavedampatti property."
              />

              {/* Interactive Seating Zone Switcher */}
              <div
                role="tablist"
                aria-label="Seating zone overview"
                className="flex flex-wrap gap-2"
              >
                {COURTYARD_ZONES.map((zone) => {
                  const selected = zone.id === activeSpace.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setSelectedSpaceId(zone.id)}
                      className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-brand sm:text-sm ${
                        selected
                          ? 'border-red-brand bg-red-brand text-ivory shadow-sm'
                          : 'border-peach-border bg-peach-soft text-ink hover:bg-peach-warm'
                      }`}
                    >
                      {zone.id === 'tent' ? (
                        <Tent className="h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : zone.id === 'lawn' ? (
                        <Trees className="h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>{zone.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-sm border border-peach-border bg-peach-soft p-5 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl font-medium text-red-brand">
                    {activeSpace.label}
                  </h3>
                  <span className="font-tamil text-xs font-medium text-ink-muted">
                    {activeSpace.tamilLabel}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-ink">
                  {activeSpace.summary}
                </p>
                <ul className="mt-4 space-y-2 border-t border-peach-border pt-4 text-xs text-ink-muted sm:text-sm">
                  {activeSpace.notes.map((note) => (
                    <li key={note} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-red-brand"
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-peach-border pt-4 text-xs text-ink-muted">
                <span className="inline-flex items-center gap-2 font-medium text-ink">
                  <Car className="h-4 w-4 text-red-brand" aria-hidden="true" />
                  Free &amp; ample on-site parking + wheelchair access
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button
                  type="button"
                  variant="primary"
                  size="lg"
                  onClick={() => openReservation(activeSpace.zone)}
                >
                  {activeSpace.ctaLabel}
                </Button>
                <Button href="/inquiries" variant="outline" size="lg">
                  <Utensils className="h-4 w-4" aria-hidden="true" />
                  Lawn Events &amp; Catering
                </Button>
              </div>
            </div>
          </div>

          <div className="pt-14">
            <KolamDivider variant="red" />
          </div>
        </Container>
      </div>
    </section>
  );
}
