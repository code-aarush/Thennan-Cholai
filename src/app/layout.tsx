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
  weight: ['300', '400', '500', '600'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const notoSerifTamil = Noto_Serif_Tamil({
  subsets: ['tamil'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-tamil',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: `${RESTAURANT_PROFILE.name} (${RESTAURANT_PROFILE.tamilName}) | ${RESTAURANT_PROFILE.tagline}`,
    template: `%s | ${RESTAURANT_PROFILE.name}`,
  },
  description: `Open-air coconut-grove dining and private tent pavilions in Chinnavedampatti, Coimbatore. South Indian banana-leaf meals, Nallampatti specialties, and 100% cold-pressed chekku oil cooking.`,
  icons: {
    icon: '/brand/thennan-cholai-logo.jpg',
    apple: '/brand/thennan-cholai-logo.jpg',
  },
};

const RESTAURANT_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: RESTAURANT_PROFILE.name,
  alternateName: RESTAURANT_PROFILE.tamilName,
  description: RESTAURANT_PROFILE.category,
  telephone: RESTAURANT_PROFILE.phone,
  priceRange: RESTAURANT_PROFILE.costForTwo,
  servesCuisine: ['South Indian', 'Kongunadu', 'Indian', 'Indo-Chinese'],
  hasMenu: '/menu',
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
  sameAs: [RESTAURANT_PROFILE.instagramUrl, RESTAURANT_PROFILE.googleMapsUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} ${notoSerifTamil.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-cream font-sans text-charcoal">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-obsidian focus:px-5 focus:py-3 focus:font-sans focus:text-sm focus:font-medium focus:text-ivory focus:outline-none focus:ring-2 focus:ring-gold"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(RESTAURANT_JSON_LD).replace(/</g, '\\u003c'),
          }}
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
