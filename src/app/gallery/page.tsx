import type { Metadata } from 'next';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { KolamDivider } from '@/components/ui/KolamDivider';
import { GalleryExperience } from '@/components/gallery/GalleryExperience';

export const metadata: Metadata = {
  title: 'Photo & Video Gallery',
  description: `Explore photographs of the coconut-grove lawn, private tent pavilions, banana-leaf dishes, and 9:16 kitchen reels from ${RESTAURANT_PROFILE.name}, Coimbatore.`,
};

export default function GalleryPage() {
  return (
    <main id="main-content" className="flex-1 bg-white-canvas py-12 md:py-20">
      <Container>
        <div className="border-b border-peach-border pb-10">
          <SectionHeading
            tamilLabel="புகைப்படங்கள் மற்றும் காணொளிகள்"
            eyebrow={`Photography & Reels · ${RESTAURANT_PROFILE.instagramHandle}`}
            title="Inside the Grove, Tents & Kitchen"
            description="Authentic photographs from our Chinnavedampatti dining lawn alongside official 9:16 Instagram reels and Coimbatore food-creator walkthroughs."
          />
        </div>

        <div className="pt-8">
          <KolamDivider variant="red" />
        </div>

        <div className="mt-8">
          <GalleryExperience />
        </div>
      </Container>
    </main>
  );
}
