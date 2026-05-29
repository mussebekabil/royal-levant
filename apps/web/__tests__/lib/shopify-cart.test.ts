import { getCart, createCart, addCartLine, updateCartLine, removeCartLine } from '@/lib/shopify';
import {
  GET_CART_QUERY,
  CREATE_CART_MUTATION,
  ADD_CART_LINE_MUTATION,
  UPDATE_CART_LINE_MUTATION,
  REMOVE_CART_LINE_MUTATION,
} from '@/lib/queries';

const mockFetch = jest.fn();
global.fetch = mockFetch;

beforeEach(() => {
  mockFetch.mockReset();
  process.env.SHOPIFY_STORE_DOMAIN = 'test.myshopify.com';
  process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN = 'test-token';
});

const mockCart = {
  id: 'gid://shopify/Cart/abc123',
  checkoutUrl: 'https://shop.myshopify.com/checkout/abc123',
  cost: { subtotalAmount: { amount: '9.99', currencyCode: 'USD' } },
  lines: {
    edges: [
      {
        node: {
          id: 'gid://shopify/CartLine/1',
          quantity: 1,
          cost: { totalAmount: { amount: '9.99', currencyCode: 'USD' } },
          merchandise: {
            id: 'gid://shopify/ProductVariant/1',
            title: 'Default Title',
            product: { title: 'Black Olives', handle: 'black-olives' },
            image: { url: 'https://cdn.shopify.com/black-olives.jpg', altText: 'Black Olives' },
            price: { amount: '9.99', currencyCode: 'USD' },
          },
        },
      },
    ],
  },
};

function okResponse(data: unknown) {
  return { ok: true, json: async () => ({ data }) };
}

// ---------------------------------------------------------------------------
// getCart
// ---------------------------------------------------------------------------

describe('getCart', () => {
  it('returns the cart when found', async () => {
    mockFetch.mockResolvedValueOnce(okResponse({ cart: mockCart }));
    const cart = await getCart('gid://shopify/Cart/abc123');
    expect(cart).toEqual(mockCart);
  });

  it('returns null when the cart is not found', async () => {
    mockFetch.mockResolvedValueOnce(okResponse({ cart: null }));
    const cart = await getCart('gid://shopify/Cart/missing');
    expect(cart).toBeNull();
  });

  it('sends the GET_CART_QUERY with the cartId variable', async () => {
    mockFetch.mockResolvedValueOnce(okResponse({ cart: mockCart }));
    await getCart('gid://shopify/Cart/abc123');
    const body = JSON.parse(mockFetch.mock.calls[0][1].body);
    expect(body.query).toBe(GET_CART_QUERY);
    expect(body.variables.cartId).toBe('gid://shopify/Cart/abc123');
  });
});

// ---------------------------------------------------------------------------
// createCart
// ---------------------------------------------------------------------------

describe('createCart', () => {
  it('returns the created cart', async () => {
    mockFetch.mockResolvedValueOnce(okResponse({ cartCreate: { cart: mockCart } }));
    const cart = await createCart('gid://shopify/ProductVariant/1', 1);
    expect(cart).toEqual(mockCart);
  });

  it('sends CREATE_CART_MUTATION with variantId and quantity', async () => {
    mockFetch.mockResolvedValueOnce(okResponse({ cartCreate: { cart: mockCart } }));
    await createCart('gid://shopify/ProductVariant/1', 2);
    const body = JSON.parse(mockFetch.mock.calls[0][1].body);
    expect(body.query).toBe(CREATE_CART_MUTATION);
    expect(body.variables.variantId).toBe('gid://shopify/ProductVariant/1');
    expect(body.variables.quantity).toBe(2);
  });
});

// ---------------------------------------------------------------------------
// addCartLine
// ---------------------------------------------------------------------------

describe('addCartLine', () => {
  it('returns the updated cart', async () => {
    mockFetch.mockResolvedValueOnce(okResponse({ cartLinesAdd: { cart: mockCart } }));
    const cart = await addCartLine('gid://shopify/Cart/abc123', 'gid://shopify/ProductVariant/1', 1);
    expect(cart).toEqual(mockCart);
  });

  it('sends ADD_CART_LINE_MUTATION with correct variables', async () => {
    mockFetch.mockResolvedValueOnce(okResponse({ cartLinesAdd: { cart: mockCart } }));
    await addCartLine('gid://shopify/Cart/abc123', 'gid://shopify/ProductVariant/1', 3);
    const body = JSON.parse(mockFetch.mock.calls[0][1].body);
    expect(body.query).toBe(ADD_CART_LINE_MUTATION);
    expect(body.variables.cartId).toBe('gid://shopify/Cart/abc123');
    expect(body.variables.variantId).toBe('gid://shopify/ProductVariant/1');
    expect(body.variables.quantity).toBe(3);
  });
});

// ---------------------------------------------------------------------------
// updateCartLine
// ---------------------------------------------------------------------------

describe('updateCartLine', () => {
  it('returns the updated cart', async () => {
    mockFetch.mockResolvedValueOnce(okResponse({ cartLinesUpdate: { cart: mockCart } }));
    const cart = await updateCartLine('gid://shopify/Cart/abc123', 'gid://shopify/CartLine/1', 5);
    expect(cart).toEqual(mockCart);
  });

  it('sends UPDATE_CART_LINE_MUTATION with correct variables', async () => {
    mockFetch.mockResolvedValueOnce(okResponse({ cartLinesUpdate: { cart: mockCart } }));
    await updateCartLine('gid://shopify/Cart/abc123', 'gid://shopify/CartLine/1', 5);
    const body = JSON.parse(mockFetch.mock.calls[0][1].body);
    expect(body.query).toBe(UPDATE_CART_LINE_MUTATION);
    expect(body.variables.cartId).toBe('gid://shopify/Cart/abc123');
    expect(body.variables.lineId).toBe('gid://shopify/CartLine/1');
    expect(body.variables.quantity).toBe(5);
  });
});

// ---------------------------------------------------------------------------
// removeCartLine
// ---------------------------------------------------------------------------

describe('removeCartLine', () => {
  it('returns the updated cart', async () => {
    mockFetch.mockResolvedValueOnce(okResponse({ cartLinesRemove: { cart: mockCart } }));
    const cart = await removeCartLine('gid://shopify/Cart/abc123', 'gid://shopify/CartLine/1');
    expect(cart).toEqual(mockCart);
  });

  it('sends REMOVE_CART_LINE_MUTATION with correct variables', async () => {
    mockFetch.mockResolvedValueOnce(okResponse({ cartLinesRemove: { cart: mockCart } }));
    await removeCartLine('gid://shopify/Cart/abc123', 'gid://shopify/CartLine/1');
    const body = JSON.parse(mockFetch.mock.calls[0][1].body);
    expect(body.query).toBe(REMOVE_CART_LINE_MUTATION);
    expect(body.variables.cartId).toBe('gid://shopify/Cart/abc123');
    expect(body.variables.lineId).toBe('gid://shopify/CartLine/1');
  });
});
