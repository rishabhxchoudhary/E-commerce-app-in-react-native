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
  // ... add more products as desired
];