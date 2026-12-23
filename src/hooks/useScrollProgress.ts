'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function useScrollProgress(ref: RefObject<HTMLElement | null>): number {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || reducedMotion) return;

    const updateProgress = () => {
      frameRef.current = null;
      const rect = element.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const totalTravel = viewportHeight + rect.height;
      const raw = (viewportHeight - rect.top) / totalTravel;
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    const onScroll = () => {
      if (frameRef.current === null) {
        frameRef.current = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, [ref, reducedMotion]);

  return reducedMotion ? 0.5 : progress;
}

