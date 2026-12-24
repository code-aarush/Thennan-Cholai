import type { Metadata } from 'next';
import Image from 'next/image';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import { Container } from '@/components/ui/Container';
import { KolamWatermark } from '@/components/ui/KolamWatermark';
import { MenuExplorer } from '@/components/menu/MenuExplorer';

export const metadata: Metadata = {
  title: 'Dine-In Menu',
  description:
    'Printed dine-in menu and INR prices for Thennan Cholai, Coimbatore: Pallipalayam Chicken, Nallampatti specialties, Biryani, Tandoor, Parotta, and Coolers.',
};

export default function MenuPage() {
  return (
    <main id="main-content" className="flex flex-1 flex-col bg-cream pt-16 lg:pt-[84px]">
      {/* Editorial Hero over subtle kolam watermark */}
      <section className="relative overflow-clip pb-14 pt-16 text-center lg:pb-20 lg:pt-24">
        <KolamWatermark className="absolute left-1/2 top-4 w-[360px] -translate-x-1/2 opacity-[0.08] sm:w-[460px]" />
        <Container className="relative z-10">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-burgundy">
            {RESTAURANT_PROFILE.kitchenPledge}
          </p>
          <h1 className="mx-auto mt-4 max-w-4xl font-display text-[clamp(2.9rem,6vw,5rem)] font-medium leading-[1.03] tracking-[-0.02em] text-charcoal">
            The Dine-In <span className="text-burgundy">Menu</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl font-sans text-base leading-relaxed text-muted">
            Printed dine-in INR prices from our Chinnavedampatti food menu
            cards and Sips &amp; Coolers board. Average spend:{' '}
            <span className="tabular-nums-data font-medium text-charcoal">
              {RESTAURANT_PROFILE.costForTwo}
            </span>
            . Bar listings are omitted to keep this preview family-dining
            focused.
          </p>
        </Container>
      </section>

      {/* Full-bleed culinary banner */}
      <div className="relative h-[42svh] min-h-[260px] w-full overflow-hidden bg-obsidian lg:h-[50vh] lg:max-h-[480px]">
        <Image
          src="/media/photos/02-banana-leaf-meal.webp"
          alt="Traditional South Indian banana-leaf meal with copper bowls and brass tumbler"
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="object-cover object-center"
        />
      </div>

      <MenuExplorer />
    </main>
  );
}
