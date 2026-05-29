import { render, screen } from "@testing-library/react";
import AddToCartButton from "@/app/product/[handle]/AddToCartButton";

const mockAddToCart = jest.fn();
jest.mock("@/app/actions/cart", () => ({
  addToCart: (...args: unknown[]) => mockAddToCart(...args),
}));

describe("AddToCartButton", () => {
  beforeEach(() => {
    mockAddToCart.mockReset();
  });

  it("renders 'Add to Cart' when the product is available", () => {
    render(<AddToCartButton variantId="var-1" availableForSale={true} />);
    expect(screen.getByRole("button", { name: /add to cart/i })).toBeInTheDocument();
  });

  it("button is enabled when product is available for sale", () => {
    render(<AddToCartButton variantId="var-1" availableForSale={true} />);
    expect(screen.getByRole("button")).not.toBeDisabled();
  });

  it("renders 'Out of stock' when the product is unavailable", () => {
    render(<AddToCartButton variantId="var-1" availableForSale={false} />);
    expect(screen.getByRole("button", { name: /out of stock/i })).toBeInTheDocument();
  });

  it("button is disabled when product is out of stock", () => {
    render(<AddToCartButton variantId="var-1" availableForSale={false} />);
    expect(screen.getByRole("button")).toBeDisabled();
  });
});
