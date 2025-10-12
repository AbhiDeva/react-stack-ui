import { render, screen, fireEvent } from "@testing-library/react";
import Header from "./Header";

fdescribe("Header Component", () => {
  test("renders logo and buttons", () => {
    render(<Header onMenuClick={() => {}} onLoginClick={()=>{}}/>);
    expect(screen.getByText(/MyLearning Stack/i)).toBeInTheDocument();
  });

  test("calls onMenuToggle when hamburger is clicked", () => {
    const toggleMock = jest.fn();
    render(<Header onMenuClick={toggleMock} onLoginClick={()=>{}}/>);
    fireEvent.click(screen.getByRole("button", { name: /menu/i }));
   // fireEvent.click(screen.getByLabelText(/menu/i));
    expect(toggleMock).toHaveBeenCalledTimes(1);
  });
});
