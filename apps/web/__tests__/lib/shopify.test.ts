/**
 * shopify.ts captures env vars in module-level consts at load time.
 * Tests that need to control those values use jest.isolateModules() to
 * reload the module after setting the env vars, so the consts are
 * re-evaluated with the test-specific values.
 */

import { shopifyFetch, getProducts, getCollectionProducts, getProductsByType, getProduct } from "@/lib/shopify";
import { PRODUCTS_QUERY, COLLECTION_PRODUCTS_QUERY, PRODUCTS_BY_TYPE_QUERY, PRODUCT_QUERY } from "@/lib/queries";

const mockFetch = jest.fn();
global.fetch = mockFetch;

beforeEach(() => {
  mockFetch.mockReset();
});

// ---------------------------------------------------------------------------
// isShopifyConfigured — re-loads the module with controlled env vars
// ---------------------------------------------------------------------------

describe("isShopifyConfigured", () => {
  const savedDomain = process.env.SHOPIFY_STORE_DOMAIN;
  const savedToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;

  afterEach(() => {
    // restore whatever was in the environment before this test
    if (savedDomain !== undefined) process.env.SHOPIFY_STORE_DOMAIN = savedDomain;
    else delete process.env.SHOPIFY_STORE_DOMAIN;
    if (savedToken !== undefined) process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN = savedToken;
    else delete process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
  });

  function loadWithEnv(domain?: string, token?: string): () => boolean {
    if (domain) process.env.SHOPIFY_STORE_DOMAIN = domain;
    else delete process.env.SHOPIFY_STORE_DOMAIN;
    if (token) process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN = token;
    else delete process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;

    // eslint-disable-next-line @typescript-eslint/no-require-imports
    let fn!: () => boolean;
    jest.isolateModules(() => {
      fn = require("@/lib/shopify").isShopifyConfigured;
    });
    return fn;
  }

  it("returns true when both env vars are set", () => {
    expect(loadWithEnv("test.myshopify.com", "token123")()).toBe(true);
  });

  it("returns false when domain is missing", () => {
    expect(loadWithEnv(undefined, "token123")()).toBe(false);
  });

  it("returns false when access token is missing", () => {
    expect(loadWithEnv("test.myshopify.com", undefined)()).toBe(false);
  });

  it("returns false when both env vars are missing", () => {
    expect(loadWithEnv(undefined, undefined)()).toBe(false);
  });
});

// ---------------------------------------------------------------------------
// shopifyFetch — tests behaviour independent of which real domain is set
// ---------------------------------------------------------------------------

describe("shopifyFetch", () => {
  it("throws when SHOPIFY_STORE_DOMAIN is not set", async () => {
    let fn!: typeof shopifyFetch;
    jest.isolateModules(() => {
      const saved = process.env.SHOPIFY_STORE_DOMAIN;
      delete process.env.SHOPIFY_STORE_DOMAIN;
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      fn = require("@/lib/shopify").shopifyFetch;
      if (saved !== undefined) process.env.SHOPIFY_STORE_DOMAIN = saved;
    });
    await expect(fn({ query: "{ shop { name } }" })).rejects.toThrow("Missing Shopify env vars");
  });

  it("sends a POST request with the storefront access token", async () => {
    const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN ?? "test-token";
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: { products: { edges: [] } } }),
    });
    await shopifyFetch({ query: PRODUCTS_QUERY, variables: { first: 1 } });
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining("/api/2024-10/graphql.json"),
      expect.objectContaining({
        method: "POST",
        headers: expect.objectContaining({
          "X-Shopify-Storefront-Access-Token": token,
        }),
      })
    );
  });

  it("throws on a non-ok HTTP response", async () => {
    mockFetch.mockResolvedValueOnce({ ok: false, status: 401, statusText: "Unauthorized" });
    await expect(shopifyFetch({ query: PRODUCTS_QUERY, variables: { first: 1 } })).rejects.toThrow(
      "Shopify fetch failed: 401 Unauthorized"
    );
  });

  it("throws when GraphQL errors are returned", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        data: null,
        errors: [{ message: "Field 'xyz' doesn't exist" }],
      }),
    });
    await expect(shopifyFetch({ query: PRODUCTS_QUERY, variables: { first: 1 } })).rejects.toThrow(
      "Field 'xyz' doesn't exist"
    );
  });

  it("returns the data field on success", async () => {
    const payload = { products: { edges: [] } };
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: payload }),
    });
    const result = await shopifyFetch<typeof payload>({
      query: PRODUCTS_QUERY,
      variables: { first: 1 },
    });
    expect(result).toEqual(payload);
  });
});

// ---------------------------------------------------------------------------
// getProducts
// ---------------------------------------------------------------------------

