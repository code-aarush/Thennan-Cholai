'use client';

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react';
import { ReservationModal } from '@/components/reservation/ReservationModal';
import type { SeatingZone } from '@/types';

export type { SeatingZone };

interface ReservationContextValue {
  openReservation: (preferredZone?: SeatingZone) => void;
  closeReservation: () => void;
}

const ReservationContext = createContext<ReservationContextValue | null>(null);

export function ReservationProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultZone, setDefaultZone] = useState<SeatingZone>('garden-lawn');

  const openReservation = useCallback(
    (preferredZone: SeatingZone = 'garden-lawn') => {
      setDefaultZone(preferredZone);
      setIsOpen(true);
    },
    []
  );

  const closeReservation = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <ReservationContext.Provider value={{ openReservation, closeReservation }}>
      {children}
      <ReservationModal
        isOpen={isOpen}
        onClose={closeReservation}
        defaultZone={defaultZone}
      />
    </ReservationContext.Provider>
  );
}

export function useReservation(): ReservationContextValue {
  const ctx = useContext(ReservationContext);
  if (!ctx) {
    throw new Error('useReservation must be used within ReservationProvider');
  }
  return ctx;
}
