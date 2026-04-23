import { categories, products } from "../../data/mockStore";
import type { StoreApi, ProductQuery } from "./contracts";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const filterProducts = (query?: ProductQuery) => {
  if (!query) {
    return products;
  }

  return products.filter((product) => {
    const categoryMatch = query.category
      ? product.category.toLowerCase() === query.category.toLowerCase()
      : true;
    const searchMatch = query.search
      ? `${product.name} ${product.origin}`
          .toLowerCase()
          .includes(query.search.toLowerCase())
      : true;
    return categoryMatch && searchMatch;
  });
};

export const mockStoreApi: StoreApi = {
  async getProducts(query) {
    await wait(120);
    return filterProducts(query);
  },
  async getCategories() {
    await wait(90);
    return categories;
  }
};
