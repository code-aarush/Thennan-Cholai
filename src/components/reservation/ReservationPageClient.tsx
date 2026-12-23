'use client';

import { useRef, useState, type FormEvent } from 'react';
import Image from 'next/image';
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

interface FormErrors {
  name?: string;
  phone?: string;
  date?: string;
}

const SEATING_CARDS: readonly {
  id: SeatingZone;
  title: string;
  capacity: string;
  note: string;
  imageSrc: string;
  imageAlt: string;
}[] = [
  {
    id: 'private-tent',
    title: 'Private Tent Pavilion',
    capacity: 'Up to 4-6 Guests',
    note: 'Canvas A-frame tent with bamboo side screens, ceiling fan, and raised floor.',
    imageSrc: '/media/photos/03-tent-dining.webp',
    imageAlt: 'Private lit tent pavilion at Thennan Cholai',
  },
  {
    id: 'group-tent',
    title: 'Group Tent Pavilion',
    capacity: '8 to 14 Guests',
    note: 'Extended granite table laid with banana leaves for family and group dinners.',
    imageSrc: '/media/photos/15-group-tent-dining.webp',
    imageAlt: 'Long group table inside a bamboo-screened tent',
  },
  {
    id: 'garden-lawn',
    title: 'Open-Air Coconut Lawn',
    capacity: 'Families & Walk-ins',
    note: 'Breezy outdoor lawn beneath coconut palms beside kids ride-on play area.',
    imageSrc: '/media/photos/05-garden-daylight.webp',
    imageAlt: 'Open-air green garden lawn surrounded by dining tents',
  },
  {
    id: 'covered-veranda',
    title: 'Covered Veranda Seating',
    capacity: '2 to 6 Guests',
    note: 'Sheltered indoor/veranda tables right beside the main reception counter.',
    imageSrc: '/media/photos/10-night-entrance.webp',
    imageAlt: 'Illuminated reception veranda seating at night',
  },
];

const TIME_SLOTS = [
  '12:30 PM (Lunch)',
  '1:30 PM (Lunch)',
  '2:30 PM (Late Lunch)',
  '7:00 PM (Happy Hours)',
  '8:00 PM (Dinner)',
  '9:00 PM (Dinner)',
  '10:00 PM (Late Dinner)',
] as const;

