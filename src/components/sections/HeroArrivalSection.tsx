'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Sparkles } from 'lucide-react';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import { usePointerParallax } from '@/hooks/usePointerParallax';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useReservation } from '@/components/reservation/ReservationContext';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

gsap.registerPlugin(ScrollTrigger);

export function HeroArrivalSection() {
  const stageRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  usePointerParallax(stageRef, true);
  const reducedMotion = useReducedMotion();
  const { openReservation } = useReservation();

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '[data-hero-bg]',
        { scale: 1.1, opacity: 0.7 },
        { scale: 1.04, opacity: 1, duration: 1.1 }
      )
        .fromTo(
          '[data-hero-badge]',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          '-=0.7'
        )
        .fromTo(
          '[data-hero-title]',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65 },
          '-=0.35'
        )
        .fromTo(
          '[data-hero-tamil]',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55 },
          '-=0.4'
        )
        .fromTo(
          '[data-hero-desc]',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55 },
          '-=0.35'
        )
        .fromTo(
          '[data-hero-cta]',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          '-=0.35'
        )
        .fromTo(
          '[data-hero-scroll]',
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45 },
          '-=0.25'
        );

      // Subtle scroll handoff to Act 02
      if (bgRef.current && contentRef.current) {
        gsap.to(bgRef.current, {
          scale: 1.12,
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to(contentRef.current, {
          yPercent: -12,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, stageRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="act-arrival"
      ref={stageRef}
      aria-label="Welcome to Thennan Cholai"
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-forest-deep pt-24 pb-12 text-ivory sm:pb-16 lg:items-center lg:pb-20"
      style={{ perspective: '1200px' }}
    >
      {/* Layer 0: Deep Garden Background (GSAP transform kept on outer ref, pointer parallax on inner wrapper) */}
      <div
        ref={bgRef}
        data-hero-bg
        className="pointer-events-none absolute inset-[-3%]"
      >
        <div
          className="relative h-full w-full transition-transform duration-300 ease-out"
          style={{
            transform:
              'translate3d(calc(var(--px, 0) * -12px), calc(var(--py, 0) * -10px), 0)',
          }}
        >
          <Image
            src="/media/photos/01-garden-at-night.webp"
            alt="Illuminated outdoor coconut-grove dining garden at Thennan Cholai at night"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      </div>

      {/* Layer 1: Directional Canopy Scrim & Warm Lantern Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(17, 38, 30, 0.58) 0%, rgba(17, 38, 30, 0.34) 42%, rgba(17, 38, 30, 0.88) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-transform duration-500 ease-out"
        style={{
          background:
            'radial-gradient(circle at 65% 38%, rgba(234, 144, 68, 0.17) 0%, rgba(234, 144, 68, 0) 55%)',
          transform:
            'translate3d(calc(var(--px, 0) * 16px), calc(var(--py, 0) * 12px), 0)',
        }}
      />

      {/* Layer 2: Restrained Botanical Depth Silhouettes (Desktop/Tablet) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 320"
        className="pointer-events-none absolute -top-10 -left-10 hidden h-64 w-64 text-forest-deep/75 transition-transform duration-300 ease-out md:block lg:h-80 lg:w-80"
        style={{
          transform:
            'translate3d(calc(var(--px, 0) * 20px), calc(var(--py, 0) * 16px), 0)',
        }}
      >
        <path
          fill="currentColor"
          d="M0,0 L210,0 C170,38 128,74 96,118 C135,98 182,82 232,80 C175,112 124,148 86,192 C118,176 154,166 190,166 C132,198 78,240 42,292 L0,292 Z"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 320 320"
        className="pointer-events-none absolute -top-8 -right-10 hidden h-64 w-64 text-forest-deep/70 transition-transform duration-300 ease-out md:block lg:h-80 lg:w-80"
        style={{
          transform:
            'scaleX(-1) translate3d(calc(var(--px, 0) * -22px), calc(var(--py, 0) * 18px), 0)',
        }}
      >
        <path
          fill="currentColor"
          d="M0,0 L220,0 C176,42 132,82 102,126 C142,106 186,92 236,92 C178,124 128,162 92,208 L0,260 Z"
        />
      </svg>

      {/* Layer 3: Dimensional Typography & Brass Framing Plane */}
      <Container className="relative z-10">
        <div ref={contentRef} className="relative max-w-3xl">
          <div
            className="border-l border-gold/45 pl-5 transition-transform duration-300 ease-out sm:pl-8"
            style={{
              transform:
                'rotateX(calc(var(--py, 0) * -1.8deg)) rotateY(calc(var(--px, 0) * 2.2deg))',
            }}
          >
          <div
            data-hero-badge
            className="mb-4 inline-flex items-center gap-2 rounded-sm border border-gold/35 bg-forest-deep/65 px-3 py-1.5 backdrop-blur-xs"
          >
            <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              {RESTAURANT_PROFILE.city} · Outdoor Garden &amp; Private Tent Dining
            </span>
          </div>

          <h1
            data-hero-title
            className="font-display text-5xl font-medium leading-[1.03] tracking-[-0.02em] text-ivory sm:text-6xl lg:text-7xl"
          >
            {RESTAURANT_PROFILE.name}
          </h1>

          <p
            data-hero-tamil
            className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xl text-gold sm:text-2xl"
          >
            <span className="font-tamil font-medium">
              {RESTAURANT_PROFILE.tamilName}
            </span>
            <span aria-hidden="true" className="text-gold/50">
              ·
            </span>
            <span className="font-display italic tracking-wide text-ivory/95">
              {RESTAURANT_PROFILE.tagline}
            </span>
          </p>

          <p
            data-hero-desc
            className="mt-5 max-w-xl font-sans text-base leading-relaxed text-ivory/90 sm:text-lg"
          >
            Step beneath the coconut palms for traditional South Indian banana-leaf
            meals, signature non-vegetarian specialties, and warmly illuminated
            private tent dining.
          </p>

          <div
            data-hero-cta
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <Button href="#act-grove" variant="gold" size="lg">
              Enter the Grove
            </Button>
            <Button
              type="button"
              variant="outline-light"
              size="lg"
              onClick={() => openReservation('garden-lawn')}
            >
              Reserve a Table
            </Button>
          </div>
          </div>
        </div>

        <a
          data-hero-scroll
          href="#act-grove"
          className="mt-10 inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.2em] text-ivory/75 transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold lg:mt-14"
        >
          <ArrowDown className="h-4 w-4 text-gold" aria-hidden="true" />
          Scroll to explore the garden
        </a>
      </Container>
    </section>
  );
}
