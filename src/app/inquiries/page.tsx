import type { Metadata } from 'next';
import Image from 'next/image';
import { MonitorPlay, Phone, Tent, Users } from 'lucide-react';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { KolamDivider } from '@/components/ui/KolamDivider';
import { BusinessInquiryForm } from '@/components/inquiries/BusinessInquiryForm';

export const metadata: Metadata = {
  title: 'Events, Catering & Business Inquiries',
  description: `Plan private lawn events, outdoor projector gatherings, corporate dinners, and bulk catering at ${RESTAURANT_PROFILE.name} in Chinnavedampatti, Coimbatore.`,
};

export default function InquiriesPage() {
  return (
    <main id="main-content" className="flex-1 bg-white-canvas py-12 md:py-20">
      <Container>
        <div className="border-b border-peach-border pb-10">
          <SectionHeading
            tamilLabel="விருந்து மற்றும் நிகழ்வுகள்"
            eyebrow="Events, Catering & Group Bookings"
            title="Host Gatherings Beneath the Coconut Palms"
            description="From 8-guest group tents to full-lawn doctors' meets, birthdays, and custom Kongu catering trays, send your requirements directly to our Chinnavedampatti team."
          />
        </div>

        <div className="pt-8">
          <KolamDivider variant="red" />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Real Property Event Capabilities */}
          <div className="space-y-6 lg:col-span-5">
            <div className="overflow-hidden rounded-sm border border-peach-border bg-red-deep">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/media/photos/08-evening-palms.webp"
                  alt="Evening doctors gathering with the outdoor projection screen on the Thennan Cholai lawn"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
              <p className="bg-red-brand px-4 py-3 text-xs text-peach-glow">
                Evening gathering on the open-air lawn utilizing our white
                outdoor projection wall and flanking dining tents.
              </p>
            </div>

            <div className="space-y-4 rounded-sm border border-peach-border bg-peach-soft p-5">
              <h2 className="font-display text-2xl font-medium text-red-brand">
                What We Accommodate
              </h2>
              <ul className="space-y-3 text-sm text-ink-muted">
                <li className="flex items-start gap-3">
                  <MonitorPlay
                    className="mt-0.5 h-5 w-5 shrink-0 text-red-brand"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-ink">
                      Outdoor Lawn Projector Wall:
                    </strong>{' '}
                    Available for welcome banners, slide decks, and community or
                    doctors&apos; evenings.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Tent
                    className="mt-0.5 h-5 w-5 shrink-0 text-red-brand"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-ink">
                      Group Tent Pavilions:
                    </strong>{' '}
                    Multi-table bamboo-screened tents for 8+ guests per pavilion
                    with banana-leaf service.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Users
                    className="mt-0.5 h-5 w-5 shrink-0 text-red-brand"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-ink">
                      Family &amp; Corporate Friendly:
                    </strong>{' '}
                    Free ample car parking, quiet conversation-friendly spacing,
                    kids lawn toys, and wheelchair accessibility.
                  </span>
                </li>
              </ul>

              <div className="border-t border-peach-border pt-4 text-sm">
                <p className="text-xs font-semibold text-red-brand">
                  Direct Desk
                </p>
                <a
                  href={RESTAURANT_PROFILE.phoneHref}
                  className="mt-1 inline-flex min-h-[44px] items-center gap-2 font-semibold text-ink hover:text-red-brand"
                >
                  <Phone className="h-4 w-4 text-red-brand" aria-hidden="true" />
                  {RESTAURANT_PROFILE.phone} · {RESTAURANT_PROFILE.operatingHours}
                </a>
              </div>
            </div>
          </div>

          {/* Right: Structured Inquiry Form */}
          <div className="lg:col-span-7">
            <BusinessInquiryForm defaultType="private-event" />
          </div>
        </div>
      </Container>
    </main>
  );
}
