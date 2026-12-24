'use client';

import { useCallback, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import {
  buildReservationMessage,
  buildWhatsAppUrl,
  formatSeatingZone,
} from '@/lib/inquiries';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import { useDialogLifecycle } from '@/hooks/useDialogLifecycle';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Button } from '@/components/ui/Button';
import type { SeatingZone } from '@/types';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultZone: SeatingZone;
}

interface FormErrors {
  name?: string;
  phone?: string;
  date?: string;
}

const TIME_SLOTS = [
  '12:30 PM (Lunch)',
  '1:30 PM (Lunch)',
  '7:00 PM (Evening)',
  '8:00 PM (Dinner)',
  '9:00 PM (Dinner)',
] as const;

export function ReservationModal({
  isOpen,
  onClose,
  defaultZone,
}: ReservationModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState<string>(TIME_SLOTS[2]);
  const [guests, setGuests] = useState('4');
  const [zoneOverride, setZoneOverride] = useState<SeatingZone | null>(null);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);

  const zone = zoneOverride ?? defaultZone;

  const handleResetAndClose = useCallback(() => {
    setSubmittedMsg(null);
    setErrors({});
    setZoneOverride(null);
    onClose();
  }, [onClose]);

  useDialogLifecycle({
    isOpen,
    onClose: handleResetAndClose,
    initialFocusRef: closeRef,
  });

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter a guest name (at least 2 characters).';
    }
    if (phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Please enter a valid 10-digit contact number.';
    }
    if (!date) {
      next.date = 'Please select a preferred date.';
    }
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }
    setErrors({});
    setSubmittedMsg(
      buildReservationMessage({ name, phone, date, time, guests, zone, notes })
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/88 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
    >
      <div className="relative max-h-[92svh] w-full max-w-xl overflow-y-auto overscroll-contain border border-gold/35 bg-cream text-charcoal shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-hairline-dark bg-obsidian px-6 py-5 text-ivory">
          <div className="flex items-center gap-3.5">
            <BrandLogo size={40} theme="dark" />
            <div>
              <p className="font-tamil text-xs text-peach-glow">
                {RESTAURANT_PROFILE.tamilName} · Frontend Preview
              </p>
              <h2
                id="reservation-modal-title"
                className="mt-1 font-display text-2xl font-medium text-ivory sm:text-3xl"
              >
                Reserve Your Table
              </h2>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close reservation dialog"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {submittedMsg ? (
            <div className="space-y-5 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-veg" aria-hidden="true" />
              <div className="space-y-2">
                <h3 className="font-display text-3xl font-medium text-charcoal">
                  Ready for {name}
                </h3>
                <p className="text-sm text-muted">
                  {guests} guest{guests === '1' ? '' : 's'} on{' '}
                  <strong className="text-charcoal">{date}</strong> at{' '}
                  <strong className="text-charcoal">{time}</strong> (
                  {formatSeatingZone(zone)}).
                </p>
              </div>
              <p className="border border-sand-border bg-sand p-4 text-left text-xs leading-relaxed text-muted">
                Frontend demo preview: no live reservation has been saved. Use
                WhatsApp below to send directly to {RESTAURANT_PROFILE.phone}.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href={buildWhatsAppUrl(submittedMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-burgundy px-6 font-sans text-sm font-medium text-ivory hover:bg-burgundy-hover"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send on WhatsApp</span>
                </a>
                <Button variant="outline" onClick={handleResetAndClose}>
                  Close
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <p className="text-xs leading-relaxed text-muted">
                Frontend preview only. Submitting prepares a pre-filled WhatsApp
                request for our Chinnavedampatti desk.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="res-name"
                    className="mb-1 block font-sans text-xs font-medium uppercase tracking-[0.14em] text-burgundy"
                  >
                    Guest Name *
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="min-h-[44px] w-full border-b border-charcoal/35 bg-transparent py-2 text-sm text-charcoal focus:border-burgundy focus:outline-none"
                  />
                  {errors.name ? (
                    <p className="mt-1 text-xs text-burgundy">{errors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="res-phone"
                    className="mb-1 block font-sans text-xs font-medium uppercase tracking-[0.14em] text-burgundy"
                  >
                    Phone *
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="min-h-[44px] w-full border-b border-charcoal/35 bg-transparent py-2 text-sm text-charcoal focus:border-burgundy focus:outline-none"
                  />
                  {errors.phone ? (
                    <p className="mt-1 text-xs text-burgundy">{errors.phone}</p>
                  ) : null}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="res-date"
                    className="mb-1 block font-sans text-xs font-medium uppercase tracking-[0.14em] text-burgundy"
                  >
                    Date *
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="min-h-[44px] w-full border-b border-charcoal/35 bg-transparent py-2 text-sm text-charcoal focus:border-burgundy focus:outline-none"
                  />
                  {errors.date ? (
                    <p className="mt-1 text-xs text-burgundy">{errors.date}</p>
                  ) : null}
                </div>
                <div>
                  <label
                    htmlFor="res-time"
                    className="mb-1 block font-sans text-xs font-medium uppercase tracking-[0.14em] text-burgundy"
                  >
                    Time
                  </label>
                  <select
                    id="res-time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="min-h-[44px] w-full border-b border-charcoal/35 bg-transparent py-2 text-sm text-charcoal focus:border-burgundy focus:outline-none"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="res-guests"
                    className="mb-1 block font-sans text-xs font-medium uppercase tracking-[0.14em] text-burgundy"
                  >
                    Guests
                  </label>
                  <select
                    id="res-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="min-h-[44px] w-full border-b border-charcoal/35 bg-transparent py-2 text-sm text-charcoal focus:border-burgundy focus:outline-none"
                  >
                    {['1', '2', '3', '4', '5', '6', '8', '10+'].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === '1' ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <span className="mb-2 block font-sans text-xs font-medium uppercase tracking-[0.14em] text-burgundy">
                  Seating Zone
                </span>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: 'garden-lawn', label: 'Garden Lawn' },
                      { id: 'private-tent', label: 'Private Tent' },
                      { id: 'group-tent', label: 'Group Tent' },
                      { id: 'no-preference', label: 'No Preference' },
                    ] as const
                  ).map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={zone === option.id}
                      onClick={() => setZoneOverride(option.id)}
                      className={`min-h-[44px] rounded-full border px-4 font-sans text-xs font-medium transition-colors ${
                        zone === option.id
                          ? 'border-burgundy bg-burgundy text-ivory'
                          : 'border-charcoal/25 text-charcoal hover:border-burgundy hover:text-burgundy'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="res-notes"
                  className="mb-1 block font-sans text-xs font-medium uppercase tracking-[0.14em] text-burgundy"
                >
                  Notes (Optional)
                </label>
                <textarea
                  id="res-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Celebration, high-chair, or seating note..."
                  className="w-full border-b border-charcoal/35 bg-transparent py-2 text-sm text-charcoal focus:border-burgundy focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap justify-end gap-3 pt-2">
                <Button variant="outline" onClick={handleResetAndClose}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  Prepare Request
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
