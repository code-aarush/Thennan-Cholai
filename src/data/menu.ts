import type { MenuCategory, MenuItem, MenuSpotlight } from '@/types';

export const MENU_CATEGORIES: readonly MenuCategory[] = [
  {
    id: 'traditional-meals',
    name: 'Traditional Meals',
    summary: 'South Indian banana-leaf meals observed on restaurant signage and photography.',
  },
  {
    id: 'biryani-non-veg',
    name: 'Biryani & Non-Veg',
    summary: 'Signature non-vegetarian offerings observed on restaurant signage.',
  },
  {
    id: 'grill-wok',
    name: 'Wok & Specialties',
    summary: 'Featured kitchen specialties observed in official restaurant reels.',
  },
  {
    id: 'juices-desserts',
    name: 'Fresh Juices & Desserts',
    summary: 'Refreshing beverages and desserts observed on signage and reels.',
  },
];

export const MENU_ITEMS: readonly MenuItem[] = [
  {
    id: 'meals',
    name: 'Meals',
    categoryId: 'traditional-meals',
    dietary: 'veg',
    source: 'signage',
    priceInr: null,
    description: null,
    imageSrc: '/media/photos/02-banana-leaf-meal.webp',
    imageAlt: 'Traditional South Indian meal served on a banana leaf at Thennan Cholai',
  },
  {
    id: 'biryani',
    name: 'Biryani',
    categoryId: 'biryani-non-veg',
    dietary: 'non-veg',
    source: 'signage',
    priceInr: null,
    description: null,
  },
  {
    id: 'nallampatti-naatukozhi',
    name: 'Nallampatti Naatukozhi',
    categoryId: 'biryani-non-veg',
    dietary: 'non-veg',
    source: 'signage',
    priceInr: null,
    description: null,
    imageSrc: '/media/photos/04-curry.webp',
    imageAlt: 'House curry dish served at Thennan Cholai',
  },
  {
    id: 'mutton-chukka',
    name: 'Mutton Chukka',
    categoryId: 'biryani-non-veg',
    dietary: 'non-veg',
    source: 'signage',
    priceInr: null,
    description: null,
  },
  {
    id: 'dragon-chicken',
    name: 'Dragon Chicken',
    categoryId: 'grill-wok',
    dietary: 'non-veg',
    source: 'reel',
    priceInr: null,
    description: null,
    imageSrc: '/media/stills/dragon-chicken.jpg',
    imageAlt: 'Dragon Chicken featured in Thennan Cholai reel',
  },
  {
    id: 'fresh-juice',
    name: 'Fresh Juice',
    categoryId: 'juices-desserts',
    dietary: 'beverage-dessert',
    source: 'signage',
    priceInr: null,
    description: null,
  },
  {
    id: 'falooda',
    name: 'Falooda',
    categoryId: 'juices-desserts',
    dietary: 'beverage-dessert',
    source: 'signage',
    priceInr: null,
    description: null,
  },
  {
    id: 'elaneer-payasam',
    name: 'Elaneer Payasam',
    categoryId: 'juices-desserts',
    dietary: 'beverage-dessert',
    source: 'reel',
    priceInr: null,
    description: null,
  },
  {
    id: 'betel-drink',
    name: 'Betel Drink',
    categoryId: 'juices-desserts',
    dietary: 'beverage-dessert',
    source: 'reel',
    priceInr: null,
    description: null,
    imageSrc: '/media/stills/evening-refreshment.jpg',
    imageAlt: 'Evening betel refreshment at Thennan Cholai',
  },
];

const itemNames = (ids: readonly string[]) =>
  MENU_ITEMS.filter((item) => ids.includes(item.id)).map((item) => item.name);

export const MENU_SPOTLIGHTS: readonly MenuSpotlight[] = [
  {
    id: 'banana-leaf-meals',
    title: 'Traditional Banana Leaf Meals',
    badge: 'Vegetarian · Signage',
    badgeVariant: 'veg',
    sourceNote: 'Observed on restaurant signage & photography',
    observedItems: itemNames(['meals']),
    imageSrc: '/media/photos/02-banana-leaf-meal.webp',
    imageAlt: 'Traditional South Indian meal served on a fresh banana leaf',
    summary:
      'Classic South Indian banana-leaf dining served in the open-air garden setting.',
  },
  {
    id: 'dragon-chicken',
    title: 'Dragon Chicken',
    badge: 'Non-Veg · Official Reel',
    badgeVariant: 'non-veg',
    sourceNote: 'Featured in @thennancholai kitchen reel',
    observedItems: itemNames(['dragon-chicken']),
    imageSrc: '/media/stills/dragon-chicken.jpg',
    imageAlt: 'Dragon Chicken prepared in the Thennan Cholai kitchen',
    summary:
      'Signature wok-tossed non-vegetarian specialty showcased in the restaurant’s official reel.',
  },
  {
    id: 'curries-naatukozhi',
    title: 'House Curries & Nallampatti Naatukozhi',
    badge: 'Non-Veg · Signage',
    badgeVariant: 'non-veg',
    sourceNote: 'Observed on restaurant signage & gallery',
    observedItems: itemNames([
      'biryani',
      'nallampatti-naatukozhi',
      'mutton-chukka',
    ]),
    imageSrc: '/media/photos/04-curry.webp',
    imageAlt: 'South Indian house curry prepared at Thennan Cholai',
    summary:
      'Paired alongside Biryani and Mutton Chukka as part of the observed non-vegetarian offerings.',
  },
  {
    id: 'evening-palms-refreshment',
    title: 'Fresh Juice, Falooda & Betel Refreshment',
    badge: 'Beverages & Desserts',
    badgeVariant: 'gold',
    sourceNote: 'Observed on signage & @thennancholai reels',
    observedItems: itemNames([
      'fresh-juice',
      'falooda',
      'elaneer-payasam',
      'betel-drink',
    ]),
    imageSrc: '/media/stills/evening-refreshment.jpg',
    imageAlt: 'Evening betel refreshment at Thennan Cholai',
    summary:
      'Includes Elaneer Payasam, Falooda, Fresh Juice, and after-dinner Betel Drink.',
  },
];

