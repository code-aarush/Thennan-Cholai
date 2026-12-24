import type { Metadata } from 'next';
import Image from 'next/image';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import { Container } from '@/components/ui/Container';
import { GhostCtaButton } from '@/components/ui/GhostCtaButton';
import { KolamWatermark } from '@/components/ui/KolamWatermark';
import { MonogramPillars } from '@/components/about/MonogramPillars';
import { PhilosophyCarousel } from '@/components/about/PhilosophyCarousel';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'The story of Thennan Cholai (தென்னஞ்சோலை) in Chinnavedampatti, Coimbatore: private coconut-grove tent dining, Kongunadu recipes, and 100% cold-pressed chekku oil.',
};

export default function AboutPage() {
  return (
    <main id="main-content" className="flex flex-1 flex-col bg-cream pt-16 lg:pt-[84px]">
      {/* Editorial Hero */}
      <section className="relative overflow-clip pb-16 pt-16 text-center lg:pb-24 lg:pt-24">
        <KolamWatermark className="absolute left-1/2 top-4 w-[380px] -translate-x-1/2 opacity-[0.08] sm:w-[480px]" />
        <Container className="relative z-10">
          <p className="font-tamil text-sm font-medium text-burgundy sm:text-base">
            {RESTAURANT_PROFILE.tamilName} · {RESTAURANT_PROFILE.tamilTagline}
          </p>
          <h1 className="mx-auto mt-4 max-w-4xl font-display text-[clamp(2.85rem,6vw,5rem)] font-medium leading-[1.03] tracking-[-0.02em] text-charcoal">
            South Indian Soul,{' '}
            <span className="text-burgundy">Coimbatore</span> Palms
          </h1>
          <p className="mx-auto mt-6 max-w-2xl font-sans text-base leading-relaxed text-muted sm:text-lg">
            Built as an open-air family dining courtyard along Saravanampatti to
            Thudiyalur Road, blending traditional banana-leaf warmth with calm
            tent pavilions under the palms.
          </p>
        </Container>
      </section>

      {/* Full-bleed golden-hour panorama */}
      <div className="relative h-[46svh] min-h-[300px] w-full overflow-hidden bg-obsidian lg:h-[58vh] lg:max-h-[560px]">
        <Image
          src="/media/photos/09-lawn-golden-hour.webp"
          alt="Golden-hour panorama across white tent rows and coconut palms at Thennan Cholai"
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="object-cover object-[50%_55%]"
        />
      </div>

      {/* Story Manifesto */}
      <section className="bg-cream py-20 text-charcoal lg:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-4 lg:col-span-5">
              <p className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-burgundy">
                Established {RESTAURANT_PROFILE.incorporatedDate}
              </p>
              <h2 className="font-display text-[clamp(2.1rem,3.6vw,3.1rem)] font-medium leading-[1.1] text-charcoal">
                A Courtyard Designed Around Unhurried Dinners
              </h2>
            </div>

            <div className="space-y-5 font-sans text-[15px] leading-relaxed text-muted sm:text-base lg:col-span-7">
              <p>
                Operated by{' '}
                <strong className="font-medium text-charcoal">
                  {RESTAURANT_PROFILE.legalEntity}
                </strong>{' '}
                (CIN:{' '}
                <span className="tabular-nums-data">{RESTAURANT_PROFILE.cin}</span>
                ), Thennan Cholai opened on Oor Gounder Thottam near
                Chinnamettupalayam Pirivu with a straightforward goal: serve
                bold Kongunadu, Nallampatti, South Indian, and Indo-Chinese
                favourites in a quiet garden setting families actually enjoy
                lingering in.
              </p>
              <p>
                Instead of crowded indoor booths, guests gather inside white
                canvas pavilions screened with woven bamboo or along the open
                lawn bordered by coconut trees, ride-on kids toys, and an
                outdoor projection wall for celebrations.
              </p>
              <div className="flex flex-wrap gap-6 pt-3">
                <GhostCtaButton label="Explore Our Menu" href="/menu" />
                <GhostCtaButton label="Reserve a Table" href="/reserve" />
              </div>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="relative aspect-[3/2] overflow-hidden rounded-none bg-sand">
              <Image
                src="/media/photos/06-tent-view.webp"
                alt="Looking out from inside a draped canvas tent toward a central coconut palm"
                fill
                sizes="(min-width: 768px) 48vw, 100vw"
                className="object-cover object-center"
              />
            </div>
            <div className="relative aspect-[3/2] overflow-hidden rounded-none bg-sand">
              <Image
                src="/media/photos/15-group-tent-dining.webp"
                alt="Extended group pavilion dining table prepared with fresh banana leaves"
                fill
                sizes="(min-width: 768px) 48vw, 100vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Dark Monogram Pillars Stepper */}
      <MonogramPillars />

      {/* Light Philosophy Carousel */}
      <PhilosophyCarousel />

      {/* Verified Amenities Hairline Grid */}
      <section className="border-t border-sand-border bg-sand/55 py-20 text-charcoal lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              <h2 className="font-display text-3xl font-medium text-charcoal sm:text-4xl">
                Courtyard Amenities
              </h2>
              <p className="font-sans text-sm leading-relaxed text-muted">
                Verified facilities listed on our Chinnavedampatti Google Maps
                and Swiggy Dineout profiles.
              </p>
            </div>
            <ul className="grid grid-cols-1 gap-x-8 gap-y-0 sm:grid-cols-2 lg:col-span-8">
              {RESTAURANT_PROFILE.amenities.map((item) => (
                <li
                  key={item}
                  className="border-t border-sand-border py-4 font-sans text-sm font-medium text-charcoal sm:text-[15px]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </main>
  );
}
