import type { Metadata } from 'next';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { KolamDivider } from '@/components/ui/KolamDivider';
import { MenuExplorer } from '@/components/menu/MenuExplorer';

export const metadata: Metadata = {
  title: 'Digital Menu',
  description: `Browse the verified dine-in menu and prices for ${RESTAURANT_PROFILE.name} in Chinnavedampatti, Coimbatore: Nallampatti specialties, Pallipalayam chicken, tandoor, breads, biriyani, and coolers.`,
};

export default function MenuPage() {
  return (
    <main id="main-content" className="flex-1 bg-white-canvas py-12 md:py-20">
      <Container>
        <div className="flex flex-col justify-between gap-6 border-b border-peach-border pb-10 lg:flex-row lg:items-end">
          <SectionHeading
            tamilLabel="உணவுப் பட்டியல்"
            eyebrow="Dine-In Menu & Pricing"
            title="South Indian, Kongunadu & Tandoor Kitchen"
            description="Every item and INR price below is compiled from our Chinnavedampatti dine-in menu cards, signage, and seasonal counter favorites."
          />
          <div className="flex flex-wrap gap-3">
            <Button href="/reserve" variant="primary" size="md">
              Reserve a Table
            </Button>
            <Button href="/inquiries" variant="outline" size="md">
              Bulk / Catering Quote
            </Button>
          </div>
        </div>

        <div className="pt-8">
          <KolamDivider variant="red" />
        </div>

        <div className="mt-8">
          <MenuExplorer />
        </div>
      </Container>
    </main>
  );
}
