import { render, screen, fireEvent } from '@testing-library/react';
import CartButton from '@/components/CartButton';
import { useCart } from '@/components/CartContext';

jest.mock('@/components/CartContext', () => ({
  useCart: jest.fn(),
}));

const mockUseCart = useCart as jest.MockedFunction<typeof useCart>;

describe('CartButton', () => {
  const openCart = jest.fn();

  beforeEach(() => {
    openCart.mockReset();
    mockUseCart.mockReturnValue({
      cart: null,
      setCart: jest.fn(),
      isOpen: false,
      openCart,
      closeCart: jest.fn(),
      itemCount: 0,
    });
  });

  it('renders the shopping cart button', () => {
    render(<CartButton />);
    expect(screen.getByRole('button', { name: /shopping cart/i })).toBeInTheDocument();
  });

  it('shows the item count in the button label', () => {
    mockUseCart.mockReturnValue({
      cart: null,
      setCart: jest.fn(),
      isOpen: false,
      openCart,
      closeCart: jest.fn(),
      itemCount: 3,
    });
    render(<CartButton />);
    expect(screen.getByText(/cart \(3\)/i)).toBeInTheDocument();
  });

  it('calls openCart when clicked', () => {
    render(<CartButton />);
    fireEvent.click(screen.getByRole('button', { name: /shopping cart/i }));
    expect(openCart).toHaveBeenCalledTimes(1);
  });

  it('shows 0 count when cart is empty', () => {
    render(<CartButton />);
    expect(screen.getByText(/cart \(0\)/i)).toBeInTheDocument();
  });
});
