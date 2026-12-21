'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Play,
  X,
} from 'lucide-react';
import { MEDIA_ASSETS } from '@/data/media';
import type { MediaAsset } from '@/types';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

const VIDEO_REELS = MEDIA_ASSETS.filter((asset) => asset.kind === 'video');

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
      aria-label="The Fire — Restaurant Reels & Atmosphere"
      className="bg-sand py-16 md:py-24"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Act 04 · The Fire & Motion"
            title="Captured Evenings & Kitchen Craft"
            description="Drag or swipe through official 9:16 restaurant reels. Videos load only when you choose to play."
          />

          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollTrackBy(-320)}
              aria-label="Scroll reels left"
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-forest/30 text-forest transition-colors hover:bg-forest hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrackBy(320)}
              aria-label="Scroll reels right"
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-forest/30 text-forest transition-colors hover:bg-forest hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Draggable (desktop) & Swipeable (mobile) 9:16 Reel Track */}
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
                className="relative block aspect-[9/16] w-full overflow-hidden rounded-lg border border-sand-border bg-forest-deep text-left transition-transform duration-300 ease-out hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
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
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/15 to-transparent"
                />

                <div className="absolute top-3 left-3 rounded-sm bg-forest-deep/75 px-2 py-0.5 font-sans text-[11px] font-semibold tracking-wider text-gold backdrop-blur-xs">
                  0{idx + 1} · {reel.durationSeconds}s
                </div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-gold/60 bg-forest-deep/80 text-ivory transition-transform duration-200 group-hover:scale-110 group-hover:bg-gold group-hover:text-forest-deep">
                    <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-display text-xl font-medium text-ivory">
                    {reel.title}
                  </h3>
                  {reel.creatorHandle ? (
                    <p className="mt-0.5 font-sans text-xs text-gold">
                      {reel.creatorHandle}
                    </p>
                  ) : null}
                </div>
              </button>
            </article>
          ))}
        </div>
      </Container>

      {/* Focused 9:16 Video Lightbox Modal */}
      {activeReel ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/92 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveReel(null);
          }}
        >
          <div className="relative flex w-full max-w-sm flex-col overflow-hidden rounded-lg border border-gold/35 bg-forest-deep text-ivory shadow-2xl">
            <div className="flex items-center justify-between border-b border-gold/20 px-4 py-3">
              <div>
                <h3
                  id="video-lightbox-title"
                  className="font-display text-lg font-medium text-ivory"
                >
                  {activeReel.title}
                </h3>
                {activeReel.creatorHandle ? (
                  <p className="text-xs text-gold">{activeReel.creatorHandle}</p>
                ) : null}
              </div>
              <button
                ref={closeVideoRef}
                type="button"
                onClick={() => setActiveReel(null)}
                aria-label="Close video player"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-ivory transition-colors hover:bg-ivory/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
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
              <div className="flex items-center justify-between border-t border-gold/20 px-4 py-2.5 text-xs text-ivory-muted">
                <span>Official Instagram Reel</span>
                <a
                  href={activeReel.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-gold hover:underline"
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

