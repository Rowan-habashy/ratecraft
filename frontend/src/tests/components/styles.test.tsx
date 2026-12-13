import "@/styles/index.css";

import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

test("T003 CR-001: text in a part marked as light uses the Light color on a dark page", () => {
  document.documentElement.dataset.theme = "dark";
  render(
    <>
      <p>Dark text</p>
      <div data-theme="light">
        <p>Light text</p>
      </div>
    </>,
  );

  expect(screen.getByText("Dark text")).toHaveStyle({ color: "#f1f5f9" });
  expect(screen.getByText("Light text")).toHaveStyle({ color: "#102a2a" });
});
