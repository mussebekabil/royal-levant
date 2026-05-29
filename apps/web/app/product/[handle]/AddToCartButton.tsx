'use client';

import { useTransition } from 'react';
import { addToCart } from '@/app/actions/cart';
import { useCart } from '@/components/CartContext';

interface AddToCartButtonProps {
  variantId: string;
  availableForSale: boolean;
}

export default function AddToCartButton({ variantId, availableForSale }: AddToCartButtonProps) {
  const { setCart, openCart } = useCart();
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    startTransition(async () => {
      const updatedCart = await addToCart(variantId);
      setCart(updatedCart);
      openCart();
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={!availableForSale || isPending}
      className="w-full sm:w-auto px-8 py-3 font-semibold tracking-wide transition-all duration-200 rounded-sm disabled:cursor-not-allowed disabled:opacity-40"
      style={{
        background: availableForSale
          ? 'linear-gradient(135deg, #e7aa51, #b4832b)'
          : 'rgba(180,131,43,0.2)',
        color: availableForSale ? '#000' : 'rgba(180,131,43,0.6)',
      }}
    >
      {availableForSale ? (isPending ? 'Adding…' : 'Add to Cart') : 'Out of stock'}
    </button>
  );
}
