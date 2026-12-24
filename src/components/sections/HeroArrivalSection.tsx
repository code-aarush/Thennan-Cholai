'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronDown, Pause, Play } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COCONUT_CANOPY_PATH } from '@/data/brandVectors';
import { HERO_MEDIA } from '@/data/media';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/** Giant outer rectangle surrounding the 0..1000 viewBox for seamless evenodd cream curtain. */
const OUTER_CURTAIN_RECT = 'M -12000 -12000 H 13000 V 13000 H -12000 Z';

export function HeroArrivalSection() {
  const scrollWrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const curtainSvgRef = useRef<SVGSVGElement>(null);
  const canopyGroupRef = useRef<SVGGElement>(null);
  const scrollPromptRef = useRef<HTMLAnchorElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const titleWrapRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    if (reducedMotion || isPaused) {
      videoEl.pause();
    } else {
      const promise = videoEl.play();
      if (promise) {
        promise.catch(() => {
          // Autoplay may be blocked by browser policy; poster remains visible.
        });
      }
    }
  }, [reducedMotion, isPaused]);

  useEffect(() => {
    const scrollWrap = scrollWrapRef.current;
    const curtainSvg = curtainSvgRef.current;
    const canopyGroup = canopyGroupRef.current;
    const mediaWrap = mediaWrapRef.current;
    const scrollPrompt = scrollPromptRef.current;
    const subtitle = subtitleRef.current;
    const titleWrap = titleWrapRef.current;

    if (!scrollWrap || !curtainSvg || !canopyGroup || !mediaWrap || reducedMotion) {
      return;
    }

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 1024px)', () => {
        const computeTargetScale = () => {
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          const svgRect = curtainSvg.getBoundingClientRect();
          const svgSize = Math.max(svgRect.width, 320);
          // Conservative minimum radius of the unified twin-palm crown core around (500, 340)
          const rPixelCore = svgSize * 0.145;
          const dMax = Math.hypot(vw * 0.5, vh * 0.66);
          return Math.max((dMax / rPixelCore) * 1.15, 7);
        };

        gsap.set(canopyGroup, {
          svgOrigin: '500 340',
          scale: 1,
        });

        // Native CSS position: sticky wrapper avoids pin-spacer flex/stacking overlap in React 19
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: scrollWrap,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        });

        if (scrollPrompt) {
          tl.to(scrollPrompt, { opacity: 0, y: 12, duration: 0.14 }, 0);
        }
        if (subtitle) {
          tl.to(subtitle, { opacity: 0, y: 8, duration: 0.18 }, 0);
        }

        tl.to(
          canopyGroup,
          {
            scale: () => computeTargetScale(),
            ease: 'power2.inOut',
            duration: 0.82,
          },
          0.04
        );

        tl.to(
          mediaWrap,
          {
            scale: 1.06,
            ease: 'none',
            duration: 0.9,
          },
          0
        );

        tl.to(
          curtainSvg,
          {
            opacity: 0,
            ease: 'power1.out',
            duration: 0.2,
          },
          0.76
        );

        if (titleWrap) {
          tl.to(
            titleWrap,
            {
              opacity: 0.22,
              y: -26,
              ease: 'power1.out',
              duration: 0.35,
            },
            0.65
          );
        }
      });
    }, scrollWrap);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <div
      ref={scrollWrapRef}
      id="hero-portal"
      className={`relative w-full bg-cream ${
        reducedMotion ? '' : 'lg:h-[220svh]'
      }`.trim()}
    >
      <section
        aria-label="Welcome to Thennan Cholai"
        className="relative flex min-h-[100svh] w-full items-center justify-center overflow-clip bg-cream lg:sticky lg:top-0 lg:h-[100svh]"
      >
        {/* Layer 0: Stationary full-bleed video + immediate SSR poster fallback */}
        <div
          ref={mediaWrapRef}
          className="pointer-events-none absolute inset-0 h-full w-full will-change-transform"
        >
          <Image
            src={HERO_MEDIA.posterSrc}
            alt={HERO_MEDIA.posterAlt}
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            className="object-cover object-center"
          />
          {!videoFailed ? (
            <video
              ref={videoRef}
              src={HERO_MEDIA.videoSrc}
              poster={HERO_MEDIA.posterSrc}
              autoPlay={!reducedMotion}
              muted
              loop
              playsInline
              preload="metadata"
              onError={() => setVideoFailed(true)}
              className="absolute inset-0 h-full w-full object-cover object-center"
              width={1080}
              height={720}
              aria-hidden="true"
            />
          ) : null}
        </div>

        {/* Layer 1: Soft central radial scrim protecting ivory typography inside crown */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 41%, rgba(18,7,5,0.62) 0%, rgba(18,7,5,0.34) 36%, rgba(18,7,5,0.08) 70%, transparent 100%)',
          }}
        />

        {/* Layer 2: GPU-scaled #FDF5EC vector canopy curtain (Option C) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-clip"
        >
          <svg
            ref={curtainSvgRef}
            viewBox="0 0 1000 1000"
            preserveAspectRatio="xMidYMid meet"
            style={{ overflow: 'visible' }}
            className="h-[min(70svh,86vw,680px)] w-[min(70svh,86vw,680px)] -translate-y-4 will-change-[transform,opacity]"
          >
            <g ref={canopyGroupRef}>
              <path
                fill="#fdf5ec"
                fillRule="evenodd"
                d={`${OUTER_CURTAIN_RECT} ${COCONUT_CANOPY_PATH}`}
              />
            </g>
          </svg>
        </div>

        {/* Layer 3: Compact stacked title lockup framed cleanly inside the canopy crown */}
        <div
          ref={titleWrapRef}
          className="relative z-20 mx-auto -mt-[22svh] flex max-w-[210px] flex-col items-center px-2 text-center sm:-mt-[19svh] sm:max-w-[300px] lg:-mt-[21svh] lg:max-w-[360px]"
        >
          <p className="font-display text-sm font-medium italic tracking-[0.06em] text-peach-glow sm:text-base lg:text-lg">
            Welcome to
          </p>
          <h1 className="mt-1 font-display text-[clamp(2rem,4.2vw,3.75rem)] font-medium leading-[0.94] tracking-[-0.02em] text-ivory drop-shadow-[0_2px_16px_rgba(18,7,5,0.65)]">
            <span className="block">Thennan</span>
            <span className="block">Cholai</span>
          </h1>
        </div>

        {/* High-contrast Tamil subtitle resting calmly on cream below the canopy silhouette */}
        <div className="pointer-events-none absolute inset-x-0 bottom-24 z-20 flex justify-center px-6 text-center sm:bottom-24">
          <p
            ref={subtitleRef}
            className="font-tamil text-sm font-medium text-burgundy sm:text-base"
          >
            {RESTAURANT_PROFILE.tamilName}
            <span
              className="mx-2 font-display italic text-muted"
              aria-hidden="true"
            >
              ·
            </span>
            <span className="font-display italic tracking-[0.04em] text-charcoal">
              {RESTAURANT_PROFILE.tagline}
            </span>
          </p>
        </div>

        {/* Bottom scroll prompt */}
        <a
          ref={scrollPromptRef}
          href="#culinary-collage"
          className="group absolute bottom-6 left-1/2 z-20 inline-flex min-h-[44px] -translate-x-1/2 flex-col items-center justify-center gap-1 whitespace-nowrap px-4 text-center text-charcoal transition-colors hover:text-burgundy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <span className="font-sans text-[11px] font-medium uppercase tracking-[0.3em]">
            Scroll to Explore
          </span>
          <ChevronDown
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </a>

        {/* Pause/Play background video control (R-39) */}
        {!videoFailed ? (
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-label={
              isPaused ? 'Play hero background video' : 'Pause hero background video'
            }
            aria-pressed={isPaused}
            className="absolute bottom-6 right-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/30 bg-cream/90 text-charcoal transition-colors hover:border-burgundy hover:text-burgundy sm:right-8 lg:right-12"
          >
            {isPaused ? (
              <Play className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
            ) : (
              <Pause className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
            )}
          </button>
        ) : null}
      </section>
    </div>
  );
}
