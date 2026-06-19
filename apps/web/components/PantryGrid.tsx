'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from './ProductCard';
import type { ShopifyProduct } from '@/lib/shopify';

const INITIAL_COUNT = 6;

export default function PantryGrid({ allProducts }: { allProducts: ShopifyProduct[] }) {
  const searchParams = useSearchParams();
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    if (searchParams.get('showAll') === '1') {
      setShowAll(true);
    }
  }, [searchParams]);

  const displayed = showAll ? allProducts : allProducts.slice(0, INITIAL_COUNT);

  if (allProducts.length === 0) {
    return (
      <p className="text-center py-16 text-foreground-soft">No products available.</p>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16">
        {displayed.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
      {!showAll && allProducts.length > INITIAL_COUNT && (
        <div className="mt-16 text-center">
          <button
            onClick={() => setShowAll(true)}
            className="font-mono text-[10px] uppercase tracking-[0.25em] border border-foreground/20 px-8 py-3 hover:border-gold hover:text-gold transition-colors"
          >
            View all {allProducts.length} products →
          </button>
        </div>
      )}
    </div>
  );
}
