import type { Metadata } from 'next';
import {
  Cormorant_Garamond,
  Noto_Sans_Tamil,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import { ReservationProvider } from '@/components/reservation/ReservationContext';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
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

const notoTamil = Noto_Sans_Tamil({
  subsets: ['tamil'],
  weight: ['400', '500', '600'],
  variable: '--font-noto-tamil',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${RESTAURANT_PROFILE.name} (${RESTAURANT_PROFILE.tamilName}) — ${RESTAURANT_PROFILE.tagline}`,
  description: `Website demonstration for ${RESTAURANT_PROFILE.name} in ${RESTAURANT_PROFILE.city}: outdoor garden dining, private tent seating, traditional South Indian meals, and non-vegetarian specialties.`,
  icons: {
    icon: '/brand/thennan-cholai-logo.jpg',
    apple: '/brand/thennan-cholai-logo.jpg',
  },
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
      <body className="flex min-h-full flex-col bg-cream font-sans text-charcoal">
        <ReservationProvider>
          <Header />
          <div className="flex flex-1 flex-col">{children}</div>
          <Footer />
        </ReservationProvider>
      </body>
    </html>
  );
}
