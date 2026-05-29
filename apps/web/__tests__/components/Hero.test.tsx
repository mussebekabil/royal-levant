import { render, screen } from "@testing-library/react";
import Hero from "@/components/Hero";

describe("Hero", () => {
  it("renders the tagline heading", () => {
    render(<Hero />);
    expect(
      screen.getByRole("heading", { name: /authentic flavours of the levant/i })
    ).toBeInTheDocument();
  });

  it("renders the brand description", () => {
    render(<Hero />);
    expect(screen.getByText(/handcrafted with tradition/i)).toBeInTheDocument();
  });
});
