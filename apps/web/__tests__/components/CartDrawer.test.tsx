import { render, screen, fireEvent, act } from '@testing-library/react';
import CartDrawer from '@/components/CartDrawer';
import { useCart } from '@/components/CartContext';
import { updateCartItemQuantity, removeCartItem } from '@/app/actions/cart';
import { Cart } from '@/lib/shopify';

jest.mock('@/components/CartContext', () => ({
  useCart: jest.fn(),
}));

jest.mock('@/app/actions/cart', () => ({
  updateCartItemQuantity: jest.fn(),
  removeCartItem: jest.fn(),
}));

const mockUseCart = useCart as jest.MockedFunction<typeof useCart>;
const mockUpdateQty = updateCartItemQuantity as jest.MockedFunction<typeof updateCartItemQuantity>;
const mockRemove = removeCartItem as jest.MockedFunction<typeof removeCartItem>;

const mockCart: Cart = {
  id: 'gid://shopify/Cart/abc123',
  checkoutUrl: 'https://shop.myshopify.com/checkout/abc123',
  cost: { subtotalAmount: { amount: '19.98', currencyCode: 'USD' } },
  lines: {
    edges: [
      {
        node: {
          id: 'gid://shopify/CartLine/1',
          quantity: 2,
          cost: { totalAmount: { amount: '19.98', currencyCode: 'USD' } },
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

function defaultContext(overrides = {}) {
  return {
    cart: mockCart,
    setCart: jest.fn(),
    isOpen: true,
    openCart: jest.fn(),
    closeCart: jest.fn(),
    itemCount: 2,
    ...overrides,
  };
}

describe('CartDrawer', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the cart drawer dialog', () => {
    mockUseCart.mockReturnValue(defaultContext());
    render(<CartDrawer />);
    expect(screen.getByRole('dialog', { name: /shopping cart/i })).toBeInTheDocument();
  });

  it('shows line item product title', () => {
    mockUseCart.mockReturnValue(defaultContext());
    render(<CartDrawer />);
    expect(screen.getByText('Black Olives')).toBeInTheDocument();
  });

  it('shows line item quantity', () => {
    mockUseCart.mockReturnValue(defaultContext());
    render(<CartDrawer />);
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('shows order subtotal label and amount', () => {
    mockUseCart.mockReturnValue(defaultContext());
    render(<CartDrawer />);
    expect(screen.getByText(/subtotal/i)).toBeInTheDocument();
    expect(screen.getAllByText(/\$19\.98/).length).toBeGreaterThan(0);
  });

  it('shows "Proceed to Checkout" link with checkout URL', () => {
    mockUseCart.mockReturnValue(defaultContext());
    render(<CartDrawer />);
    const link = screen.getByRole('link', { name: /proceed to checkout/i });
    expect(link).toHaveAttribute('href', mockCart.checkoutUrl);
  });

  it('shows empty state message when cart is empty', () => {
    mockUseCart.mockReturnValue(
      defaultContext({ cart: { ...mockCart, lines: { edges: [] } }, itemCount: 0 })
    );
    render(<CartDrawer />);
    expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
  });

  it('shows shop link in empty state', () => {
    mockUseCart.mockReturnValue(
      defaultContext({ cart: { ...mockCart, lines: { edges: [] } }, itemCount: 0 })
    );
    render(<CartDrawer />);
    expect(screen.getByRole('link', { name: /continue shopping/i })).toHaveAttribute('href', '/');
  });

  it('calls closeCart when close button is clicked', () => {
    const closeCart = jest.fn();
    mockUseCart.mockReturnValue(defaultContext({ closeCart }));
    render(<CartDrawer />);
    fireEvent.click(screen.getByRole('button', { name: /close cart/i }));
    expect(closeCart).toHaveBeenCalledTimes(1);
  });

  it('calls removeCartItem when Remove is clicked', async () => {
    const setCart = jest.fn();
    mockRemove.mockResolvedValue(null);
    mockUseCart.mockReturnValue(defaultContext({ setCart }));
    render(<CartDrawer />);
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /remove item/i }));
    });
    expect(mockRemove).toHaveBeenCalledWith('gid://shopify/CartLine/1');
  });

  it('calls updateCartItemQuantity when + is clicked', async () => {
    const setCart = jest.fn();
    mockUpdateQty.mockResolvedValue(null);
    mockUseCart.mockReturnValue(defaultContext({ setCart }));
    render(<CartDrawer />);
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /increase quantity/i }));
    });
    expect(mockUpdateQty).toHaveBeenCalledWith('gid://shopify/CartLine/1', 3);
  });

  it('calls updateCartItemQuantity when − is clicked', async () => {
    const setCart = jest.fn();
    mockUpdateQty.mockResolvedValue(null);
    mockUseCart.mockReturnValue(defaultContext({ setCart }));
    render(<CartDrawer />);
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /decrease quantity/i }));
    });
    expect(mockUpdateQty).toHaveBeenCalledWith('gid://shopify/CartLine/1', 1);
  });

  it('is hidden (translated off screen) when isOpen is false', () => {
    mockUseCart.mockReturnValue(defaultContext({ isOpen: false }));
    render(<CartDrawer />);
    const dialog = screen.getByRole('dialog', { name: /shopping cart/i });
    expect(dialog.className).toContain('translate-x-full');
  });

  describe('checkout', () => {
    it('checkout link is an anchor tag that navigates to Shopify hosted checkout', () => {
      mockUseCart.mockReturnValue(defaultContext());
      render(<CartDrawer />);
      const link = screen.getByRole('link', { name: /proceed to checkout/i });
      // Must be a plain <a> so the browser performs a full navigation to Shopify
      expect(link.tagName).toBe('A');
      expect(link).toHaveAttribute('href', mockCart.checkoutUrl);
    });

    it('does not render the checkout button when cart is empty', () => {
      mockUseCart.mockReturnValue(
        defaultContext({ cart: { ...mockCart, lines: { edges: [] } }, itemCount: 0 })
      );
      render(<CartDrawer />);
      expect(screen.queryByRole('link', { name: /proceed to checkout/i })).not.toBeInTheDocument();
    });

    it('does not render the checkout button when cart is null', () => {
      mockUseCart.mockReturnValue(defaultContext({ cart: null, itemCount: 0 }));
      render(<CartDrawer />);
      expect(screen.queryByRole('link', { name: /proceed to checkout/i })).not.toBeInTheDocument();
    });

    it('shows a backdrop overlay when the drawer is open', () => {
      mockUseCart.mockReturnValue(defaultContext({ isOpen: true }));
      render(<CartDrawer />);
      expect(document.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
    });

    it('calls closeCart when the backdrop is clicked', () => {
      const closeCart = jest.fn();
      mockUseCart.mockReturnValue(defaultContext({ closeCart, isOpen: true }));
      render(<CartDrawer />);
      const backdrop = document.querySelector('[aria-hidden="true"]') as HTMLElement;
      fireEvent.click(backdrop);
      expect(closeCart).toHaveBeenCalledTimes(1);
    });
  });
});
