import { screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { renderApp } from "@/tests/setup/render-app";

test("T001 criterion 6: shows the RateCraft heading", () => {
  renderApp();

  expect(
    screen.getByRole("heading", { level: 1, name: "RateCraft" }),
  ).toBeVisible();
});
