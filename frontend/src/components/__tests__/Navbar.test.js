import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Navbar from "../Navbar";

test("muestra el titulo y el enlace de nuevo evento", () => {
  render(
    <BrowserRouter>
      <Navbar />
    </BrowserRouter>
  );

  expect(screen.getByText(/eventos academicos/i)).toBeInTheDocument();
  expect(screen.getByText(/nuevo evento/i)).toBeInTheDocument();
});