export function ReservationPageClient() {
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);

  const [zone, setZone] = useState<SeatingZone>('private-tent');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState<string>(TIME_SLOTS[3]);
  const [guests, setGuests] = useState('4');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [dispatchStatus, setDispatchStatus] =
    useState<EndpointDispatchStatus | null>(null);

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
      next.date = 'Select your preferred date.';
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
    const status = await dispatchToOptionalEndpoint('reservation', {
      name,
      phone,
      date,
      time,
      guests,
      zone,
      notes,
    });
    setDispatchStatus(status);
    setIsSending(false);
    setSubmitted(true);
  };

  const message = buildReservationMessage({
    name,
    phone,
    date,
    time,
    guests,
    zone,
    notes,
  });
  const whatsappUrl = buildWhatsAppUrl(message);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Left: Visual Seating Zone Picker */}
      <div className="space-y-4 lg:col-span-6">
        <h2 className="font-display text-2xl font-medium text-red-brand sm:text-3xl">
          1. Choose Your Seating Atmosphere
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {SEATING_CARDS.map((card) => {
            const selected = zone === card.id;
            return (
              <button
                key={card.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setZone(card.id)}
                className={`group cursor-pointer overflow-hidden rounded-sm border text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-brand ${
                  selected
                    ? 'border-red-brand bg-peach-soft ring-1 ring-red-brand'
                    : 'border-peach-border bg-white-canvas hover:border-red-brand/55'
                }`}
              >
                <div className="relative aspect-[3/2] w-full bg-red-deep">
                  <Image
                    src={card.imageSrc}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 280px"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="space-y-1 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xl font-medium text-ink">
                      {card.title}
                    </span>
                    <span
                      className={`h-3 w-3 shrink-0 rounded-full border ${
                        selected
                          ? 'border-red-brand bg-red-brand'
                          : 'border-red-brand/40 bg-transparent'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-xs font-semibold text-red-brand">
                    {card.capacity}
                  </p>
                  <p className="text-xs leading-relaxed text-ink-muted">
                    {card.note}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="rounded-sm border border-peach-border bg-peach-soft p-4 text-xs leading-relaxed text-ink-muted">
          <p className="font-semibold text-red-brand">
            Walk-ins &amp; Peak Weekend Advice
          </p>
          <p className="mt-1">
            Reservations are not required for walk-ins, and free on-site parking
            is available. For Friday-Sunday evening tent seating or groups of
            8+, booking ahead by phone or WhatsApp is recommended.
          </p>
        </div>
      </div>

      {/* Right: Reservation Form */}
      <div className="lg:col-span-6">
        <div className="rounded-sm border border-peach-border bg-peach-soft/50 p-6 shadow-xs sm:p-8">
          <h2 className="font-display text-2xl font-medium text-red-brand sm:text-3xl">
            2. Guest &amp; Timing Details
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            Selected area:{' '}
            <strong className="text-red-brand">{formatSeatingZone(zone)}</strong>
          </p>

          {submitted ? (
            <div className="mt-6 space-y-5 border-t border-peach-border pt-6">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-7 w-7 shrink-0 text-veg"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-display text-2xl font-medium text-ink">
                    Booking Request Prepared for {name}
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">
                    <span className="tabular-nums">{guests}</span>{' '}
                    {guests === '1' ? 'guest' : 'guests'} ·{' '}
                    <span className="tabular-nums">{date}</span> · {time} ·{' '}
                    {formatSeatingZone(zone)}
                  </p>
                </div>
              </div>

              <pre className="overflow-x-auto whitespace-pre-wrap rounded-sm border border-peach-border bg-white-canvas p-4 font-sans text-xs leading-relaxed text-ink">
                {message}
              </pre>

              {dispatchStatus?.attempted ? (
                <p className="text-xs font-medium text-red-brand">
                  {dispatchStatus.message}
                </p>
              ) : null}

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
                      Copy Text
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
                  className="inline-flex min-h-[44px] cursor-pointer items-center font-medium text-red-brand underline underline-offset-4 hover:text-red-hover"
                >
                  Modify request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="page-res-name"
                    className="mb-1 block font-sans text-xs font-semibold text-ink"
                  >
                    Full Name *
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
                    className="min-h-[44px] w-full rounded-sm border border-peach-border bg-white-canvas px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted/70 focus:border-red-brand focus:outline-none focus:ring-1 focus:ring-red-brand"
                  />
                  {errors.name ? (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-brand">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="page-res-phone"
                    className="mb-1 block font-sans text-xs font-semibold text-ink"
                  >
                    Mobile Number *
                  </label>
                  <input
                    ref={phoneRef}
                    id="page-res-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    aria-invalid={Boolean(errors.phone)}
                    className="min-h-[44px] w-full rounded-sm border border-peach-border bg-white-canvas px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted/70 focus:border-red-brand focus:outline-none focus:ring-1 focus:ring-red-brand"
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
                    htmlFor="page-res-date"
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
                    id="page-res-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    aria-invalid={Boolean(errors.date)}
                    className="min-h-[44px] w-full rounded-sm border border-peach-border bg-white-canvas px-3 py-2 text-sm text-ink focus:border-red-brand focus:outline-none focus:ring-1 focus:ring-red-brand"
                  />
                  {errors.date ? (
                    <p role="alert" className="mt-1 text-xs font-medium text-red-brand">
                      {errors.date}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="page-res-time"
                    className="mb-1 flex items-center gap-1.5 font-sans text-xs font-semibold text-ink"
                  >
                    <Clock
                      className="h-3.5 w-3.5 text-red-brand"
                      aria-hidden="true"
                    />
                    Time *
                  </label>
                  <select
                    id="page-res-time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="min-h-[44px] w-full rounded-sm border border-peach-border bg-white-canvas px-3 py-2 text-sm text-ink focus:border-red-brand focus:outline-none focus:ring-1 focus:ring-red-brand"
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
                    htmlFor="page-res-guests"
                    className="mb-1 flex items-center gap-1.5 font-sans text-xs font-semibold text-ink"
                  >
                    <Users
                      className="h-3.5 w-3.5 text-red-brand"
                      aria-hidden="true"
                    />
                    Party Size
                  </label>
                  <select
                    id="page-res-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="min-h-[44px] w-full rounded-sm border border-peach-border bg-white-canvas px-3 py-2 text-sm text-ink focus:border-red-brand focus:outline-none focus:ring-1 focus:ring-red-brand"
                  >
                    {['1', '2', '3', '4', '5', '6', '8', '10', '12', '15+'].map(
                      (n) => (
                        <option key={n} value={n}>
                          {n} {n === '1' ? 'Guest' : 'Guests'}
                        </option>
                      )
                    )}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="page-res-notes"
                  className="mb-1 block font-sans text-xs font-semibold text-ink"
                >
                  Special Requests (Optional)
                </label>
                <textarea
                  id="page-res-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Kids seating near the lawn, anniversary dinner, or vegetarian-only table note"
                  className="w-full rounded-sm border border-peach-border bg-white-canvas px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted/70 focus:border-red-brand focus:outline-none focus:ring-1 focus:ring-red-brand"
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                disabled={isSending}
              >
                {isSending ? 'Preparing Request...' : 'Prepare WhatsApp Booking'}
              </Button>

              <p className="text-center text-xs text-ink-muted">
                Planning for 20+ guests, birthday lawn decor, or catering?{' '}
                <Link
                  href="/inquiries"
                  className="font-semibold text-red-brand underline underline-offset-4 hover:text-red-hover"
                >
                  Use our Business &amp; Event Inquiry Form
                </Link>
                .
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
