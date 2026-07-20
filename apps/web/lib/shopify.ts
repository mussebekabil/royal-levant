import {
  PRODUCTS_QUERY,
  COLLECTION_PRODUCTS_QUERY,
  PRODUCTS_BY_TYPE_QUERY,
  PRODUCT_QUERY,
  GET_CART_QUERY,
  CREATE_CART_MUTATION,
  ADD_CART_LINE_MUTATION,
  UPDATE_CART_LINE_MUTATION,
  REMOVE_CART_LINE_MUTATION,
} from "./queries";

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

export type ShopifyVariant = {
  id: string;
  title: string;
  availableForSale: boolean;
  price: { amount: string; currencyCode: string };
};

export type ShopifyProductDetail = {
  id: string;
  title: string;
  description: string;
  handle: string;
  images: { edges: Array<{ node: ShopifyImage }> };
  variants: { edges: Array<{ node: ShopifyVariant }> };
  metafields: Array<{ key: string; value: string } | null>;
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


export async function getProducts(first = 24): Promise<ShopifyProduct[]> {
  const data = await shopifyFetch<{
    products: { edges: Array<{ node: ShopifyProduct }> };
  }>({ query: PRODUCTS_QUERY, variables: { first } });

  return data.products.edges.map((edge) => edge.node);
}



export async function getCollectionProducts(handle: string, first = 24): Promise<ShopifyProduct[]> {
  const data = await shopifyFetch<{
    collection: { products: { edges: Array<{ node: ShopifyProduct }> } } | null;
  }>({ query: COLLECTION_PRODUCTS_QUERY, variables: { handle, first } });

  return data.collection?.products.edges.map((edge) => edge.node) ?? [];
}

export async function getProductsByType(productType: string, first = 24): Promise<ShopifyProduct[]> {
  const data = await shopifyFetch<{
    products: { edges: Array<{ node: ShopifyProduct }> };
  }>({ query: PRODUCTS_BY_TYPE_QUERY, variables: { first, query: `product_type:"${productType}"` } });

  return data.products.edges.map((edge) => edge.node);
}

export async function getProduct(handle: string): Promise<ShopifyProductDetail | null> {
  const data = await shopifyFetch<{
    product: ShopifyProductDetail | null;
  }>({ query: PRODUCT_QUERY, variables: { handle } });
  return data.product;
}

export function isShopifyConfigured(): boolean {
  return Boolean(domain && accessToken);
}

// ---------------------------------------------------------------------------
// Cart types
// ---------------------------------------------------------------------------

export type CartLineItem = {
  id: string;
  quantity: number;
  cost: {
    totalAmount: { amount: string; currencyCode: string };
  };
  merchandise: {
    id: string;
    title: string;
    product: { title: string; handle: string };
    image: { url: string; altText: string | null } | null;
    price: { amount: string; currencyCode: string };
  };
};

export type Cart = {
  id: string;
  checkoutUrl: string;
  cost: {
    subtotalAmount: { amount: string; currencyCode: string };
  };
  lines: { edges: Array<{ node: CartLineItem }> };
};

// ---------------------------------------------------------------------------
// Cart API functions
// ---------------------------------------------------------------------------

export async function getCart(cartId: string): Promise<Cart | null> {
  const data = await shopifyFetch<{ cart: Cart | null }>({
    query: GET_CART_QUERY,
    variables: { cartId },
  });
  return data.cart;
}

export async function createCart(variantId: string, quantity: number): Promise<Cart | null> {
  const data = await shopifyFetch<{ cartCreate: { cart: Cart | null } }>({
    query: CREATE_CART_MUTATION,
    variables: { variantId, quantity },
  });
  return data.cartCreate.cart;
}

export async function addCartLine(cartId: string, variantId: string, quantity: number): Promise<Cart | null> {
  const data = await shopifyFetch<{ cartLinesAdd: { cart: Cart | null } }>({
    query: ADD_CART_LINE_MUTATION,
    variables: { cartId, variantId, quantity },
  });
  return data.cartLinesAdd.cart;
}

export async function updateCartLine(cartId: string, lineId: string, quantity: number): Promise<Cart | null> {
  const data = await shopifyFetch<{ cartLinesUpdate: { cart: Cart | null } }>({
    query: UPDATE_CART_LINE_MUTATION,
    variables: { cartId, lineId, quantity },
  });
  return data.cartLinesUpdate.cart;
}

export async function removeCartLine(cartId: string, lineId: string): Promise<Cart | null> {
  const data = await shopifyFetch<{ cartLinesRemove: { cart: Cart | null } }>({
    query: REMOVE_CART_LINE_MUTATION,
    variables: { cartId, lineId },
  });
  return data.cartLinesRemove.cart;
}
