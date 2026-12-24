export type DietaryType = 'veg' | 'non-veg' | 'egg' | 'beverage-dessert';

export type MenuSource = 'printed-menu' | 'beverage-poster' | 'signage' | 'reel';

export type MenuCategoryId =
  | 'soups'
  | 'veg-starters'
  | 'non-veg-starters'
  | 'egg-varieties'
  | 'tikka-tandoor'
  | 'indian-breads'
  | 'gravy'
  | 'main-course'
  | 'fried-rice-noodles'
  | 'desserts-coolers'
  | 'local-favorites';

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
  priceInr: number | null;
  priceLabel: string | null;
  description: string | null;
  featuredOnHome?: boolean;
  popularTag?: string;
  moodTopLeft?: string;
  moodBottomRight?: string;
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
