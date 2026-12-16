import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the hero and every section", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Bruno Gatiba/);
  ["About me", "Selected work", "Where I've worked", "How I build", "Services", "Stack"].forEach(
    (title) => expect(screen.getByRole("heading", { level: 2, name: title })).toBeInTheDocument()
  );
  expect(screen.getByRole("link", { name: /email me/i })).toHaveAttribute(
    "href",
    "mailto:brunolalpachino@gmail.com"
  );
});
