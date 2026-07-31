import { render, screen } from "@testing-library/react";
import TableMessage from "./TableMessage";

describe("TableMessage", () => {
  it("renders successfully", () => {
    render(<TableMessage />);
    const message = screen.getByText("No results found");
    expect(message).toBeInTheDocument();
    expect(message).not.toHaveClass("errorText");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
  it("shows an error", () => {
    const message = "Something broke";
    render(<TableMessage variant="error" message={message} />);
    const msg = screen.getByText(message);
    expect(msg).toBeInTheDocument();
    expect(msg).toHaveClass("errorText");
    expect(screen.queryByRole("alert")).toBeInTheDocument();
  });
});
