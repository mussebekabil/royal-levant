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
});
