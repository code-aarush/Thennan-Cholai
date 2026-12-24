import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { GhostCtaButton } from '@/components/ui/GhostCtaButton';

export function CulinaryCollageSection() {
  return (
    <section
      id="culinary-collage"
      aria-labelledby="collage-heading"
      className="relative z-20 bg-cream py-24 text-charcoal lg:py-36"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* Left column (1-4): Two-tone serif headline + lower-left kolam-framed curry */}
          <div className="flex flex-col justify-between gap-12 lg:col-span-4">
            <div className="space-y-4">
              <h2
                id="collage-heading"
                className="font-display text-[clamp(2.25rem,3.6vw,3.1rem)] font-medium leading-[1.08] tracking-[-0.015em] text-charcoal"
              >
                <span className="text-burgundy">Tradition</span> on a Banana
                Leaf, Warmth Beneath the Palms
              </h2>
            </div>

            <div className="relative mx-auto flex h-56 w-56 items-center justify-center rounded-full bg-burgundy sm:h-64 sm:w-64 lg:mx-0 lg:mt-auto lg:h-68 lg:w-68">
              <Image
                src="/brand/sikku-kolam-rosette.svg"
                alt=""
                width={272}
                height={272}
                unoptimized
                loading="lazy"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 h-full w-full scale-[1.02] opacity-90"
              />
              <div className="relative z-20 h-36 w-36 overflow-hidden rounded-full border border-peach-glow/40 sm:h-44 sm:w-44">
                <Image
                  src="/media/photos/04-curry.webp"
                  alt="Hammered copper bowl of spiced Kongu curry garnished with red chillies and curry leaves"
                  fill
                  sizes="(min-width: 1024px) 220px, 200px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Center column (5-8): Dominant sharp-edged vertical portrait */}
          <div className="lg:col-span-4">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-none bg-sand">
              <Image
                src="/media/stills/dragon-chicken.jpg"
                alt="Glazed wok-tossed Dragon Chicken garnished with roasted sesame and scallions"
                fill
                sizes="(min-width: 1024px) 34vw, 100vw"
                className="object-cover object-[50%_58%]"
              />
            </div>
          </div>

          {/* Right column (9-12): Overlapping sharp landscape dish + concise story copy + Ghost CTA */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-4">
            <div className="relative z-10 aspect-[3/2] w-full overflow-hidden rounded-none bg-sand lg:-ml-24 lg:mt-10 lg:w-[calc(100%+6rem)] xl:-ml-32 xl:w-[calc(100%+8rem)]">
              <Image
                src="/media/photos/16-pallipalayam-chicken.webp"
                alt="Kongu-style Pallipalayam Chicken in a hammered copper bowl with red chillies and curry leaves"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-center"
              />
            </div>

            <div className="max-w-sm space-y-6 lg:pl-4">
              <p className="font-sans text-[15px] leading-relaxed text-muted sm:text-base">
                Along Chinnamettupalayam Pirivu in Coimbatore, Thennan Cholai
                pairs rustic Nallampatti and Kongunadu dishes cooked in 100%
                cold-pressed chekku oil with bamboo-screened private tents on an
                open coconut lawn.
              </p>
              <GhostCtaButton label="Our Story" href="/about" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
