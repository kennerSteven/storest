"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useOpen } from "@/components/hooks/useOpen";
import type { OrderDetail } from "../components/ProductDetail";

export interface CartItem extends OrderDetail {
  id: string;
  imageUrl?: string | null;
}

interface CartContextValue {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "id">) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalAmount: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({
  slug,
  children,
}: {
  slug: string;
  children: ReactNode;
}) {
  const storageKey = `cart:${slug}`;
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const { isOpen: isCartOpen, open: openCart, close: closeCart } = useOpen(false);

  useEffect(() => {
    let active = true;

    Promise.resolve().then(() => {
      if (!active) return;
      try {
        const saved = sessionStorage.getItem(storageKey);
        if (saved) {
          setItems(JSON.parse(saved) as CartItem[]);
        }
      } catch {
        // Ignorar si sessionStorage no está disponible
      } finally {
        if (active) {
          setIsLoaded(true);
        }
      }
    });

    return () => {
      active = false;
    };
  }, [storageKey]);

  useEffect(() => {
    if (!isLoaded) return;
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(items));
    } catch {
      // Ignorar errores de cuota
    }
  }, [items, isLoaded, storageKey]);

  function addItem(item: Omit<CartItem, "id">) {
    setItems((prev) => [...prev, { ...item, id: crypto.randomUUID() }]);
  }

  function removeItem(id: string) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  function clearCart() {
    setItems([]);
  }

  const totalItems = items.length;
  const totalAmount = items.reduce((sum, item) => sum + item.totalValue, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        clearCart,
        totalItems,
        totalAmount,
        isCartOpen,
        openCart,
        closeCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart debe usarse dentro de un CartProvider");
  }
  return context;
}
