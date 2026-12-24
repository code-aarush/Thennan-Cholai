'use client';

import { useRef, useState, type FormEvent } from 'react';
import Image from 'next/image';
import { Check, CheckCircle2, Copy, MessageCircle } from 'lucide-react';
import {
  buildReservationMessage,
  buildWhatsAppUrl,
  dispatchToOptionalEndpoint,
  formatSeatingZone,
} from '@/lib/inquiries';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import type { EndpointDispatchStatus, SeatingZone } from '@/types';

interface ZoneOption {
  id: SeatingZone;
  label: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
}

const ZONE_OPTIONS: readonly ZoneOption[] = [
  {
    id: 'private-tent',
    label: 'Private Tent Pavilion',
    caption: 'Bamboo screens, fan, chandelier lighting, 4 to 6 guests',
    imageSrc: '/media/photos/03-tent-dining.webp',
    imageAlt: 'Illuminated private dining tent pavilion at night',
  },
  {
    id: 'garden-lawn',
    label: 'Open-Air Coconut Lawn',
    caption: 'Breezy courtyard tables under palm trees beside kids space',
    imageSrc: '/media/photos/05-garden-daylight.webp',
    imageAlt: 'Open-air coconut garden lawn flanked by white tents',
  },
  {
    id: 'group-tent',
    label: 'Group Tent (8+ Guests)',
    caption: 'Long granite table set for extended family dinners',
    imageSrc: '/media/photos/15-group-tent-dining.webp',
    imageAlt: 'Extended group dining tent table prepared with banana leaves',
  },
  {
    id: 'covered-veranda',
    label: 'Covered Veranda',
    caption: 'Sheltered indoor-veranda tables near the front portico',
    imageSrc: '/media/photos/10-night-entrance.webp',
    imageAlt: 'Covered veranda reception tables illuminated at night',
  },
];

const TIME_SLOTS = [
  '12:30 PM (Lunch)',
  '1:30 PM (Lunch)',
  '7:00 PM (Evening)',
  '8:00 PM (Dinner)',
  '9:00 PM (Dinner)',
] as const;

interface FormErrors {
  name?: string;
  phone?: string;
  date?: string;
}

