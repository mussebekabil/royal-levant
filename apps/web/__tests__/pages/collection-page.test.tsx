import { render, screen } from "@testing-library/react";
import { generateStaticParams } from "@/app/search/[collection]/page";
import CollectionPage from "@/app/search/[collection]/page";

jest.mock("@/lib/shopify", () => ({
  getCollectionProducts: jest.fn(),
  getProductsByType: jest.fn(),
  isShopifyConfigured: jest.fn(() => true),
}));

jest.mock("@/components/CartButton", () => ({
  __esModule: true,
  default: () => null,
}));

import { getCollectionProducts, getProductsByType, isShopifyConfigured } from "@/lib/shopify";

const mockGetCollection = getCollectionProducts as jest.Mock;
const mockGetProductsByType = getProductsByType as jest.Mock;
const mockIsConfigured = isShopifyConfigured as jest.Mock;

const mockProduct = {
  id: "gid://shopify/Product/1",
  title: "Kalamata Olives",
  description: "Premium Kalamata olives.",
  handle: "kalamata-olives",
  images: { edges: [] },
  priceRange: { minVariantPrice: { amount: "12.99", currencyCode: "USD" } },
};

describe("generateStaticParams", () => {
  it("returns params for all three collection slugs", () => {
    const params = generateStaticParams();
    const slugs = params.map((p) => p.collection);
    expect(slugs).toContain("olives");
    expect(slugs).toContain("olive-oil");
    expect(slugs).toContain("condiments-pastes");
    expect(params).toHaveLength(3);
  });
});

describe("CollectionPage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockIsConfigured.mockReturnValue(true);
    mockGetCollection.mockResolvedValue([]);
    mockGetProductsByType.mockResolvedValue([]);
  });

  it("renders the collection label as a heading", async () => {
    const page = await CollectionPage({ params: Promise.resolve({ collection: "olives" }) });
    render(page);
    expect(screen.getByRole("heading", { name: "Olives" })).toBeInTheDocument();
  });

  it("renders 'Olive Oil' heading for the olive-oil collection", async () => {
    const page = await CollectionPage({ params: Promise.resolve({ collection: "olive-oil" }) });
    render(page);
    expect(screen.getByRole("heading", { name: "Olive Oil" })).toBeInTheDocument();
  });

  it("renders 'Condiments & Pastes' heading for condiments-pastes", async () => {
    const page = await CollectionPage({
      params: Promise.resolve({ collection: "condiments-pastes" }),
    });
    render(page);
    expect(screen.getByRole("heading", { name: "Condiments & Pastes" })).toBeInTheDocument();
  });

  it("shows the empty-state message when the collection has no products", async () => {
    mockGetCollection.mockResolvedValue([]);
    const page = await CollectionPage({ params: Promise.resolve({ collection: "olives" }) });
    render(page);
    expect(screen.getByText(/no products found in this collection/i)).toBeInTheDocument();
  });

  it("renders product cards when products are returned", async () => {
    mockGetCollection.mockResolvedValue([mockProduct]);
    const page = await CollectionPage({ params: Promise.resolve({ collection: "olives" }) });
    render(page);
    expect(screen.getByText("Kalamata Olives")).toBeInTheDocument();
  });

  it("shows the empty-state when Shopify is not configured", async () => {
    mockIsConfigured.mockReturnValue(false);
    const page = await CollectionPage({ params: Promise.resolve({ collection: "olives" }) });
    render(page);
    expect(screen.getByText(/no products found in this collection/i)).toBeInTheDocument();
    expect(mockGetCollection).not.toHaveBeenCalled();
  });

  it("shows the empty-state for an unknown collection handle", async () => {
    const page = await CollectionPage({ params: Promise.resolve({ collection: "spices" }) });
    render(page);
    expect(screen.getByText(/no products found in this collection/i)).toBeInTheDocument();
    expect(mockGetCollection).not.toHaveBeenCalled();
  });

  it("falls back to getProductsByType when getCollectionProducts returns empty", async () => {
    mockGetCollection.mockResolvedValue([]);
    mockGetProductsByType.mockResolvedValue([mockProduct]);
    const page = await CollectionPage({ params: Promise.resolve({ collection: "olives" }) });
    render(page);
    expect(mockGetProductsByType).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Kalamata Olives")).toBeInTheDocument();
  });

  it("does not call getProductsByType when getCollectionProducts returns products", async () => {
    mockGetCollection.mockResolvedValue([mockProduct]);
    const page = await CollectionPage({ params: Promise.resolve({ collection: "olives" }) });
    render(page);
    expect(mockGetProductsByType).not.toHaveBeenCalled();
    expect(screen.getByText("Kalamata Olives")).toBeInTheDocument();
  });

  it.each([
    ["olives", "Olives"],
    ["olive-oil", "Olive Oil"],
    ["condiments-pastes", "Condiments & Pastes"],
  ])(
    "passes the correct product type to getProductsByType for the '%s' collection",
    async (collection, expectedType) => {
      mockGetCollection.mockResolvedValue([]);
      mockGetProductsByType.mockResolvedValue([]);
      await CollectionPage({ params: Promise.resolve({ collection }) });
      expect(mockGetProductsByType).toHaveBeenCalledWith(expectedType);
    }
  );
});
