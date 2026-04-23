import type { Product } from "../types/store";
import { products } from "./mockStore";

export const getProductBySlug = (slug: string | undefined): Product | undefined => {
  if (!slug) {
    return undefined;
  }
  return products.find((p) => p.slug === slug);
};

export const getProductGalleryImages = (product: Product): string[] => {
  const extra = product.gallery ?? [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const url of [product.image, ...extra]) {
    if (!seen.has(url)) {
      seen.add(url);
      out.push(url);
    }
  }
  return out;
};

export const getProductDetailText = (product: Product): string =>
  product.longDescription?.trim() || product.description;
