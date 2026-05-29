import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { getProducts, isShopifyConfigured } from "@/lib/shopify";

export default async function Home() {
  console.log("Fetching products...", isShopifyConfigured() ? "Shopify is configured." : "Shopify is NOT configured.");
  const products = isShopifyConfigured() ? await getProducts(24) : [];

  return (
    <>
      <Header />
      <main className="flex flex-col flex-1 items-center">
        <Hero />
        <section className="w-full max-w-6xl px-4 md:px-8 py-12">
          {products.length === 0 ? (
            <p className="text-center py-16" style={{ color: "rgba(180,131,43,0.5)" }}>
              No products available.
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
