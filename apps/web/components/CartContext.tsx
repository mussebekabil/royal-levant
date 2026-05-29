'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { Cart } from '@/lib/shopify';
import { getCartAction } from '@/app/actions/cart';

type CartContextType = {
  cart: Cart | null;
  setCart: (cart: Cart | null) => void;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  itemCount: number;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    getCartAction().then(setCart).catch(() => {});
  }, []);

  const itemCount = cart?.lines.edges.reduce((sum, { node }) => sum + node.quantity, 0) ?? 0;
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  return (
    <CartContext.Provider value={{ cart, setCart, isOpen, openCart, closeCart, itemCount }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextType {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
