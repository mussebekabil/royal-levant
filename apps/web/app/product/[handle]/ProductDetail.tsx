'use client';

import Image from 'next/image';
import { useState } from 'react';
import AddToCartButton from './AddToCartButton';
import type { ShopifyProductDetail, ShopifyVariant } from '@/lib/shopify';

export default function ProductDetail({ product }: { product: ShopifyProductDetail }) {
  const images = product.images.edges.map((e) => e.node);
  const variants = product.variants.edges.map((e) => e.node);
  const [selectedVariant, setSelectedVariant] = useState<ShopifyVariant>(variants[0]);
  const [openSection, setOpenSection] = useState<string | null>('Tasting Notes');

  const price = selectedVariant
    ? new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: selectedVariant.price.currencyCode,
      }).format(Number(selectedVariant.price.amount))
    : null;

  const mainImage = images[0];
  const detailImage1 = images[1];
  const detailImage2 = images[2];

  const accordionSections = [
    {
      label: 'Tasting Notes',
      body: product.description || 'Cold-pressed within hours of harvest from centuries-old groves. Grassy on the nose, peppery on the finish.',
    },
    {
      label: 'Origin & Harvest',
      body: 'Sourced from family terraces dry-farmed on limestone soil. Harvested by hand at peak ripeness and cold-extracted under 24 hours to preserve polyphenols.',
    },
    {
      label: 'Shipping & Care',
      body: 'Shipped from our London studio in protective packaging. Complimentary delivery on orders over $80.',
    },
  ];

  return (
    <>
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Image gallery */}
          <div className="space-y-4">
            <div className="w-full aspect-square overflow-hidden">
              {mainImage ? (
                <Image
                  src={mainImage.url}
                  alt={mainImage.altText ?? product.title}
                  width={1200}
                  height={1200}
                  className="w-full h-full object-cover"
                  priority
                />
              ) : (
                <div className="w-full h-full bg-background/10 flex items-center justify-center">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-background/30">
                    No image
                  </span>
                </div>
              )}
            </div>
            {(detailImage1 || detailImage2) && (
              <div className="grid grid-cols-2 gap-4">
                {detailImage1 && (
                  <div className="aspect-square overflow-hidden">
                    <Image
                      src={detailImage1.url}
                      alt={detailImage1.altText ?? product.title}
                      width={800}
                      height={800}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                {detailImage2 && (
                  <div className="aspect-square overflow-hidden">
                    <Image
                      src={detailImage2.url}
                      alt={detailImage2.altText ?? product.title}
                      width={800}
                      height={800}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Product details */}
          <div className="lg:py-12 flex flex-col justify-between">
            <div>
              <span className="font-mono text-[10px] text-gold tracking-[0.32em] uppercase mb-4 block">
                ── Royal Levant
              </span>
              <h2 className="font-display text-5xl md:text-6xl mb-6 leading-none italic text-gold">
                {product.title}
              </h2>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-background/50 mb-6">
                {product.handle.replace(/-/g, ' ').toUpperCase()}
              </p>
              {price && (
                <p className="text-2xl font-mono mb-10 text-background/90">{price}</p>
              )}

              <div className="space-y-10">
                {/* Format / variant selector */}
                {variants.length > 0 && (
                  <div>
                    <label className="font-mono text-[10px] uppercase tracking-[0.25em] block mb-4 text-background/50">
                      Format
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {variants.map((v) => (
                        <button
                          key={v.id}
                          onClick={() => setSelectedVariant(v)}
                          disabled={!v.availableForSale}
                          className={`px-6 py-2.5 border text-[10px] uppercase tracking-[0.2em] font-mono transition-colors ${
                            selectedVariant?.id === v.id
                              ? 'border-gold text-gold'
                              : 'border-background/20 text-background/60 hover:border-background/60'
                          } disabled:opacity-30 disabled:cursor-not-allowed`}
                        >
                          {v.title || 'Default'}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {selectedVariant && (
                  <AddToCartButton
                    variantId={selectedVariant.id}
                    availableForSale={selectedVariant.availableForSale}
                  />
                )}
              </div>
            </div>

            {/* Accordion */}
            <div className="mt-16 pt-12 border-t border-background/10">
              {accordionSections.map(({ label, body }) => (
                <div key={label} className="border-b border-background/5">
                  <button
                    onClick={() => setOpenSection(openSection === label ? null : label)}
                    className="w-full flex justify-between items-center py-4 hover:text-gold transition-colors"
                  >
                    <span className="text-xs uppercase tracking-[0.2em]">{label}</span>
                    <span className="font-mono text-base text-gold">
                      {openSection === label ? '−' : '+'}
                    </span>
                  </button>
                  {openSection === label && body && (
                    <p className="pb-6 text-sm text-background/60 leading-relaxed max-w-md">{body}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dossier — From Grove to Jar */}
      <section className="border-t border-background/10 py-24 md:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex justify-between items-end border-b border-background/15 pb-4 mb-16">
            <h3 className="font-display text-3xl md:text-4xl italic text-gold">From Grove to Jar</h3>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-background/50">03 / 03</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
            {[
              {
                n: '01',
                t: 'Grove',
                c: 'Family terraces planted in the 1700s, dry-farmed on limestone soil in the hills of the Eastern Mediterranean.',
              },
              {
                n: '02',
                t: 'Press',
                c: 'Cold-extracted within 24 hours of harvest to lock in polyphenols and preserve the oil\'s natural character.',
              },
              {
                n: '03',
                t: 'Tasting',
                c: 'Notes of cut grass and green almond, finishing with a clean black-pepper bite and lingering warmth.',
              },
            ].map((b) => (
              <div key={b.n}>
                <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-gold mb-6">── {b.n}</p>
                <h4 className="font-display text-2xl italic text-gold mb-4">{b.t}</h4>
                <p className="text-sm text-background/65 leading-relaxed">{b.c}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
