export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  isNew?: boolean;
  rating?: number;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  itemCount: number;
}
