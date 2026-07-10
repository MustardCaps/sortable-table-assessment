import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("main page", () => {
  it("renders page heading", async () => {
    render(<App />);
    const heading = await screen.findByRole("heading", { name: "City List" });
    expect(heading).toBeInTheDocument();
  });

  it("does a search correctly", async () => {
    render(<App />);
    expect(await screen.findByText(/Tokyo/)).toBeInTheDocument();
    const textInput = screen.getByRole("textbox", { name: "Search" });
    await userEvent.type(textInput, "osaka");
    await waitFor(() => {
      expect(screen.queryByText(/Tokyo/)).not.toBeInTheDocument();
    });
  });
});
