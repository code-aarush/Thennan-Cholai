'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Expand, Flame, Leaf, Sparkles, X } from 'lucide-react';
import { usePointerParallax } from '@/hooks/usePointerParallax';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

interface SpatialSpotlight {
  id: string;
  title: string;
  badge: string;
  badgeVariant: 'veg' | 'non-veg' | 'gold';
  sourceNote: string;
  observedItems: readonly string[];
  imageSrc: string;
  imageAlt: string;
  summary: string;
}

const SPOTLIGHTS: readonly SpatialSpotlight[] = [
  {
    id: 'banana-leaf-meals',
    title: 'Traditional Banana Leaf Meals',
    badge: 'Vegetarian · Signage',
    badgeVariant: 'veg',
    sourceNote: 'Observed on restaurant signage & photography',
    observedItems: ['Meals'],
    imageSrc: '/media/photos/02-banana-leaf-meal.webp',
    imageAlt: 'Traditional South Indian meal served on a fresh banana leaf',
    summary:
      'Classic South Indian banana-leaf dining served in the open-air garden setting.',
  },
  {
    id: 'dragon-chicken',
    title: 'Dragon Chicken',
    badge: 'Non-Veg · Official Reel',
    badgeVariant: 'non-veg',
    sourceNote: 'Featured in @thennancholai kitchen reel',
    observedItems: ['Dragon Chicken'],
    imageSrc: '/media/stills/dragon-chicken.jpg',
    imageAlt: 'Dragon Chicken prepared in the Thennan Cholai kitchen',
    summary:
      'Signature wok-tossed non-vegetarian specialty showcased in the restaurant’s official reel.',
  },
  {
    id: 'curries-naatukozhi',
    title: 'House Curries & Nallampatti Naatukozhi',
    badge: 'Non-Veg · Signage',
    badgeVariant: 'non-veg',
    sourceNote: 'Observed on restaurant signage & gallery',
    observedItems: ['Biryani', 'Nallampatti Naatukozhi', 'Mutton Chukka'],
    imageSrc: '/media/photos/04-curry.webp',
    imageAlt: 'South Indian house curry prepared at Thennan Cholai',
    summary:
      'Paired alongside Biryani and Mutton Chukka as part of the observed non-vegetarian offerings.',
  },
  {
    id: 'evening-palms-refreshment',
    title: 'Fresh Juice, Falooda & Betel Refreshment',
    badge: 'Beverages & Desserts',
    badgeVariant: 'gold',
    sourceNote: 'Observed on signage & @thennancholai reels',
    observedItems: ['Fresh Juice', 'Falooda', 'Elaneer Payasam', 'Betel Drink'],
    imageSrc: '/media/stills/evening-refreshment.jpg',
    imageAlt: 'Evening betel refreshment at Thennan Cholai',
    summary:
      'Includes Elaneer Payasam, Falooda, Fresh Juice, and after-dinner Betel Drink.',
  },
];

