import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "../App";

test("renders navbar links", () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );
  expect(screen.getByText(/Customers/i)).toBeInTheDocument();
  expect(screen.getByText(/Add Customer/i)).toBeInTheDocument();
});
