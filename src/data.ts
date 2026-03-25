import { Product, Category } from './types';

export const categories: Category[] = [
  {
    id: 'c1',
    name: 'Women Fashion',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=800',
    itemCount: 120
  },
  {
    id: 'c2',
    name: 'Men Fashion',
    image: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&q=80&w=800',
    itemCount: 85
  },
  {
    id: 'c3',
    name: 'Accessories',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=800',
    itemCount: 230
  },
  {
    id: 'c4',
    name: 'Footwear',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800',
    itemCount: 64
  }
];

export const featuredProducts: Product[] = [
  {
    id: 'p1',
    name: 'Classic White Sneaker',
    price: 89.00,
    originalPrice: 120.00,
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=600',
    category: 'Footwear',
    isNew: true,
    rating: 4.5
  },
  {
    id: 'p2',
    name: 'Minimalist Leather Watch',
    price: 145.00,
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=600',
    category: 'Accessories',
    rating: 5.0
  },
  {
    id: 'p3',
    name: 'Cotton Blend Sweater',
    price: 55.00,
    originalPrice: 75.00,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=600',
    category: 'Men Fashion',
    rating: 4.2
  },
  {
    id: 'p4',
    name: 'Designer Sunglasses',
    price: 199.00,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=600',
    category: 'Accessories',
    isNew: true,
    rating: 4.8
  },
  {
    id: 'p5',
    name: 'Denim Jacket',
    price: 110.00,
    image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&q=80&w=600',
    category: 'Women Fashion',
    rating: 4.6
  },
  {
    id: 'p6',
    name: 'Canvas Tote Bag',
    price: 35.00,
    originalPrice: 45.00,
    image: 'https://images.unsplash.com/photo-1597589827317-4c6d6e0a90bd?auto=format&fit=crop&q=80&w=600',
    category: 'Accessories',
    rating: 4.1
  },
  {
    id: 'p7',
    name: 'Running Shoes',
    price: 130.00,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600',
    category: 'Footwear',
    isNew: true,
    rating: 4.9
  },
  {
    id: 'p8',
    name: 'Wool Fedora Hat',
    price: 65.00,
    image: 'https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?auto=format&fit=crop&q=80&w=600',
    category: 'Accessories',
    rating: 4.3
  }
];
