'use client';

import { useCart } from '@/components/CartContext';

export default function CartButton() {
  const { itemCount, openCart } = useCart();

  return (
    <button
      onClick={openCart}
      aria-label="Shopping cart"
      className="text-[10px] font-medium uppercase tracking-[0.22em] hover:text-gold transition-colors cursor-pointer"
    >
      Cart ({itemCount})
    </button>
  );
}
