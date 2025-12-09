export interface Variant {
  id: string;
  size: string;
  color: string;
  stock: number;
  sku: string;
}

export interface Review {
  id: string;
  username: string;
  rating: number;
  text: string;
  date: string;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  category: 'Running' | 'Casual' | 'Formal' | 'Boots';
  images: string[];
  variants: Variant[];
  reviews: Review[];
  features: string[];
}

export interface CartItem {
  id: string;
  product: Product;
  variant: Variant;
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'customer';
}

export interface Order {
  id: string;
  userId: string;
  date: string;
  total: number;
  status: 'Processing' | 'Shipped' | 'Delivered';
  items: CartItem[];
  shippingAddress: {
    name: string;
    line1: string;
    city: string;
    zip: string;
  };
}