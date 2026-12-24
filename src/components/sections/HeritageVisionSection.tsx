'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import { Container } from '@/components/ui/Container';
import { GhostCtaButton } from '@/components/ui/GhostCtaButton';
import { KolamWatermark } from '@/components/ui/KolamWatermark';
import { OrganicBlend } from '@/components/ui/OrganicBlend';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function HeritageVisionSection() {
  const panoramaRef = useRef<HTMLDivElement>(null);
  const panoramaImgRef = useRef<HTMLImageElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const wrap = panoramaRef.current;
    const img = panoramaImgRef.current;
    if (!wrap || !img || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, wrap);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div id="heritage-vision" className="relative w-full">
      {/* Upper Heritage Split on #FDF5EC */}
      <section
        aria-labelledby="heritage-heading"
        className="relative overflow-clip bg-cream pb-28 pt-16 text-charcoal lg:pb-44 lg:pt-24"
      >
        <KolamWatermark className="absolute -left-24 top-4 w-[380px] opacity-[0.09] sm:w-[460px] lg:-left-32 lg:w-[560px]" />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-none bg-sand">
                <Image
                  src="/media/photos/06-tent-view.webp"
                  alt="Framing from inside a draped canvas tent toward a central coconut palm"
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="max-w-lg space-y-5 lg:col-span-6">
              <p className="font-tamil text-sm font-medium text-burgundy">
                {RESTAURANT_PROFILE.tamilName} · {RESTAURANT_PROFILE.landmark}
              </p>
              <h2
                id="heritage-heading"
                className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-medium uppercase leading-[1.06] tracking-[0.02em] text-charcoal"
              >
                Rooted in <span className="text-burgundy">Coimbatore</span>
              </h2>
              <p className="font-sans text-base leading-relaxed text-muted">
                Opened in Chinnavedampatti in May 2025 along Saravanampatti to
                Thudiyalur Road, Thennan Cholai welcomes families daily from{' '}
                <span className="tabular-nums-data text-charcoal">
                  11:00 AM to 11:00 PM
                </span>{' '}
                with free ample parking and unhurried courtyard seating.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Panoramic Horizon Transition overlapping slightly into both bands */}
      <div
        ref={panoramaRef}
        className="relative -mt-16 h-[56svh] min-h-[380px] w-full overflow-clip bg-obsidian sm:h-[62svh] lg:-mt-24 lg:h-[68vh] lg:max-h-[700px]"
      >
        <Image
          ref={panoramaImgRef}
          src="/media/photos/09-lawn-golden-hour.webp"
          alt="Golden-hour panorama across white dining tents and coconut palms at Thennan Cholai"
          fill
          sizes="100vw"
          className="h-[116%] w-full object-cover object-[50%_55%] will-change-transform"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-cream via-cream/40 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-obsidian/45"
        />
        <div className="relative z-10 flex h-full items-center justify-center px-6 text-center">
          <p className="max-w-3xl font-display text-[clamp(1.75rem,3.6vw,3rem)] font-medium italic leading-[1.2] text-ivory drop-shadow-[0_2px_12px_rgba(18,7,5,0.55)]">
            Beneath swaying coconut palms, evenings slow down around banana
            leaves, bamboo tents, and warm spice.
          </p>
        </div>
        <OrganicBlend position="bottom" colorClass="text-obsidian" />
      </div>

      {/* Dark Obsidian-Crimson Vision Band */}
      <section
        aria-labelledby="vision-heading"
        className="relative overflow-clip bg-obsidian pb-0 pt-20 text-ivory lg:pt-28"
      >
        <KolamWatermark className="absolute -bottom-24 left-1/3 w-[480px] opacity-[0.06] invert" />

        <Container className="relative z-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="max-w-[490px] space-y-6 pb-8 lg:col-span-6 lg:pb-28">
              <p className="font-tamil text-sm text-peach-glow">
                {RESTAURANT_PROFILE.tamilTagline}
              </p>
              <h2
                id="vision-heading"
                className="font-display text-[clamp(2.25rem,4vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.015em] text-ivory"
              >
                Simple Food, <span className="text-gold">Honest Oil</span>, Open
                Sky
              </h2>
              <p className="font-sans text-[15px] leading-relaxed text-ivory-muted sm:text-base">
                Every printed menu carries one straightforward kitchen pledge:{' '}
                <strong className="font-medium text-peach-glow">
                  100% cold-pressed chekku oil, no artificial colours, and no
                  preservatives
                </strong>
                . From Nallampatti naatukozhi to chilled Elaneer Payasam, dishes
                come hot to the tent table.
              </p>
              <div className="pt-2">
                <GhostCtaButton
                  theme="dark"
                  label="Explore the Menu"
                  href="/menu"
                />
              </div>
            </div>

            <div className="lg:col-span-6 lg:self-end">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-none bg-charcoal lg:ml-auto lg:h-[70vh] lg:max-h-[660px] lg:w-[92%]">
                <Image
                  src="/media/photos/10-night-entrance.webp"
                  alt="Illuminated night storefront of Thennan Cholai with glowing Tamil signage and veranda seating"
                  fill
                  sizes="(min-width: 1024px) 44vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
