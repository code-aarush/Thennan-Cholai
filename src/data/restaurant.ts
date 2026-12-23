import type { NavLink, RestaurantProfile } from '@/types';

export const RESTAURANT_PROFILE: RestaurantProfile = {
  name: 'Thennan Cholai',
  tamilName: 'தென்னஞ்சோலை',
  tagline: 'Suvaiyin Sorgam',
  category: 'Vegetarian & Non-Vegetarian Dining',
  city: 'Coimbatore',
  region: 'Tamil Nadu',
  googlePlaceId: 'ChIJUY8mFQD3qDsRn8zwotZ7H-k',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Thennan%20Cholai%20Coimbatore&query_place_id=ChIJUY8mFQD3qDsRn8zwotZ7H-k',
  instagramHandle: '@thennancholai',
  instagramUrl: 'https://www.instagram.com/thennancholai/',
  streetAddress: null,
  phone: null,
  whatsappNumber: null,
  email: null,
  operatingHours: null,
  logoUrl: '/brand/thennan-cholai-logo.jpg',
  highlights: [
    'Outdoor Garden Dining',
    'Private Tent Seating',
    'Veg & Non-Veg Dining',
  ],
  isDemo: true,
  demoNotice:
    'Demonstration Preview — Menu pricing, street address, contact numbers, and operating hours are pending client confirmation.',
  rightsNotice:
    'Confirm photographer, footage, and music permissions with the client before public production launch.',
};

export const PRIMARY_NAV_LINKS: readonly NavLink[] = [
  { label: 'The Grove', href: '/#act-grove' },
  { label: 'The Table', href: '/#act-table' },
  { label: 'The Fire', href: '/#act-fire' },
  { label: 'Location', href: '/#act-invitation' },
];

export const FOOTER_LINKS: readonly NavLink[] = [
  { label: 'The Arrival', href: '/#act-arrival' },
  { label: 'Enter the Grove', href: '/#act-grove' },
  { label: 'The Table', href: '/#act-table' },
  { label: 'The Fire (Reels)', href: '/#act-fire' },
  { label: 'Location & Visit', href: '/#act-invitation' },
];

