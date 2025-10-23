export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Classic Leather Jacket',
    price: 149.99,
    image: 'https://cdn.fynd.com/v2/falling-surf-7c8bb8/fyprod/wrkr/products/pictures/item/free/original/000000410499092004/jD16RqXjMT-1.jpg',
    description: 'A timeless classic for any occasion. Made from 100% genuine leather.',
    category: 'Jackets',
  },
  {
    id: 2,
    name: 'Slim Fit Jeans',
    price: 89.99,
    image: 'https://imagescdn.louisphilippe.com/img/app/product/7/739120-14703270.jpg?auto=format&w=390',
    description: 'Comfortable and stylish slim fit jeans. Perfect for a casual look.',
    category: 'Pants',
  },
  {
    id: 3,
    name: 'Casual Cotton T-Shirt',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
    description: 'Soft and breathable cotton t-shirt for everyday wear.',
    category: 'T-Shirts',
  },
  {
    id: 4,
    name: 'Running Sneakers',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
    description: 'Lightweight and comfortable running shoes with excellent grip.',
    category: 'Shoes',
  },
  {
    id: 5,
    name: 'Wool Pullover Sweater',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400',
    description: 'Cozy wool sweater perfect for cold weather.',
    category: 'Sweaters',
  },
  {
    id: 6,
    name: 'Designer Sunglasses',
    price: 159.99,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400',
    description: 'Stylish UV-protected sunglasses with premium frames.',
    category: 'Accessories',
  },
  {
    id: 7,
    name: 'Formal Dress Shirt',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1564859228273-274232fdb516?w=400',
    description: 'Professional dress shirt perfect for business meetings.',
    category: 'Shirts',
  },
  {
    id: 8,
    name: 'Canvas Backpack',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    description: 'Durable canvas backpack with multiple compartments.',
    category: 'Bags',
  },
  {
    id: 9,
    name: 'Summer Floral Dress',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400',
    description: 'Light and breezy floral dress perfect for summer occasions.',
    category: 'Dresses',
  },
  {
    id: 10,
    name: 'Wireless Bluetooth Headphones',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    description: 'High-quality wireless headphones with noise cancellation.',
    category: 'Electronics',
  },
  {
    id: 11,
    name: 'Leather Wallet',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400',
    description: 'Premium leather wallet with RFID protection.',
    category: 'Accessories',
  },
  {
    id: 12,
    name: 'Athletic Shorts',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1506629905607-0d3d714e4689?w=400',
    description: 'Breathable athletic shorts for workouts and sports.',
    category: 'Shorts',
  }
];