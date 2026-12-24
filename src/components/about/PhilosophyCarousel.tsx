'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';

interface PhilosophySlide {
  id: string;
  label: string;
  title: string;
  body: string;
  imageSrc: string;
  imageAlt: string;
}

const SLIDES: readonly PhilosophySlide[] = [
  {
    id: 'chekku-oil',
    label: 'Kitchen Pledge',
    title: '100% Cold-Pressed Chekku Oil',
    body: 'Printed directly across our dine-in menu spreads: zero artificial colours, zero preservatives, and rustic village spice blends cooked fresh in cold-pressed chekku oil.',
    imageSrc: '/media/photos/16-pallipalayam-chicken.webp',
    imageAlt: 'Hammered copper pot of Kongu Pallipalayam chicken with red chillies and curry leaves',
  },
  {
    id: 'bamboo-tents',
    label: 'Private Seating',
    title: 'Canvas & Bamboo Pavilions',
    body: 'Each raised A-frame pavilion pairs woven bamboo blinds, warm chandelier lighting, ceiling fans, and granite tables set with fresh green banana leaves.',
    imageSrc: '/media/photos/14-tent-interior-setup.webp',
    imageAlt: 'Granite table inside a private bamboo tent set with fresh banana leaves',
  },
  {
    id: 'family-lawn',
    label: 'Evening Courtyard',
    title: 'Calm Space for Every Generation',
    body: 'Wide wheelchair-accessible walkways, ride-on kids toys across the lawn, ample free parking, and quiet outdoor spacing tailored for family dinners.',
    imageSrc: '/media/photos/05-garden-daylight.webp',
    imageAlt: 'Wide daylight green lawn framed by white dining tents and tall coconut palms',
  },
];

export function PhilosophyCarousel() {
  const [index, setIndex] = useState(0);
  const current = SLIDES[index];

  const prev = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setIndex((i) => (i + 1) % SLIDES.length);

  return (
    <section
      aria-labelledby="philosophy-heading"
      className="bg-cream py-24 text-charcoal lg:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="relative aspect-[3/2] w-full overflow-hidden rounded-none bg-sand lg:col-span-7">
            <Image
              key={current.id}
              src={current.imageSrc}
              alt={current.imageAlt}
              fill
              sizes="(min-width: 1024px) 56vw, 100vw"
              className="object-cover object-center"
            />
          </div>

          <div className="space-y-6 lg:col-span-5" aria-live="polite">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-burgundy">
              {current.label} · {String(index + 1).padStart(2, '0')} /{' '}
              {String(SLIDES.length).padStart(2, '0')}
            </p>
            <h2
              id="philosophy-heading"
              className="font-display text-4xl font-medium leading-[1.08] text-charcoal sm:text-5xl"
            >
              {current.title}
            </h2>
            <p className="font-sans text-[15px] leading-relaxed text-muted sm:text-base">
              {current.body}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous philosophy slide"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/35 text-charcoal transition-colors hover:border-burgundy hover:bg-burgundy hover:text-ivory"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next philosophy slide"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/35 text-charcoal transition-colors hover:border-burgundy hover:bg-burgundy hover:text-ivory"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
