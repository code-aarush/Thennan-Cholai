import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { KolamWatermark } from '@/components/ui/KolamWatermark';
import { GalleryExperience } from '@/components/gallery/GalleryExperience';

export const metadata: Metadata = {
  title: 'Gallery & Reels',
  description:
    'Photos and vertical kitchen reels from Thennan Cholai in Chinnavedampatti, Coimbatore: coconut-grove lawn, private bamboo tents, and Kongu specialties.',
};

export default function GalleryPage() {
  return (
    <main id="main-content" className="flex flex-1 flex-col bg-cream pt-16 lg:pt-[84px]">
      <section className="relative overflow-clip pb-14 pt-16 text-center lg:pb-20 lg:pt-24">
        <KolamWatermark className="absolute left-1/2 top-4 w-[360px] -translate-x-1/2 opacity-[0.08] sm:w-[460px]" />
        <Container className="relative z-10">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-burgundy">
            18 Photos · 2 Kitchen Stills · 4 Reels
          </p>
          <h1 className="mx-auto mt-4 max-w-4xl font-display text-[clamp(2.9rem,6vw,5rem)] font-medium leading-[1.03] tracking-[-0.02em] text-charcoal">
            Inside the <span className="text-burgundy">Courtyard</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl font-sans text-base leading-relaxed text-muted">
            Daylight lawn rows, bamboo-screened tents after dusk, banana-leaf
            service, and short kitchen reels. Video reels load only when opened.
          </p>
        </Container>
      </section>

      <GalleryExperience />
    </main>
  );
}
