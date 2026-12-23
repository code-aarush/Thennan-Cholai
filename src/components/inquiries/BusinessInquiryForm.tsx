'use client';

import { useRef, useState, type FormEvent } from 'react';
import {
  Building2,
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  PartyPopper,
  Phone,
  UtensilsCrossed,
} from 'lucide-react';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import {
  buildBusinessInquiryMessage,
  buildWhatsAppUrl,
  dispatchToOptionalEndpoint,
  formatInquiryType,
} from '@/lib/inquiries';
import type { BusinessInquiryType, EndpointDispatchStatus } from '@/types';
import { Button } from '@/components/ui/Button';

interface BusinessInquiryFormProps {
  defaultType?: BusinessInquiryType;
  compact?: boolean;
}

interface InquiryErrors {
  contactName?: string;
  phone?: string;
  details?: string;
}

const INQUIRY_OPTIONS: readonly {
  id: BusinessInquiryType;
  label: string;
  description: string;
}[] = [
  {
    id: 'private-event',
    label: 'Private Lawn Event',
    description: 'Birthdays, family celebrations & milestone dinners',
  },
  {
    id: 'corporate-group',
    label: 'Corporate / Team Meet',
    description: 'Doctors meets, team dinners & lawn projector presentations',
  },
  {
    id: 'catering',
    label: 'Catering & Bulk Orders',
    description: 'Kongu Nallampatti meals, biryani & starter trays',
  },
  {
    id: 'general',
    label: 'General Inquiry',
    description: 'Parking, group seating, menu customization or feedback',
  },
];

