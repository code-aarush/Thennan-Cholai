import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { GhostCtaButton } from '@/components/ui/GhostCtaButton';

interface MosaicTile {
  src: string;
  alt: string;
  objectPosition?: string;
}

const ROW_ONE_TILES: readonly MosaicTile[] = [
  {
    src: '/media/photos/01-garden-at-night.webp',
    alt: 'Illuminated coconut-grove dining lawn and private tents at night',
  },
  {
    src: '/media/photos/02-banana-leaf-meal.webp',
    alt: 'Traditional South Indian banana-leaf meal with copper bowls and brass tumbler',
  },
];

const ROW_TWO_TILES: readonly MosaicTile[] = [
  {
    src: '/media/photos/03-tent-dining.webp',
    alt: 'Private bamboo-screened dining tent lit warmly after dusk',
  },
  {
    src: '/media/photos/14-tent-interior-setup.webp',
    alt: 'Granite dining table set with banana leaves, steel tumblers, and printed menu',
    objectPosition: '42% 60%',
  },
  {
    src: '/media/photos/06-tent-view.webp',
    alt: 'View across the green lawn from inside a draped canvas tent',
  },
  {
    src: '/media/photos/12-tent-sunlit-lawn.webp',
    alt: 'Sunlit row of white A-frame dining tents along the palm walkway',
  },
];

const ROW_THREE_TILES: readonly MosaicTile[] = [
  {
    src: '/media/photos/15-group-tent-dining.webp',
    alt: 'Extended group dining tent table laid with banana leaves for eight or more guests',
  },
  {
    src: '/media/photos/16-pallipalayam-chicken.webp',
    alt: 'Kongu-style Pallipalayam Chicken garnished with red chillies and curry leaves',
  },
  {
    src: '/media/stills/wok.jpg',
    alt: 'Cashew-tossed wok starter sizzling over an open kitchen flame',
    objectPosition: '50% 62%',
  },
  {
    src: '/media/photos/18-tent-pavilion-front.webp',
    alt: 'Front elevation of a wide private tent pavilion under coconut palm shade',
  },
];

const ALL_TILES: readonly MosaicTile[] = [
  ...ROW_ONE_TILES,
  ...ROW_TWO_TILES,
  ...ROW_THREE_TILES,
];

function TileLink({ tile }: { tile: MosaicTile }) {
  return (
    <Link
      href="/gallery"
      aria-label={`View gallery photo: ${tile.alt}`}
      className="group relative block aspect-square w-full overflow-hidden rounded-none bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
    >
      <Image
        src={tile.src}
        alt={tile.alt}
        fill
        sizes="(min-width: 1024px) 24vw, (min-width: 768px) 25vw, 78vw"
        style={{ objectPosition: tile.objectPosition ?? '50% 50%' }}
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    </Link>
  );
}

export function PhotoMosaicSection() {
  return (
    <section
      id="courtyard-mosaic"
      aria-labelledby="mosaic-heading"
      className="bg-cream py-20 text-charcoal lg:py-32"
    >
      <Container size="wide">
        {/* Desktop 2 + 4 + 4 sharp editorial mosaic */}
        <div className="hidden space-y-4 md:block">
          {/* Row 1: 2 photos left + open cream heading block right */}
          <div className="grid grid-cols-4 gap-4">
            {ROW_ONE_TILES.map((tile) => (
              <TileLink key={tile.src} tile={tile} />
            ))}
            <div className="col-span-2 flex flex-col justify-center space-y-5 px-6 lg:px-12">
              <h2
                id="mosaic-heading"
                className="font-display text-[clamp(2.1rem,3.6vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.015em] text-charcoal"
              >
                Moments Across <span className="text-burgundy">the Courtyard</span>
              </h2>
              <p className="max-w-md font-sans text-[15px] leading-relaxed text-muted">
                Daylight lawn corridors, banana-leaf tables laid inside bamboo
                tents, and sizzling Kongu plates straight from the wok.
              </p>
              <div>
                <GhostCtaButton label="View Full Gallery" href="/gallery" />
              </div>
            </div>
          </div>

          {/* Row 2: 4 sharp tiles */}
          <div className="grid grid-cols-4 gap-4">
            {ROW_TWO_TILES.map((tile) => (
              <TileLink key={tile.src} tile={tile} />
            ))}
          </div>

          {/* Row 3: 4 sharp tiles */}
          <div className="grid grid-cols-4 gap-4">
            {ROW_THREE_TILES.map((tile) => (
              <TileLink key={tile.src} tile={tile} />
            ))}
          </div>
        </div>

        {/* Mobile: heading + horizontal snap strip */}
        <div className="space-y-8 md:hidden">
          <div className="space-y-4">
            <h2 className="font-display text-4xl font-medium leading-[1.08] tracking-[-0.015em] text-charcoal">
              Moments Across <span className="text-burgundy">the Courtyard</span>
            </h2>
            <p className="font-sans text-[15px] leading-relaxed text-muted">
              Daylight lawn corridors, bamboo tents laid with banana leaves, and
              plates straight from the kitchen wok.
            </p>
            <GhostCtaButton label="View Full Gallery" href="/gallery" />
          </div>

          <div
            className="no-scrollbar -mx-5 flex touch-pan-x snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2"
            role="region"
            aria-label="Courtyard photo gallery strip"
          >
            {ALL_TILES.map((tile) => (
              <div
                key={tile.src}
                className="w-[78vw] max-w-[320px] shrink-0 snap-center"
              >
                <TileLink tile={tile} />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
