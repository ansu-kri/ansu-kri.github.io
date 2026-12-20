import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Navbar from "./Navbar";

jest.mock("@chakra-ui/react", () => {
  const React = require("react");
  const Box = React.forwardRef(({ as: Element = "div", ...props }, ref) =>
    React.createElement(Element, { ...props, ref })
  );
  const IconButton = ({ icon, ...props }) =>
    React.createElement("button", props, icon);

  return { Box, IconButton };
});

test("mobile navigation opens, closes, and restores page scrolling", () => {
  render(
    <MemoryRouter>
      <Navbar />
    </MemoryRouter>
  );

  fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));
  expect(screen.getByRole("button", { name: "Close navigation" })).toHaveAttribute(
    "aria-expanded",
    "true"
  );
  expect(document.body.style.overflow).toBe("hidden");

  const menu = document.getElementById("mobile-navigation");
  const aboutLink = within(menu).getByRole("link", { name: "About" });
  expect(aboutLink).toHaveAttribute("href", "/about");
  fireEvent.click(aboutLink);
  expect(screen.getByRole("button", { name: "Open navigation" })).toHaveAttribute(
    "aria-expanded",
    "false"
  );
  expect(document.body.style.overflow).toBe("");
});

test("mobile navigation closes on Escape and outside click", () => {
  render(
    <MemoryRouter>
      <Navbar />
    </MemoryRouter>
  );

  fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));
  fireEvent.keyDown(document, { key: "Escape" });
  expect(screen.queryByRole("button", { name: "Close navigation" })).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));
  fireEvent.click(document.body);
  expect(screen.queryByRole("button", { name: "Close navigation" })).not.toBeInTheDocument();
});
