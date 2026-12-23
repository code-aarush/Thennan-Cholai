'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Play,
  Video,
  X,
} from 'lucide-react';
import { GALLERY_ITEMS, MEDIA_ASSETS, YOUTUBE_FEATURES } from '@/data/media';
import type { GalleryCategory, MediaAsset } from '@/types';
import { Button } from '@/components/ui/Button';

type GalleryFilter = 'all' | GalleryCategory;

const FILTERS: readonly { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: 'All Media' },
  { id: 'ambience-garden', label: 'Garden & Lawn' },
  { id: 'private-tents', label: 'Private Tents' },
  { id: 'food-drinks', label: 'Food & Kitchen' },
  { id: 'video-reels', label: 'Video Reels' },
];

export function GalleryExperience() {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [activeReel, setActiveReel] = useState<MediaAsset | null>(null);

  const closePhotoRef = useRef<HTMLButtonElement>(null);
  const closeVideoRef = useRef<HTMLButtonElement>(null);

  const assetMap = useMemo(() => {
    const map = new Map<string, MediaAsset>();
    for (const asset of MEDIA_ASSETS) {
      map.set(asset.id, asset);
    }
    return map;
  }, []);

  const filteredPhotos = useMemo(() => {
    return GALLERY_ITEMS.filter((item) => {
      if (filter === 'video-reels') return false;
      if (filter !== 'all' && item.category !== filter) return false;
      const asset = assetMap.get(item.assetId);
      return asset !== undefined && asset.kind !== 'video';
    }).map((item) => ({
      galleryItem: item,
      asset: assetMap.get(item.assetId)!,
    }));
  }, [filter, assetMap]);

  const filteredReels = useMemo(() => {
    if (filter !== 'all' && filter !== 'video-reels') return [];
    return GALLERY_ITEMS.filter((item) => item.category === 'video-reels')
      .map((item) => ({
        galleryItem: item,
        asset: assetMap.get(item.assetId)!,
      }))
      .filter((entry) => Boolean(entry.asset));
  }, [filter, assetMap]);

  useEffect(() => {
    if (activePhotoIndex === null) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closePhotoRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActivePhotoIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActivePhotoIndex((i) =>
          i === null ? null : (i + 1) % filteredPhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActivePhotoIndex((i) =>
          i === null
            ? null
            : (i - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus();
    };
  }, [activePhotoIndex, filteredPhotos.length]);

  useEffect(() => {
    if (!activeReel) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeVideoRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveReel(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus();
    };
  }, [activeReel]);

  const activePhotoEntry =
    activePhotoIndex !== null ? filteredPhotos[activePhotoIndex] ?? null : null;

  return (
    <div className="space-y-14">
      {/* Filter Controls */}
      <div
        role="group"
        aria-label="Filter gallery by category"
        className="flex flex-wrap gap-2 rounded-sm border border-peach-border bg-peach-soft p-4"
      >
        {FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.id)}
              className={`min-h-[44px] cursor-pointer rounded-sm border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-brand ${
                active
                  ? 'border-red-brand bg-red-brand text-ivory'
                  : 'border-peach-border bg-white-canvas text-ink hover:bg-peach-warm'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Video Reels Grid */}
      {filteredReels.length > 0 ? (
        <section aria-label="Instagram Video Reels" className="space-y-5">
          <div className="border-b border-peach-border pb-3">
            <h2 className="font-display text-3xl font-medium text-red-brand">
              9:16 Kitchen &amp; Garden Reels
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Click any reel to stream on demand (videos stay paused until
              selected).
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {filteredReels.map(({ galleryItem, asset }, idx) => (
              <button
                key={galleryItem.id}
                type="button"
                onClick={() => setActiveReel(asset)}
                aria-label={`Play reel: ${asset.title}`}
                className="peach-sheen-card group relative aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-sm border border-peach-border bg-red-deep text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-brand"
              >
                {asset.posterSrc ? (
                  <Image
                    src={asset.posterSrc}
                    alt={asset.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 280px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : null}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-red-deep/92 via-red-deep/20 to-transparent"
                />
                <span className="absolute top-3 left-3 rounded-sm border border-peach-glow/35 bg-red-deep/90 px-2 py-0.5 text-xs font-semibold tabular-nums text-peach-glow">
                  0{idx + 1} · {asset.durationSeconds}s
                </span>
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-peach-glow/70 bg-red-brand/90 text-ivory transition-transform group-hover:scale-110 group-hover:bg-peach-accent group-hover:text-ink">
                    <Play
                      className="ml-0.5 h-5 w-5 fill-current"
                      aria-hidden="true"
                    />
                  </span>
                </span>
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="font-display text-lg font-medium text-ivory sm:text-xl">
                    {asset.title}
                  </p>
                  {asset.creatorHandle ? (
                    <p className="text-xs text-peach-glow">{asset.creatorHandle}</p>
                  ) : null}
                </div>
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {/* Photography Grid */}
      {filteredPhotos.length > 0 ? (
        <section aria-label="Restaurant Photography" className="space-y-5">
          <div className="border-b border-peach-border pb-3">
            <h2 className="font-display text-3xl font-medium text-red-brand">
              Photography (<span className="tabular-nums">{filteredPhotos.length}</span>)
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Click any photograph to open the keyboard-navigable lightbox.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPhotos.map(({ galleryItem, asset }, idx) => (
              <button
                key={galleryItem.id}
                type="button"
                onClick={() => setActivePhotoIndex(idx)}
                aria-label={`Open photo: ${asset.title}`}
                className="group cursor-pointer overflow-hidden rounded-sm border border-peach-border bg-white-canvas text-left transition-colors hover:border-red-brand/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-brand"
              >
                <div className="relative aspect-[4/3] w-full bg-red-deep">
                  <Image
                    src={asset.src}
                    alt={asset.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-display text-xl font-medium text-ink group-hover:text-red-brand">
                    {asset.title}
                  </h3>
                  <p className="mt-1 text-xs text-ink-muted">{galleryItem.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {/* Verified YouTube Features */}
      <section
        aria-label="YouTube Food Vlogs and Shorts"
        className="rounded-sm border border-peach-border bg-peach-soft p-6 sm:p-8"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-peach-border pb-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-tamil text-xs font-medium text-red-brand">
              காணொளிப் பதிவுகள் · Creator Walkthroughs
            </p>
            <h2 className="mt-1 font-display text-3xl font-medium text-ink">
              Featured on YouTube
            </h2>
          </div>
          <Button
            href="https://www.instagram.com/thennancholai/"
            variant="outline"
            size="md"
          >
            Follow @thennancholai
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {YOUTUBE_FEATURES.map((yt) => (
            <a
              key={yt.id}
              href={yt.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start justify-between gap-4 rounded-sm border border-peach-border bg-white-canvas p-4 transition-colors hover:border-red-brand/60 hover:bg-peach-warm/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-brand"
            >
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-brand">
                  <Video className="h-3.5 w-3.5" aria-hidden="true" />
                  {yt.durationLabel} · {yt.publishedDate}
                </span>
                <h3 className="font-display text-xl font-medium text-ink">
                  {yt.title}
                </h3>
                <p className="text-xs text-ink-muted">{yt.channel}</p>
              </div>
              <ExternalLink
                className="mt-1 h-4 w-4 shrink-0 text-red-brand"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </section>

      {/* Photo Lightbox */}
      {activePhotoEntry ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="photo-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center overscroll-contain bg-red-deep/94 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActivePhotoIndex(null);
          }}
        >
          <div className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-sm border border-peach-glow/35 bg-red-deep text-ivory shadow-2xl">
            <div className="flex items-center justify-between border-b border-peach-glow/20 bg-red-brand px-4 py-3">
              <div>
                <h3
                  id="photo-lightbox-title"
                  className="font-display text-xl font-medium text-ivory"
                >
                  {activePhotoEntry.asset.title}
                </h3>
                <p className="text-xs text-peach-muted">
                  {activePhotoEntry.galleryItem.caption}
                </p>
              </div>
              <button
                ref={closePhotoRef}
                type="button"
                onClick={() => setActivePhotoIndex(null)}
                aria-label="Close photo lightbox"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm text-peach-glow hover:bg-peach-glow/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach-glow"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[4/3] max-h-[72svh] w-full bg-black">
              <Image
                src={activePhotoEntry.asset.src}
                alt={activePhotoEntry.asset.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <div className="flex items-center justify-between border-t border-peach-glow/20 px-4 py-3">
              <button
                type="button"
                onClick={() =>
                  setActivePhotoIndex((i) =>
                    i === null
                      ? 0
                      : (i - 1 + filteredPhotos.length) % filteredPhotos.length
                  )
                }
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-sm border border-peach-glow/40 px-4 text-xs font-semibold text-peach-glow hover:bg-red-brand"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Previous
              </button>
              <span className="text-xs tabular-nums text-peach-muted">
                {(activePhotoIndex ?? 0) + 1} / {filteredPhotos.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setActivePhotoIndex((i) =>
                    i === null ? 0 : (i + 1) % filteredPhotos.length
                  )
                }
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-sm border border-peach-glow/40 px-4 text-xs font-semibold text-peach-glow hover:bg-red-brand"
              >
                Next
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Video Reel Lightbox */}
      {activeReel ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-video-title"
          className="fixed inset-0 z-50 flex items-center justify-center overscroll-contain bg-red-deep/92 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveReel(null);
          }}
        >
          <div className="relative flex w-full max-w-sm flex-col overflow-hidden rounded-sm border border-peach-glow/40 bg-red-deep text-ivory shadow-2xl">
            <div className="flex items-center justify-between border-b border-peach-glow/20 bg-red-brand px-4 py-3">
              <div>
                <h3
                  id="gallery-video-title"
                  className="font-display text-lg font-medium text-ivory"
                >
                  {activeReel.title}
                </h3>
                {activeReel.creatorHandle ? (
                  <p className="text-xs text-peach-glow">{activeReel.creatorHandle}</p>
                ) : null}
              </div>
              <button
                ref={closeVideoRef}
                type="button"
                onClick={() => setActiveReel(null)}
                aria-label="Close video player"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm text-peach-glow hover:bg-peach-glow/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach-glow"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[9/16] w-full bg-black">
              <video
                key={activeReel.src}
                src={activeReel.src}
                poster={activeReel.posterSrc}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="h-full w-full object-contain"
              />
            </div>

            {activeReel.instagramUrl ? (
              <div className="flex items-center justify-between border-t border-peach-glow/20 px-4 py-2.5 text-xs text-peach-muted">
                <span>Instagram Reel</span>
                <a
                  href={activeReel.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1 text-peach-glow hover:underline"
                >
                  Open on Instagram
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
