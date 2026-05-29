import { render, screen } from "@testing-library/react";
import ProductCard from "@/components/ProductCard";
import type { ShopifyProduct } from "@/lib/shopify";

const baseProduct: ShopifyProduct = {
  id: "gid://shopify/Product/1",
  title: "Black Olives",
  description: "Rich, brined black olives.",
  handle: "black-olives",
  images: {
    edges: [{ node: { url: "https://cdn.shopify.com/black-olives.jpg", altText: "Black Olives" } }],
  },
  priceRange: { minVariantPrice: { amount: "9.99", currencyCode: "USD" } },
};

describe("ProductCard", () => {
  it("renders the product title", () => {
    render(<ProductCard product={baseProduct} />);
    expect(screen.getByText("Black Olives")).toBeInTheDocument();
  });

  it("renders the formatted price", () => {
    render(<ProductCard product={baseProduct} />);
    expect(screen.getByText("$9.99")).toBeInTheDocument();
  });

  it("links to the correct product page", () => {
    render(<ProductCard product={baseProduct} />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/product/black-olives");
  });

  it("renders the product image when present", () => {
    render(<ProductCard product={baseProduct} />);
    const img = screen.getByAltText("Black Olives");
    expect(img).toBeInTheDocument();
  });

  it("shows a no-image placeholder when there are no images", () => {
    const product: ShopifyProduct = { ...baseProduct, images: { edges: [] } };
    render(<ProductCard product={product} />);
    expect(screen.getByText("No image")).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("uses product title as image alt fallback when altText is null", () => {
    const product: ShopifyProduct = {
      ...baseProduct,
      images: { edges: [{ node: { url: "https://cdn.shopify.com/img.jpg", altText: null } }] },
    };
    render(<ProductCard product={product} />);
    expect(screen.getByAltText("Black Olives")).toBeInTheDocument();
  });
});
