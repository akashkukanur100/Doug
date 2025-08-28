import { faker } from '@faker-js/faker';
import { Product, Category, User, Review } from '../types';

// Generate mock categories
export const categories: Category[] = [
  {
    id: '1',
    name: 'Electronics',
    slug: 'electronics',
    image: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=400&h=300&fit=crop',
    productCount: 245
  },
  {
    id: '2',
    name: 'Fashion',
    slug: 'fashion',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop',
    productCount: 523
  },
  {
    id: '3',
    name: 'Home & Garden',
    slug: 'home-garden',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
    productCount: 189
  },
  {
    id: '4',
    name: 'Sports & Fitness',
    slug: 'sports-fitness',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
    productCount: 156
  },
  {
    id: '5',
    name: 'Beauty & Health',
    slug: 'beauty-health',
    image: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400&h=300&fit=crop',
    productCount: 234
  },
  {
    id: '6',
    name: 'Books & Media',
    slug: 'books-media',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop',
    productCount: 312
  }
];

// Generate mock products
export const products: Product[] = Array.from({ length: 50 }, (_, index) => {
  const category = faker.helpers.arrayElement(categories);
  const originalPrice = faker.number.float({ min: 50, max: 500, fractionDigits: 2 });
  const discount = faker.datatype.boolean() ? faker.number.int({ min: 10, max: 50 }) : 0;
  const price = discount > 0 ? originalPrice * (1 - discount / 100) : originalPrice;
  
  return {
    id: (index + 1).toString(),
    name: faker.commerce.productName(),
    price: parseFloat(price.toFixed(2)),
    originalPrice: discount > 0 ? parseFloat(originalPrice.toFixed(2)) : undefined,
    discount: discount > 0 ? discount : undefined,
    image: `https://images.unsplash.com/photo-${faker.number.int({ min: 1500000000000, max: 1700000000000 })}?w=400&h=400&fit=crop&auto=format`,
    images: Array.from({ length: 3 }, () => 
      `https://images.unsplash.com/photo-${faker.number.int({ min: 1500000000000, max: 1700000000000 })}?w=600&h=600&fit=crop&auto=format`
    ),
    category: category.name,
    brand: faker.company.name(),
    rating: faker.number.float({ min: 3.5, max: 5, fractionDigits: 1 }),
    reviewCount: faker.number.int({ min: 10, max: 500 }),
    description: faker.commerce.productDescription(),
    specifications: {
      'Material': faker.commerce.productMaterial(),
      'Weight': `${faker.number.float({ min: 0.1, max: 5, fractionDigits: 1 })} kg`,
      'Dimensions': `${faker.number.int({ min: 10, max: 50 })} x ${faker.number.int({ min: 10, max: 50 })} x ${faker.number.int({ min: 5, max: 20 })} cm`,
      'Color': faker.color.human(),
      'Brand': faker.company.name()
    },
    sizes: faker.datatype.boolean() ? ['XS', 'S', 'M', 'L', 'XL'] : undefined,
    colors: faker.datatype.boolean() ? ['Red', 'Blue', 'Green', 'Black', 'White'] : undefined,
    stock: faker.number.int({ min: 0, max: 100 }),
    isNewArrival: faker.datatype.boolean({ probability: 0.2 }),
    isTrending: faker.datatype.boolean({ probability: 0.3 }),
    tags: faker.helpers.arrayElements(['bestseller', 'new', 'sale', 'premium', 'eco-friendly'], { min: 1, max: 3 })
  };
});

// Generate mock user
export const currentUser: User = {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  phone: '+1234567890',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&auto=format',
  addresses: [
    {
      id: '1',
      name: 'Home',
      street: '123 Main Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA',
      isDefault: true
    }
  ],
  wishlist: ['1', '3', '7', '12'],
  rewardPoints: 2500,
  membershipLevel: 'premium',
  dailyLoginStreak: 7
};

// Generate mock reviews
export const reviews: Review[] = Array.from({ length: 100 }, (_, index) => ({
  id: (index + 1).toString(),
  userId: faker.string.uuid(),
  userName: faker.person.fullName(),
  userAvatar: `https://images.unsplash.com/photo-${faker.number.int({ min: 1500000000000, max: 1700000000000 })}?w=50&h=50&fit=crop&auto=format`,
  productId: faker.helpers.arrayElement(products).id,
  rating: faker.number.int({ min: 1, max: 5 }),
  comment: faker.lorem.paragraph(),
  createdAt: faker.date.recent({ days: 30 }),
  helpful: faker.number.int({ min: 0, max: 20 })
}));
