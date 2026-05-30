import { notFound } from 'next/navigation';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getProduct, isShopifyConfigured } from '@/lib/shopify';
import AddToCartButton from './AddToCartButton';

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

  const image = product.images.edges[0]?.node;
  const variant = product.variants.edges[0]?.node;
  const price = variant
    ? new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: variant.price.currencyCode,
      }).format(Number(variant.price.amount))
    : null;

  return (
    <>
      <Header />
      <main className="flex flex-col flex-1 items-center">
        <section className="w-full max-w-6xl px-4 md:px-8 py-12">
          <div className="flex flex-col md:flex-row gap-8 md:gap-16">
            <div className="w-full md:w-1/2 relative aspect-square overflow-hidden rounded-sm border border-gold/25">
              {image ? (
                <Image
                  src={image.url}
                  alt={image.altText ?? product.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="w-full h-full bg-card-bg flex items-center justify-center">
                  <span className="text-gold/30 text-sm">No image</span>
                </div>
              )}
            </div>

            <div className="w-full md:w-1/2 flex flex-col gap-6">
              <h1
                className="text-gradient-title font-semibold"
                style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.2 }}
              >
                {product.title}
              </h1>

              {price && (
                <p className="text-2xl font-semibold" style={{ color: 'rgba(180,131,43,0.85)' }}>
                  {price}
                </p>
              )}

              <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

              <p className="leading-relaxed text-base" style={{ color: 'rgba(180,131,43,0.7)' }}>
                {product.description}
              </p>

              {variant && (
                <AddToCartButton
                  variantId={variant.id}
                  availableForSale={variant.availableForSale}
                />
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
