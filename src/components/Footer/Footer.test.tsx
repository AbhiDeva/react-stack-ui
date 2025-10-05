import { render, screen } from "@testing-library/react";
import Footer from "./Footer";

describe("Footer Component", () => {
  test("renders copyright", () => {
    render(<Footer />);
    expect(screen.getByText(/©/i)).toBeInTheDocument();
  });

  test("renders contact section", () => {
    render(<Footer />);
    expect(screen.getByText(/Contact Us/i)).toBeInTheDocument();
  });
});
