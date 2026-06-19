import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

jest.mock("@/lib/shopify", () => ({
  getProducts: jest.fn(),
  getProduct: jest.fn(() => Promise.resolve(null)),
  isShopifyConfigured: jest.fn(() => true),
}));

jest.mock("@/components/CartButton", () => ({
  __esModule: true,
  default: () => null,
}));

jest.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ push: jest.fn() }),
  usePathname: () => "/",
}));

import { getProducts, getProduct, isShopifyConfigured } from "@/lib/shopify";

const mockGetProducts = getProducts as jest.Mock;
const mockGetProduct = getProduct as jest.Mock;
const mockIsConfigured = isShopifyConfigured as jest.Mock;

const mockProduct = {
  id: "gid://shopify/Product/1",
  title: "Extra Virgin Olive Oil",
  description: "Cold-pressed extra virgin olive oil.",
  handle: "extra-virgin-olive-oil",
  images: { edges: [] },
  priceRange: { minVariantPrice: { amount: "19.99", currencyCode: "USD" } },
};

describe("Home page", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockIsConfigured.mockReturnValue(true);
    mockGetProducts.mockResolvedValue([]);
    mockGetProduct.mockResolvedValue(null);
  });

  it("renders the Hero section", async () => {
    const page = await Home();
    render(page);
    expect(screen.getByRole("heading", { name: /authentic flavours of the levant/i })).toBeInTheDocument();
  });

  it("renders the Header with brand name", async () => {
    const page = await Home();
    render(page);
    expect(screen.getByRole("heading", { name: "Royal Levant" })).toBeInTheDocument();
  });

  it("renders the Footer", async () => {
    const page = await Home();
    render(page);
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("shows empty-state message when there are no products", async () => {
    mockGetProducts.mockResolvedValue([]);
    const page = await Home();
    render(page);
    expect(screen.getByText(/no products available/i)).toBeInTheDocument();
  });

  it("renders product cards when products are returned", async () => {
    mockGetProducts.mockResolvedValue([mockProduct]);
    const page = await Home();
    render(page);
    expect(screen.getByText("Extra Virgin Olive Oil")).toBeInTheDocument();
  });

  it("skips fetching products when Shopify is not configured", async () => {
    mockIsConfigured.mockReturnValue(false);
    const page = await Home();
    render(page);
    expect(mockGetProducts).not.toHaveBeenCalled();
    expect(mockGetProduct).not.toHaveBeenCalled();
    expect(screen.getByText(/no products available/i)).toBeInTheDocument();
  });
});
