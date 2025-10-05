import { render, screen } from "@testing-library/react";
import Sidebar from "./Sidebar";

describe("Sidebar Component", () => {
  test("renders all menu items when open", () => {
    render(<Sidebar isOpen={true} />);
    expect(screen.getByText(/Dashboard/i)).toBeInTheDocument();
    expect(screen.getByText(/Reports/i)).toBeInTheDocument();
  });

  test("renders only icons when closed", () => {
    render(<Sidebar isOpen={false} />);
    expect(screen.queryByText(/Dashboard/i)).toBeNull(); // element doesn't exist
  });
});
