export type DietaryType = 'veg' | 'non-veg' | 'egg' | 'beverage-dessert';

export type MenuSource =
  | 'printed-card'
  | 'signage'
  | 'reel'
  | 'review-verified';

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
  /** Formatted INR display string from official menu card (e.g., "₹235 / ₹275 / ₹320") */
  priceLabel: string | null;
  /** Base numeric price for sorting/reference when single price applies */
  priceInr: number | null;
  description: string | null;
  featuredOnHome?: boolean;
  popularTag?: string;
  imageSrc?: string;
  imageAlt?: string;
}
