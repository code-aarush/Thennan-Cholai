import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { GhostCtaButton } from '@/components/ui/GhostCtaButton';
import { KolamWatermark } from '@/components/ui/KolamWatermark';
import { ReservationPageClient } from '@/components/reservation/ReservationPageClient';

export const metadata: Metadata = {
  title: 'Reserve a Table',
  description:
    'Request a private bamboo tent, coconut-grove lawn table, or group pavilion at Thennan Cholai, Coimbatore. Frontend preview with WhatsApp dispatch.',
};

export default function ReservePage() {
  return (
    <main id="main-content" className="flex flex-1 flex-col bg-cream pt-16 lg:pt-[84px]">
      <section className="relative overflow-clip pb-12 pt-16 text-center lg:pb-16 lg:pt-24">
        <KolamWatermark className="absolute left-1/2 top-4 w-[360px] -translate-x-1/2 opacity-[0.08] sm:w-[460px]" />
        <Container className="relative z-10">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-burgundy">
            Private Tents · Open-Air Lawn · Group Pavilions
          </p>
          <h1 className="mx-auto mt-4 max-w-4xl font-display text-[clamp(2.9rem,6vw,5rem)] font-medium leading-[1.03] tracking-[-0.02em] text-charcoal">
            Reserve a <span className="text-burgundy">Table</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl font-sans text-base leading-relaxed text-muted">
            Select a preferred seating atmosphere and build a ready-to-send
            WhatsApp request for our Chinnavedampatti desk. Planning a large
            event? Use our dedicated events page.
          </p>
          <div className="mt-6">
            <GhostCtaButton label="Events & Catering Inquiries" href="/inquiries" />
          </div>
        </Container>
      </section>

      <section className="pb-24 pt-6 lg:pb-32">
        <Container>
          <ReservationPageClient />
        </Container>
      </section>
    </main>
  );
}
