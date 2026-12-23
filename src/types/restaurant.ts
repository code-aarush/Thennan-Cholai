export interface NavLink {
  label: string;
  href: string;
}

export interface RestaurantProfile {
  name: string;
  tamilName: string;
  tagline: string;
  category: string;
  city: string;
  region: string;
  googleMapsUrl: string;
  googlePlaceId: string;
  instagramHandle: string;
  instagramUrl: string;
  /** Pending client input fields represented honestly as null */
  streetAddress: string | null;
  phone: string | null;
  whatsappNumber: string | null;
  email: string | null;
  operatingHours: string | null;
  logoUrl: string | null;
  highlights: readonly string[];
  isDemo: boolean;
  demoNotice: string;
  rightsNotice: string;
}

