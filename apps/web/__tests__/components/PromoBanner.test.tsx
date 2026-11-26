import { render, screen } from "@testing-library/react";
import PromoBanner from "@/components/PromoBanner";

describe("PromoBanner", () => {
  it("announces 30% off for Black Friday and Thanksgiving", () => {
    render(<PromoBanner />);
    expect(screen.getByText("30% off on everything")).toBeInTheDocument();
    expect(screen.getByText(/black friday & thanksgiving/i)).toBeInTheDocument();
  });

  it("shows the offer dates", () => {
    render(<PromoBanner />);
    expect(screen.getByText(/november 23 – november 30/i)).toBeInTheDocument();
  });

  it("renders a labelled promotion region", () => {
    render(<PromoBanner />);
    expect(screen.getByRole("region", { name: "Promotion" })).toBeInTheDocument();
  });
});
