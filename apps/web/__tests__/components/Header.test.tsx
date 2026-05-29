import { render, screen } from "@testing-library/react";
import Header from "@/components/Header";

jest.mock("@/components/CartButton", () => ({
  __esModule: true,
  default: () => <button aria-label="Shopping cart">Cart</button>,
}));

describe("Header", () => {
  it("renders the Royal Levant brand name", () => {
    render(<Header />);
    expect(screen.getByRole("heading", { name: "Royal Levant" })).toBeInTheDocument();
  });

  it("renders the brand tagline", () => {
    render(<Header />);
    expect(screen.getByText(/authentic levantine flavours/i)).toBeInTheDocument();
  });

  it("renders a link to the phone number", () => {
    render(<Header />);
    const phoneLink = screen.getByRole("link", { name: /714-722-5930/i });
    expect(phoneLink).toHaveAttribute("href", "tel:7147225930");
  });

  it("renders a link to the email address", () => {
    render(<Header />);
    const mailLink = screen.getByRole("link", { name: /info@royallevant\.com/i });
    expect(mailLink).toHaveAttribute("href", "mailto:info@royallevant.com");
  });

  it("renders the cart button", () => {
    render(<Header />);
    expect(screen.getByRole("button", { name: /shopping cart/i })).toBeInTheDocument();
  });

  it("renders the category navigation", () => {
    render(<Header />);
    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });
});
