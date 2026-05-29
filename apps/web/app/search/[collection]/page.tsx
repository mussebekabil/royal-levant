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
      <main className="flex flex-col flex-1 items-center">
        <section className="w-full max-w-6xl px-4 md:px-8 py-12">
          <h2
            className="text-gradient-title font-pinyon text-center mb-10"
            style={{ fontSize: "clamp(2rem, 6vw, 3.5rem)", lineHeight: 1.3 }}
          >
            {label}
          </h2>
          {products.length === 0 ? (
            <p className="text-center py-16" style={{ color: "rgba(180,131,43,0.5)" }}>
              No products found in this collection.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
