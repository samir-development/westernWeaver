import type { Product, Category } from './types';

export const categories: Category[] = [
  { id: '1', name: 'Boots', slug: 'boots' },
  { id: '2', name: 'Hats', slug: 'hats' },
  { id: '3', name: 'Shirts', slug: 'shirts' },
  { id: '4', name: 'Belts', slug: 'belts' },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'The Rancher Leather Boot',
    slug: 'the-rancher-leather-boot',
    description:
      "Crafted from full-grain leather, The Rancher is the quintessential cowboy boot. Its classic stitching and durable construction make it perfect for a day on the ranch or a night on the town. A timeless piece of Western heritage.",
    price: 249.99,
    images: ['https://placehold.co/600x600.png', 'https://placehold.co/600x600.png', 'https://placehold.co/600x600.png'],
    category: 'Boots',
    options: {
      sizes: ['8', '9', '10', '11', '12'],
      colors: ['Brown', 'Black'],
    },
    reviews: { rating: 4.5, count: 120 },
  },
  {
    id: '2',
    name: 'Durango Felt Cowboy Hat',
    slug: 'durango-felt-cowboy-hat',
    description:
      "The Durango is a classic cattleman crown hat made from 100% fine wool felt. Featuring a traditional brim and a leather sweatband, it offers both iconic style and all-day comfort. Protect yourself from the sun in true Western fashion.",
    price: 120.0,
    images: ['https://placehold.co/600x600.png', 'https://placehold.co/600x600.png'],
    category: 'Hats',
    options: {
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Stone', 'Charcoal'],
    },
    reviews: { rating: 4.8, count: 88 },
  },
  {
    id: '3',
    name: 'Laredo Plaid Western Shirt',
    slug: 'laredo-plaid-western-shirt',
    description:
      'A modern take on the classic Western shirt. The Laredo features a timeless plaid pattern, pearl snap buttons, and a comfortable, breathable cotton fabric. An essential for any Western wardrobe.',
    price: 69.5,
    images: ['https://placehold.co/600x600.png', 'https://placehold.co/600x600.png'],
    category: 'Shirts',
    options: {
      sizes: ['M', 'L', 'XL', 'XXL'],
      colors: ['Red Plaid', 'Blue Plaid'],
    },
    reviews: { rating: 4.2, count: 215 },
  },
  {
    id: '4',
    name: 'Tooled Leather Belt',
    slug: 'tooled-leather-belt',
    description:
      "Hand-tooled from genuine leather, this belt showcases intricate floral patterns and is finished with a striking silver-plated buckle. It's a statement piece that embodies the artistry of the West.",
    price: 95.0,
    images: ['https://placehold.co/600x600.png'],
    category: 'Belts',
    options: {
      sizes: ['32', '34', '36', '38', '40'],
      colors: ['Tan', 'Dark Brown'],
    },
    reviews: { rating: 4.9, count: 95 },
  },
  {
    id: '5',
    name: 'Sierra Suede Work Boot',
    slug: 'sierra-suede-work-boot',
    description:
      'Built for durability and comfort, the Sierra work boot features a rugged suede exterior, a cushioned insole, and a slip-resistant outsole. It combines practical function with a touch of rustic style.',
    price: 189.99,
    images: ['https://placehold.co/600x600.png', 'https://placehold.co/600x600.png'],
    category: 'Boots',
    options: {
      sizes: ['9', '10', '10.5', '11', '13'],
      colors: ['Sand', 'Chocolate'],
    },
    reviews: { rating: 4.6, count: 74 },
  },
  {
    id: '6',
    name: 'The Gus Crown Hat',
    slug: 'the-gus-crown-hat',
    description:
      'Inspired by classic Western films, The Gus features a distinctive high crown and a wide, flat brim. Made from sturdy straw for warm weather, it\'s both a functional and iconic accessory.',
    price: 85.0,
    images: ['https://placehold.co/600x600.png'],
    category: 'Hats',
    options: {
      sizes: ['M', 'L'],
      colors: ['Natural', 'Ivory'],
    },
    reviews: { rating: 4.4, count: 52 },
  },
   {
    id: '7',
    name: 'Denim Pearl Snap Shirt',
    slug: 'denim-pearl-snap-shirt',
    description:
      'The essential denim Western shirt. Made from rugged, pre-washed denim for a soft, broken-in feel from day one. Features classic yokes, pearl snaps, and dual chest pockets. A true workhorse of a shirt.',
    price: 78.00,
    images: ['https://placehold.co/600x600.png', 'https://placehold.co/600x600.png'],
    category: 'Shirts',
    options: {
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Light Wash', 'Dark Wash'],
    },
    reviews: { rating: 4.7, count: 189 },
  },
  {
    id: '8',
    name: 'Ranger Rope Buckle Belt',
    slug: 'ranger-rope-buckle-belt',
    description:
      'A simple yet elegant leather belt featuring a unique rope-edge silver buckle. Versatile enough for everyday wear, this belt adds a subtle touch of western flair to any outfit.',
    price: 75.00,
    images: ['https://placehold.co/600x600.png'],
    category: 'Belts',
    options: {
      sizes: ['32', '34', '36', '38', '40', '42'],
      colors: ['Black', 'Brown'],
    },
    reviews: { rating: 4.5, count: 65 },
  },
];
