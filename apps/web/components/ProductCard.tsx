import Image from "next/image";
import Link from "next/link";
import type { ShopifyProduct } from "@/lib/shopify";

interface ProductCardProps {
  product: ShopifyProduct;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const image = product.images.edges[0]?.node;
  const { amount, currencyCode } = product.priceRange.minVariantPrice;
  const price = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currencyCode,
  }).format(Number(amount));

  const excerpt = product.description
    ? product.description.length > 100
      ? `${product.description.slice(0, 100)}…`
      : product.description
    : null;

  return (
    <Link
      href={`/product/${product.handle}`}
      className="group cursor-pointer animate-reveal block"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="aspect-[3/4] bg-background-soft overflow-hidden mb-4">
        {image ? (
          <Image
            src={image.url}
            alt={image.altText ?? product.title}
            width={800}
            height={1024}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-foreground-soft text-sm">No image</span>
          </div>
        )}
      </div>
      <div className="flex justify-between items-start gap-4 mb-2">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-foreground-soft mb-1.5">
            {product.handle.replace(/-/g, " ").toUpperCase()}
          </p>
          <h4 className="font-display text-lg leading-tight text-gold">{product.title}</h4>
        </div>
        <span className="font-mono text-xs whitespace-nowrap">{price}</span>
      </div>
      {excerpt && (
        <p className="text-xs text-foreground-soft leading-relaxed max-w-[28ch] italic">{excerpt}</p>
      )}
    </Link>
  );
}
