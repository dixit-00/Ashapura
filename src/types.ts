export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  description: string;
  features: string[];
  inStock: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface Category {
  id: string;
  name: string;
  iconName: string;
  image: string;
  description: string;
}

export interface FilterState {
  category: string;
  priceRange: [number, number];
  searchQuery: string;
  sortBy: 'featured' | 'price-low' | 'price-high' | 'rating';
}
