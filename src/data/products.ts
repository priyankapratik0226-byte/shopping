export interface Product {
  id: string;
  name: string;
  price: number;
}

export const PRODUCTS: Product[] = [
  { id: '1', name: 'Apple', price: 30 },
  { id: '2', name: 'Banana', price: 10 },
  { id: '3', name: 'Milk', price: 60 },
];
