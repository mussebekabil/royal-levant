import Image from "next/image";
import Link from "next/link";
import type { ShopifyProduct } from "@/lib/shopify";

export default function ProductCard({ product }: { product: ShopifyProduct }) {
  const image = product.images.edges[0]?.node;
  const { amount, currencyCode } = product.priceRange.minVariantPrice;
  const price = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currencyCode,
  }).format(Number(amount));

  return (
    <Link href={`/product/${product.handle}`} className="block">
      <article className="group flex flex-col overflow-hidden rounded-sm border border-gold/25 bg-card-bg transition-all duration-300 hover:border-gold/70 hover:scale-[1.02] hover:shadow-lg hover:shadow-black/40 cursor-pointer">
        <div className="relative aspect-square overflow-hidden">
          {image ? (
            <Image
              src={image.url}
              alt={image.altText ?? product.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full bg-card-bg flex items-center justify-center">
              <span className="text-gold/30 text-sm">No image</span>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-card-bg to-transparent" />
        </div>
        <div className="flex flex-col gap-1 px-4 py-4">
          <h3 className="font-semibold text-gradient-title tracking-wide">{product.title}</h3>
          <p className="text-sm" style={{ color: "rgba(180,131,43,0.65)" }}>{price}</p>
        </div>
        <div className="mt-auto h-px mx-4 mb-4 bg-gradient-to-r from-transparent via-gold/30 to-transparent transition-all duration-300 group-hover:via-gold/60" />
      </article>
    </Link>
  );
}
