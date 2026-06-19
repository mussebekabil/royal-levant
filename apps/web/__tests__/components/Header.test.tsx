import { render, screen } from "@testing-library/react";
import Header from "@/components/Header";

jest.mock("@/components/CartButton", () => ({
  __esModule: true,
  default: () => <button aria-label="Shopping cart">Cart</button>,
}));

describe("Header", () => {
  it("renders the Royal Levant brand name", () => {
    render(<Header />);
    expect(screen.getByText("Royal Levant")).toBeInTheDocument();
  });

  it("renders a link to the home page with the brand name", () => {
    render(<Header />);
    const brandLinks = screen.getAllByRole("link", { name: /royal levant/i });
    expect(brandLinks.length).toBeGreaterThan(0);
  });

  it("renders the cart button", () => {
    render(<Header />);
    expect(screen.getByRole("button", { name: /shopping cart/i })).toBeInTheDocument();
  });

  it("renders the category navigation", () => {
    render(<Header />);
    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });

  it("renders pantry and provenance navigation links", () => {
    render(<Header />);
    expect(screen.getByRole("link", { name: /pantry/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /provenance/i })).toBeInTheDocument();
  });

  it("links Pantry to /#pantry", () => {
    render(<Header />);
    expect(screen.getByRole("link", { name: /pantry/i })).toHaveAttribute("href", "/#pantry");
  });

  it("links Provenance to /#provenance", () => {
    render(<Header />);
    expect(screen.getByRole("link", { name: /provenance/i })).toHaveAttribute("href", "/#provenance");
  });
});
