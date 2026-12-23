'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface RevealProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}

export function Reveal({ children, delayMs = 0, className = '' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || reducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const isShown = reducedMotion || visible;

  return (
    <div
      ref={ref}
      style={
        reducedMotion
          ? undefined
          : { transitionDelay: `${delayMs}ms` }
      }
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isShown ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
      } ${className}`.trim()}
    >
      {children}
    </div>
  );
}

