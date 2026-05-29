import { render, screen } from "@testing-library/react";
import Footer from "@/components/Footer";

describe("Footer", () => {
  it("renders the Royal Levant brand name", () => {
    render(<Footer />);
    expect(screen.getByText("Royal Levant")).toBeInTheDocument();
  });

  it("renders a link to the phone number", () => {
    render(<Footer />);
    const phoneLink = screen.getByRole("link", { name: "714-722-5930" });
    expect(phoneLink).toHaveAttribute("href", "tel:7147225930");
  });

  it("renders a link to the email address", () => {
    render(<Footer />);
    const mailLink = screen.getByRole("link", { name: "info@royallevant.com" });
    expect(mailLink).toHaveAttribute("href", "mailto:info@royallevant.com");
  });

  it("includes the current year in the copyright notice", () => {
    render(<Footer />);
    const year = new Date().getFullYear();
    expect(screen.getByText(new RegExp(`© ${year} Royal Levant`))).toBeInTheDocument();
  });

  it("renders a footer landmark", () => {
    render(<Footer />);
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  describe("My Account link", () => {
    const originalDomain = process.env.SHOPIFY_STORE_DOMAIN;

    afterEach(() => {
      if (originalDomain === undefined) {
        delete process.env.SHOPIFY_STORE_DOMAIN;
      } else {
        process.env.SHOPIFY_STORE_DOMAIN = originalDomain;
      }
    });

    it("renders a My Account link pointing to the Shopify customer portal when store domain is set", () => {
      process.env.SHOPIFY_STORE_DOMAIN = "test-store.myshopify.com";
      render(<Footer />);
      const link = screen.getByRole("link", { name: /my account/i });
      expect(link).toHaveAttribute("href", "https://test-store.myshopify.com/account");
    });

    it("does not render a My Account link when store domain is not set", () => {
      delete process.env.SHOPIFY_STORE_DOMAIN;
      render(<Footer />);
      expect(screen.queryByRole("link", { name: /my account/i })).not.toBeInTheDocument();
    });
  });
});
