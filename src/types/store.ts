export type ProductCategory =
  | "Single Origin"
  | "Blend"
  | "Decaf"
  | "Capsules"
  | "Accessories"
  | "Merch"
  | "Tea";

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  origin: string;
  price: number; // EUR in catalog data
  rating: number;
  stock: number;
  description: string;
  image: string;
  gallery?: string[];
  longDescription?: string;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  title?: string;
  text: string;
}

export interface Category {
  id: string;
  title: string;
  description: string;
  image: string;
}
