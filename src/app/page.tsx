import { CulinaryCollageSection } from '@/components/sections/CulinaryCollageSection';
import { GuestVoicesSection } from '@/components/sections/GuestVoicesSection';
import { HeritageVisionSection } from '@/components/sections/HeritageVisionSection';
import { HeroArrivalSection } from '@/components/sections/HeroArrivalSection';
import { HorizontalTimelineSection } from '@/components/sections/HorizontalTimelineSection';
import { PhotoMosaicSection } from '@/components/sections/PhotoMosaicSection';
import { SpatialTableSection } from '@/components/sections/SpatialTableSection';

export default function Home() {
  return (
    <main id="main-content" className="block w-full bg-cream">
      <HeroArrivalSection />
      <CulinaryCollageSection />
      <HeritageVisionSection />
      <SpatialTableSection />
      <PhotoMosaicSection />
      <HorizontalTimelineSection />
      <GuestVoicesSection />
    </main>
  );
}
