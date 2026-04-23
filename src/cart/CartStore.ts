import { createContext } from "react";
import { products } from "../data/mockStore";

export interface CartEntry {
  productId: string;
  quantity: number;
}

export interface CartLine {
  productId: string;
  quantity: number;
  lineTotal: number;
  product: (typeof products)[number];
}

export interface CartContextValue {
  lines: CartLine[];
  cartCount: number;
  subtotal: number;
  addToCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  getProductQuantity: (productId: string) => number;
}

export const CartContext = createContext<CartContextValue | undefined>(undefined);
