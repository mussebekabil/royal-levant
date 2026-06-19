import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { getCollectionProducts, getProductsByType, isShopifyConfigured } from "@/lib/shopify";

const COLLECTION_LABELS: Record<string, string> = {
  olives: "Olives",
  "olive-oil": "Olive Oil",
  "condiments-pastes": "Condiments & Pastes",
};

const COLLECTION_PRODUCT_TYPES: Record<string, string> = {
  olives: "Olives",
  "olive-oil": "Olive Oil",
  "condiments-pastes": "Condiments & Pastes",
};

export function generateStaticParams() {
  return Object.keys(COLLECTION_LABELS).map((collection) => ({ collection }));
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ collection: string }>;
}) {
  const { collection } = await params;
  const label = COLLECTION_LABELS[collection] ?? "Products";

  let products: Awaited<ReturnType<typeof getCollectionProducts>> = [];
  if (collection in COLLECTION_LABELS && isShopifyConfigured()) {
    products = await getCollectionProducts(collection);
    if (products.length === 0) {
      products = await getProductsByType(COLLECTION_PRODUCT_TYPES[collection]);
    }
  }

  return (
    <>
      <Header />
      <main className="flex flex-col flex-1">
        <section className="py-24 px-6 md:px-10">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 border-b border-rule pb-4 gap-4">
            <h2 className="font-display text-4xl md:text-5xl text-gold italic">{label}</h2>
            {products.length > 0 && (
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground-soft mb-1">
                {String(products.length).padStart(2, "0")} products
              </div>
            )}
          </div>
          {products.length === 0 ? (
            <p className="text-center py-16 text-foreground-soft">
              No products found in this collection.
            </p>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16">
              {products.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
