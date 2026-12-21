'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Tent, Trees, Utensils } from 'lucide-react';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useReservation } from '@/components/reservation/ReservationContext';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { DemoWatermark } from '@/components/ui/DemoWatermark';
import { Button } from '@/components/ui/Button';

gsap.registerPlugin(ScrollTrigger);

export function GroveJourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { openReservation } = useReservation();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      // Scroll-triggered editorial intro & heading mask reveal
      gsap.from('[data-grove-intro]', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-grove-header]',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('[data-grove-pillar]', {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '[data-grove-pillars]',
          start: 'top 85%',
          once: true,
        },
      });

      // Tent section spatial parallax
      gsap.from('[data-tent-primary]', {
        y: 36,
        opacity: 0,
        rotate: -1.5,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-tent-section]',
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('[data-tent-secondary]', {
        y: 52,
        opacity: 0,
        rotate: 2,
        duration: 0.9,
        delay: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-tent-section]',
          start: 'top 78%',
          once: true,
        },
      });

      // Pinned Desktop Storytelling: Daylight Grove -> Evening Palms
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const pinEl = pinWrapperRef.current;
        if (!pinEl) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinEl,
            start: 'top 12%',
            end: '+=90%',
            pin: true,
            scrub: 0.6,
          },
        });

        tl.fromTo(
          '[data-grove-frame]',
          { scale: 0.92, rotateX: 3.5 },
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

  return (
    <section
      ref={sectionRef}
      id="act-grove"
      aria-label="Enter the Grove"
      className="relative overflow-hidden"
    >
      {/* Part A: Cream Editorial Canvas + Mandatory Demo Watermark */}
      <div className="relative bg-cream py-16 md:py-24">
        <Container className="relative">
          {/* Desktop / Tablet Upper-Right Whitespace Placement */}
          <div className="mb-6 flex justify-end lg:mb-0 lg:absolute lg:top-0 lg:right-12">
            <DemoWatermark />
          </div>

          <div data-grove-header className="mx-auto max-w-3xl">
            <div data-grove-intro>
              <SectionHeading
                eyebrow="Act 02 · Enter the Grove"
                title="Where Coconut Groves Meet South Indian Hospitality"
                description="By day, a shaded tropical lawn framed by palms; by dusk, a glowing sanctuary designed for unhurried family meals and intimate evening gatherings."
                align="center"
              />
            </div>

            <div
              data-grove-pillars
              className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-y border-sand-border py-4 text-xs font-semibold uppercase tracking-[0.16em] text-forest"
            >
              {RESTAURANT_PROFILE.highlights.map((item) => (
                <span
                  key={item}
                  data-grove-pillar
                  className="inline-flex items-center gap-2"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-gold"
                    aria-hidden="true"
                  />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Pinned Desktop Stage: Day-to-Dusk Grove Transition */}
          <div
            ref={pinWrapperRef}
            className="mt-12 md:mt-16"
            style={{ perspective: '1200px' }}
          >
            <div
              data-grove-frame
              className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-sand-border bg-forest-deep"
            >
              <Image
                src="/media/photos/05-garden-daylight.webp"
                alt="Daylight view of Thennan Cholai outdoor garden dining lawn beneath coconut trees"
                fill
                sizes="(max-width: 768px) 100vw, 1200px"
                className="object-cover"
              />

              {/* Evening crossfade layer controlled by ScrollTrigger on desktop */}
              <div
                data-grove-evening
                className="pointer-events-none absolute inset-0 opacity-0"
              >
                <Image
                  src="/media/photos/08-evening-palms.webp"
                  alt="Evening coconut palms illuminated at Thennan Cholai"
                  fill
                  sizes="(max-width: 768px) 100vw, 1200px"
                  className="object-cover"
                />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/80 via-transparent to-transparent"
              />

              <div className="absolute bottom-4 left-4 right-4 flex flex-col justify-between gap-2 sm:bottom-6 sm:left-8 sm:right-8 sm:flex-row sm:items-end">
                <div className="relative min-h-[2.25rem]">
                  <p
                    data-grove-day-label
                    className="font-display text-xl text-ivory sm:text-2xl"
                  >
                    Daylight · The Open-Air Coconut Grove
                  </p>
                  <p
                    data-grove-evening-label
                    className="pointer-events-none absolute inset-0 font-display text-xl text-gold opacity-0 sm:text-2xl"
                  >
                    Dusk · Illuminated Palms &amp; Lanterns
                  </p>
                </div>
                <span className="font-sans text-xs uppercase tracking-[0.18em] text-gold">
                  {RESTAURANT_PROFILE.city} · Garden Lawn
                </span>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Part B: Private Tent & Garden Spatial Split */}
      <div data-tent-section className="bg-sand py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="grid grid-cols-12 items-center gap-4 lg:col-span-6">
              <div
                data-tent-primary
                className="col-span-7 overflow-hidden rounded-lg border border-sand-border bg-forest-deep shadow-sm"
              >
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src="/media/photos/03-tent-dining.webp"
                    alt="Private tent-style dining space illuminated in the evening"
                    fill
                    sizes="(max-width: 1024px) 60vw, 360px"
                    className="object-cover"
                  />
                </div>
              </div>

              <div
                data-tent-secondary
                className="col-span-5 overflow-hidden rounded-lg border border-sand-border bg-forest-deep shadow-sm"
              >
                <div className="relative aspect-[3/2] w-full">
                  <Image
                    src="/media/photos/06-tent-view.webp"
                    alt="Private tent pavilion view surrounded by tropical greenery"
                    fill
                    sizes="(max-width: 1024px) 40vw, 280px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-6">
              <SectionHeading
                eyebrow="Signature Atmosphere"
                title="Dine Beneath the Palms, or Inside a Private Tent"
                description="Choose between breezy open-air lawn tables or sheltered private tent pavilions crafted for quiet conversation, family celebrations, and unhurried evenings."
              />

              <div className="grid grid-cols-1 gap-4 border-t border-sand-border pt-6 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Trees
                    className="mt-0.5 h-5 w-5 shrink-0 text-burgundy"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-sans text-sm font-semibold text-forest">
                      Outdoor Garden Lawn
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      Natural tropical landscaping and evening palm illumination.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Tent
                    className="mt-0.5 h-5 w-5 shrink-0 text-burgundy"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-sans text-sm font-semibold text-forest">
                      Private Tent Pavilions
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      Intimate tented seating set apart on the lawn.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button
                  type="button"
                  variant="accent"
                  size="lg"
                  onClick={() => openReservation('private-tent')}
                >
                  Reserve a Private Tent
                </Button>
                <Button href="/#act-table" variant="outline" size="lg">
                  <Utensils className="h-4 w-4" aria-hidden="true" />
                  Explore The Table
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
