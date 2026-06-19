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
      className="w-full bg-gold text-foreground font-medium uppercase tracking-[0.25em] py-5 text-xs hover:brightness-110 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
    >
      {availableForSale ? (isPending ? 'Adding…' : 'Add to Pantry') : 'Out of Stock'}
    </button>
  );
}
