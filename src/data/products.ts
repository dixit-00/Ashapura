import type { Product, Category } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: 'fashion',
    name: 'Ethnic & Fashion',
    iconName: 'ShoppingBag',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80',
    description: 'Premium handcrafted sarees, lehengas & modern ethnic wear'
  },
  {
    id: 'jewelry',
    name: 'Jewelry & Ornaments',
    iconName: 'Gem',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80',
    description: 'Traditional kundan, gold-plated and silver designer jewelry'
  },
  {
    id: 'handicrafts',
    name: 'Artisan Handicrafts',
    iconName: 'Palette',
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80',
    description: 'Royal brassware, painted pottery & heritage artifacts'
  },
  {
    id: 'home',
    name: 'Home & Decor',
    iconName: 'Home',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80',
    description: 'Luxury tapestries, embroidered cushions & scented candles'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Royal Heritage Banarasi Silk Saree',
    category: 'fashion',
    price: 4999,
    originalPrice: 7999,
    rating: 4.9,
    reviewCount: 128,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
    description: 'Handwoven in pure zari silk, featuring intricate golden motifs inspired by royal heritage motifs.',
    features: ['100% Pure Silk', 'Zari Embroidered Border', 'Includes Matching Unstitched Blouse Piece', 'Dry Clean Only'],
    inStock: true,
    isNew: true,
    isFeatured: true
  },
  {
    id: 'prod-2',
    name: 'Kundan & Pearl Statement Necklace Set',
    category: 'jewelry',
    price: 2499,
    originalPrice: 3499,
    rating: 4.8,
    reviewCount: 94,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
    description: 'Exquisite Kundan stone studded choker set with freshwater pearl drops and matching earrings.',
    features: ['24k Gold Plated Brass', 'Hypoallergenic Finish', 'Adjustable Dori Closure', 'Handcrafted by Master Artisans'],
    inStock: true,
    isFeatured: true
  },
  {
    id: 'prod-3',
    name: 'Antique Engraved Brass Diya & Urli',
    category: 'handicrafts',
    price: 1899,
    originalPrice: 2299,
    rating: 4.7,
    reviewCount: 56,
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80',
    description: 'Solid brass decor centerpiece handcrafted with floral engravings, ideal for festive home decor.',
    features: ['Heavyweight Pure Brass', 'Anti-Tarnish Lacquer Coating', 'Diameter: 10 Inches', 'Hand Carved'],
    inStock: true,
    isFeatured: true
  },
  {
    id: 'prod-4',
    name: 'Hand-Embroidered Velvet Cushion Covers Set',
    category: 'home',
    price: 1299,
    originalPrice: 1799,
    rating: 4.6,
    reviewCount: 42,
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
    description: 'Set of 5 premium royal velvet cushion covers embellished with zari threadwork and tassels.',
    features: ['Set of 5 Covers (16x16 inch)', 'Rich Royal Blue Velvet', 'Hidden Zipper Closure', 'Soft Touch Texture'],
    inStock: true,
    isNew: true
  },
  {
    id: 'prod-5',
    name: 'Designer Bandhani Silk Kurta Set',
    category: 'fashion',
    price: 3299,
    originalPrice: 4499,
    rating: 4.8,
    reviewCount: 77,
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80',
    description: 'Vibrant red Bandhani tie-dye Kurta paired with pants and organza dupatta with gota patti border.',
    features: ['Breathable Chanderi Silk', 'Hand Tie-Dye Technique', 'Tailored Comfort Fit', 'Includes Dupatta & Trousers'],
    inStock: true,
    isFeatured: true
  },
  {
    id: 'prod-6',
    name: 'Vintage Oxidized Silver Temple Jhumkas',
    category: 'jewelry',
    price: 899,
    originalPrice: 1299,
    rating: 4.9,
    reviewCount: 215,
    image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80',
    description: 'Classic peacock theme temple jhumkas in oxidized 925 sterling silver style finish with tiny bells.',
    features: ['925 Silver Look Finish', 'Lightweight Ergonomic Wire', 'Intricate Peacock Details', 'Tarnish-Resistant'],
    inStock: true,
    isNew: true
  },
  {
    id: 'prod-7',
    name: 'Hand-Painted Blue Pottery Vase',
    category: 'handicrafts',
    price: 1599,
    originalPrice: 1999,
    rating: 4.7,
    reviewCount: 38,
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80',
    description: 'Authentic Jaipur blue pottery decorative vase hand-painted with traditional cobalt floral patterns.',
    features: ['Quartz Stone Powder Ceramic', 'Glazed Weatherproof Finish', 'Height: 12 Inches', '100% Eco-Friendly'],
    inStock: true
  },
  {
    id: 'prod-8',
    name: 'Handspun Pashmina Shawl with Sozni Work',
    category: 'fashion',
    price: 8999,
    originalPrice: 11999,
    rating: 5.0,
    reviewCount: 64,
    image: 'https://images.unsplash.com/photo-1606760227091-3dd850d492a6?auto=format&fit=crop&w=800&q=80',
    description: 'Ultra-luxurious hand-woven Pashmina cashmere shawl adorned with needlework Sozni embroidery.',
    features: ['100% Grade-A Pashmina', 'Extremely Soft & Warm', 'Certificate of Authenticity Included', 'Heritage Heirloom Piece'],
    inStock: true,
    isFeatured: true
  }
];
