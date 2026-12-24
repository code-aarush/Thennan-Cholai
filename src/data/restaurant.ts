import type {
  CourtyardStop,
  GuestVoice,
  MonogramPillar,
  NavLink,
  RestaurantProfile,
} from '@/types';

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
  districtHoursNote:
    'Afternoon & evening bookings listed 12:30 PM - 10:30 PM on District',
  costForTwo: '₹500 - ₹600 for two',
  kitchenPledge:
    '100% Cold-Pressed Chekku Oil · No Artificial Colours · No Preservatives',
  logoUrl: '/brand/thennan-cholai-logo.jpg',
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
    'Walk-ins Welcome & Table Requests',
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
  isDemo: true,
  demoNotice:
    'Frontend preview built with publicly listed Chinnavedampatti details and printed dine-in prices. Confirm final hours, PIN code, and licensing before production launch.',
  rightsNotice:
    'Photographer, footage, and music permissions to be confirmed with the client before public production launch.',
};

/** 3 + 3 Bilateral Header Symmetry around centered logo */
export const HEADER_LEFT_LINKS: readonly NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Gallery', href: '/gallery' },
];

export const HEADER_RIGHT_LINKS: readonly NavLink[] = [
  { label: 'Menu', href: '/menu' },
  { label: 'Contact', href: '/contact' },
  { label: 'Reserve', href: '/reserve' },
];

export const ALL_NAV_LINKS: readonly NavLink[] = [
  ...HEADER_LEFT_LINKS,
  ...HEADER_RIGHT_LINKS,
  { label: 'Events & Catering', href: '/inquiries' },
];

/** Top-aligned symmetrical 3-column dark footer link groups */
export const FOOTER_LEFT_LINKS: readonly NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Menu', href: '/menu' },
  { label: 'Gallery', href: '/gallery' },
];

export const FOOTER_RIGHT_LINKS: readonly NavLink[] = [
  { label: 'Reserve a Table', href: '/reserve' },
  { label: 'Events & Catering', href: '/inquiries' },
  { label: 'Contact & Hours', href: '/contact' },
  { label: 'Directions', href: RESTAURANT_PROFILE.googleMapsUrl },
];

/**
 * 10 verified guest voices & summary highlights grounded exclusively in
 * Google Maps (4.3/5, 1,207 reviews), District (4.0/5, 26 ratings), and r/Coimbatore.
 */
export const GUEST_VOICES: readonly GuestVoice[] = [
  {
    id: 'voice-mahesh',
    author: 'Mahesh Ramachandran',
    source: 'Google Maps',
    ratingLabel: '5.0 / 5',
    quote:
      'Delicious food, impeccable service, and unique tent-like dining areas, especially at night.',
  },
  {
    id: 'voice-divakar',
    author: 'Divakar',
    source: 'District (Zomato)',
    ratingLabel: '5.0 / 5',
    quote: 'Nallampatti dishes were excellent.',
  },
  {
    id: 'voice-sunder',
    author: 'sunder s.m',
    source: 'Google Maps',
    ratingLabel: '5.0 / 5',
    quote:
      'Attentive hospitality from Murugesan, polite service, thoughtful signature dish suggestions, and hot food served right to the table.',
  },
  {
    id: 'voice-kanna',
    author: 'Kanna',
    source: 'District (Zomato)',
    ratingLabel: '5.0 / 5',
    quote: 'Quick service, comfortable parking area, and a nice ambience.',
  },
  {
    id: 'voice-neeraj',
    author: 'Neeraj Prakash',
    source: 'Google Maps',
    ratingLabel: '4.0 / 5',
    quote:
      'Really enjoyed the Nei Podi Kozhi, Chicken and Mutton Curry Dosa, Nallampatti Chicken Rice, lemon and panneer Goli Soda, and the private tent setup.',
  },
  {
    id: 'voice-nirmal',
    author: 'u/Nirmal00001',
    source: 'Reddit · r/Coimbatore',
    ratingLabel: 'Community Pick',
    quote:
      'A favourite family dinner spot in Saravanampatti with open space that kids enjoy.',
  },
  {
    id: 'voice-okphrase',
    author: 'u/Ok_Phrase_374',
    source: 'Reddit · r/Coimbatore',
    ratingLabel: 'Community Pick',
    quote:
      'Recommended for relaxed family dinners beneath the coconut palms with children.',
  },
  {
    id: 'voice-topic-parotta',
    author: 'Google Maps Review Summary',
    source: '35+ Guest Mentions',
    ratingLabel: 'Most Mentioned',
    quote:
      'Parotta (35 mentions), Nool Parotta (5), and authentic Kongu flavours lead diner favourites alongside spicy house gravies.',
  },
  {
    id: 'voice-topic-nonveg',
    author: 'Google Maps Review Summary',
    source: '49+ Guest Mentions',
    ratingLabel: 'Signature Picks',
    quote:
      'Japanese Chicken (26 mentions), Biryani (13), Nallampatti Chicken Rice (10), and Nei Podi Kozhi (6) stand out across repeat visits.',
  },
  {
    id: 'voice-topic-finish',
    author: 'Google Maps Review Summary',
    source: '18+ Guest Mentions',
    ratingLabel: 'Crowd Favourites',
    quote:
      'Chilled Elaneer Payasam (9 mentions), Kari Dosa (9), and Brownie with Ice Cream (3) are the top finishes praised by diners.',
  },
];

