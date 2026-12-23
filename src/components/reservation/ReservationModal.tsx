'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  MessageCircle,
  Phone,
  Users,
  X,
} from 'lucide-react';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import {
  buildReservationMessage,
  buildWhatsAppUrl,
  dispatchToOptionalEndpoint,
  formatSeatingZone,
} from '@/lib/inquiries';
import type { EndpointDispatchStatus, SeatingZone } from '@/types';
import { Button } from '@/components/ui/Button';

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
  '12:30 PM (Lunch)',
  '1:30 PM (Lunch)',
  '7:00 PM (Evening Happy Hours)',
  '8:00 PM (Dinner)',
  '9:00 PM (Dinner)',
] as const;

const ZONE_OPTIONS: readonly { id: SeatingZone; label: string }[] = [
  { id: 'garden-lawn', label: 'Garden Lawn' },
  { id: 'private-tent', label: 'Private Tent' },
  { id: 'group-tent', label: 'Group Tent (8+)' },
  { id: 'no-preference', label: 'Any Seating' },
];

export function ReservationModal({
  isOpen,
  onClose,
  defaultZone,
}: ReservationModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState<string>(TIME_SLOTS[2]);
  const [guests, setGuests] = useState('4');
  const [zoneOverride, setZoneOverride] = useState<SeatingZone | null>(null);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [dispatchStatus, setDispatchStatus] =
    useState<EndpointDispatchStatus | null>(null);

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
      next.name = 'Enter your name (at least 2 characters).';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      next.phone = 'Enter a valid 10-digit mobile number.';
    }
    if (!date) {
      next.date = 'Choose a preferred dining date.';
    }
    if (!time) {
      next.time = 'Choose a dining time slot.';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      if (validationErrors.name) nameRef.current?.focus();
      else if (validationErrors.phone) phoneRef.current?.focus();
      else if (validationErrors.date) dateRef.current?.focus();
      return;
    }

    setErrors({});
    setIsSending(true);
    const payload = { name, phone, date, time, guests, zone, notes };
    const status = await dispatchToOptionalEndpoint('reservation', payload);
    setDispatchStatus(status);
    setIsSending(false);
    setSubmitted(true);
  };

  const handleCopy = async () => {
    const message = buildReservationMessage({
      name,
      phone,
      date,
      time,
      guests,
      zone,
      notes,
    });
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setErrors({});
    setZoneOverride(null);
    setCopied(false);
    setDispatchStatus(null);
    onClose();
  };

  const formattedMessage = buildReservationMessage({
    name,
    phone,
    date,
    time,
    guests,
    zone,
    notes,
  });
  const whatsappUrl = buildWhatsAppUrl(formattedMessage);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center overscroll-contain bg-red-deep/90 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
    >
      <div className="relative max-h-[92svh] w-full max-w-xl overflow-y-auto overscroll-contain rounded-sm border border-peach-glow/40 bg-white-canvas text-ink shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-peach-accent/40 bg-gradient-to-r from-red-brand to-red-deep px-6 py-5 text-ivory">
          <div>
            <p className="font-tamil text-xs text-peach-glow">
              {RESTAURANT_PROFILE.tamilName} · {RESTAURANT_PROFILE.operatingHours}
            </p>
            <h2
              id="reservation-modal-title"
              className="mt-1 font-display text-2xl font-medium text-ivory sm:text-3xl"
            >
              Reserve a Table or Tent
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close reservation modal"
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-sm text-peach-glow transition-colors hover:bg-peach-glow/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach-glow"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-1 h-7 w-7 shrink-0 text-veg"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-sans text-xs font-semibold text-red-brand">
                    Booking Request Ready
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-medium text-ink sm:text-3xl">
                    Ready to send for {name}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">
                    <span className="tabular-nums">{guests}</span>{' '}
                    {guests === '1' ? 'guest' : 'guests'} on{' '}
                    <strong className="tabular-nums text-ink">{date}</strong> at{' '}
                    <strong className="text-ink">{time}</strong> (
                    {formatSeatingZone(zone)}).
                  </p>
                </div>
              </div>

              {dispatchStatus?.attempted ? (
                <p className="rounded-sm border border-peach-border bg-peach-soft px-4 py-3 text-xs text-red-brand">
                  {dispatchStatus.message}
                </p>
              ) : (
                <p className="rounded-sm border border-peach-border bg-peach-soft px-4 py-3 text-xs leading-relaxed text-ink-muted">
                  Send your prepared request directly to Thennan Cholai on
                  WhatsApp or call{' '}
                  <strong className="text-red-brand">
                    {RESTAURANT_PROFILE.phone}
                  </strong>{' '}
                  to confirm tent availability.
                </p>
              )}

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href={whatsappUrl} variant="primary" size="lg" className="flex-1">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Send via WhatsApp
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={handleCopy}
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-veg" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      Copy Details
                    </>
                  )}
                </Button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-peach-border pt-4 text-sm">
                <a
                  href={RESTAURANT_PROFILE.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 font-medium text-red-brand hover:text-red-hover"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {RESTAURANT_PROFILE.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center text-sm font-medium text-red-brand underline underline-offset-4 hover:text-red-hover"
                >
                  Edit booking details
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="modal-res-name"
                    className="mb-1 block font-sans text-xs font-semibold text-ink"
                  >
                    Guest Name *
                  </label>
                  <input
                    ref={nameRef}
                    id="modal-res-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className="min-h-[44px] w-full rounded-sm border border-peach-border bg-peach-soft/50 px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted/70 focus:border-red-brand focus:bg-white-canvas focus:outline-none focus:ring-1 focus:ring-red-brand"
                  />
                  {errors.name ? (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-brand">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="modal-res-phone"
                    className="mb-1 block font-sans text-xs font-semibold text-ink"
                  >
                    Phone Number *
                  </label>
                  <input
                    ref={phoneRef}
                    id="modal-res-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    aria-invalid={Boolean(errors.phone)}
                    className="min-h-[44px] w-full rounded-sm border border-peach-border bg-peach-soft/50 px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted/70 focus:border-red-brand focus:bg-white-canvas focus:outline-none focus:ring-1 focus:ring-red-brand"
                  />
                  {errors.phone ? (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-brand">
                      {errors.phone}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="modal-res-date"
                    className="mb-1 flex items-center gap-1.5 font-sans text-xs font-semibold text-ink"
                  >
                    <Calendar
                      className="h-3.5 w-3.5 text-red-brand"
                      aria-hidden="true"
                    />
                    Date *
                  </label>
                  <input
                    ref={dateRef}
                    id="modal-res-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    aria-invalid={Boolean(errors.date)}
                    className="min-h-[44px] w-full rounded-sm border border-peach-border bg-peach-soft/50 px-3 py-2 text-sm text-ink focus:border-red-brand focus:bg-white-canvas focus:outline-none focus:ring-1 focus:ring-red-brand"
                  />
                  {errors.date ? (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-brand">
                      {errors.date}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="modal-res-time"
                    className="mb-1 flex items-center gap-1.5 font-sans text-xs font-semibold text-ink"
                  >
                    <Clock
                      className="h-3.5 w-3.5 text-red-brand"
                      aria-hidden="true"
                    />
                    Time *
                  </label>
                  <select
                    id="modal-res-time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="min-h-[44px] w-full rounded-sm border border-peach-border bg-peach-soft/50 px-3 py-2 text-sm text-ink focus:border-red-brand focus:bg-white-canvas focus:outline-none focus:ring-1 focus:ring-red-brand"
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
                    htmlFor="modal-res-guests"
                    className="mb-1 flex items-center gap-1.5 font-sans text-xs font-semibold text-ink"
                  >
                    <Users
                      className="h-3.5 w-3.5 text-red-brand"
                      aria-hidden="true"
                    />
                    Guests
                  </label>
                  <select
                    id="modal-res-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="min-h-[44px] w-full rounded-sm border border-peach-border bg-peach-soft/50 px-3 py-2 text-sm text-ink focus:border-red-brand focus:bg-white-canvas focus:outline-none focus:ring-1 focus:ring-red-brand"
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
                <span className="mb-1.5 block font-sans text-xs font-semibold text-ink">
                  Seating Atmosphere
                </span>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {ZONE_OPTIONS.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setZoneOverride(option.id)}
                      className={`min-h-[44px] cursor-pointer rounded-sm border px-2.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-brand ${
                        zone === option.id
                          ? 'border-red-brand bg-red-brand text-ivory'
                          : 'border-peach-border bg-peach-soft text-ink hover:bg-peach-warm'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="modal-res-notes"
                  className="mb-1 block font-sans text-xs font-semibold text-ink"
                >
                  Optional Notes
                </label>
                <textarea
                  id="modal-res-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Family celebration, high-chair request, or dietary note"
                  className="w-full rounded-sm border border-peach-border bg-peach-soft/50 px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted/70 focus:border-red-brand focus:bg-white-canvas focus:outline-none focus:ring-1 focus:ring-red-brand"
                />
              </div>

              <div className="flex flex-col items-start justify-between gap-3 pt-2 sm:flex-row sm:items-center">
                <Link
                  href="/inquiries"
                  onClick={handleResetAndClose}
                  className="text-xs font-medium text-red-brand underline underline-offset-4 hover:text-red-hover"
                >
                  Planning a group event or catering?
                </Link>
                <div className="flex w-full flex-col-reverse gap-2 sm:w-auto sm:flex-row">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleResetAndClose}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary" disabled={isSending}>
                    {isSending ? 'Preparing...' : 'Continue to WhatsApp'}
                  </Button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
