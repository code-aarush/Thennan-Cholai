export type DietaryType = 'veg' | 'non-veg' | 'beverage-dessert';

export type MenuSource = 'signage' | 'reel';

export type MenuCategoryId =
  | 'traditional-meals'
  | 'biryani-non-veg'
  | 'grill-wok'
  | 'juices-desserts';

export interface MenuCategory {
  id: MenuCategoryId;
  name: string;
  summary: string;
}

export interface MenuItem {
  id: string;
  name: string;
  categoryId: MenuCategoryId;
  dietary: DietaryType;
  source: MenuSource;
  /** Unknown prices preserved as null until client confirmation */
  priceInr: number | null;
  /** Unknown descriptions preserved as null until client confirmation */
  description: string | null;
  imageSrc?: string;
  imageAlt?: string;
}

export interface MenuSpotlight {
  id: string;
  title: string;
  badge: string;
  badgeVariant: 'veg' | 'non-veg' | 'gold';
  sourceNote: string;
  observedItems: readonly string[];
  imageSrc: string;
  imageAlt: string;
  summary: string;
}

