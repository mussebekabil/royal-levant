'use client'

import { addToCart } from '@/app/actions/cart';

interface AddToCartButtonProps {
  variantId: string;
  availableForSale: boolean;
}

export default function AddToCartButton({ variantId, availableForSale }: AddToCartButtonProps) {
  const action = addToCart.bind(null, variantId);
  return (
    <form action={action}>
      <button
        type="submit"
        disabled={!availableForSale}
        className="w-full sm:w-auto px-8 py-3 font-semibold tracking-wide transition-all duration-200 rounded-sm disabled:cursor-not-allowed disabled:opacity-40"
        style={{
          background: availableForSale
            ? 'linear-gradient(135deg, #e7aa51, #b4832b)'
            : 'rgba(180,131,43,0.2)',
          color: availableForSale ? '#000' : 'rgba(180,131,43,0.6)',
        }}
      >
        {availableForSale ? 'Add to Cart' : 'Out of stock'}
      </button>
    </form>
  );
}