export function SpatialTableSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [detailOpen, setDetailOpen] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const closeDetailRef = useRef<HTMLButtonElement>(null);
  const pointer = usePointerParallax(frameRef, true);

  const active = SPOTLIGHTS[activeIndex] ?? SPOTLIGHTS[0];

  useEffect(() => {
    if (!detailOpen) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeDetailRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDetailOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus();
    };
  }, [detailOpen]);

  return (
    <section
      id="act-table"
      aria-label="The Table — Culinary Highlights"
      className="bg-forest py-16 text-ivory md:py-24"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Act 03 · The Table"
            title="Signature Offerings & Spatial Dish Explorer"
            description="Select an observed offering below to explore its presentation, or open full item details. INR pricing remains pending client confirmation."
            theme="dark"
          />
          <Button
            type="button"
            variant="outline-light"
            size="md"
            onClick={() => setDetailOpen(true)}
          >
            <Expand className="h-4 w-4" aria-hidden="true" />
            Inspect Offering Details
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Interactive Selector Column */}
          <div
            role="tablist"
            aria-label="Signature offerings"
            className="space-y-3 lg:col-span-5"
          >
            {SPOTLIGHTS.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full rounded-md border p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                    isSelected
                      ? 'border-gold bg-forest-deep text-ivory'
                      : 'border-ivory/15 bg-forest-deep/40 text-ivory-muted hover:border-gold/45 hover:text-ivory'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-xl font-medium sm:text-2xl">
                      {item.title}
                    </span>
                    <span
                      className={`text-xs font-semibold uppercase tracking-[0.15em] ${
                        isSelected ? 'text-gold' : 'text-ivory-muted/70'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-ivory-muted">
                    {item.sourceNote}
                  </p>
                </button>
              );
            })}

            <p className="pt-2 text-xs leading-relaxed text-ivory-muted/80">
              Demonstration Note: Only items confirmed on restaurant signage or
              official reels are listed. Pricing is marked pending client input.
            </p>
          </div>

          {/* 3D Perspective Display Stage */}
          <div
            ref={frameRef}
            className="lg:col-span-7"
            style={{ perspective: '1200px' }}
          >
            <button
              type="button"
              onClick={() => setDetailOpen(true)}
              aria-label={`Inspect details for ${active.title}`}
              className="group relative block w-full overflow-hidden rounded-lg border border-gold/30 bg-forest-deep p-3 text-left transition-transform duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:p-4"
              style={{
                transform: `rotateX(${pointer.y * -3}deg) rotateY(${pointer.x * 3.5}deg)`,
              }}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-forest-deep">
                <Image
                  key={active.imageSrc}
                  src={active.imageSrc}
                  alt={active.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 680px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/20 to-transparent"
                />
                <div className="absolute top-3 right-3 rounded-sm border border-gold/40 bg-forest-deep/80 px-2.5 py-1 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-gold backdrop-blur-xs">
                  Click for details
                </div>
                <div className="absolute bottom-4 left-4 right-4 space-y-2 sm:bottom-6 sm:left-6 sm:right-6">
                  <Badge variant={active.badgeVariant}>
                    {active.badgeVariant === 'veg' ? (
                      <Leaf className="h-3 w-3" aria-hidden="true" />
                    ) : active.badgeVariant === 'non-veg' ? (
                      <Flame className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                    )}
                    {active.badge}
                  </Badge>
                  <h3 className="font-display text-2xl font-medium text-ivory sm:text-3xl">
                    {active.title}
                  </h3>
                  <p className="max-w-lg text-sm text-ivory/90">
                    {active.summary}
                  </p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </Container>

      {/* Expandable Dish Detail Modal */}
      {detailOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/85 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDetailOpen(false);
          }}
        >
          <div className="relative max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-lg border border-gold/30 bg-cream text-charcoal shadow-2xl">
            <button
              ref={closeDetailRef}
              type="button"
              onClick={() => setDetailOpen(false)}
              aria-label="Close dish details"
              className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-forest-deep/85 text-ivory transition-colors hover:bg-forest-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-forest-deep">
              <Image
                src={active.imageSrc}
                alt={active.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
            </div>

            <div className="space-y-4 p-6 sm:p-8">
              <Badge variant={active.badgeVariant}>{active.badge}</Badge>
              <h3
                id="dish-detail-title"
                className="font-display text-3xl font-medium text-forest"
              >
                {active.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                {active.summary}
              </p>

              <div className="grid grid-cols-1 gap-3 border-y border-sand-border py-4 text-sm sm:grid-cols-2">
                <div>
                  <span className="block font-sans text-[11px] font-semibold uppercase tracking-[0.15em] text-burgundy">
                    Observed Items
                  </span>
                  <span className="mt-1 block font-medium text-forest">
                    {active.observedItems.join(' · ')}
                  </span>
                </div>
                <div>
                  <span className="block font-sans text-[11px] font-semibold uppercase tracking-[0.15em] text-burgundy">
                    Pricing Status
                  </span>
                  <span className="mt-1 block text-muted">
                    Pending Client Confirmation
                  </span>
                </div>
              </div>

              <p className="text-xs text-muted">
                Source: {active.sourceNote}. Detailed dish descriptions and INR
                prices will be added once confirmed by Thennan Cholai.
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
