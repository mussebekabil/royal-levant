import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import PantryGrid from "@/components/PantryGrid";
import ProvenanceAccordion from "@/components/ProvenanceAccordion";
import { getProducts, getProduct, isShopifyConfigured } from "@/lib/shopify";

export default async function Home() {
  const isConfigured = isShopifyConfigured();

  const [allProducts, featuredProduct] = isConfigured
    ? await Promise.all([getProducts(24), getProduct('olive-oil-3l')])
    : [[], null];

  const OLIVE_OIL_HANDLES = ['olive-oil-3l', 'olive-oil-5l', 'olive-oil-16l'];
  const sortedProducts = [
    ...allProducts.filter((p) => OLIVE_OIL_HANDLES.includes(p.handle)),
    ...allProducts.filter((p) => !OLIVE_OIL_HANDLES.includes(p.handle)),
  ];

  const featuredImage = featuredProduct?.images.edges[0]?.node ?? null;
  const featuredVariant = featuredProduct?.variants.edges[0]?.node ?? null;
  const featuredTitle = featuredProduct?.title ?? 'Estate Olive Oil';
  const featuredPrice = featuredVariant
    ? new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: featuredVariant.price.currencyCode,
      }).format(Number(featuredVariant.price.amount))
    : '$38.00';

  return (
    <>
      <Header />
      <main className="flex flex-col flex-1">
        <Hero />
        <section id="pantry" className="py-24 px-6 md:px-10">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 border-b border-rule pb-4 gap-4">
            <h3 className="font-display text-4xl md:text-5xl text-gold">The Pantry</h3>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] flex flex-wrap gap-6 mb-1 text-foreground-soft">
              <span>Filter: All</span>
              <span>Sort: By harvest</span>
              {allProducts.length > 0 && (
                <span>
                  {String(Math.min(6, allProducts.length)).padStart(2, "0")} /{" "}
                  {String(allProducts.length).padStart(2, "0")}
                </span>
              )}
            </div>
          </div>
          <Suspense fallback={null}>
            <PantryGrid allProducts={sortedProducts} />
          </Suspense>
        </section>

        {/* Provenance / Featured product — dark editorial section */}
        <section id="provenance" className="py-24 border-t border-border bg-foreground text-background">
          <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Image gallery */}
            <div className="space-y-4">
              <div className="w-full aspect-square overflow-hidden">
                {featuredImage ? (
                  <Image
                    src={featuredImage.url}
                    alt={featuredImage.altText ?? featuredTitle}
                    width={1200}
                    height={1200}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <Image
                    src="/images/pdp-main.jpg"
                    alt="Levantine extra virgin olive oil — flagship bottle"
                    width={1200}
                    height={1200}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                )}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-square overflow-hidden">
                  <Image
                    src="/images/pdp-detail-1.jpg"
                    alt="Freshly harvested green and black olives"
                    width={800}
                    height={800}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="aspect-square overflow-hidden">
                  <Image
                    src="/images/pdp-detail-2.jpg"
                    alt="Olive oil poured into a ceramic dish"
                    width={800}
                    height={800}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            {/* Product details */}
            <div className="lg:py-12 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] text-gold tracking-[0.32em] uppercase mb-4 block">
                  ── Flagship Harvest
                </span>
                <h2 className="font-display text-5xl md:text-6xl mb-6 leading-none italic text-gold">
                  {featuredTitle}
                </h2>
                <p className="text-2xl font-mono mb-8 text-background/90">{featuredPrice}</p>
                <p className="text-base leading-relaxed text-background/70 mb-12 max-w-md">
                  Pressed within hours of picking from family groves rooted for centuries in the hills above the valley — a single-estate oil with a peppery finish.
                </p>

                <div className="space-y-10">
                  <div>
                    <label className="font-mono text-[10px] uppercase tracking-[0.25em] block mb-4 text-background/50">
                      Format
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {OLIVE_OIL_HANDLES.map((v, i) => (
                        <span
                          key={v}
                          className={`px-6 py-2.5 border text-[10px] uppercase tracking-[0.2em] font-mono ${
                            v === "olive-oil-3l"
                              ? "border-gold text-gold"
                              : "border-background/20 text-background/50"
                          }`}
                        >
                          {v}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    href="/product/olive-oil-3l"
                    className="block w-full bg-gold text-foreground font-medium uppercase tracking-[0.25em] py-5 text-xs text-center hover:brightness-110 transition-all"
                  >
                    Shop Olive Oil 3 L
                  </Link>
                </div>
              </div>

              <ProvenanceAccordion
                sections={[
                  { label: 'Tasting Notes', body: featuredProduct?.description ?? null },
                  { label: 'Origin & Harvest', body: featuredProduct?.metafields?.find((m) => m?.key === 'origin_harvest')?.value ?? null },
                  { label: 'Shipping & Care', body: featuredProduct?.metafields?.find((m) => m?.key === 'shipping_care')?.value ?? null },
                ]}
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
