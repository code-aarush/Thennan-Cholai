import type { NavLink, RestaurantProfile } from '@/types';

export const RESTAURANT_PROFILE: RestaurantProfile = {
  name: 'Thennan Cholai',
  tamilName: 'தென்னஞ்சோலை',
  tagline: 'Suvaiyin Sorgam',
  tamilTagline: 'சுவையின் சொர்கம்',
  category: 'South Indian & Kongunadu Veg & Non-Veg Dining',
  legalEntity: 'Thennancholai Hotel Private Limited',
  cin: 'U56104TZ2025PTC034660',
  incorporatedDate: '08 May 2025',
  city: 'Coimbatore',
  region: 'Tamil Nadu',
  locality: 'Chinnavedampatti / Saravanampatti',
  landmark: 'Chinnamettupalayam Pirivu',
  streetAddress:
    'No. 6, Oor Gounder Thottam, Velappanaickanpudur, Saravanampatti to Thudiyalur Road, Chinnavedampatti, Coimbatore',
  pinCode: '641049',
  pinCodeNote: 'Listed as 641049 on Swiggy & RoC filings; 641029 on Google Maps',
  plusCode: '3XMF+93 Coimbatore, Tamil Nadu',
  coordinates: {
    lat: 11.0834743,
    lng: 76.9726566,
  },
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Thennan%20Cholai%20Coimbatore&query_place_id=ChIJUY8mFQD3qDsRn8zwotZ7H-k',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=11.0834743,76.9726566&hl=en&z=15&output=embed',
  googlePlaceId: 'ChIJUY8mFQD3qDsRn8zwotZ7H-k',
  phone: '+91 93637 72939',
  phoneHref: 'tel:+919363772939',
  whatsappDigits: '919363772939',
  instagramHandle: '@thennancholai',
  instagramUrl: 'https://www.instagram.com/thennancholai/',
  operatingHours: '11:00 AM - 11:00 PM daily',
  happyHours: '7:00 PM - 10:30 PM daily',
  districtHoursNote: 'Afternoon & evening bookings listed 12:30 PM - 10:30 PM on District',
  costForTwo: '₹500 - ₹600 for two',
  kitchenPledge:
    '100% Cold-Pressed Chekku Oil · No Artificial Colours · No Preservatives',
  logoSrc: '/media/brand/logo.webp',
  ratings: [
    {
      platform: 'Google Maps',
      rating: 4.3,
      count: 1207,
      note: '800 five-star and 213 four-star reviews',
    },
    {
      platform: 'District (Zomato)',
      rating: 4.0,
      count: 26,
      note: '₹500 for two dining benchmark',
    },
  ],
  amenities: [
    'Open-Air Coconut Grove Lawn',
    'Private Tent Pavilions (4-8+ Guests)',
    'Free & Ample Parking Lot',
    'Wheelchair-Accessible Entrance & Seating',
    'Kids Lawn Play Toys & Family Seating',
    'Outdoor Event Projector Screen Wall',
    'Clearly Labelled Vegetarian Dishes',
    'Walk-ins Welcome & Online Table Reservations',
  ],
  popularTopics: [
    { topic: 'Parotta', mentions: 35 },
    { topic: 'Japanese Chicken', mentions: 26 },
    { topic: 'Biryani', mentions: 13 },
    { topic: 'Nallampatti Chicken Rice', mentions: 10 },
    { topic: 'Elaneer Payasam', mentions: 9 },
    { topic: 'Kari Dosa', mentions: 9 },
    { topic: 'Nei Podi Kozhi', mentions: 6 },
    { topic: 'Nool Parotta', mentions: 5 },
  ],
  highlights: [
    'Open-Air Coconut Grove',
    'Private Lawn Tents',
    '100% Cold-Pressed Chekku Oil',
    'Free Ample Parking',
  ],
};

export const PRIMARY_NAV_LINKS: readonly NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Events & Inquiries', href: '/inquiries' },
  { label: 'Contact', href: '/contact' },
];

export const FOOTER_LINKS: readonly NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Digital Menu', href: '/menu' },
  { label: 'Reserve a Table', href: '/reserve' },
  { label: 'Events & Business Inquiries', href: '/inquiries' },
  { label: 'Photo & Reel Gallery', href: '/gallery' },
  { label: 'Location & Hours', href: '/contact' },
];
