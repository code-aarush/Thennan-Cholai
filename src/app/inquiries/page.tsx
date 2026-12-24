import type { Metadata } from 'next';
import Image from 'next/image';
import { BusinessInquiryForm } from '@/components/inquiries/BusinessInquiryForm';
import { Container } from '@/components/ui/Container';
import { KolamWatermark } from '@/components/ui/KolamWatermark';

export const metadata: Metadata = {
  title: 'Events & Catering Inquiries',
  description:
    'Host private lawn gatherings, team dinners, or catering orders at Thennan Cholai, Coimbatore, with group pavilions and outdoor projector wall access.',
};

export default function InquiriesPage() {
  return (
    <main id="main-content" className="flex flex-1 flex-col bg-cream pt-16 lg:pt-[84px]">
      <section className="relative overflow-clip pb-14 pt-16 text-center lg:pb-20 lg:pt-24">
        <KolamWatermark className="absolute left-1/2 top-4 w-[360px] -translate-x-1/2 opacity-[0.08] sm:w-[460px]" />
        <Container className="relative z-10">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-burgundy">
            Group Pavilions · Outdoor Projector Wall · Bulk Orders
          </p>
          <h1 className="mx-auto mt-4 max-w-4xl font-display text-[clamp(2.8rem,5.8vw,4.85rem)] font-medium leading-[1.04] tracking-[-0.02em] text-charcoal">
            Events &amp; <span className="text-burgundy">Catering</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl font-sans text-base leading-relaxed text-muted">
            From extended family milestones in our 8+ guest tents to evening
            doctors or corporate gatherings on the illuminated lawn.
          </p>
        </Container>
      </section>

      <div className="relative h-[42svh] min-h-[260px] w-full overflow-hidden bg-obsidian lg:h-[50vh] lg:max-h-[480px]">
        <Image
          src="/media/photos/08-evening-palms.webp"
          alt="Illuminated coconut palms and evening dining tents set for a group lawn gathering"
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="object-cover object-[78%_55%]"
        />
      </div>

      <section className="bg-obsidian py-20 text-ivory lg:py-28">
        <Container size="narrow">
          <BusinessInquiryForm
            defaultType="private-event"
            heading="Plan Your Gathering"
          />
        </Container>
      </section>
    </main>
  );
}
