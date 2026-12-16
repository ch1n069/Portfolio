import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

test("renders the welcome, intro and every section", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Bruno Gatiba/);
  ["About me", "Selected work", "Where I've worked", "How I work", "Services", "Tools"].forEach((title) =>
    expect(screen.getByRole("heading", { level: 2, name: title })).toBeInTheDocument()
  );
  expect(screen.getByRole("heading", { name: /Full-Stack Engineer & Technical Team Lead/ })).toBeInTheDocument();
});

test("accessibility panel toggles settings on the page", async () => {
  render(<App />);
  await userEvent.click(screen.getByRole("button", { name: "Accessibility" }));
  const panel = screen.getByRole("dialog", { name: "Display settings" });
  const contrast = within(panel).getByRole("switch", { name: "High contrast" });
  await userEvent.click(contrast);
  expect(contrast).toHaveAttribute("aria-checked", "true");
  expect(document.documentElement).toHaveClass("a11y-contrast");
  await userEvent.click(within(panel).getByRole("button", { name: "A++" }));
  expect(document.documentElement.dataset.textSize).toBe("2");
});
