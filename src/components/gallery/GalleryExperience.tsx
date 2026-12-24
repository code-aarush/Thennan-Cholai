'use client';

import { useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Play,
  X,
} from 'lucide-react';
import { GALLERY_ITEMS, YOUTUBE_FEATURES, getMediaAsset } from '@/data/media';
import { useDialogLifecycle } from '@/hooks/useDialogLifecycle';
import { Container } from '@/components/ui/Container';
import type { GalleryCategory, MediaAsset } from '@/types';

type GalleryFilter = 'all' | GalleryCategory;

const FILTERS: readonly { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: 'All Moments' },
  { id: 'ambience-garden', label: 'Garden & Lawn' },
  { id: 'private-tents', label: 'Private Tents' },
  { id: 'food-drinks', label: 'Food & Drinks' },
  { id: 'video-reels', label: 'Video Reels' },
];

export function GalleryExperience() {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [activeAssetIndex, setActiveAssetIndex] = useState<number | null>(null);
  const [videoErrorId, setVideoErrorId] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const visibleEntries = useMemo(() => {
    return GALLERY_ITEMS.filter((item) =>
      filter === 'all' ? true : item.category === filter
    )
      .map((item) => {
        const asset = getMediaAsset(item.assetId);
        return asset ? { item, asset } : null;
      })
      .filter(
        (entry): entry is { item: (typeof GALLERY_ITEMS)[number]; asset: MediaAsset } =>
          Boolean(entry)
      );
  }, [filter]);

  const activeEntry =
    activeAssetIndex !== null ? visibleEntries[activeAssetIndex] ?? null : null;

  useDialogLifecycle({
    isOpen: Boolean(activeEntry),
    onClose: () => setActiveAssetIndex(null),
    initialFocusRef: closeRef,
  });

  const stepLightbox = (delta: number) => {
    if (activeAssetIndex === null || visibleEntries.length === 0) return;
    setActiveAssetIndex(
      (activeAssetIndex + delta + visibleEntries.length) % visibleEntries.length
    );
  };

  return (
    <div className="bg-cream text-charcoal">
      {/* Filter bar */}
      <div className="border-y border-sand-border bg-sand/50 py-5">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Filter gallery by category"
              className="flex flex-wrap gap-2"
            >
              {FILTERS.map((f) => {
                const isSelected = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setFilter(f.id);
                      setActiveAssetIndex(null);
                    }}
                    className={`min-h-[44px] rounded-full border px-4 font-sans text-xs font-medium tracking-[0.04em] transition-colors ${
                      isSelected
                        ? 'border-burgundy bg-burgundy text-ivory'
                        : 'border-charcoal/25 bg-transparent text-charcoal hover:border-burgundy hover:text-burgundy'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
            <p className="tabular-nums-data font-sans text-xs text-muted">
              {visibleEntries.length}{' '}
              {visibleEntries.length === 1 ? 'item' : 'items'}
            </p>
          </div>
        </Container>
      </div>

      {/* Unboxed gallery grid */}
      <section className="py-16 lg:py-24">
        <Container size="wide">
          {visibleEntries.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-3xl text-charcoal">
                No gallery items in this view.
              </p>
              <button
                type="button"
                onClick={() => setFilter('all')}
                className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-burgundy px-6 font-sans text-sm text-ivory"
              >
                Show All Moments
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visibleEntries.map(({ item, asset }, idx) => {
                const isVideo = asset.kind === 'video';
                const displaySrc = isVideo
                  ? asset.posterSrc ?? '/media/stills/night-tour.jpg'
                  : asset.src;

                return (
                  <figure key={item.id} className="group flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveAssetIndex(idx)}
                      aria-label={
                        isVideo
                          ? `Play video reel: ${asset.title}`
                          : `Open photo: ${asset.title}`
                      }
                      className={`relative w-full overflow-hidden rounded-none bg-obsidian text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 ${
                        isVideo ? 'aspect-[4/5]' : 'aspect-[4/3]'
                      }`}
                    >
                      <Image
                        src={displaySrc}
                        alt={asset.alt}
                        fill
                        sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
                        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                      {isVideo ? (
                        <span className="absolute inset-0 flex items-center justify-center bg-obsidian/30 transition-colors group-hover:bg-obsidian/45">
                          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-ivory/80 bg-obsidian/70 text-ivory">
                            <Play
                              className="h-5 w-5 translate-x-[1px]"
                              strokeWidth={1.6}
                              aria-hidden="true"
                            />
                          </span>
                        </span>
                      ) : null}
                    </button>
                    <figcaption className="flex items-baseline justify-between gap-3 px-0.5 text-xs">
                      <span className="font-sans leading-snug text-muted">
                        {item.caption}
                      </span>
                      {asset.creatorHandle ? (
                        <span className="shrink-0 font-sans font-medium text-burgundy">
                          {asset.creatorHandle}
                        </span>
                      ) : null}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          )}
        </Container>
      </section>

      {/* Third-Party YouTube Community Features */}
      <section
        aria-labelledby="youtube-features-heading"
        className="bg-obsidian py-20 text-ivory lg:py-24"
      >
        <Container>
          <div className="mb-10 max-w-xl space-y-3">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-gold">
              Creator Visits
            </p>
            <h2
              id="youtube-features-heading"
              className="font-display text-3xl font-medium sm:text-4xl"
            >
              Featured on YouTube
            </h2>
            <p className="font-sans text-sm leading-relaxed text-ivory-muted">
              External walkthroughs and shorts published by Coimbatore food
              creators. Links open directly on YouTube.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-0 md:grid-cols-2">
            {YOUTUBE_FEATURES.map((yt) => (
              <a
                key={yt.id}
                href={yt.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-4 border-t border-hairline-dark py-6 transition-colors hover:border-gold"
              >
                <div className="space-y-1.5">
                  <p className="font-display text-2xl font-medium text-ivory transition-colors group-hover:text-gold">
                    {yt.title}
                  </p>
                  <p className="tabular-nums-data font-sans text-xs text-ivory-muted">
                    {yt.channel} · {yt.durationLabel} · {yt.publishedDate}
                  </p>
                </div>
                <ExternalLink
                  className="mt-1 h-4 w-4 shrink-0 text-ivory-muted transition-colors group-hover:text-gold"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* Accessible Lightbox Dialog */}
      {activeEntry ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeEntry.asset.title}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') stepLightbox(-1);
            else if (e.key === 'ArrowRight') stepLightbox(1);
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveAssetIndex(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/92 p-4 text-ivory sm:p-8"
        >
          <button
            ref={closeRef}
            type="button"
            onClick={() => setActiveAssetIndex(null)}
            aria-label="Close lightbox"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/35 text-ivory transition-colors hover:border-gold hover:text-gold sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          </button>

          {visibleEntries.length > 1 ? (
            <>
              <button
                type="button"
                onClick={() => stepLightbox(-1)}
                aria-label="Previous gallery item"
                className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/35 bg-obsidian/70 text-ivory hover:border-gold hover:text-gold sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepLightbox(1)}
                aria-label="Next gallery item"
                className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/35 bg-obsidian/70 text-ivory hover:border-gold hover:text-gold sm:right-6"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          ) : null}

          <div className="flex max-h-[88svh] w-full max-w-4xl flex-col items-center gap-4">
            {activeEntry.asset.kind === 'video' &&
            videoErrorId !== activeEntry.asset.id ? (
              <video
                key={activeEntry.asset.id}
                src={activeEntry.asset.src}
                poster={activeEntry.asset.posterSrc}
                controls
                autoPlay
                playsInline
                preload="none"
                onError={() => setVideoErrorId(activeEntry.asset.id)}
                className="max-h-[74svh] w-auto max-w-full bg-black"
                width={activeEntry.asset.width}
                height={activeEntry.asset.height}
              />
            ) : (
              <div className="relative h-[68svh] w-full max-w-3xl">
                <Image
                  src={
                    activeEntry.asset.kind === 'video'
                      ? activeEntry.asset.posterSrc ?? '/media/stills/night-tour.jpg'
                      : activeEntry.asset.src
                  }
                  alt={activeEntry.asset.alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3 text-center">
              <p className="font-sans text-sm text-ivory-muted">
                {activeEntry.item.caption}
              </p>
              {activeEntry.asset.instagramUrl ? (
                <a
                  href={activeEntry.asset.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 font-sans text-xs font-medium text-gold hover:underline"
                >
                  <span>Watch on Instagram</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
