export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  category: string;
  rating: number;
  inStock: boolean;
  isNew?: boolean;
  discount?: number;
}