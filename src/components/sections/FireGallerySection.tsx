'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Images,
  Play,
  X,
} from 'lucide-react';
import { MEDIA_ASSETS } from '@/data/media';
import type { MediaAsset } from '@/types';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';

const VIDEO_REELS = MEDIA_ASSETS.filter((asset) => asset.kind === 'video');
const PHOTO_HIGHLIGHTS = MEDIA_ASSETS.filter((asset) =>
  ['lawn-golden-hour', 'group-tent-dining', 'night-entrance'].includes(asset.id)
);

export function FireGallerySection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const closeVideoRef = useRef<HTMLButtonElement>(null);
  const [activeReel, setActiveReel] = useState<MediaAsset | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0, moved: false });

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

  const scrollTrackBy = (delta: number) => {
    trackRef.current?.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el || e.pointerType === 'touch') return;
    setIsDragging(true);
    dragState.current = {
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !trackRef.current) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 6) dragState.current.moved = true;
    trackRef.current.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <section
      id="act-fire"
      aria-label="Reels and Photography"
      className="border-b border-peach-border bg-peach-soft py-16 md:py-24"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            tamilLabel="மாலைக் காட்சிகள்"
            eyebrow="Reels & Atmosphere · @thennancholai"
            title="Evenings, Kitchen Flame & Lawn Views"
            description="Drag or swipe through our 9:16 video reels (loaded only when played), or open the full photography gallery."
          />

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 sm:flex lg:hidden">
              <button
                type="button"
                onClick={() => scrollTrackBy(-320)}
                aria-label="Scroll reels left"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-red-brand/40 text-red-brand transition-colors hover:bg-red-brand hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-brand"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrackBy(320)}
                aria-label="Scroll reels right"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-red-brand/40 text-red-brand transition-colors hover:bg-red-brand hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-brand"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <Button href="/gallery" variant="outline" size="md">
              <Images className="h-4 w-4" aria-hidden="true" />
              Open Full Gallery
            </Button>
          </div>
        </div>

        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className={`mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 select-none lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0 ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab lg:cursor-default'
          }`}
        >
          {VIDEO_REELS.map((reel, idx) => (
            <article
              key={reel.id}
              className="group w-[72vw] shrink-0 snap-start sm:w-[44vw] lg:w-auto"
            >
              <button
                type="button"
                onClick={() => {
                  if (!dragState.current.moved) setActiveReel(reel);
                }}
                aria-label={`Play reel: ${reel.title} (${reel.durationSeconds}s)`}
                className="peach-sheen-card relative block aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-sm border border-peach-border bg-red-deep text-left shadow-sm transition-transform duration-300 ease-out hover:-translate-y-1 hover:border-red-brand/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-brand"
              >
                {reel.posterSrc ? (
                  <Image
                    src={reel.posterSrc}
                    alt={reel.alt}
                    fill
                    sizes="(max-width: 640px) 72vw, (max-width: 1024px) 44vw, 280px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : null}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-red-deep/92 via-red-deep/20 to-transparent"
                />

                <div className="absolute top-3 left-3 rounded-sm border border-peach-glow/35 bg-red-deep/90 px-2.5 py-0.5 font-sans text-xs font-semibold tabular-nums text-peach-glow">
                  0{idx + 1} · {reel.durationSeconds}s
                </div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-peach-glow/70 bg-red-brand/90 text-ivory transition-transform duration-200 group-hover:scale-110 group-hover:bg-peach-accent group-hover:text-ink">
                    <Play
                      className="ml-0.5 h-6 w-6 fill-current"
                      aria-hidden="true"
                    />
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-display text-xl font-medium text-ivory">
                    {reel.title}
                  </h3>
                  {reel.creatorHandle ? (
                    <p className="mt-0.5 font-sans text-xs text-peach-glow">
                      {reel.creatorHandle}
                    </p>
                  ) : null}
                </div>
              </button>
            </article>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PHOTO_HIGHLIGHTS.map((photo) => (
            <figure
              key={photo.id}
              className="group overflow-hidden rounded-sm border border-peach-border bg-white-canvas transition-colors hover:border-red-brand/45"
            >
              <div className="relative aspect-[3/2] w-full bg-red-deep">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="px-4 py-3 font-medium text-ink">
                {photo.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>

      {activeReel ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center overscroll-contain bg-red-deep/92 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveReel(null);
          }}
        >
          <div className="relative flex w-full max-w-sm flex-col overflow-hidden rounded-sm border border-peach-glow/40 bg-red-deep text-ivory shadow-2xl">
            <div className="flex items-center justify-between border-b border-peach-glow/20 bg-red-brand px-4 py-3">
              <div>
                <h3
                  id="video-lightbox-title"
                  className="font-display text-lg font-medium text-ivory"
                >
                  {activeReel.title}
                </h3>
                {activeReel.creatorHandle ? (
                  <p className="text-xs text-peach-glow">
                    {activeReel.creatorHandle}
                  </p>
                ) : null}
              </div>
              <button
                ref={closeVideoRef}
                type="button"
                onClick={() => setActiveReel(null)}
                aria-label="Close video player"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm text-peach-glow transition-colors hover:bg-peach-glow/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach-glow"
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
    </section>
  );
}
