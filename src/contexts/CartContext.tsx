import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import type { CartItem, Fragrance } from "@/types";
import { SAMPLE_PRICE } from "@/lib/constants";

interface CartContextType {
  items: CartItem[];
  addToCart: (fragrance: Fragrance, type: "full-bottle" | "sample") => void;
  removeFromCart: (fragranceId: string, type: "full-bottle" | "sample") => void;
  updateQuantity: (fragranceId: string, type: "full-bottle" | "sample", quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
};

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const addToCart = useCallback((fragrance: Fragrance, type: "full-bottle" | "sample") => {
    setItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item.fragrance.id === fragrance.id && item.type === type
      );

      if (existingItem) {
        return prevItems.map((item) =>
          item.fragrance.id === fragrance.id && item.type === type
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevItems, { fragrance, quantity: 1, type }];
    });
  }, []);

  const removeFromCart = useCallback((fragranceId: string, type: "full-bottle" | "sample") => {
    setItems((prevItems) =>
      prevItems.filter(
        (item) => !(item.fragrance.id === fragranceId && item.type === type)
      )
    );
  }, []);

  const updateQuantity = useCallback((
    fragranceId: string,
    type: "full-bottle" | "sample",
    quantity: number
  ) => {
    if (quantity <= 0) {
      removeFromCart(fragranceId, type);
      return;
    }

    setItems((prevItems) =>
      prevItems.map((item) =>
        item.fragrance.id === fragranceId && item.type === type
          ? { ...item, quantity }
          : item
      )
    );
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const cartTotal = items.reduce((total, item) => {
    const price = item.type === "sample" ? SAMPLE_PRICE : item.fragrance.price;
    return total + price * item.quantity;
  }, 0);

  const itemCount = items.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
