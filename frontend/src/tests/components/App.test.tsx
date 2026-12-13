import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { App } from "@/App";

test("T001 criterion 6: shows the RateCraft heading", () => {
  render(<App />);

  expect(
    screen.getByRole("heading", { level: 1, name: "RateCraft" }),
  ).toBeVisible();
});
