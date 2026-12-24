import { GUEST_VOICES, RESTAURANT_PROFILE } from '@/data/restaurant';
import { Container } from '@/components/ui/Container';
import { GhostCtaButton } from '@/components/ui/GhostCtaButton';
import type { GuestVoice } from '@/types';

function VoiceCard({ voice }: { voice: GuestVoice }) {
  return (
    <figure className="rounded-none bg-sand p-7 sm:p-9">
      <blockquote className="font-display text-[clamp(1.35rem,2vw,1.7rem)] font-medium leading-[1.32] text-muted">
        &ldquo;{voice.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-6 flex flex-wrap items-baseline justify-between gap-2 border-t border-sand-border pt-4">
        <span className="font-sans text-sm font-medium text-charcoal">
          {voice.author}
        </span>
        <span className="tabular-nums-data font-sans text-xs tracking-[0.06em] text-burgundy">
          {voice.source} · {voice.ratingLabel}
        </span>
      </figcaption>
    </figure>
  );
}

export function GuestVoicesSection() {
  const leftColumnVoices = GUEST_VOICES.filter((_, idx) => idx % 2 === 0);
  const rightColumnVoices = GUEST_VOICES.filter((_, idx) => idx % 2 === 1);
  const googleRating = RESTAURANT_PROFILE.ratings[0];
  const districtRating = RESTAURANT_PROFILE.ratings[1];

  return (
    <section
      id="guest-voices"
      aria-labelledby="guest-voices-heading"
      className="relative z-20 bg-cream py-24 text-charcoal lg:py-36"
      style={{ overflowX: 'clip' }}
    >
      <Container size="wide">
        {/* Desktop 3-column staggered layout with sticky center anchor */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left column (5 borderless #F5E6D6 cards) */}
          <div className="col-span-4 space-y-10">
            {leftColumnVoices.map((voice) => (
              <VoiceCard key={voice.id} voice={voice} />
            ))}
          </div>

          {/* Center sticky column */}
          <div className="col-span-4 lg:sticky lg:top-32 lg:self-start">
            <div className="space-y-6 px-2 text-center">
              <p className="font-tamil text-sm font-medium text-burgundy">
                {RESTAURANT_PROFILE.tamilName}
              </p>
              <h2
                id="guest-voices-heading"
                className="font-display text-[clamp(2.4rem,3.6vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.015em] text-charcoal"
              >
                Voices from the <span className="text-burgundy">Table</span>
              </h2>
              <p className="font-sans text-[15px] leading-relaxed text-muted">
                Publicly shared feedback and top dish highlights from{' '}
                <span className="tabular-nums-data font-medium text-charcoal">
                  {googleRating.rating} / 5
                </span>{' '}
                across{' '}
                <span className="tabular-nums-data font-medium text-charcoal">
                  {googleRating.count.toLocaleString('en-IN')}
                </span>{' '}
                {googleRating.platform} reviews and{' '}
                <span className="tabular-nums-data font-medium text-charcoal">
                  {districtRating.rating} / 5
                </span>{' '}
                on {districtRating.platform}.
              </p>
              <div className="pt-2">
                <GhostCtaButton label="Reserve a Table" href="/reserve" />
              </div>
            </div>
          </div>

          {/* Right column (5 staggered cards offset downward) */}
          <div className="col-span-4 mt-24 space-y-10">
            {rightColumnVoices.map((voice) => (
              <VoiceCard key={voice.id} voice={voice} />
            ))}
          </div>
        </div>

        {/* Mobile / Tablet clean stacked layout */}
        <div className="space-y-12 lg:hidden">
          <div className="mx-auto max-w-xl space-y-4 text-center">
            <p className="font-tamil text-sm font-medium text-burgundy">
              {RESTAURANT_PROFILE.tamilName}
            </p>
            <h2 className="font-display text-4xl font-medium leading-[1.08] text-charcoal sm:text-5xl">
              Voices from the <span className="text-burgundy">Table</span>
            </h2>
            <p className="font-sans text-[15px] leading-relaxed text-muted">
              <span className="tabular-nums-data font-medium text-charcoal">
                {googleRating.rating} / 5
              </span>{' '}
              across{' '}
              <span className="tabular-nums-data font-medium text-charcoal">
                {googleRating.count.toLocaleString('en-IN')}
              </span>{' '}
              {googleRating.platform} reviews and{' '}
              <span className="tabular-nums-data font-medium text-charcoal">
                {districtRating.rating} / 5
              </span>{' '}
              on {districtRating.platform}.
            </p>
            <div className="pt-1">
              <GhostCtaButton label="Reserve a Table" href="/reserve" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {GUEST_VOICES.map((voice) => (
              <VoiceCard key={voice.id} voice={voice} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