export function BusinessInquiryForm({
  defaultType = 'private-event',
  compact = false,
}: BusinessInquiryFormProps) {
  const contactNameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const detailsRef = useRef<HTMLTextAreaElement>(null);

  const [inquiryType, setInquiryType] =
    useState<BusinessInquiryType>(defaultType);
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [organizationOrEmail, setOrganizationOrEmail] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [estimatedGuests, setEstimatedGuests] = useState('');
  const [needsProjectorWall, setNeedsProjectorWall] = useState(false);
  const [needsCustomMenu, setNeedsCustomMenu] = useState(true);
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [dispatchStatus, setDispatchStatus] =
    useState<EndpointDispatchStatus | null>(null);

  const validate = (): InquiryErrors => {
    const next: InquiryErrors = {};
    if (!contactName.trim() || contactName.trim().length < 2) {
      next.contactName = 'Enter a contact name (at least 2 characters).';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      next.phone = 'Enter a valid 10-digit phone or WhatsApp number.';
    }
    if (!details.trim() || details.trim().length < 10) {
      next.details =
        'Share a few details about your event, menu needs, or inquiry (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      if (validationErrors.contactName) contactNameRef.current?.focus();
      else if (validationErrors.phone) phoneRef.current?.focus();
      else if (validationErrors.details) detailsRef.current?.focus();
      return;
    }

    setErrors({});
    setIsSending(true);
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
    const status = await dispatchToOptionalEndpoint('business-inquiry', payload);
    setDispatchStatus(status);
    setIsSending(false);
    setSubmitted(true);
  };

  const formattedMessage = buildBusinessInquiryMessage({
    inquiryType,
    contactName,
    phone,
    organizationOrEmail,
    eventDate,
    estimatedGuests,
    needsProjectorWall,
    needsCustomMenu,
    details,
  });
  const whatsappUrl = buildWhatsAppUrl(formattedMessage);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-sm border border-peach-border bg-peach-soft/45 p-6 shadow-xs sm:p-8">
      {submitted ? (
        <div className="space-y-5">
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-7 w-7 shrink-0 text-veg"
              aria-hidden="true"
            />
            <div>
              <p className="font-sans text-xs font-semibold text-red-brand">
                {formatInquiryType(inquiryType)}
              </p>
              <h3 className="mt-1 font-display text-2xl font-medium text-ink sm:text-3xl">
                Inquiry Ready to Send
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                Send this structured brief directly to our Chinnavedampatti desk
                on WhatsApp or call {RESTAURANT_PROFILE.phone}.
              </p>
            </div>
          </div>

          <pre className="overflow-x-auto whitespace-pre-wrap rounded-sm border border-peach-border bg-white-canvas p-4 font-sans text-xs leading-relaxed text-ink">
            {formattedMessage}
          </pre>

          {dispatchStatus?.attempted ? (
            <p className="text-xs font-medium text-red-brand">
              {dispatchStatus.message}
            </p>
          ) : null}

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href={whatsappUrl} variant="primary" size="lg" className="flex-1">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Send Inquiry on WhatsApp
            </Button>
            <Button type="button" variant="outline" size="lg" onClick={handleCopy}>
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-veg" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Copy Summary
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
              Edit inquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <span className="mb-2 block font-sans text-xs font-semibold text-ink">
              Inquiry Category
            </span>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {INQUIRY_OPTIONS.map((opt) => {
                const active = inquiryType === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setInquiryType(opt.id)}
                    className={`min-h-[44px] cursor-pointer rounded-sm border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-brand ${
                      active
                        ? 'border-red-brand bg-red-brand text-ivory'
                        : 'border-peach-border bg-white-canvas text-ink hover:bg-peach-warm'
                    }`}
                  >
                    <span className="flex items-center gap-2 text-sm font-semibold">
                      {opt.id === 'private-event' ? (
                        <PartyPopper className="h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : opt.id === 'corporate-group' ? (
                        <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <UtensilsCrossed className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                      {opt.label}
                    </span>
                    <span
                      className={`mt-1 block text-xs ${
                        active ? 'text-peach-muted' : 'text-ink-muted'
                      }`}
                    >
                      {opt.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="inq-name"
                className="mb-1 block font-sans text-xs font-semibold text-ink"
              >
                Contact Name *
              </label>
              <input
                ref={contactNameRef}
                id="inq-name"
                type="text"
                autoComplete="name"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Your name"
                aria-invalid={Boolean(errors.contactName)}
                className="min-h-[44px] w-full rounded-sm border border-peach-border bg-white-canvas px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted/70 focus:border-red-brand focus:outline-none focus:ring-1 focus:ring-red-brand"
              />
              {errors.contactName ? (
                <p role="alert" className="mt-1 text-xs font-medium text-red-brand">
                  {errors.contactName}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="inq-phone"
                className="mb-1 block font-sans text-xs font-semibold text-ink"
              >
                Phone / WhatsApp *
              </label>
              <input
                ref={phoneRef}
                id="inq-phone"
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

          {!compact ? (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="inq-org"
                    className="mb-1 block font-sans text-xs font-semibold text-ink"
                  >
                    Company / Email
                  </label>
                  <input
                    id="inq-org"
                    type="text"
                    autoComplete="organization"
                    value={organizationOrEmail}
                    onChange={(e) => setOrganizationOrEmail(e.target.value)}
                    placeholder="Optional org or email"
                    className="min-h-[44px] w-full rounded-sm border border-peach-border bg-white-canvas px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted/70 focus:border-red-brand focus:outline-none focus:ring-1 focus:ring-red-brand"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-date"
                    className="mb-1 block font-sans text-xs font-semibold text-ink"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="inq-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="min-h-[44px] w-full rounded-sm border border-peach-border bg-white-canvas px-3 py-2 text-sm text-ink focus:border-red-brand focus:outline-none focus:ring-1 focus:ring-red-brand"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inq-guests"
                    className="mb-1 block font-sans text-xs font-semibold text-ink"
                  >
                    Estimated Guests
                  </label>
                  <input
                    id="inq-guests"
                    type="text"
                    inputMode="numeric"
                    value={estimatedGuests}
                    onChange={(e) => setEstimatedGuests(e.target.value)}
                    placeholder="e.g., 35 guests"
                    className="min-h-[44px] w-full rounded-sm border border-peach-border bg-white-canvas px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted/70 focus:border-red-brand focus:outline-none focus:ring-1 focus:ring-red-brand"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3 rounded-sm border border-peach-border bg-peach-soft p-4 sm:flex-row sm:gap-6">
                <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 text-sm text-ink">
                  <input
                    type="checkbox"
                    checked={needsProjectorWall}
                    onChange={(e) => setNeedsProjectorWall(e.target.checked)}
                    className="h-4 w-4 accent-red-brand"
                  />
                  Request outdoor lawn projector wall
                </label>
                <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 text-sm text-ink">
                  <input
                    type="checkbox"
                    checked={needsCustomMenu}
                    onChange={(e) => setNeedsCustomMenu(e.target.checked)}
                    className="h-4 w-4 accent-red-brand"
                  />
                  Custom Veg / Non-Veg menu package
                </label>
              </div>
            </>
          ) : null}

          <div>
            <label
              htmlFor="inq-details"
              className="mb-1 block font-sans text-xs font-semibold text-ink"
            >
              Requirements &amp; Notes *
            </label>
            <textarea
              ref={detailsRef}
              id="inq-details"
              rows={compact ? 3 : 4}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Tell us about your event timing, group tent preference, or preferred dishes (e.g., Nallampatti starters, banana-leaf meals, biriyani)..."
              aria-invalid={Boolean(errors.details)}
              className="w-full rounded-sm border border-peach-border bg-white-canvas px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted/70 focus:border-red-brand focus:outline-none focus:ring-1 focus:ring-red-brand"
            />
            {errors.details ? (
              <p role="alert" className="mt-1 text-xs font-medium text-red-brand">
                {errors.details}
              </p>
            ) : null}
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full"
            disabled={isSending}
          >
            {isSending ? 'Preparing Inquiry...' : 'Submit & Prepare WhatsApp Message'}
          </Button>
        </form>
      )}
    </div>
  );
}
