import type { Category, Product } from "../../types/store";

export interface ProductQuery {
  category?: string;
  search?: string;
}

export interface StoreApi {
  getProducts(query?: ProductQuery): Promise<Product[]>;
  getCategories(): Promise<Category[]>;
}
