import { HeroArrivalSection } from '@/components/sections/HeroArrivalSection';
import { GroveJourneySection } from '@/components/sections/GroveJourneySection';
import { SpatialTableSection } from '@/components/sections/SpatialTableSection';
import { FireGallerySection } from '@/components/sections/FireGallerySection';
import { InvitationSection } from '@/components/sections/InvitationSection';

export default function Home() {
  return (
    <main id="main-content" className="flex flex-1 flex-col overflow-x-clip">
      <HeroArrivalSection />
      <GroveJourneySection />
      <SpatialTableSection />
      <FireGallerySection />
      <InvitationSection />
    </main>
  );
}
