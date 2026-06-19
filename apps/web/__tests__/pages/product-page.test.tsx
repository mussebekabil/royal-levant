import { render, screen } from "@testing-library/react";
import ProductPage from "@/app/product/[handle]/page";

jest.mock("@/lib/shopify", () => ({
  getProduct: jest.fn(),
  getProducts: jest.fn(() => Promise.resolve([])),
  isShopifyConfigured: jest.fn(() => true),
}));

jest.mock("next/navigation", () => ({
  notFound: jest.fn(() => { throw new Error("NEXT_NOT_FOUND"); }),
}));

jest.mock("@/app/actions/cart", () => ({
  addToCart: jest.fn(),
}));

jest.mock("@/components/CartButton", () => ({
  __esModule: true,
  default: () => null,
}));

jest.mock("@/components/CartContext", () => ({
  useCart: () => ({
    cart: null,
    setCart: jest.fn(),
    isOpen: false,
    openCart: jest.fn(),
    closeCart: jest.fn(),
    itemCount: 0,
  }),
  CartProvider: ({ children }: { children: React.ReactNode }) => children,
}));

import { getProduct, isShopifyConfigured } from "@/lib/shopify";
import { notFound } from "next/navigation";

const mockGetProduct = getProduct as jest.Mock;
const mockIsConfigured = isShopifyConfigured as jest.Mock;
const mockNotFound = notFound as unknown as jest.Mock;

const mockProduct = {
  id: "gid://shopify/Product/1",
  title: "Extra Virgin Olive Oil",
  description: "Cold-pressed from hand-picked olives.",
  handle: "extra-virgin-olive-oil",
  images: {
    edges: [{ node: { url: "https://cdn.shopify.com/evo.jpg", altText: "Olive Oil" } }],
  },
  variants: {
    edges: [
      {
        node: {
          id: "gid://shopify/ProductVariant/1",
          availableForSale: true,
          price: { amount: "19.99", currencyCode: "USD" },
        },
      },
    ],
  },
};

const paramsFor = (handle: string) => Promise.resolve({ handle });

describe("ProductPage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockIsConfigured.mockReturnValue(true);
    mockGetProduct.mockResolvedValue(mockProduct);
  });

  it("renders the product title", async () => {
    const page = await ProductPage({ params: paramsFor("extra-virgin-olive-oil") });
    render(page);
    expect(screen.getByRole("heading", { name: "Extra Virgin Olive Oil" })).toBeInTheDocument();
  });

  it("renders the formatted price", async () => {
    const page = await ProductPage({ params: paramsFor("extra-virgin-olive-oil") });
    render(page);
    expect(screen.getByText("$19.99")).toBeInTheDocument();
  });

  it("renders the product description", async () => {
    const page = await ProductPage({ params: paramsFor("extra-virgin-olive-oil") });
    render(page);
    expect(screen.getByText("Cold-pressed from hand-picked olives.")).toBeInTheDocument();
  });

  it("renders the product image with correct alt text", async () => {
    const page = await ProductPage({ params: paramsFor("extra-virgin-olive-oil") });
    render(page);
    expect(screen.getByAltText("Olive Oil")).toBeInTheDocument();
  });

  it("shows Add to Pantry button when product is in stock", async () => {
    const page = await ProductPage({ params: paramsFor("extra-virgin-olive-oil") });
    render(page);
    const btn = screen.getByRole("button", { name: /add to pantry/i });
    expect(btn).toBeInTheDocument();
    expect(btn).not.toBeDisabled();
  });

  it("shows a disabled Out of stock button when not available for sale", async () => {
    const outOfStockProduct = {
      ...mockProduct,
      variants: {
        edges: [
          {
            node: {
              ...mockProduct.variants.edges[0].node,
              availableForSale: false,
            },
          },
        ],
      },
    };
    mockGetProduct.mockResolvedValue(outOfStockProduct);
    const page = await ProductPage({ params: paramsFor("extra-virgin-olive-oil") });
    render(page);
    const btn = screen.getByRole("button", { name: /out of stock/i });
    expect(btn).toBeInTheDocument();
    expect(btn).toBeDisabled();
  });

  it("renders the no-image placeholder when the product has no images", async () => {
    const noImageProduct = { ...mockProduct, images: { edges: [] } };
    mockGetProduct.mockResolvedValue(noImageProduct);
    const page = await ProductPage({ params: paramsFor("extra-virgin-olive-oil") });
    render(page);
    expect(screen.getByText("No image")).toBeInTheDocument();
  });

  it("calls notFound when the product handle is not found", async () => {
    mockGetProduct.mockResolvedValue(null);
    await expect(ProductPage({ params: paramsFor("unknown-handle") })).rejects.toThrow(
      "NEXT_NOT_FOUND"
    );
    expect(mockNotFound).toHaveBeenCalled();
  });

  it("calls notFound when Shopify is not configured", async () => {
    mockIsConfigured.mockReturnValue(false);
    await expect(ProductPage({ params: paramsFor("any-handle") })).rejects.toThrow(
      "NEXT_NOT_FOUND"
    );
    expect(mockNotFound).toHaveBeenCalled();
    expect(mockGetProduct).not.toHaveBeenCalled();
  });

  it("renders the Header and product page footer", async () => {
    const page = await ProductPage({ params: paramsFor("extra-virgin-olive-oil") });
    render(page);
    expect(screen.getByText("Royal Levant")).toBeInTheDocument();
    expect(screen.getByText(/return to pantry/i)).toBeInTheDocument();
  });
});
