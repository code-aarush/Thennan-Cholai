import type { Metadata } from 'next';
import {
  Check,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  Star,
} from 'lucide-react';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { KolamDivider } from '@/components/ui/KolamDivider';
import { BusinessInquiryForm } from '@/components/inquiries/BusinessInquiryForm';

export const metadata: Metadata = {
  title: 'Location, Hours & Contact',
  description: `Directions, hours (${RESTAURANT_PROFILE.operatingHours}), phone (${RESTAURANT_PROFILE.phone}), parking info, and ratings for ${RESTAURANT_PROFILE.name} in Chinnavedampatti, Coimbatore.`,
};

export default function ContactPage() {
  return (
    <main id="main-content" className="flex-1 bg-white-canvas py-12 md:py-20">
      <Container>
        <div className="border-b border-peach-border pb-10">
          <SectionHeading
            tamilLabel="முகவரி மற்றும் தொடர்பு"
            eyebrow={`${RESTAURANT_PROFILE.locality}, ${RESTAURANT_PROFILE.city}`}
            title="Find Us on Saravanampatti to Thudiyalur Road"
            description={`Open daily ${RESTAURANT_PROFILE.operatingHours} with Happy Hours ${RESTAURANT_PROFILE.happyHours}, free on-site parking, and wheelchair-accessible seating.`}
          />
        </div>

        <div className="pt-8">
          <KolamDivider variant="red" />
        </div>

        {/* Location Details + Embedded Map */}
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <dl className="space-y-5 rounded-sm border border-peach-border bg-peach-soft p-6 text-sm">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-red-brand"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-semibold text-ink">Street Address</dt>
                  <dd className="mt-1 leading-relaxed text-ink-muted">
                    {RESTAURANT_PROFILE.streetAddress},{' '}
                    {RESTAURANT_PROFILE.pinCode}
                    <span className="mt-1 block text-xs">
                      Landmark: {RESTAURANT_PROFILE.landmark} · Plus Code:{' '}
                      {RESTAURANT_PROFILE.plusCode} ({RESTAURANT_PROFILE.pinCodeNote})
                    </span>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-red-brand"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-semibold text-ink">
                    Operating &amp; Happy Hours
                  </dt>
                  <dd className="mt-1 text-ink-muted">
                    <p>{RESTAURANT_PROFILE.operatingHours}</p>
                    <p className="text-xs">
                      Happy Hours: {RESTAURANT_PROFILE.happyHours} ·{' '}
                      {RESTAURANT_PROFILE.districtHoursNote}
                    </p>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-red-brand"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-semibold text-ink">
                    Phone &amp; WhatsApp Desk
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={RESTAURANT_PROFILE.phoneHref}
                      className="text-base font-semibold text-red-brand underline underline-offset-4 hover:text-red-hover"
                    >
                      {RESTAURANT_PROFILE.phone}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="flex flex-wrap gap-3">
              <Button
                href={RESTAURANT_PROFILE.googleMapsUrl}
                variant="primary"
                size="lg"
              >
                Open in Google Maps
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href={RESTAURANT_PROFILE.phoneHref}
                variant="outline"
                size="lg"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Now
              </Button>
            </div>

            {/* Verified Amenities */}
            <div className="rounded-sm border border-peach-border bg-white-canvas p-6">
              <h2 className="font-display text-2xl font-medium text-red-brand">
                Property Facilities &amp; Access
              </h2>
              <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm text-ink-muted sm:grid-cols-2">
                {RESTAURANT_PROFILE.amenities.map((amenity) => (
                  <li key={amenity} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-veg"
                      aria-hidden="true"
                    />
                    <span>{amenity}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <div className="overflow-hidden rounded-sm border border-peach-border bg-peach-soft">
              <iframe
                title="Map showing Thennan Cholai in Chinnavedampatti, Coimbatore"
                src={RESTAURANT_PROFILE.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-80 w-full border-0 sm:h-96"
              />
            </div>

            {/* Verified Ratings & Popular Topics */}
            <div className="rounded-sm border border-peach-accent/50 bg-gradient-to-br from-red-brand to-red-deep p-6 text-ivory">
              <h2 className="font-display text-2xl font-medium text-ivory">
                Guest Ratings &amp; Most Mentioned Dishes
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {RESTAURANT_PROFILE.ratings.map((item) => (
                  <div
                    key={item.platform}
                    className="rounded-sm border border-peach-glow/30 bg-red-deep p-4"
                  >
                    <p className="text-xs font-semibold text-peach-glow">
                      {item.platform}
                    </p>
                    <p className="mt-1 flex items-baseline gap-2 font-display text-3xl tabular-nums text-ivory">
                      <Star
                        className="h-5 w-5 fill-peach-glow text-peach-glow"
                        aria-hidden="true"
                      />
                      <span>{item.rating} / 5</span>
                    </p>
                    <p className="mt-1 text-xs tabular-nums text-peach-muted">
                      {item.count.toLocaleString('en-IN')} reviews · {item.note}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 border-t border-peach-glow/20 pt-4">
                <p className="text-xs font-semibold text-peach-glow">
                  Top Google Maps Review Topics
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {RESTAURANT_PROFILE.popularTopics.map((topic) => (
                    <span
                      key={topic.topic}
                      className="rounded-sm border border-peach-glow/30 bg-red-deep px-2.5 py-1 text-xs tabular-nums text-peach-muted"
                    >
                      {topic.topic} ({topic.mentions})
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* General Contact & Inquiry Form */}
        <section
          aria-label="Send a Direct Message"
          className="mt-16 border-t border-peach-border pt-12"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              <SectionHeading
                tamilLabel="நேரடி செய்தி"
                eyebrow="Direct Message"
                title="Send a Question or Feedback"
                description="Need directions from Saravanampatti junction, parking details for a tour bus, or dietary clarification? Send a quick message directly to our WhatsApp desk."
              />
              <p className="text-xs text-ink-muted">
                Registered Entity: {RESTAURANT_PROFILE.legalEntity} (CIN{' '}
                {RESTAURANT_PROFILE.cin})
              </p>
            </div>

            <div className="lg:col-span-7">
              <BusinessInquiryForm defaultType="general" compact />
            </div>
          </div>
        </section>
      </Container>
    </main>
  );
}
