'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MONOGRAM_PILLARS } from '@/data/restaurant';
import { Container } from '@/components/ui/Container';

export function MonogramPillars() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = MONOGRAM_PILLARS.length;
  const active = MONOGRAM_PILLARS[activeIndex];

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section
      aria-labelledby="monogram-heading"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') handlePrev();
        else if (e.key === 'ArrowRight') handleNext();
      }}
      className="bg-obsidian py-24 text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-inset lg:py-32"
    >
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.26em] text-gold">
            Seven Letters, Seven Commitments
          </p>
          <h2
            id="monogram-heading"
            className="mt-4 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-medium text-ivory"
          >
            What <span className="italic text-peach-glow">Thennan</span> Stands
            For
          </h2>

          {/* Interactive T · H · E · N · N · A · N selector bar */}
          <div
            role="tablist"
            aria-label="Thennan Cholai seven commitments"
            className="mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-4"
          >
            {MONOGRAM_PILLARS.map((pillar, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={`${pillar.letter}-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`${pillar.letter}: ${pillar.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-full border font-display text-2xl transition-colors duration-200 sm:h-14 sm:w-14 sm:text-3xl ${
                    isSelected
                      ? 'border-gold bg-gold text-obsidian'
                      : 'border-ivory/25 bg-transparent text-ivory/75 hover:border-gold hover:text-gold'
                  }`}
                >
                  {pillar.letter}
                </button>
              );
            })}
          </div>

          {/* Diamond / Kolam Frame Spotlight */}
          <div className="mt-14 grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:text-left">
            <div className="flex justify-center md:col-span-5">
              <div className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
                <Image
                  src="/brand/sikku-kolam-rosette.svg"
                  alt=""
                  width={256}
                  height={256}
                  unoptimized
                  loading="lazy"
                  aria-hidden="true"
                  style={{ transform: `rotate(${activeIndex * 30}deg)` }}
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-75 transition-transform duration-500 ease-out"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-9 rotate-45 border border-gold/55"
                />
                <span className="relative font-display text-8xl font-medium leading-none text-peach-glow">
                  {active.letter}
                </span>
              </div>
            </div>

            <div className="space-y-5 md:col-span-7" aria-live="polite">
              <p className="tabular-nums-data font-sans text-xs font-medium tracking-[0.2em] text-gold">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(total).padStart(2, '0')}
              </p>
              <h3 className="font-display text-3xl font-medium text-ivory sm:text-4xl">
                {active.title}
              </h3>
              <p className="max-w-lg font-sans text-base leading-relaxed text-ivory-muted">
                {active.description}
              </p>
              <div className="flex items-center justify-center gap-3 pt-2 md:justify-start">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous commitment"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/35 text-ivory transition-colors hover:border-gold hover:text-gold"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next commitment"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/35 text-ivory transition-colors hover:border-gold hover:text-gold"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
