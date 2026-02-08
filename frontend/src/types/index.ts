// Type definitions for the Flower Shop application

export interface Bouquet {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  images?: string[];
  colors: string[];
  inStock: boolean;
  featured?: boolean;
  tags?: string[];
  createdAt: string;
}

export interface FlowerOption {
  id: string;
  name: string;
  type: 'Rose' | 'Tulip' | 'Lily' | 'Orchid' | 'Peony' | 'Sunflower' | 'Carnation' | 'Hydrangea';
  color: string;
  price: number;
  image: string;
  inStock: boolean;
}

export interface WrapOption {
  id: string;
  name: string;
  style: string;
  price: number;
  image: string;
}

export interface RibbonOption {
  id: string;
  name: string;
  color: string;
  gradient: string;
  price: number;
}

export interface CustomBouquet {
  flowers: FlowerOption[];
  wrap?: WrapOption;
  ribbon?: RibbonOption;
  message?: string;
  totalPrice: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerContact: string;
  dateNeeded: string;
  bouquetId?: string;
  bouquetName?: string;
  customBouquet?: CustomBouquet;
  totalPrice: number;
  message?: string;
  createdAt: string;
  status: 'pending' | 'confirmed' | 'completed';
}

export interface StockItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  reorderLevel: number;
  supplier?: string;
  category: 'flower' | 'material' | 'accessory';
}

export type ColorFilter = 'All' | 'Pink' | 'Yellow' | 'Purple' | 'White' | 'Mixed';
export type SortOption = 'featured' | 'price-low' | 'price-high' | 'newest';

export interface FilterState {
  search: string;
  priceRange: [number, number];
  sort: SortOption;
  inStock: boolean;
  color: ColorFilter;
}
