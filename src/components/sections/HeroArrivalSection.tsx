'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowDown, MoonStar, SunMedium } from 'lucide-react';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import { usePointerParallax } from '@/hooks/usePointerParallax';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useReservation } from '@/components/reservation/ReservationContext';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { KolamFrame } from '@/components/ui/KolamFrame';

type HeroMood = 'golden-hour' | 'lantern-night';

export function HeroArrivalSection() {
  const stageRef = useRef<HTMLElement>(null);
  const pointer = usePointerParallax(stageRef, true);
  const reducedMotion = useReducedMotion();
  const { openReservation } = useReservation();
  const [mood, setMood] = useState<HeroMood>('golden-hour');
  const [scrollOffsetY, setScrollOffsetY] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const nextOffset = Math.min(window.scrollY * 0.08, 28);
        setScrollOffsetY(nextOffset);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reducedMotion]);

  const isNight = mood === 'lantern-night';
  const primaryRating = RESTAURANT_PROFILE.ratings[0];

  return (
    <section
      id="act-arrival"
      ref={stageRef}
      aria-label="Welcome to Thennan Cholai"
      className="relative overflow-hidden bg-white-canvas pt-6 pb-12 text-ink kolam-pulli-light sm:pt-8 md:pb-16 lg:min-h-[calc(100svh-5rem)] lg:py-12"
      style={{ perspective: '1200px' }}
    >
      <Container className="relative z-10 flex flex-col justify-between gap-8">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Architectural Temple-Red Column with Kolam Frame */}
          <div className="flex flex-col lg:col-span-5">
            <KolamFrame
              tone="peach-on-red"
              className="flex flex-1 flex-col justify-between rounded-sm bg-gradient-to-b from-red-brand to-red-deep p-6 text-ivory shadow-[0_18px_42px_rgba(77,17,6,0.18)] sm:p-8"
            >
              <div className="space-y-5 pt-2">
                <div className="flex items-center gap-3">
                  <Image
                    src={RESTAURANT_PROFILE.logoSrc}
                    alt={`${RESTAURANT_PROFILE.name} official seal`}
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-sm border border-peach-glow/55 object-cover"
                  />
                  <div>
                    <p className="font-tamil text-base font-medium text-peach-glow">
                      {RESTAURANT_PROFILE.tamilName} · {RESTAURANT_PROFILE.tamilTagline}
                    </p>
                    <p className="font-sans text-xs text-peach-muted">
                      {RESTAURANT_PROFILE.locality}, {RESTAURANT_PROFILE.city}
                    </p>
                  </div>
                </div>

                <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-[-0.02em] text-ivory sm:text-5xl xl:text-[3.35rem]">
                  Dining Beneath the Coconut Grove
                </h1>

                <p className="font-sans text-sm leading-relaxed text-peach-muted sm:text-base">
                  Open-air lawn seating and bamboo-lined private tents at{' '}
                  {RESTAURANT_PROFILE.landmark}. Serving South Indian
                  banana-leaf meals, Kongu Nallampatti specialties, and tandoor
                  dishes cooked in 100% cold-pressed chekku oil.
                </p>

                {/* Interactive Courtyard Atmosphere Toggle (CSS clip-path wipe) */}
                <div className="space-y-2 border-t border-peach-glow/20 pt-4">
                  <span className="block font-sans text-xs font-medium text-peach-glow">
                    Preview the courtyard mood
                  </span>
                  <div
                    role="tablist"
                    aria-label="Courtyard lighting preview"
                    className="grid grid-cols-2 gap-2 rounded-sm bg-red-deep/75 p-1"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={!isNight}
                      onClick={() => setMood('golden-hour')}
                      className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-sm px-3 py-2 font-sans text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach-glow ${
                        !isNight
                          ? 'bg-peach-accent text-ink shadow-sm'
                          : 'text-peach-glow hover:bg-red-brand/60'
                      }`}
                    >
                      <SunMedium className="h-3.5 w-3.5" aria-hidden="true" />
                      Golden Hour Lawn
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isNight}
                      onClick={() => setMood('lantern-night')}
                      className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-sm px-3 py-2 font-sans text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach-glow ${
                        isNight
                          ? 'bg-peach-accent text-ink shadow-sm'
                          : 'text-peach-glow hover:bg-red-brand/60'
                      }`}
                    >
                      <MoonStar className="h-3.5 w-3.5" aria-hidden="true" />
                      Lantern Evening
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  type="button"
                  variant="peach"
                  size="lg"
                  className="font-semibold sm:flex-1"
                  onClick={() => openReservation('garden-lawn')}
                >
                  Reserve a Table
                </Button>
                <Button
                  href="/menu"
                  variant="outline-light"
                  size="lg"
                  className="sm:flex-1"
                >
                  View Full Menu
                </Button>
              </div>
            </KolamFrame>
          </div>

          {/* Right Sunlit Photography Stage + Peach Heritage Fact Ledger */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-7">
            <div className="relative flex-1 overflow-hidden rounded-sm border border-peach-border bg-peach-soft p-2 shadow-sm sm:p-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-red-deep lg:h-full lg:min-h-[430px] lg:aspect-auto">
                {/* Base Layer: Golden Hour Lawn (LCP preload) */}
                <div
                  className="absolute inset-[-2%] transition-transform duration-300 ease-out"
                  style={
                    reducedMotion
                      ? undefined
                      : {
                          transform: `translate3d(${pointer.x * -8}px, ${pointer.y * -6 + scrollOffsetY * 0.3}px, 0) scale(1.03)`,
                        }
                  }
                >
                  <Image
                    src="/media/photos/09-lawn-golden-hour.webp"
                    alt="Wide golden-hour view of Thennan Cholai open-air coconut-grove lawn and tent pavilions"
                    fill
                    preload
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 100vw, 720px"
                    className="object-cover object-center"
                  />
                </div>

                {/* Wipe Layer: Illuminated Night Garden via CSS clip-path */}
                <div
                  aria-hidden={!isNight}
                  className={`absolute inset-[-2%] transition-[clip-path,opacity] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    reducedMotion ? 'duration-0' : 'duration-700'
                  }`}
                  style={{
                    clipPath: isNight
                      ? 'circle(150% at 88% 50%)'
                      : 'circle(0% at 88% 50%)',
                    opacity: isNight ? 1 : 0.99,
                    transform: reducedMotion
                      ? undefined
                      : `translate3d(${pointer.x * -8}px, ${pointer.y * -6 + scrollOffsetY * 0.3}px, 0) scale(1.03)`,
                  }}
                >
                  <Image
                    src="/media/photos/01-garden-at-night.webp"
                    alt="Illuminated outdoor coconut-grove dining lawn and private tents at night"
                    fill
                    sizes="(max-width: 1024px) 100vw, 720px"
                    className="object-cover object-center"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-red-deep/85 via-red-deep/35 to-transparent"
                />

                <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-end justify-between gap-2 sm:bottom-4 sm:left-5 sm:right-5">
                  <p className="font-display text-xl font-medium text-ivory sm:text-2xl">
                    {isNight
                      ? 'Warm Lantern Tents & Night Lawn Service'
                      : 'Sunlit Coconut Palms & Open-Air Dining Lawn'}
                  </p>
                  <span className="rounded-sm border border-peach-glow/40 bg-red-deep/90 px-2.5 py-1 font-sans text-xs font-medium text-peach-glow">
                    {isNight ? 'Happy Hours 7:00 PM - 10:30 PM' : 'Open 11:00 AM - 11:00 PM'}
                  </span>
                </div>
              </div>
            </div>

            {/* Verified Peach Courtyard Fact Strip */}
            <dl className="grid grid-cols-1 gap-3 rounded-sm border border-peach-border bg-peach-soft px-4 py-3.5 sm:grid-cols-3 sm:divide-x sm:divide-peach-border sm:gap-0">
              <div className="sm:pr-4">
                <dt className="font-sans text-xs font-medium text-ink-muted">
                  Guest Rating
                </dt>
                <dd className="mt-0.5 font-display text-xl font-semibold tabular-nums text-red-brand">
                  {primaryRating?.rating ?? 4.3} / 5{' '}
                  <span className="font-sans text-xs font-normal text-ink">
                    ({(primaryRating?.count ?? 1207).toLocaleString('en-IN')} Google reviews)
                  </span>
                </dd>
              </div>
              <div className="sm:px-4">
                <dt className="font-sans text-xs font-medium text-ink-muted">
                  Dining Hours
                </dt>
                <dd className="mt-0.5 font-display text-xl font-semibold text-ink">
                  {RESTAURANT_PROFILE.operatingHours}
                </dd>
              </div>
              <div className="sm:pl-4">
                <dt className="font-sans text-xs font-medium text-ink-muted">
                  Average for Two
                </dt>
                <dd className="mt-0.5 font-display text-xl font-semibold tabular-nums text-ink">
                  {RESTAURANT_PROFILE.costForTwo}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="flex justify-center pt-1 lg:justify-start">
          <a
            href="#act-grove"
            className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-sm px-2 py-1 font-sans text-sm font-medium text-red-brand transition-colors hover:text-red-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-brand"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-peach-border bg-peach-soft text-red-brand transition-transform duration-300 group-hover:translate-y-0.5">
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>Walk through the coconut grove &amp; tents</span>
          </a>
        </div>
      </Container>
    </section>
  );
}
