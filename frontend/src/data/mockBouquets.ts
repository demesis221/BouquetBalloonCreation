import { Bouquet } from '../types';

export const mockBouquets: Bouquet[] = [
  {
    id: 'b1',
    name: 'Garden Romance',
    description: 'A dreamy blend of soft pink roses and delicate white lilies, wrapped in elegant cream paper. Perfect for expressing timeless romance.',
    price: 850,
    image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=800&q=80',
      'https://images.unsplash.com/photo-1606631834912-e6aa371547d1?w=800&q=80'
    ],
    colors: ['Pink', 'White'],
    inStock: true,
    featured: true,
    tags: ['romantic', 'elegant', 'premium'],
    createdAt: '2026-02-01T10:00:00Z'
  },
  {
    id: 'b2',
    name: 'Sunshine Meadow',
    description: 'Bright yellow sunflowers and cheerful daisies arranged in a rustic style. Brings warmth and joy to any occasion.',
    price: 650,
    image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&q=80',
    colors: ['Yellow', 'White'],
    inStock: true,
    featured: true,
    tags: ['cheerful', 'bright', 'casual'],
    createdAt: '2026-02-02T10:00:00Z'
  },
  {
    id: 'b3',
    name: 'Lavender Dreams',
    description: 'Enchanting purple orchids paired with soft lavender sprigs. A sophisticated choice for elegant celebrations.',
    price: 950,
    image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=800&q=80',
    colors: ['Purple'],
    inStock: true,
    featured: true,
    tags: ['elegant', 'luxury', 'modern'],
    createdAt: '2026-02-03T10:00:00Z'
  },
  {
    id: 'b4',
    name: 'Pure Elegance',
    description: 'Classic white roses and calla lilies in a minimalist arrangement. Timeless beauty for sophisticated moments.',
    price: 780,
    image: 'https://images.unsplash.com/photo-1487070183336-b863922373d4?w=800&q=80',
    colors: ['White'],
    inStock: true,
    featured: false,
    tags: ['classic', 'minimalist', 'wedding'],
    createdAt: '2026-02-04T10:00:00Z'
  },
  {
    id: 'b5',
    name: 'Sunset Passion',
    description: 'Vibrant mix of coral roses, orange tulips, and pink peonies. A stunning burst of warm colors.',
    price: 920,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    colors: ['Pink', 'Yellow', 'Mixed'],
    inStock: true,
    featured: true,
    tags: ['vibrant', 'colorful', 'bold'],
    createdAt: '2026-02-05T10:00:00Z'
  },
  {
    id: 'b6',
    name: 'Blush Garden',
    description: 'Soft blush roses combined with eucalyptus and baby\'s breath. Romantic and delicate arrangement.',
    price: 720,
    image: 'https://images.unsplash.com/photo-1535483102974-ad2e22a6c369?w=800&q=80',
    colors: ['Pink', 'White'],
    inStock: false,
    featured: false,
    tags: ['romantic', 'soft', 'natural'],
    createdAt: '2026-02-06T10:00:00Z'
  },
  {
    id: 'b7',
    name: 'Royal Bouquet',
    description: 'Deep purple and burgundy roses with gold accents. A luxurious choice for special occasions.',
    price: 1100,
    image: 'https://images.unsplash.com/photo-1550890356-5a506891d4db?w=800&q=80',
    colors: ['Purple', 'Mixed'],
    inStock: true,
    featured: false,
    tags: ['luxury', 'bold', 'regal'],
    createdAt: '2026-02-07T10:00:00Z'
  },
  {
    id: 'b8',
    name: 'Spring Awakening',
    description: 'Fresh tulips in pastel shades with seasonal greenery. Celebrates the beauty of spring.',
    price: 680,
    image: 'https://images.unsplash.com/photo-1583937443569-4c8c6b90ccf7?w=800&q=80',
    colors: ['Pink', 'Yellow', 'Mixed'],
    inStock: true,
    featured: false,
    tags: ['seasonal', 'fresh', 'colorful'],
    createdAt: '2026-02-08T10:00:00Z'
  },
  {
    id: 'b9',
    name: 'Vintage Rose',
    description: 'Antique-style roses in muted tones with dried flowers. Perfect for a vintage aesthetic.',
    price: 820,
    image: 'https://images.unsplash.com/photo-1591886960571-74d43a9d4166?w=800&q=80',
    colors: ['Pink', 'White'],
    inStock: true,
    featured: false,
    tags: ['vintage', 'rustic', 'unique'],
    createdAt: '2026-01-25T10:00:00Z'
  },
  {
    id: 'b10',
    name: 'Tropical Paradise',
    description: 'Exotic orchids and bird of paradise flowers in a bold arrangement. Makes a striking statement.',
    price: 980,
    image: 'https://images.unsplash.com/photo-1606225457115-9b0de873c5db?w=800&q=80',
    colors: ['Purple', 'Yellow', 'Mixed'],
    inStock: false,
    featured: false,
    tags: ['exotic', 'bold', 'tropical'],
    createdAt: '2026-01-20T10:00:00Z'
  },
  {
    id: 'b11',
    name: 'Ivory Classic',
    description: 'Pristine white hydrangeas and roses in a sophisticated arrangement. Ideal for weddings and formal events.',
    price: 890,
    image: 'https://images.unsplash.com/photo-1455659817273-f96807779a2a?w=800&q=80',
    colors: ['White'],
    inStock: true,
    featured: false,
    tags: ['wedding', 'formal', 'classic'],
    createdAt: '2026-01-15T10:00:00Z'
  },
  {
    id: 'b12',
    name: 'Coral Charm',
    description: 'Charming coral peonies with soft greenery. A fresh and modern take on classic florals.',
    price: 750,
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80',
    colors: ['Pink', 'Mixed'],
    inStock: true,
    featured: false,
    tags: ['modern', 'fresh', 'trendy'],
    createdAt: '2026-01-10T10:00:00Z'
  }
];
