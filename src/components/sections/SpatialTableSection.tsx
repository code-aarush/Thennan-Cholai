'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Expand, Flame, Leaf, ShieldCheck, Utensils, X } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '@/data/menu';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import { usePointerParallax } from '@/hooks/usePointerParallax';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { KolamFrame } from '@/components/ui/KolamFrame';
import { KolamDivider } from '@/components/ui/KolamDivider';

const HOME_SPOTLIGHTS = MENU_ITEMS.filter(
  (item) => item.featuredOnHome && item.imageSrc
);

export function SpatialTableSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [detailOpen, setDetailOpen] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const closeDetailRef = useRef<HTMLButtonElement>(null);
  const pointer = usePointerParallax(frameRef, true);

  const active = HOME_SPOTLIGHTS[activeIndex] ?? HOME_SPOTLIGHTS[0];
  const categoryName =
    MENU_CATEGORIES.find((cat) => cat.id === active?.categoryId)?.name ??
    'House Specialty';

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

  if (!active) return null;

  return (
    <section
      id="act-table"
      aria-label="Signature Dishes"
      className="border-y-2 border-peach-accent/45 bg-gradient-to-br from-red-deep via-red-brand to-red-deep py-16 text-ivory kolam-pulli-red md:py-24"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            tamilLabel="செக்கு எண்ணெய் சமையல்"
            eyebrow="From the Kitchen"
            title="Kongu Specialties & Banana-Leaf Plates"
            description={`${RESTAURANT_PROFILE.kitchenPledge}. Average dining budget ${RESTAURANT_PROFILE.costForTwo}.`}
            theme="dark"
          />
          <div className="flex flex-wrap gap-3">
            <Button
              type="button"
              variant="outline-light"
              size="md"
              onClick={() => setDetailOpen(true)}
            >
              <Expand className="h-4 w-4" aria-hidden="true" />
              Inspect Dish
            </Button>
            <Button href="/menu" variant="peach" size="md" className="font-semibold">
              <Utensils className="h-4 w-4" aria-hidden="true" />
              Full Digital Menu
            </Button>
          </div>
        </div>

        {/* Verified Chekku Oil Heritage Pledge Seal */}
        <div className="mt-8 flex flex-col gap-3 rounded-sm border border-peach-glow/30 bg-red-deep/75 px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5 text-peach-glow">
            <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="font-medium">{RESTAURANT_PROFILE.kitchenPledge}</span>
          </div>
          <span className="font-tamil text-xs text-peach-muted">
            செயற்கை நிறமிகள் மற்றும் பாதுகாப்பான்கள் இல்லாத பாரம்பரிய சமையல்
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div
            role="tablist"
            aria-label="Featured dishes"
            className="space-y-3 lg:col-span-5"
          >
            {HOME_SPOTLIGHTS.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`min-h-[44px] w-full cursor-pointer rounded-sm border p-4 text-left transition-[background-color,border-color,transform] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach-glow ${
                    isSelected
                      ? 'border-l-4 border-peach-accent bg-red-deep text-ivory shadow-[0_10px_28px_rgba(42,20,14,0.35)]'
                      : 'border-peach-glow/20 bg-red-deep/50 text-peach-muted hover:border-peach-glow/55 hover:bg-red-deep/80 hover:text-ivory'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-display text-xl font-medium sm:text-2xl">
                      {item.name}
                    </span>
                    <span className="shrink-0 font-sans text-xs font-semibold tabular-nums text-peach-glow">
                      {item.priceLabel ?? 'Counter Item'}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-peach-muted">
                    {item.popularTag ?? item.dietary}
                  </p>
                </button>
              );
            })}
          </div>

          <div
            ref={frameRef}
            className="lg:col-span-7"
            style={{ perspective: '1200px' }}
          >
            <KolamFrame tone="peach-on-red" className="rounded-sm bg-red-deep/75">
              <button
                type="button"
                onClick={() => setDetailOpen(true)}
                aria-label={`Inspect ${active.name}`}
                className="peach-sheen-card group relative block w-full cursor-pointer overflow-hidden rounded-[2px] bg-red-deep text-left transition-transform duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach-glow"
                style={{
                  transform: `rotateX(${pointer.y * -2.6}deg) rotateY(${pointer.x * 3}deg)`,
                }}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-red-deep">
                  {active.imageSrc ? (
                    <Image
                      key={active.imageSrc}
                      src={active.imageSrc}
                      alt={active.imageAlt ?? active.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 680px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : null}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-red-deep/92 via-red-deep/25 to-transparent"
                  />
                  <div className="absolute top-3 right-3 rounded-sm border border-peach-glow/45 bg-red-deep/90 px-3 py-1 font-sans text-xs font-semibold tabular-nums text-peach-glow">
                    {active.priceLabel ?? 'House Special'}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 space-y-2 sm:bottom-6 sm:left-6 sm:right-6">
                    <span className="inline-flex items-center gap-1.5 rounded-sm bg-white-canvas px-2.5 py-0.5 font-sans text-xs font-semibold text-ink">
                      {active.dietary === 'veg' ? (
                        <Leaf className="h-3.5 w-3.5 text-veg" aria-hidden="true" />
                      ) : (
                        <Flame className="h-3.5 w-3.5 text-red-brand" aria-hidden="true" />
                      )}
                      {categoryName}
                    </span>
                    <h3 className="font-display text-2xl font-medium text-ivory sm:text-3xl">
                      {active.name}
                    </h3>
                    {active.description ? (
                      <p className="max-w-lg text-sm text-peach-muted">
                        {active.description}
                      </p>
                    ) : null}
                  </div>
                </div>
              </button>
            </KolamFrame>
          </div>
        </div>

        <div className="mt-12">
          <KolamDivider variant="peach" />
        </div>
      </Container>

      {detailOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center overscroll-contain bg-red-deep/90 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDetailOpen(false);
          }}
        >
          <div className="relative max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-sm border border-peach-border bg-white-canvas text-ink shadow-2xl">
            <button
              ref={closeDetailRef}
              type="button"
              onClick={() => setDetailOpen(false)}
              aria-label="Close dish details"
              className="absolute top-3 right-3 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm bg-red-brand text-ivory transition-colors hover:bg-red-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach-glow"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {active.imageSrc ? (
              <div className="relative aspect-[16/10] w-full bg-red-deep">
                <Image
                  src={active.imageSrc}
                  alt={active.imageAlt ?? active.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />
              </div>
            ) : null}

            <div className="space-y-4 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge
                  variant={
                    active.dietary === 'veg'
                      ? 'veg'
                      : active.dietary === 'non-veg'
                        ? 'non-veg'
                        : 'peach'
                  }
                >
                  {categoryName}
                </Badge>
                <span className="font-sans text-base font-semibold tabular-nums text-red-brand">
                  {active.priceLabel ?? 'Counter Pricing'}
                </span>
              </div>
              <h3
                id="dish-detail-title"
                className="font-display text-3xl font-medium text-ink"
              >
                {active.name}
              </h3>
              {active.description ? (
                <p className="text-sm leading-relaxed text-ink-muted">
                  {active.description}
                </p>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-peach-border pt-4">
                <span className="text-xs text-ink-muted">
                  {RESTAURANT_PROFILE.kitchenPledge}
                </span>
                <Button href="/menu" variant="primary" size="md">
                  Browse Full Menu &amp; Inquiry List
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
