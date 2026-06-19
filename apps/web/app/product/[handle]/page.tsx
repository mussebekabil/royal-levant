import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';
import { getProduct, getProducts, isShopifyConfigured } from '@/lib/shopify';
import ProductDetail from './ProductDetail';

export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;

  if (!isShopifyConfigured()) {
    notFound();
  }

  const product = await getProduct(handle);

  if (!product) {
    notFound();
  }

  const allProducts = await getProducts(12);
  const related = allProducts.filter((p) => p.handle !== handle).slice(0, 3);

  return (
    <>
      <Header />
      <main className="flex-1 bg-foreground text-background">
        <ProductDetail product={product} />

        {/* Provenance quote */}
        <section className="border-t border-background/10 py-24 md:py-32">
          <div className="max-w-5xl mx-auto px-6 md:px-10 text-center">
            <span className="font-mono text-[10px] tracking-[0.32em] uppercase text-gold mb-8 block">
              ── Provenance
            </span>
            <h3 className="font-display text-4xl md:text-6xl italic text-gold leading-[1.05] mb-10">
              &ldquo;Good food begins<br />in good soil.&rdquo;
            </h3>
            <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-background/50">
              Grower&apos;s notebook — Beqaa Valley
            </p>
          </div>
        </section>

        {/* Related products — From the Same Harvest */}
        {related.length > 0 && (
          <section className="border-t border-background/10 py-24">
            <div className="max-w-7xl mx-auto px-6 md:px-10">
              <div className="flex justify-between items-end border-b border-background/15 pb-4 mb-12">
                <h3 className="font-display text-3xl md:text-4xl italic text-gold">From the Same Harvest</h3>
                <Link
                  href="/"
                  className="font-mono text-[10px] uppercase tracking-[0.25em] text-background/60 hover:text-gold transition-colors"
                >
                  View all →
                </Link>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
                {related.map((r) => {
                  const img = r.images.edges[0]?.node;
                  const price = new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: r.priceRange.minVariantPrice.currencyCode,
                  }).format(Number(r.priceRange.minVariantPrice.amount));
                  return (
                    <Link key={r.id} href={`/product/${r.handle}`} className="group">
                      <div className="aspect-[3/4] overflow-hidden mb-4 bg-background/5">
                        {img ? (
                          <Image
                            src={img.url}
                            alt={img.altText ?? r.title}
                            width={800}
                            height={1024}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-background/30">
                              No image
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-background/50 mb-1.5">
                            {r.handle.replace(/-/g, ' ').toUpperCase()}
                          </p>
                          <h4 className="font-display text-lg leading-tight text-gold">{r.title}</h4>
                        </div>
                        <span className="font-mono text-xs whitespace-nowrap text-background/80">{price}</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        <footer className="border-t border-background/10 py-16 px-6 md:px-10">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-start gap-6 text-[10px] uppercase tracking-[0.25em] text-background/50">
            <span>© 2026 Royal Levant Ltd.</span>
            <Link href="/" className="hover:text-gold transition-colors">
              Return to pantry
            </Link>
          </div>
        </footer>
      </main>
    </>
  );
}
