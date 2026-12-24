export interface NavLink {
  label: string;
  href: string;
}

export interface RatingEntry {
  platform: string;
  rating: number;
  count: number;
  note: string;
}

export interface PopularTopic {
  topic: string;
  mentions: number;
}

export interface GuestVoice {
  id: string;
  author: string;
  source: string;
  ratingLabel: string;
  quote: string;
}

export interface CourtyardStop {
  id: string;
  numeral: string;
  title: string;
  subtitle: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  inverted?: boolean;
  primaryImage: { src: string; alt: string; objectPosition?: string };
  secondaryImage?: { src: string; alt: string; objectPosition?: string };
}

export interface MonogramPillar {
  letter: string;
  title: string;
  description: string;
}

export interface RestaurantProfile {
  name: string;
  tamilName: string;
  tagline: string;
  tamilTagline: string;
  category: string;
  legalEntity: string;
  cin: string;
  incorporatedDate: string;
  city: string;
  region: string;
  locality: string;
  landmark: string;
  streetAddress: string;
  pinCode: string;
  pinCodeNote: string;
  plusCode: string;
  coordinates: { lat: number; lng: number };
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  googlePlaceId: string;
  phone: string;
  phoneHref: string;
  whatsappDigits: string;
  instagramHandle: string;
  instagramUrl: string;
  operatingHours: string;
  happyHours: string;
  districtHoursNote: string;
  costForTwo: string;
  kitchenPledge: string;
  logoUrl: string;
  ratings: readonly RatingEntry[];
  amenities: readonly string[];
  popularTopics: readonly PopularTopic[];
  highlights: readonly string[];
  isDemo: boolean;
  demoNotice: string;
  rightsNotice: string;
}
