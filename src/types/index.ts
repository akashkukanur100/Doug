export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  images?: string[];
  category: string;
  brand: string;
  rating: number;
  reviewCount: number;
  description: string;
  specifications: Record<string, string>;
  sizes?: string[];
  colors?: string[];
  stock: number;
  isNewArrival?: boolean;
  isTrending?: boolean;
  tags: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  addresses: Address[];
  wishlist: string[];
  rewardPoints: number;
  membershipLevel: 'free' | 'premium';
  dailyLoginStreak: number;
  isAdmin?: boolean;
}

export interface Address {
  id: string;
  name: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
  size?: string;
  color?: string;
  price: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  totalAmount: number;
  status: 'placed' | 'packed' | 'shipped' | 'out-for-delivery' | 'delivered';
  createdAt: Date;
  estimatedDelivery: Date;
  shippingAddress: Address;
  paymentMethod: string;
  trackingNumber?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  productCount: number;
  subcategories?: Category[];
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  productId: string;
  rating: number;
  comment: string;
  createdAt: Date;
  helpful: number;
}

export interface ProductFilters {
  categories: string[];
  priceRange: [number, number];
  brands: string[];
  sizes: string[];
  colors: string[];
  rating: number;
  inStock: boolean;
}

export interface SortOption {
  value: string;
  label: string;
}
