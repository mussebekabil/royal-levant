import { render, screen } from "@testing-library/react";
import CategoryNav from "@/components/CategoryNav";

describe("CategoryNav", () => {
  it("renders all four category links", () => {
    render(<CategoryNav />);
    expect(screen.getByRole("link", { name: "All Products" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Olives" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Olive Oil" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Condiments & Pastes" })).toBeInTheDocument();
  });

  it("links All Products to the full pantry view", () => {
    render(<CategoryNav />);
    expect(screen.getByRole("link", { name: "All Products" })).toHaveAttribute("href", "/?showAll=1#pantry");
  });

  it("links Olives to /search/olives", () => {
    render(<CategoryNav />);
    expect(screen.getByRole("link", { name: "Olives" })).toHaveAttribute("href", "/search/olives");
  });

  it("links Olive Oil to /search/olive-oil", () => {
    render(<CategoryNav />);
    expect(screen.getByRole("link", { name: "Olive Oil" })).toHaveAttribute("href", "/search/olive-oil");
  });

  it("links Condiments & Pastes to /search/condiments-pastes", () => {
    render(<CategoryNav />);
    expect(screen.getByRole("link", { name: "Condiments & Pastes" })).toHaveAttribute(
      "href",
      "/search/condiments-pastes"
    );
  });

  it("renders a nav element", () => {
    render(<CategoryNav />);
    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });
});
