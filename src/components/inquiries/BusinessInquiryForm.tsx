'use client';

import { useRef, useState, type FormEvent } from 'react';
import { Check, CheckCircle2, Copy, MessageCircle } from 'lucide-react';
import {
  buildBusinessInquiryMessage,
  buildWhatsAppUrl,
  dispatchToOptionalEndpoint,
} from '@/lib/inquiries';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import type { BusinessInquiryType, EndpointDispatchStatus } from '@/types';

interface FormErrors {
  contactName?: string;
  phone?: string;
  details?: string;
}

const INQUIRY_TYPES: readonly { id: BusinessInquiryType; label: string }[] = [
  { id: 'private-event', label: 'Private Lawn Event' },
  { id: 'corporate-group', label: 'Corporate / Group Meet' },
  { id: 'catering', label: 'Catering & Bulk Order' },
  { id: 'general', label: 'General Question' },
];

export function BusinessInquiryForm({
  defaultType = 'private-event',
  heading = 'Send an Inquiry',
}: {
  defaultType?: BusinessInquiryType;
  heading?: string;
}) {
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const detailsRef = useRef<HTMLTextAreaElement>(null);

  const [inquiryType, setInquiryType] = useState<BusinessInquiryType>(defaultType);
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [organizationOrEmail, setOrganizationOrEmail] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [estimatedGuests, setEstimatedGuests] = useState('');
  const [needsProjectorWall, setNeedsProjectorWall] = useState(false);
  const [needsCustomMenu, setNeedsCustomMenu] = useState(false);
  const [details, setDetails] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [endpointStatus, setEndpointStatus] = useState<EndpointDispatchStatus | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next: FormErrors = {};
    if (contactName.trim().length < 2) {
      next.contactName = 'Please enter your name (at least 2 characters).';
    }
    if (phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (details.trim().length < 8) {
      next.details = 'Please include a short note about your request.';
    }

    if (Object.keys(next).length > 0) {
      setErrors(next);
      if (next.contactName) nameRef.current?.focus();
      else if (next.phone) phoneRef.current?.focus();
      else if (next.details) detailsRef.current?.focus();
      return;
    }

    setErrors({});
    setSubmitting(true);

    const payload = {
      inquiryType,
      contactName,
      phone,
      organizationOrEmail,
      eventDate,
      estimatedGuests,
      needsProjectorWall,
      needsCustomMenu,
      details,
    };

    const msg = buildBusinessInquiryMessage(payload);
    const status = await dispatchToOptionalEndpoint('business-inquiry', payload);
    setEndpointStatus(status);
    setSubmittedMessage(msg);
    setSubmitting(false);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const inputClass =
    'min-h-[44px] w-full border-b border-ivory/30 bg-transparent py-2.5 font-sans text-sm text-ivory placeholder:text-ivory-muted/60 focus:border-gold focus:outline-none';
  const labelClass =
    'mb-1.5 block font-sans text-xs font-medium uppercase tracking-[0.14em] text-peach-glow';

  if (submittedMessage) {
    return (
      <div className="space-y-6 border border-hairline-dark p-8 sm:p-10">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-gold" aria-hidden="true" />
          <div className="space-y-2">
            <h3 className="font-display text-3xl font-medium text-ivory">
              Inquiry Ready to Send
            </h3>
            <p className="font-sans text-sm leading-relaxed text-ivory-muted">
              Frontend demo preview: this form does not write to a backend
              database. Forward your formatted message straight to{' '}
              <span className="tabular-nums-data text-ivory">
                {RESTAURANT_PROFILE.phone}
              </span>{' '}
              on WhatsApp or copy it below.
            </p>
            {endpointStatus?.message ? (
              <p className="font-sans text-xs text-peach-glow">
                {endpointStatus.message}
              </p>
            ) : null}
          </div>
        </div>

        <pre className="overflow-x-auto whitespace-pre-wrap border border-hairline-dark bg-charcoal p-4 font-sans text-xs leading-relaxed text-ivory-muted">
          {submittedMessage}
        </pre>

        <div className="flex flex-wrap gap-3">
          <a
            href={buildWhatsAppUrl(submittedMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gold px-6 font-sans text-sm font-medium text-obsidian transition-colors hover:bg-gold-hover"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Open in WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ivory/35 px-6 font-sans text-sm font-medium text-ivory transition-colors hover:border-gold hover:text-gold"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy Summary</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => setSubmittedMessage(null)}
            className="inline-flex min-h-[44px] items-center px-4 font-sans text-sm text-ivory-muted hover:text-gold"
          >
            Edit Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      <div className="space-y-2">
        <h2 className="font-display text-3xl font-medium text-ivory sm:text-4xl">
          {heading}
        </h2>
        <p className="font-sans text-sm text-ivory-muted">
          Frontend preview: details prepare a pre-filled WhatsApp message and
          copyable brief for the Chinnavedampatti desk.
        </p>
      </div>

      {/* Inquiry Type */}
      <div>
        <span className={labelClass}>Inquiry Type</span>
        <div className="mt-2 flex flex-wrap gap-2">
          {INQUIRY_TYPES.map((type) => {
            const active = inquiryType === type.id;
            return (
              <button
                key={type.id}
                type="button"
                aria-pressed={active}
                onClick={() => setInquiryType(type.id)}
                className={`min-h-[44px] rounded-full border px-4 font-sans text-xs font-medium tracking-[0.04em] transition-colors ${
                  active
                    ? 'border-gold bg-gold text-obsidian'
                    : 'border-ivory/25 text-ivory hover:border-gold hover:text-gold'
                }`}
              >
                {type.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="inq-name" className={labelClass}>
            Your Name *
          </label>
          <input
            ref={nameRef}
            id="inq-name"
            type="text"
            autoComplete="name"
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="Your name"
            aria-invalid={Boolean(errors.contactName)}
            className={inputClass}
          />
          {errors.contactName ? (
            <p className="mt-1.5 text-xs text-peach-glow">{errors.contactName}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="inq-phone" className={labelClass}>
            Phone Number *
          </label>
          <input
            ref={phoneRef}
            id="inq-phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile number"
            aria-invalid={Boolean(errors.phone)}
            className={inputClass}
          />
          {errors.phone ? (
            <p className="mt-1.5 text-xs text-peach-glow">{errors.phone}</p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        <div>
          <label htmlFor="inq-org" className={labelClass}>
            Company / Email
          </label>
          <input
            id="inq-org"
            type="text"
            autoComplete="email"
            value={organizationOrEmail}
            onChange={(e) => setOrganizationOrEmail(e.target.value)}
            placeholder="email@example.com"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="inq-date" className={labelClass}>
            Preferred Date
          </label>
          <input
            id="inq-date"
            type="date"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            className={`${inputClass} [color-scheme:dark]`}
          />
        </div>

        <div>
          <label htmlFor="inq-guests" className={labelClass}>
            Estimated Guests
          </label>
          <input
            id="inq-guests"
            type="text"
            inputMode="numeric"
            value={estimatedGuests}
            onChange={(e) => setEstimatedGuests(e.target.value)}
            placeholder="e.g. 25 guests"
            className={inputClass}
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-6 pt-1">
        <label className="inline-flex min-h-[44px] items-center gap-3 font-sans text-sm text-ivory">
          <input
            type="checkbox"
            checked={needsProjectorWall}
            onChange={(e) => setNeedsProjectorWall(e.target.checked)}
            className="h-4 w-4 accent-gold"
          />
          <span>Need outdoor projector wall</span>
        </label>
        <label className="inline-flex min-h-[44px] items-center gap-3 font-sans text-sm text-ivory">
          <input
            type="checkbox"
            checked={needsCustomMenu}
            onChange={(e) => setNeedsCustomMenu(e.target.checked)}
            className="h-4 w-4 accent-gold"
          />
          <span>Need custom group menu</span>
        </label>
      </div>

      <div>
        <label htmlFor="inq-details" className={labelClass}>
          Event / Inquiry Details *
        </label>
        <textarea
          ref={detailsRef}
          id="inq-details"
          rows={3}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Tell us the occasion, preferred timing, or seating needs..."
          aria-invalid={Boolean(errors.details)}
          className={`${inputClass} resize-y`}
        />
        {errors.details ? (
          <p className="mt-1.5 text-xs text-peach-glow">{errors.details}</p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-gold px-8 font-sans text-sm font-medium tracking-[0.03em] text-obsidian transition-colors hover:bg-gold-hover disabled:opacity-60"
      >
        {submitting ? 'Preparing Inquiry...' : 'Prepare Inquiry Summary'}
      </button>
    </form>
  );
}
