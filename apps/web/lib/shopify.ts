const domain = process.env.SHOPIFY_STORE_DOMAIN;
const accessToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
const apiVersion = "2024-10";

export type ShopifyImage = {
  url: string;
  altText: string | null;
};

export type ShopifyProduct = {
  id: string;
  title: string;
  description: string;
  handle: string;
  images: { edges: Array<{ node: ShopifyImage }> };
  priceRange: {
    minVariantPrice: { amount: string; currencyCode: string };
  };
};

type ShopifyFetchOptions = {
  query: string;
  variables?: Record<string, unknown>;
};

export async function shopifyFetch<T>({ query, variables }: ShopifyFetchOptions): Promise<T> {
  if (!domain || !accessToken) {
    throw new Error(
      "Missing Shopify env vars: SHOPIFY_STORE_DOMAIN and SHOPIFY_STOREFRONT_ACCESS_TOKEN are required."
    );
  }

  const endpoint = `https://${domain}/api/${apiVersion}/graphql.json`;

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": accessToken,
    },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error(`Shopify fetch failed: ${res.status} ${res.statusText}`);
  }

  const json = (await res.json()) as { data: T; errors?: Array<{ message: string }> };

  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }

  return json.data;
}

const PRODUCTS_QUERY = `
  query Products($first: Int!) {
    products(first: $first) {
      edges {
        node {
          id
          title
          description
          handle
          images(first: 1) {
            edges {
              node {
                url
                altText
              }
            }
          }
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
        }
      }
    }
  }
`;

export async function getProducts(first = 12): Promise<ShopifyProduct[]> {
  const data = await shopifyFetch<{
    products: { edges: Array<{ node: ShopifyProduct }> };
  }>({ query: PRODUCTS_QUERY, variables: { first } });

  return data.products.edges.map((edge) => edge.node);
}

export function isShopifyConfigured(): boolean {
  return Boolean(domain && accessToken);
}
