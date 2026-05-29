'use client';

import { useCart } from '@/components/CartContext';

export default function CartButton() {
  const { itemCount, openCart } = useCart();

  return (
    <button
      onClick={openCart}
      aria-label="Shopping cart"
      className="flex items-center gap-1.5 text-gold/70 hover:text-gold transition-colors"
    >
      <CartIcon />
      <span className="relative inline-block w-4 h-4">
        <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-black text-[10px] font-bold leading-none">
          {itemCount}
        </span>
      </span>
    </button>
  );
}

function CartIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}
