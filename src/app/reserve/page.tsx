import type { Metadata } from 'next';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { KolamDivider } from '@/components/ui/KolamDivider';
import { ReservationPageClient } from '@/components/reservation/ReservationPageClient';

export const metadata: Metadata = {
  title: 'Reserve a Table or Private Tent',
  description: `Book an open-air lawn table or private bamboo tent at ${RESTAURANT_PROFILE.name} in Chinnavedampatti, Coimbatore. Open daily ${RESTAURANT_PROFILE.operatingHours}.`,
};

export default function ReservePage() {
  return (
    <main id="main-content" className="flex-1 bg-white-canvas py-12 md:py-20">
      <Container>
        <div className="border-b border-peach-border pb-10">
          <SectionHeading
            tamilLabel="இருக்கை முன்பதிவு"
            eyebrow={`Open Daily ${RESTAURANT_PROFILE.operatingHours}`}
            title="Reserve a Table or Private Tent"
            description={`Choose between open-air coconut lawn seating or private bamboo-screened tent pavilions at our Chinnavedampatti dining garden. Happy Hours run ${RESTAURANT_PROFILE.happyHours}.`}
          />
        </div>

        <div className="pt-8">
          <KolamDivider variant="red" />
        </div>

        <div className="mt-8">
          <ReservationPageClient />
        </div>
      </Container>
    </main>
  );
}