export const COURTYARD_STOPS: readonly CourtyardStop[] = [
  {
    id: 'stop-2025',
    numeral: '2025',
    title: 'Chinnavedampatti',
    subtitle: 'Chinnamettupalayam Pirivu · Coimbatore',
    description:
      'Incorporated in May 2025 on Oor Gounder Thottam along the Saravanampatti to Thudiyalur corridor, built as an open-air South Indian and Kongunadu dining garden.',
    ctaLabel: 'Get Directions',
    ctaHref: RESTAURANT_PROFILE.googleMapsUrl,
    primaryImage: {
      src: '/media/photos/07-entrance.webp',
      alt: 'Twilight entrance and Tamil signage of Thennan Cholai on Saravanampatti to Thudiyalur Road',
      objectPosition: '58% 62%',
    },
    secondaryImage: {
      src: '/media/photos/13-tent-dusk-row.webp',
      alt: 'Warm twilight row of dining tents beneath coconut palms beside the timber entrance wall',
      objectPosition: '50% 50%',
    },
  },
  {
    id: 'stop-lawn',
    numeral: '01',
    title: 'The Coconut Grove Lawn',
    subtitle: 'Open-Air Family Dining & Play Space',
    description:
      'A manicured green corridor framed by tall coconut palms, cool evening breezes, ride-on kids toys, and quiet spacing tailored for family dinners.',
    ctaLabel: 'Reserve the Lawn',
    ctaHref: '/reserve',
    primaryImage: {
      src: '/media/photos/05-garden-daylight.webp',
      alt: 'Daylight wide view of the green coconut-grove lawn flanked by white dining tents',
      objectPosition: '50% 58%',
    },
    secondaryImage: {
      src: '/media/photos/09-lawn-golden-hour.webp',
      alt: 'Golden-hour panorama across Thennan Cholai tent rows and coconut palms',
      objectPosition: '50% 55%',
    },
  },
  {
    id: 'stop-tents',
    numeral: '02',
    title: 'Private Tent Pavilions',
    subtitle: 'Bamboo Screens · Banana-Leaf Service',
    description:
      'Raised canvas A-frame tents lined with woven bamboo blinds, ceiling fans, warm chandelier lights, and granite tables laid with fresh banana leaves.',
    ctaLabel: 'Book a Private Tent',
    ctaHref: '/reserve',
    inverted: true,
    primaryImage: {
      src: '/media/photos/03-tent-dining.webp',
      alt: 'Illuminated private tent dining pavilion at Thennan Cholai at night',
      objectPosition: '50% 45%',
    },
    secondaryImage: {
      src: '/media/photos/14-tent-interior-setup.webp',
      alt: 'Granite table inside a private tent set with banana leaves and steel tumblers',
      objectPosition: '42% 60%',
    },
  },
  {
    id: 'stop-events',
    numeral: '03',
    title: 'Group Tents & Lawn Events',
    subtitle: '8+ Guest Pavilions · Outdoor Projector Wall',
    description:
      'Long granite group pavilions for extended families, birthday dinners, and doctors or corporate meets backed by our white lawn projection wall and free parking.',
    ctaLabel: 'Plan Your Gathering',
    ctaHref: '/inquiries',
    primaryImage: {
      src: '/media/photos/15-group-tent-dining.webp',
      alt: 'Extended group dining tent table prepared with banana leaves for 8+ guests',
      objectPosition: '50% 50%',
    },
    secondaryImage: {
      src: '/media/photos/08-evening-palms.webp',
      alt: 'Evening coconut palms and illuminated lawn tents ready for group gatherings',
      objectPosition: '78% 55%',
    },
  },
];

export const MONOGRAM_PILLARS: readonly MonogramPillar[] = [
  {
    letter: 'T',
    title: 'Tradition on Banana Leaf',
    description:
      'South Indian meals and Kongunadu specialties served with the warmth of fresh banana leaves, steel tumblers, and unhurried hospitality.',
  },
  {
    letter: 'H',
    title: 'Honest Ingredients',
    description:
      'Printed directly on our menu pledge: 100% cold-pressed chekku oil, no artificial colours, and no preservatives.',
  },
  {
    letter: 'E',
    title: 'Evening Grove Calm',
    description:
      'Quiet open-air seating beneath swaying coconut palms along Chinnamettupalayam Pirivu with ambient lantern lighting after dusk.',
  },
  {
    letter: 'N',
    title: 'Nallampatti Roots',
    description:
      'Bold village-style Nallampatti chicken, naatukozhi, mutton, and Pallipalayam roasts cooked to order for Coimbatore palates.',
  },
  {
    letter: 'N',
    title: 'No Rush for Families',
    description:
      'Kids ride-on lawn toys, generous free parking, and wheelchair-accessible walkways built for multi-generation dinners.',
  },
  {
    letter: 'A',
    title: 'All Around the Table',
    description:
      'Private bamboo tents for four, extended group pavilions for eight or more, and an outdoor projection lawn for celebrations.',
  },
  {
    letter: 'N',
    title: 'Neighbourhood Favourite',
    description:
      'Rated 4.3 out of 5 across 1,207 Google Maps reviews since opening in Chinnavedampatti in 2025.',
  },
];
