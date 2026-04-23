import { useEffect, useMemo, useState, type PropsWithChildren } from "react";
import { WishlistContext, type WishlistContextValue } from "./WishlistStore";

const WISHLIST_KEY = "altitude5000-wishlist";

const readStoredWishlist = (): string[] => {
  if (typeof window === "undefined") {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(WISHLIST_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw) as string[];
    return parsed.filter(Boolean);
  } catch {
    return [];
  }
};

export const WishlistProvider = ({ children }: PropsWithChildren) => {
  const [productIds, setProductIds] = useState<string[]>(readStoredWishlist);

  useEffect(() => {
    window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(productIds));
  }, [productIds]);

  const addToWishlist = (productId: string) => {
    setProductIds((prev) => (prev.includes(productId) ? prev : [...prev, productId]));
  };

  const removeFromWishlist = (productId: string) => {
    setProductIds((prev) => prev.filter((id) => id !== productId));
  };

  const toggleWishlist = (productId: string) => {
    setProductIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const value = useMemo<WishlistContextValue>(
    () => ({
      productIds,
      wishlistCount: productIds.length,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      isInWishlist: (productId: string) => productIds.includes(productId)
    }),
    [productIds]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
};
