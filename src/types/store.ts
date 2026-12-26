export type CategoryFilter = 'ALL' | 'OVERSIZED' | 'GRAPHIC' | 'ESSENTIALS' | 'ACID WASH';

export type GarmentSize = 'S' | 'M' | 'L' | 'XL';

export type ColorName = 'Obsidian' | 'Bone' | 'Washed Slate' | 'Olive';

export type DrapePreference = 'tailored' | 'oversized';

export interface ColorOption {
  name: ColorName;
  hex: string;
  ring: string;
  swatchFilter?: string;
}

export interface Product {
  id: string;
  sku: string;
  batch: string;
  name: string;
  shortName: string;
  subtitle: string;
  category: Exclude<CategoryFilter, 'ALL'>;
  tags: Exclude<CategoryFilter, 'ALL'>[];
  price: number;
  gsm: number;
  fit: string;
  fabric: string;
  collar: string;
  printMethod: string;
  modelInfo: string;
  description: string;
  care: string;
  image: string;
  objectPosition?: string;
  colors: ColorOption[];
  defaultColor: ColorName;
  remaining: number;
  sizes: GarmentSize[];
}

export interface CartItem {
  id: string; // composite: productId::color::size
  productId: string;
  name: string;
  image: string;
  color: ColorName;
  size: GarmentSize;
  price: number;
  quantity: number;
  gsm: number;
}

export interface CraftPoint {
  id: number;
  index: string;
  title: string;
  metric: string;
  summary: string;
  detail: string;
  hotspot: {
    x: number;
    y: number;
    labelSide: 'left' | 'right';
  };
}

export interface LookbookEntry {
  id: string;
  lookNumber: string;
  productId: string;
  productLabel: string;
  wearingSize: GarmentSize;
  caption: string;
  image: string;
  objectPosition?: string;
  imgScale?: string;
  aspect: string;
  column: 0 | 1 | 2;
}

export interface ReviewEntry {
  id: string;
  author: string;
  city: string;
  role: string;
  rating: number;
  garment: string;
  sizeWorn: string;
  quote: string;
  date: string;
}

export interface FitRecommendation {
  size: GarmentSize;
  chestCm: number;
  lengthCm: number;
  shoulderCm: number;
  sleeveCm: number;
  note: string;
}
