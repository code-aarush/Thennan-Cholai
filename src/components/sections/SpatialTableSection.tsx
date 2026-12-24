'use client';

import { useCallback, useRef, useState, type TouchEvent } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HOME_CAROUSEL_ITEMS } from '@/data/menu';
import { Container } from '@/components/ui/Container';
import { GhostCtaButton } from '@/components/ui/GhostCtaButton';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function SpatialTableSection() {
  const items = HOME_CAROUSEL_ITEMS;
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  }, [items.length]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  }, [items.length]);

  const handleTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (delta > 45) goPrev();
    else if (delta < -45) goNext();
  };

  const current = items[activeIndex];
  if (!current || !current.imageSrc) return null;

  return (
    <section
      id="signature-dishes"
      aria-labelledby="signature-dishes-heading"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') goPrev();
        else if (e.key === 'ArrowRight') goNext();
      }}
      className="bg-cream py-24 text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-inset lg:py-36"
    >
      <Container>
        <SectionHeading
          title="Flavours of the Grove"
          highlightWord="Grove"
          description="Signature plates from our printed dine-in menu and official kitchen reels, cooked fresh in cold-pressed chekku oil."
          align="center"
          size="editorial"
        />

        {/* Editorial Carousel Stage */}
        <div
          className="relative mx-auto mt-14 flex max-w-5xl items-center justify-center sm:mt-20"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Left Prev Arrow */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Show previous signature dish"
            className="z-20 mr-3 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-charcoal/35 bg-cream text-charcoal transition-colors hover:border-burgundy hover:bg-burgundy hover:text-ivory sm:mr-8 lg:mr-14"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          </button>

          {/* Center Halo + Circular Dish + Flanking Italic Mood Phrases */}
          <div className="relative flex w-full max-w-[540px] flex-col items-center justify-center py-6 sm:py-10">
            {/* Top-left italic mood phrase */}
            {current.moodTopLeft ? (
              <p
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 left-0 z-10 font-display text-[clamp(1.7rem,3.4vw,3rem)] font-medium italic leading-none text-charcoal sm:-left-10 lg:-left-20"
              >
                {current.moodTopLeft}
              </p>
            ) : null}

            {/* Outer Sandstone Halo + Inner Obsidian Kolam Medallion */}
            <div className="relative flex h-[256px] w-[256px] items-center justify-center rounded-full bg-sand sm:h-[372px] sm:w-[372px] lg:h-[440px] lg:w-[440px]">
              <div
                aria-hidden="true"
                className="absolute inset-3 z-0 rounded-full bg-obsidian sm:inset-5 lg:inset-6"
              />
              <Image
                src="/brand/sikku-kolam-rosette.svg"
                alt=""
                width={420}
                height={420}
                unoptimized
                loading="lazy"
                aria-hidden="true"
                style={{ transform: `rotate(${activeIndex * 24}deg)` }}
                className="pointer-events-none absolute inset-3 z-10 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)] opacity-95 transition-transform duration-500 ease-out sm:inset-5 sm:h-[calc(100%-2.5rem)] sm:w-[calc(100%-2.5rem)] lg:inset-6 lg:h-[calc(100%-3rem)] lg:w-[calc(100%-3rem)]"
              />
              <div className="relative z-20 h-[156px] w-[156px] overflow-hidden rounded-full border-2 border-peach-glow/45 bg-burgundy sm:h-[228px] sm:w-[228px] lg:h-[272px] lg:w-[272px]">
                <Image
                  key={current.id}
                  src={current.imageSrc}
                  alt={current.imageAlt ?? current.name}
                  fill
                  sizes="(min-width: 1024px) 272px, (min-width: 640px) 228px, 156px"
                  className="object-cover object-center transition-opacity duration-300"
                />
              </div>
            </div>

            {/* Bottom-right italic mood phrase */}
            {current.moodBottomRight ? (
              <p
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 right-0 z-10 font-display text-[clamp(1.7rem,3.4vw,3rem)] font-medium italic leading-none text-burgundy sm:-right-10 lg:-right-20"
              >
                {current.moodBottomRight}
              </p>
            ) : null}
          </div>

          {/* Right Next Arrow */}
          <button
            type="button"
            onClick={goNext}
            aria-label="Show next signature dish"
            className="z-20 ml-3 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-charcoal/35 bg-cream text-charcoal transition-colors hover:border-burgundy hover:bg-burgundy hover:text-ivory sm:ml-8 lg:ml-14"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        {/* Active Dish Details & Controls */}
        <div
          aria-live="polite"
          className="mx-auto mt-10 flex max-w-xl flex-col items-center space-y-4 text-center sm:mt-12"
        >
          <p className="tabular-nums-data font-sans text-xs font-medium tracking-[0.2em] text-muted">
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(items.length).padStart(2, '0')}
            {current.priceLabel ? (
              <>
                <span className="mx-2 text-sand-strong" aria-hidden="true">
                  ·
                </span>
                <span className="text-burgundy">{current.priceLabel}</span>
              </>
            ) : null}
          </p>

          <h3
            id="signature-dishes-heading"
            className="font-display text-3xl font-medium text-charcoal sm:text-4xl"
          >
            {current.name}
          </h3>

          {current.description ? (
            <p className="font-sans text-[15px] leading-relaxed text-muted sm:text-base">
              {current.description}
            </p>
          ) : null}

          {/* Index selector dots (real interactive state controls) */}
          <div className="flex items-center gap-1.5 pt-1" role="tablist" aria-label="Choose dish">
            {items.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`View ${item.name}`}
                  onClick={() => setActiveIndex(idx)}
                  className="inline-flex h-11 w-7 items-center justify-center rounded-full"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-2 rounded-full transition-all duration-200 ${
                      active ? 'w-6 bg-burgundy' : 'w-2 bg-charcoal/25 hover:bg-charcoal/50'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="pt-2">
            <GhostCtaButton label="View Full Menu" href="/menu" />
          </div>
        </div>
      </Container>
    </section>
  );
}
