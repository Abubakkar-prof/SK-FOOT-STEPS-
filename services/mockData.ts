import { Product, Order } from '../types';

const generateMockProducts = (): Product[] => {
  const categories = ['Running', 'Casual', 'Formal', 'Boots'] as const;
  const products: Product[] = [];

  for (let i = 1; i <= 25; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const price = Math.floor(Math.random() * (300 - 80) + 80);
    
    products.push({
      id: `prod_${i}`,
      title: `SoleCraft ${category} Series ${i}`,
      slug: `solecraft-${category.toLowerCase()}-series-${i}`,
      shortDescription: `Premium ${category.toLowerCase()} footwear designed for comfort and durability.`,
      description: `Experience the ultimate in style and performance with the SoleCraft ${category} Series ${i}. Crafted from ethically sourced materials and featuring our patented CloudWalk technology, these shoes are designed to keep you moving comfortably all day long.`,
      price: price,
      category: category,
      features: ['Breathable Mesh Upper', 'Memory Foam Insole', 'Anti-slip Rubber Outsole', 'Lightweight Construction'],
      images: [
        `https://picsum.photos/seed/shoe${i}a/800/800`,
        `https://picsum.photos/seed/shoe${i}b/800/800`,
        `https://picsum.photos/seed/shoe${i}c/800/800`,
      ],
      variants: [
        { id: `v_${i}_1`, size: '8', color: 'Black', stock: 10, sku: `SC-${i}-BLK-8` },
        { id: `v_${i}_2`, size: '9', color: 'Black', stock: 5, sku: `SC-${i}-BLK-9` },
        { id: `v_${i}_3`, size: '10', color: 'White', stock: 8, sku: `SC-${i}-WHT-10` },
      ],
      reviews: [
        { id: `r_${i}_1`, username: 'Alex D.', rating: 5, text: 'Best shoes I have ever owned.', date: '2023-10-15' },
        { id: `r_${i}_2`, username: 'Sam K.', rating: 4, text: 'Very comfortable but runs slightly small.', date: '2023-11-02' },
      ]
    });
  }
  return products;
};

export const products = generateMockProducts();

export const mockOrders: Order[] = [
  {
    id: 'ord_123456',
    userId: 'user_1',
    date: '2023-12-01',
    total: 245,
    status: 'Delivered',
    items: [],
    shippingAddress: { name: 'John Doe', line1: '123 Main St', city: 'New York', zip: '10001' }
  },
  {
    id: 'ord_789012',
    userId: 'user_1',
    date: '2023-12-05',
    total: 120,
    status: 'Shipped',
    items: [],
    shippingAddress: { name: 'John Doe', line1: '123 Main St', city: 'New York', zip: '10001' }
  }
];

export const getProducts = async (): Promise<Product[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(products), 500); // Simulate network latency
  });
};

export const getProductBySlug = async (slug: string): Promise<Product | undefined> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(products.find(p => p.slug === slug)), 300);
  });
};