const mockProduct = {
  id: "gid://shopify/Product/1",
  title: "Black Olives",
  description: "Rich, brined black olives.",
  handle: "black-olives",
  images: {
    edges: [{ node: { url: "https://cdn.shopify.com/black-olives.jpg", altText: "Black Olives" } }],
  },
  priceRange: { minVariantPrice: { amount: "9.99", currencyCode: "USD" } },
};

describe("getProducts", () => {
  it("returns mapped product nodes", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: { products: { edges: [{ node: mockProduct }] } } }),
    });
    const products = await getProducts(1);
    expect(products).toHaveLength(1);
    expect(products[0]).toEqual(mockProduct);
  });

  it("passes the first argument as a GraphQL variable", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: { products: { edges: [] } } }),
    });
    await getProducts(5);
    const body = JSON.parse(mockFetch.mock.calls[0][1].body);
    expect(body.variables.first).toBe(5);
    expect(body.query).toBe(PRODUCTS_QUERY);
  });

  it("returns an empty array when there are no products", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: { products: { edges: [] } } }),
    });
    const products = await getProducts();
    expect(products).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// getCollectionProducts
// ---------------------------------------------------------------------------

describe("getCollectionProducts", () => {
  it("returns mapped product nodes for a valid collection", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        data: { collection: { products: { edges: [{ node: mockProduct }] } } },
      }),
    });
    const products = await getCollectionProducts("olives");
    expect(products).toHaveLength(1);
    expect(products[0].handle).toBe("black-olives");
  });

  it("returns an empty array when the collection handle is not found (null)", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: { collection: null } }),
    });
    const products = await getCollectionProducts("unknown-collection");
    expect(products).toEqual([]);
  });

  it("sends the correct handle and first variables", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: { collection: null } }),
    });
    await getCollectionProducts("olive-oil", 10);
    const body = JSON.parse(mockFetch.mock.calls[0][1].body);
    expect(body.variables.handle).toBe("olive-oil");
    expect(body.variables.first).toBe(10);
    expect(body.query).toBe(COLLECTION_PRODUCTS_QUERY);
  });
});

// ---------------------------------------------------------------------------
// getProductsByType
// ---------------------------------------------------------------------------

describe("getProductsByType", () => {
  it("returns mapped product nodes matching the given product type", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: { products: { edges: [{ node: mockProduct }] } } }),
    });
    const products = await getProductsByType("Olives");
    expect(products).toHaveLength(1);
    expect(products[0]).toEqual(mockProduct);
  });

  it("sends the correct query and type filter variable", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: { products: { edges: [] } } }),
    });
    await getProductsByType("Olive Oil", 10);
    const body = JSON.parse(mockFetch.mock.calls[0][1].body);
    expect(body.query).toBe(PRODUCTS_BY_TYPE_QUERY);
    expect(body.variables.query).toBe('product_type:"Olive Oil"');
    expect(body.variables.first).toBe(10);
  });

  it("uses 24 as the default first value", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: { products: { edges: [] } } }),
    });
    await getProductsByType("Olives");
    const body = JSON.parse(mockFetch.mock.calls[0][1].body);
    expect(body.variables.first).toBe(24);
  });

  it("returns an empty array when no products match the type", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: { products: { edges: [] } } }),
    });
    const products = await getProductsByType("Spices");
    expect(products).toEqual([]);
  });
});

// ---------------------------------------------------------------------------
// getProduct
// ---------------------------------------------------------------------------

const mockProductDetail = {
  id: "gid://shopify/Product/1",
  title: "Black Olives",
  description: "Rich, brined black olives.",
  handle: "black-olives",
  images: {
    edges: [{ node: { url: "https://cdn.shopify.com/black-olives.jpg", altText: "Black Olives" } }],
  },
  variants: {
    edges: [
      {
        node: {
          id: "gid://shopify/ProductVariant/1",
          availableForSale: true,
          price: { amount: "9.99", currencyCode: "USD" },
        },
      },
    ],
  },
};

describe("getProduct", () => {
  it("returns the product when found", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: { product: mockProductDetail } }),
    });
    const product = await getProduct("black-olives");
    expect(product).toEqual(mockProductDetail);
  });

  it("returns null when the handle is not found", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: { product: null } }),
    });
    const product = await getProduct("unknown-handle");
    expect(product).toBeNull();
  });

  it("sends the correct handle variable and query", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: { product: mockProductDetail } }),
    });
    await getProduct("black-olives");
    const body = JSON.parse(mockFetch.mock.calls[0][1].body);
    expect(body.variables.handle).toBe("black-olives");
    expect(body.query).toBe(PRODUCT_QUERY);
  });
});
