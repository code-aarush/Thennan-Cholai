'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COURTYARD_STOPS } from '@/data/restaurant';
import { Container } from '@/components/ui/Container';
import { GhostCtaButton } from '@/components/ui/GhostCtaButton';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function HorizontalTimelineSection() {
  const scrollWrapRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const section = scrollWrapRef.current;
    const track = trackRef.current;
    if (!section || !track || reducedMotion) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 1024px)', () => {
        const setScrollHeight = () => {
          const dist = Math.max(track.scrollWidth - window.innerWidth, 0);
          section.style.setProperty('--timeline-scroll-dist', `${dist}px`);
          return dist;
        };

        setScrollHeight();
        window.addEventListener('resize', setScrollHeight);

        const tween = gsap.to(track, {
          x: () => -setScrollHeight(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.9,
            invalidateOnRefresh: true,
          },
        });

        const badges = track.querySelectorAll('.kolam-timeline-node');
        if (badges.length > 0) {
          gsap.to(badges, {
            rotation: 180,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.9,
              invalidateOnRefresh: true,
            },
          });
        }

        return () => {
          window.removeEventListener('resize', setScrollHeight);
          section.style.removeProperty('--timeline-scroll-dist');
          tween.kill();
        };
      });
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      id="courtyard-story"
      ref={scrollWrapRef}
      aria-labelledby="timeline-heading"
      className={`relative z-10 w-full bg-obsidian text-ivory ${
        reducedMotion
          ? ''
          : 'lg:h-[calc(100vh+var(--timeline-scroll-dist,2200px))]'
      }`.trim()}
    >
      {/* Desktop (>= 1024px): CSS-sticky horizontal track (zero GSAP pin-spacer collisions) */}
      <div className="hidden lg:sticky lg:top-0 lg:block lg:h-screen lg:w-full lg:overflow-clip lg:bg-obsidian">
        <div
          ref={trackRef}
          className="relative flex h-screen w-max items-center will-change-transform"
        >
          {/* Continuous horizontal 1px hairline across the full track */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-hairline-dark"
          />

          {/* Opening chapter header panel */}
          <div className="relative flex h-screen w-[42vw] min-w-[440px] max-w-[560px] shrink-0 flex-col justify-center pl-14 pr-12">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.26em] text-gold">
              Chinnavedampatti · Since 2025
            </p>
            <h2
              id="timeline-heading"
              className="mt-4 font-display text-[clamp(3.25rem,5.2vw,4.75rem)] font-medium leading-[1.03] tracking-[-0.02em] text-ivory"
            >
              Spaces <span className="italic text-peach-glow">We Host</span>
            </h2>
            <p className="mt-5 max-w-sm font-sans text-[15px] leading-relaxed text-ivory-muted">
              Scroll sideways through our open-air coconut lawn, bamboo private
              tents, and evening projection courtyard.
            </p>
          </div>

          {/* Alternating above/below-axis stops */}
          {COURTYARD_STOPS.map((stop) => {
            const isInverted = Boolean(stop.inverted);

            return (
              <article
                key={stop.id}
                className="relative flex h-screen w-[76vw] min-w-[780px] max-w-[1060px] shrink-0 flex-col justify-center px-12"
              >
                {/* Node badge sitting squarely on the horizontal hairline */}
                <div
                  aria-hidden="true"
                  className="absolute left-12 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-hairline-dark bg-obsidian"
                >
                  <Image
                    src="/brand/sikku-kolam-rosette.svg"
                    alt=""
                    width={36}
                    height={36}
                    unoptimized
                    loading="lazy"
                    className="kolam-timeline-node h-8 w-8 will-change-transform"
                  />
                </div>

                <div className="grid h-[76vh] max-h-[680px] grid-rows-[1fr_56px_1fr] items-center gap-4">
                  {/* Top half */}
                  <div className="flex h-full items-end justify-between gap-8 pl-6">
                    {isInverted ? (
                      <div className="grid w-full grid-cols-12 items-end gap-5">
                        <div className="relative col-span-5 aspect-[3/4] max-h-[260px] overflow-hidden rounded-none bg-charcoal">
                          <Image
                            src={stop.primaryImage.src}
                            alt={stop.primaryImage.alt}
                            fill
                            sizes="320px"
                            style={{ objectPosition: stop.primaryImage.objectPosition }}
                            className="object-cover"
                          />
                        </div>
                        {stop.secondaryImage ? (
                          <div className="relative col-span-7 aspect-[3/2] max-h-[260px] overflow-hidden rounded-none bg-charcoal">
                            <Image
                              src={stop.secondaryImage.src}
                              alt={stop.secondaryImage.alt}
                              fill
                              sizes="460px"
                              style={{ objectPosition: stop.secondaryImage.objectPosition }}
                              className="object-cover"
                            />
                          </div>
                        ) : null}
                      </div>
                    ) : (
                      <div className="flex w-full items-end justify-between gap-8">
                        <p className="tabular-nums-data select-none font-display text-[clamp(5.5rem,10vw,9.5rem)] font-medium leading-[0.82] tracking-[-0.03em] text-ivory">
                          {stop.numeral}
                        </p>
                        <div className="max-w-md space-y-2 pb-2">
                          <h3 className="font-display text-4xl font-medium text-ivory">
                            {stop.title}
                          </h3>
                          <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-peach-glow">
                            {stop.subtitle}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Center spacer clearing the horizontal hairline & node */}
                  <div aria-hidden="true" className="h-14" />

                  {/* Bottom half */}
                  <div className="flex h-full items-start gap-8 pl-6">
                    {isInverted ? (
                      <div className="flex w-full items-start justify-between gap-8 pt-2">
                        <div className="max-w-md space-y-4">
                          <h3 className="font-display text-4xl font-medium text-ivory">
                            {stop.title}
                          </h3>
                          <p className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-peach-glow">
                            {stop.subtitle}
                          </p>
                          <p className="font-sans text-[15px] leading-relaxed text-ivory-muted">
                            {stop.description}
                          </p>
                          <GhostCtaButton
                            theme="dark"
                            label={stop.ctaLabel}
                            href={stop.ctaHref}
                          />
                        </div>
                        <p className="tabular-nums-data select-none font-display text-[clamp(5.5rem,10vw,9.5rem)] font-medium leading-[0.82] tracking-[-0.03em] text-gold">
                          {stop.numeral}
                        </p>
                      </div>
                    ) : (
                      <div className="grid w-full grid-cols-12 items-start gap-6 pt-2">
                        <div className="col-span-5 space-y-4">
                          <p className="font-sans text-[15px] leading-relaxed text-ivory-muted">
                            {stop.description}
                          </p>
                          <GhostCtaButton
                            theme="dark"
                            label={stop.ctaLabel}
                            href={stop.ctaHref}
                          />
                        </div>
                        <div className="col-span-7 grid grid-cols-2 gap-4">
                          <div className="relative aspect-[4/3] overflow-hidden rounded-none bg-charcoal">
                            <Image
                              src={stop.primaryImage.src}
                              alt={stop.primaryImage.alt}
                              fill
                              sizes="260px"
                              style={{ objectPosition: stop.primaryImage.objectPosition }}
                              className="object-cover"
                            />
                          </div>
                          {stop.secondaryImage ? (
                            <div className="relative aspect-[4/3] overflow-hidden rounded-none bg-charcoal">
                              <Image
                                src={stop.secondaryImage.src}
                                alt={stop.secondaryImage.alt}
                                fill
                                sizes="260px"
                                style={{ objectPosition: stop.secondaryImage.objectPosition }}
                                className="object-cover"
                              />
                            </div>
                          ) : null}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Mobile / Tablet (< 1024px) & Reduced Motion clean vertical stack */}
      <div className="py-20 lg:hidden">
        <Container>
          <div className="max-w-xl space-y-4">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-gold">
              Chinnavedampatti · Since 2025
            </p>
            <h2 className="font-display text-4xl font-medium leading-[1.08] text-ivory sm:text-5xl">
              Spaces <span className="italic text-peach-glow">We Host</span>
            </h2>
            <p className="font-sans text-[15px] leading-relaxed text-ivory-muted">
              Open-air lawn corridors, bamboo-screened private tents, and
              extended group pavilions built for Coimbatore families.
            </p>
          </div>

          <div className="relative mt-14 space-y-16 border-l border-hairline-dark pl-6 sm:pl-9">
            {COURTYARD_STOPS.map((stop) => (
              <article key={stop.id} className="relative space-y-5">
                <span
                  aria-hidden="true"
                  className="absolute -left-[39px] top-1 flex h-7 w-7 items-center justify-center rounded-full border border-hairline-dark bg-obsidian sm:-left-[51px]"
                >
                  <Image
                    src="/brand/sikku-kolam-rosette.svg"
                    alt=""
                    width={20}
                    height={20}
                    unoptimized
                    loading="lazy"
                    className="h-5 w-5"
                  />
                </span>

                <p className="tabular-nums-data font-display text-5xl font-medium leading-none text-gold sm:text-6xl">
                  {stop.numeral}
                </p>

                <div className="space-y-1.5">
                  <h3 className="font-display text-3xl font-medium text-ivory">
                    {stop.title}
                  </h3>
                  <p className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-peach-glow">
                    {stop.subtitle}
                  </p>
                </div>

                <p className="max-w-lg font-sans text-[15px] leading-relaxed text-ivory-muted">
                  {stop.description}
                </p>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-none bg-charcoal">
                    <Image
                      src={stop.primaryImage.src}
                      alt={stop.primaryImage.alt}
                      fill
                      sizes="(min-width: 640px) 44vw, 90vw"
                      style={{ objectPosition: stop.primaryImage.objectPosition }}
                      className="object-cover"
                    />
                  </div>
                  {stop.secondaryImage ? (
                    <div className="relative aspect-[4/3] overflow-hidden rounded-none bg-charcoal">
                      <Image
                        src={stop.secondaryImage.src}
                        alt={stop.secondaryImage.alt}
                        fill
                        sizes="(min-width: 640px) 44vw, 90vw"
                        style={{ objectPosition: stop.secondaryImage.objectPosition }}
                        className="object-cover"
                      />
                    </div>
                  ) : null}
                </div>

                <GhostCtaButton
                  theme="dark"
                  label={stop.ctaLabel}
                  href={stop.ctaHref}
                />
              </article>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
