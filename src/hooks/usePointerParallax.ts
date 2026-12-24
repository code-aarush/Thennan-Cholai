'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Writes normalized pointer coordinates (`--px`, `--py` in [-1, 1]) directly to
 * `ref.current.style` inside `requestAnimationFrame`, avoiding React re-renders.
 */
export function usePointerParallax(
  ref: RefObject<HTMLElement | null>,
  enabled = true
): void {
  const reducedMotion = useReducedMotion();
  const frameRef = useRef<number | null>(null);
  const latestPosRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const cancelPendingFrame = () => {
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
      latestPosRef.current = null;
    };

    const resetVars = () => {
      cancelPendingFrame();
      element.style.setProperty('--px', '0');
      element.style.setProperty('--py', '0');
    };

    if (!enabled || reducedMotion) {
      resetVars();
      return;
    }

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) {
      resetVars();
      return;
    }

    resetVars();

    const handlePointerMove = (event: PointerEvent) => {
      latestPosRef.current = { x: event.clientX, y: event.clientY };
      if (frameRef.current !== null) return;
      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = null;
        const pos = latestPosRef.current;
        if (!pos) return;
        const rect = element.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        const nx = Math.max(
          -1,
          Math.min(1, ((pos.x - rect.left) / rect.width) * 2 - 1)
        );
        const ny = Math.max(
          -1,
          Math.min(1, ((pos.y - rect.top) / rect.height) * 2 - 1)
        );
        element.style.setProperty('--px', nx.toFixed(4));
        element.style.setProperty('--py', ny.toFixed(4));
      });
    };

    element.addEventListener('pointermove', handlePointerMove, { passive: true });
    element.addEventListener('pointerleave', resetVars);
    element.addEventListener('pointercancel', resetVars);

    return () => {
      element.removeEventListener('pointermove', handlePointerMove);
      element.removeEventListener('pointerleave', resetVars);
      element.removeEventListener('pointercancel', resetVars);
      resetVars();
    };
  }, [ref, enabled, reducedMotion]);
}
