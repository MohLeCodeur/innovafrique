export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  features: string[];
  detailedDescription: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
}