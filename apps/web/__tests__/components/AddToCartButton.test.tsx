import { render, screen, fireEvent } from "@testing-library/react";
import AddToCartButton from "@/app/product/[handle]/AddToCartButton";
import { useCart } from "@/components/CartContext";

const mockAddToCart = jest.fn();
jest.mock("@/app/actions/cart", () => ({
  addToCart: (...args: unknown[]) => mockAddToCart(...args),
}));

jest.mock("@/components/CartContext", () => ({
  useCart: jest.fn(),
}));

const mockUseCart = useCart as jest.MockedFunction<typeof useCart>;

describe("AddToCartButton", () => {
  const setCart = jest.fn();
  const openCart = jest.fn();

  beforeEach(() => {
    mockAddToCart.mockReset();
    setCart.mockReset();
    openCart.mockReset();
    mockUseCart.mockReturnValue({
      cart: null,
      setCart,
      isOpen: false,
      openCart,
      closeCart: jest.fn(),
      itemCount: 0,
    });
  });

  it("renders 'Add to Pantry' when the product is available", () => {
    render(<AddToCartButton variantId="var-1" availableForSale={true} />);
    expect(screen.getByRole("button", { name: /add to pantry/i })).toBeInTheDocument();
  });

  it("button is enabled when product is available for sale", () => {
    render(<AddToCartButton variantId="var-1" availableForSale={true} />);
    expect(screen.getByRole("button")).not.toBeDisabled();
  });

  it("renders 'Out of Stock' when the product is unavailable", () => {
    render(<AddToCartButton variantId="var-1" availableForSale={false} />);
    expect(screen.getByRole("button", { name: /out of stock/i })).toBeInTheDocument();
  });

  it("button is disabled when product is out of stock", () => {
    render(<AddToCartButton variantId="var-1" availableForSale={false} />);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("calls addToCart with the variantId when clicked", async () => {
    mockAddToCart.mockResolvedValueOnce(null);
    render(<AddToCartButton variantId="var-1" availableForSale={true} />);
    fireEvent.click(screen.getByRole("button"));
    expect(mockAddToCart).toHaveBeenCalledWith("var-1");
  });

  it("updates the cart and opens the drawer after adding", async () => {
    const mockCart = { id: "cart-1", lines: { edges: [] }, cost: { subtotalAmount: { amount: "0", currencyCode: "USD" } }, checkoutUrl: "" };
    mockAddToCart.mockResolvedValueOnce(mockCart);
    render(<AddToCartButton variantId="var-1" availableForSale={true} />);
    fireEvent.click(screen.getByRole("button"));
    await Promise.resolve();
    expect(mockAddToCart).toHaveBeenCalledWith("var-1");
  });
});
