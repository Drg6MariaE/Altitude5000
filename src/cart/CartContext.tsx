import {
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren
} from "react";
import { products } from "../data/mockStore";
import { CartContext, type CartContextValue, type CartEntry, type CartLine } from "./CartStore";

const CART_KEY = "altitude5000-cart";

const readStoredCart = (): CartEntry[] => {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(CART_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw) as CartEntry[];
    return parsed.filter((entry) => entry.quantity > 0);
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }: PropsWithChildren) => {
  const [entries, setEntries] = useState<CartEntry[]>(readStoredCart);

  useEffect(() => {
    window.localStorage.setItem(CART_KEY, JSON.stringify(entries));
  }, [entries]);

  const lines = useMemo<CartLine[]>(() => {
    return entries
      .map((entry) => {
        const product = products.find((item) => item.id === entry.productId);
        if (!product) {
          return null;
        }
        return {
          productId: entry.productId,
          quantity: entry.quantity,
          lineTotal: product.price * entry.quantity,
          product
        };
      })
      .filter((line): line is CartLine => line !== null);
  }, [entries]);

  const cartCount = useMemo(() => lines.reduce((total, line) => total + line.quantity, 0), [lines]);
  const subtotal = useMemo(() => lines.reduce((total, line) => total + line.lineTotal, 0), [lines]);

  const addToCart = (productId: string) => {
    setEntries((prev) => {
      const existing = prev.find((entry) => entry.productId === productId);
      if (!existing) {
        return [...prev, { productId, quantity: 1 }];
      }
      return prev.map((entry) =>
        entry.productId === productId
          ? { ...entry, quantity: Math.min(entry.quantity + 1, 99) }
          : entry
      );
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setEntries((prev) => prev.filter((entry) => entry.productId !== productId));
      return;
    }

    setEntries((prev) =>
      prev.map((entry) =>
        entry.productId === productId ? { ...entry, quantity: Math.min(quantity, 99) } : entry
      )
    );
  };

  const removeFromCart = (productId: string) => {
    setEntries((prev) => prev.filter((entry) => entry.productId !== productId));
  };

  const clearCart = () => {
    setEntries([]);
  };

  const getProductQuantity = (productId: string) => {
    return entries.find((entry) => entry.productId === productId)?.quantity ?? 0;
  };

  const value: CartContextValue = {
    lines,
    cartCount,
    subtotal,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getProductQuantity
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
