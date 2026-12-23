export interface NavLink {
  label: string;
  href: string;
}

export interface PlatformRating {
  platform: string;
  rating: number;
  count: number;
  note?: string;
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
  coordinates: {
    lat: number;
    lng: number;
  };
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
  logoSrc: string;
  ratings: readonly PlatformRating[];
  amenities: readonly string[];
  popularTopics: readonly { topic: string; mentions: number }[];
  highlights: readonly string[];
}
