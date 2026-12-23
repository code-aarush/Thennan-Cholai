'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, Clock, Info, Users, X } from 'lucide-react';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import { Button } from '@/components/ui/Button';
import { BrandLogo } from '@/components/ui/BrandLogo';
import type { SeatingZone } from '@/components/reservation/ReservationContext';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultZone: SeatingZone;
}

interface FormErrors {
  name?: string;
  phone?: string;
  date?: string;
  time?: string;
}

const TIME_SLOTS = [
  '12:30 PM — Lunch',
  '1:30 PM — Lunch',
  '7:00 PM — Evening',
  '8:00 PM — Evening',
  '9:00 PM — Dinner',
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
  const [submitted, setSubmitted] = useState(false);

  const zone = zoneOverride ?? defaultZone;

  useEffect(() => {
    if (!isOpen) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
      previousFocus?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter the guest name (at least 2 characters).';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      next.phone = 'Please enter a valid 10-digit contact number.';
    }
    if (!date) {
      next.date = 'Please select a preferred date.';
    }
    if (!time) {
      next.time = 'Please choose a preferred dining time.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setErrors({});
    setZoneOverride(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-forest-deep/85 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
    >
      <div className="relative max-h-[92svh] w-full max-w-xl overflow-y-auto rounded-lg border border-gold/30 bg-cream text-charcoal shadow-2xl">
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4 border-b border-gold/25 bg-obsidian px-6 py-5 text-ivory">
          <div className="flex items-center gap-3.5">
            <BrandLogo size={44} />
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-sm border border-gold/40 bg-gold/15 px-2 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                  DEMO PREVIEW
                </span>
                <span className="font-tamil text-xs text-peach-glow">
                  {RESTAURANT_PROFILE.tamilName}
                </span>
              </div>
              <h2
                id="reservation-modal-title"
                className="mt-1.5 font-display text-2xl font-medium text-ivory sm:text-3xl"
              >
                Reserve Your Table
              </h2>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close reservation modal"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm text-ivory transition-colors hover:bg-ivory/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="space-y-5 text-center">
              <CheckCircle2
                className="mx-auto h-12 w-12 text-veg"
                aria-hidden="true"
              />
              <div className="space-y-2">
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-burgundy">
                  Simulated Request Preview
                </p>
                <h3 className="font-display text-3xl font-medium text-forest">
                  Thank you, {name}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  Requested {guests} guest{guests === '1' ? '' : 's'} for{' '}
                  <strong className="text-charcoal">{date}</strong> at{' '}
                  <strong className="text-charcoal">{time}</strong> (
                  {zone === 'private-tent'
                    ? 'Private Tent Pavilion'
                    : zone === 'garden-lawn'
                      ? 'Outdoor Garden Lawn'
                      : 'No Seating Preference'}
                  ).
                </p>
              </div>

              <div className="rounded-md border border-sand-border bg-sand p-4 text-left text-xs leading-relaxed text-muted">
                <strong className="text-forest">Demonstration Notice:</strong>{' '}
                This is a frontend demonstration preview. No live reservation has
                been transmitted or confirmed. In production, this form connects
                to the restaurant&apos;s verified WhatsApp / booking desk.
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-center">
                <Button
                  type="button"
                  variant="primary"
                  onClick={() => setSubmitted(false)}
                >
                  Edit Request
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleResetAndClose}
                >
                  Close Preview
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="flex items-start gap-2.5 rounded-md border border-sand-border bg-sand/70 p-3 text-xs text-muted">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-burgundy"
                  aria-hidden="true"
                />
                <span>
                  <strong>Sales Demonstration:</strong> Interactive preview only —
                  submitted details are not sent to a live booking system.
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="res-name"
                    className="mb-1 block font-sans text-xs font-semibold uppercase tracking-[0.14em] text-forest"
                  >
                    Guest Name *
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Karthik"
                    aria-invalid={Boolean(errors.name)}
                    className="min-h-[44px] w-full rounded-sm border border-sand-border bg-white px-3.5 py-2 text-sm text-charcoal focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest"
                  />
                  {errors.name ? (
                    <p className="mt-1 text-xs text-burgundy">{errors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="res-phone"
                    className="mb-1 block font-sans text-xs font-semibold uppercase tracking-[0.14em] text-forest"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    aria-invalid={Boolean(errors.phone)}
                    className="min-h-[44px] w-full rounded-sm border border-sand-border bg-white px-3.5 py-2 text-sm text-charcoal focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest"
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
                    className="mb-1 flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-forest"
                  >
                    <Calendar className="h-3.5 w-3.5 text-burgundy" aria-hidden="true" />
                    Date *
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    aria-invalid={Boolean(errors.date)}
                    className="min-h-[44px] w-full rounded-sm border border-sand-border bg-white px-3 py-2 text-sm text-charcoal focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest"
                  />
                  {errors.date ? (
                    <p className="mt-1 text-xs text-burgundy">{errors.date}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="res-time"
                    className="mb-1 flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-forest"
                  >
                    <Clock className="h-3.5 w-3.5 text-burgundy" aria-hidden="true" />
                    Time *
                  </label>
                  <select
                    id="res-time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="min-h-[44px] w-full rounded-sm border border-sand-border bg-white px-3 py-2 text-sm text-charcoal focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest"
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
                    className="mb-1 flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-forest"
                  >
                    <Users className="h-3.5 w-3.5 text-burgundy" aria-hidden="true" />
                    Guests
                  </label>
                  <select
                    id="res-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="min-h-[44px] w-full rounded-sm border border-sand-border bg-white px-3 py-2 text-sm text-charcoal focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest"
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
                <span className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                  Seating Atmosphere
                </span>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {(
                    [
                      { id: 'garden-lawn', label: 'Garden Lawn' },
                      { id: 'private-tent', label: 'Private Tent' },
                      { id: 'no-preference', label: 'No Preference' },
                    ] as const
                  ).map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setZoneOverride(option.id)}
                      className={`min-h-[44px] rounded-sm border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                        zone === option.id
                          ? 'border-forest bg-forest text-ivory'
                          : 'border-sand-border bg-sand/50 text-forest hover:bg-sand'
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
                  className="mb-1 block font-sans text-xs font-semibold uppercase tracking-[0.14em] text-forest"
                >
                  Optional Notes
                </label>
                <textarea
                  id="res-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Family celebration, high-chair request, or dietary note..."
                  className="w-full rounded-sm border border-sand-border bg-white px-3.5 py-2 text-sm text-charcoal focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest"
                />
              </div>

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleResetAndClose}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="accent">
                  Preview Booking Request
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