export function ReservationPageClient() {
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);

  const [zone, setZone] = useState<SeatingZone>('private-tent');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState<string>(TIME_SLOTS[2]);
  const [guests, setGuests] = useState('4');
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);
  const [endpointStatus, setEndpointStatus] = useState<EndpointDispatchStatus | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter a guest name (at least 2 characters).';
    }
    if (phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (!date) {
      next.date = 'Please pick a preferred dining date.';
    }

    if (Object.keys(next).length > 0) {
      setErrors(next);
      if (next.name) nameRef.current?.focus();
      else if (next.phone) phoneRef.current?.focus();
      else if (next.date) dateRef.current?.focus();
      return;
    }

    setErrors({});
    setSubmitting(true);

    const payload = { name, phone, date, time, guests, zone, notes };
    const message = buildReservationMessage(payload);
    const status = await dispatchToOptionalEndpoint('reservation', payload);
    setEndpointStatus(status);
    setSubmittedMsg(message);
    setSubmitting(false);
  };

  const handleCopy = async () => {
    if (!submittedMsg) return;
    try {
      await navigator.clipboard.writeText(submittedMsg);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const inputClass =
    'min-h-[44px] w-full border-b border-charcoal/35 bg-transparent py-2.5 font-sans text-sm text-charcoal placeholder:text-muted/75 focus:border-burgundy focus:outline-none';
  const labelClass =
    'mb-1.5 block font-sans text-xs font-medium uppercase tracking-[0.14em] text-burgundy';

  return (
    <div className="space-y-16">
      {/* Visual Seating Zone Picker */}
      <div className="space-y-5">
        <div className="space-y-1">
          <h2 className="font-display text-3xl font-medium text-charcoal">
            1. Choose Your Seating Zone
          </h2>
          <p className="font-sans text-sm text-muted">
            Selected: <strong className="text-charcoal">{formatSeatingZone(zone)}</strong>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ZONE_OPTIONS.map((option) => {
            const active = zone === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                onClick={() => setZone(option.id)}
                className={`group flex flex-col overflow-hidden rounded-none border text-left transition-colors ${
                  active
                    ? 'border-burgundy bg-sand'
                    : 'border-sand-border bg-cream hover:border-charcoal/45'
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-obsidian">
                  <Image
                    src={option.imageSrc}
                    alt={option.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 46vw, 96vw"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="space-y-1 p-4">
                  <p
                    className={`font-display text-xl font-medium ${
                      active ? 'text-burgundy' : 'text-charcoal'
                    }`}
                  >
                    {option.label}
                  </p>
                  <p className="font-sans text-xs leading-relaxed text-muted">
                    {option.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Booking Details Form / Confirmation */}
      {submittedMsg ? (
        <div className="space-y-6 border border-sand-border bg-sand p-8 sm:p-10">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-veg" aria-hidden="true" />
            <div className="space-y-2">
              <h2 className="font-display text-3xl font-medium text-charcoal">
                Reservation Request Ready
              </h2>
              <p className="font-sans text-sm leading-relaxed text-muted">
                Frontend demo preview: no table has been booked automatically.
                Send this pre-filled request directly to{' '}
                <span className="tabular-nums-data text-charcoal">
                  {RESTAURANT_PROFILE.phone}
                </span>{' '}
                via WhatsApp or copy the summary.
              </p>
              {endpointStatus?.message ? (
                <p className="font-sans text-xs text-burgundy">
                  {endpointStatus.message}
                </p>
              ) : null}
            </div>
          </div>

          <pre className="overflow-x-auto whitespace-pre-wrap border border-sand-border bg-cream p-4 font-sans text-xs leading-relaxed text-charcoal">
            {submittedMsg}
          </pre>

          <div className="flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl(submittedMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-burgundy px-6 font-sans text-sm font-medium text-ivory transition-colors hover:bg-burgundy-hover"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send via WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-charcoal/35 px-6 font-sans text-sm font-medium text-charcoal transition-colors hover:border-burgundy hover:text-burgundy"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Details</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setSubmittedMsg(null)}
              className="inline-flex min-h-[44px] items-center px-4 font-sans text-sm text-muted hover:text-burgundy"
            >
              Edit Request
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-8 border-t border-sand-border pt-10">
          <div className="space-y-1">
            <h2 className="font-display text-3xl font-medium text-charcoal">
              2. Guest &amp; Timing Details
            </h2>
            <p className="font-sans text-sm text-muted">
              Frontend demo only: builds a ready-to-send WhatsApp message. Walk-ins
              are welcome daily ({RESTAURANT_PROFILE.operatingHours}).
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="page-res-name" className={labelClass}>
                Guest Name *
              </label>
              <input
                ref={nameRef}
                id="page-res-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                aria-invalid={Boolean(errors.name)}
                className={inputClass}
              />
              {errors.name ? (
                <p className="mt-1.5 text-xs text-burgundy">{errors.name}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="page-res-phone" className={labelClass}>
                Mobile Number *
              </label>
              <input
                ref={phoneRef}
                id="page-res-phone"
                type="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit mobile number"
                aria-invalid={Boolean(errors.phone)}
                className={inputClass}
              />
              {errors.phone ? (
                <p className="mt-1.5 text-xs text-burgundy">{errors.phone}</p>
              ) : null}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div>
              <label htmlFor="page-res-date" className={labelClass}>
                Preferred Date *
              </label>
              <input
                ref={dateRef}
                id="page-res-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                aria-invalid={Boolean(errors.date)}
                className={inputClass}
              />
              {errors.date ? (
                <p className="mt-1.5 text-xs text-burgundy">{errors.date}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="page-res-time" className={labelClass}>
                Preferred Time
              </label>
              <select
                id="page-res-time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className={inputClass}
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="page-res-guests" className={labelClass}>
                Guests
              </label>
              <select
                id="page-res-guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className={inputClass}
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
            <label htmlFor="page-res-notes" className={labelClass}>
              Special Requests (Optional)
            </label>
            <textarea
              id="page-res-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Birthday setup, wheelchair access preference, or kids seating..."
              className={`${inputClass} resize-y`}
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-burgundy px-8 font-sans text-sm font-medium tracking-[0.03em] text-ivory transition-colors hover:bg-burgundy-hover disabled:opacity-60"
          >
            {submitting ? 'Preparing Request...' : 'Prepare Reservation Request'}
          </button>
        </form>
      )}
    </div>
  );
}
