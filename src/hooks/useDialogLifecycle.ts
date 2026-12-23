'use client';

import { useEffect, type RefObject } from 'react';

interface UseDialogLifecycleOptions {
  isOpen: boolean;
  onClose: () => void;
  initialFocusRef?: RefObject<HTMLElement | null>;
}

/**
 * Shared accessible modal/drawer lifecycle:
 * moves focus on open, locks body scroll, handles Escape key, and restores focus on close.
 */
export function useDialogLifecycle({
  isOpen,
  onClose,
  initialFocusRef,
}: UseDialogLifecycleOptions): void {
  useEffect(() => {
    if (!isOpen) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    initialFocusRef?.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [isOpen, onClose, initialFocusRef]);
}
