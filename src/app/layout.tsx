import type { Metadata } from 'next';
import {
  Cormorant_Garamond,
  Noto_Serif_Tamil,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import { ReservationProvider } from '@/components/reservation/ReservationContext';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const notoTamil = Noto_Serif_Tamil({
  subsets: ['tamil'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-tamil',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: `${RESTAURANT_PROFILE.name} (${RESTAURANT_PROFILE.tamilName}) | ${RESTAURANT_PROFILE.tagline} · Coimbatore`,
    template: `%s | ${RESTAURANT_PROFILE.name} (${RESTAURANT_PROFILE.tamilName})`,
  },
  description:
    'Open-air coconut-grove and private tent dining in Chinnavedampatti, Coimbatore. South Indian banana-leaf meals, Kongu Nallampatti specialties cooked in 100% cold-pressed chekku oil, and private lawn event bookings.',
};

const RESTAURANT_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: RESTAURANT_PROFILE.name,
  alternateName: RESTAURANT_PROFILE.tamilName,
  slogan: RESTAURANT_PROFILE.tagline,
  servesCuisine: ['South Indian', 'Kongunadu', 'North Indian', 'Indo-Chinese'],
  priceRange: RESTAURANT_PROFILE.costForTwo,
  telephone: RESTAURANT_PROFILE.phone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: RESTAURANT_PROFILE.streetAddress,
    addressLocality: RESTAURANT_PROFILE.city,
    addressRegion: RESTAURANT_PROFILE.region,
    postalCode: RESTAURANT_PROFILE.pinCode,
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: RESTAURANT_PROFILE.coordinates.lat,
    longitude: RESTAURANT_PROFILE.coordinates.lng,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '11:00',
      closes: '23:00',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: RESTAURANT_PROFILE.ratings[0]?.rating ?? 4.3,
    ratingCount: RESTAURANT_PROFILE.ratings[0]?.count ?? 1207,
    bestRating: 5,
    worstRating: 1,
  },
  hasMap: RESTAURANT_PROFILE.googleMapsUrl,
  sameAs: [RESTAURANT_PROFILE.instagramUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} ${notoTamil.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white-canvas font-sans text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-red-brand focus:px-4 focus:py-2.5 focus:font-sans focus:text-sm focus:font-medium focus:text-ivory focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-peach-glow"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(RESTAURANT_JSON_LD) }}
        />
        <ReservationProvider>
          <Header />
          <div className="flex flex-1 flex-col">{children}</div>
          <Footer />
        </ReservationProvider>
      </body>
    </html>
  );
}
