import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";

import { renderApp } from "@/tests/setup/render-app";
import { storeSession } from "@/tests/setup/stored-session";

test("AC-16.4: home says that information stays on the device", () => {
  renderApp();

  expect(screen.getByRole("heading", { level: 1 })).toBeVisible();
  expect(
    screen.getByText(/processed on your device and is not sent anywhere/),
  ).toBeVisible();
  expect(screen.getByText(/not saved permanently/)).toBeVisible();
});

test("AC-09.1: Start opens step 1 of 3, with focus on its title", async () => {
  const user = userEvent.setup();
  renderApp();
  expect(document.title).toBe("RateCraft");

  await user.click(screen.getByRole("button", { name: "Start calculating" }));

  expect(
    screen.getByRole("heading", {
      level: 1,
      name: "Step 1 of 3: Goals and rate",
    }),
  ).toHaveFocus();
  expect(document.title).toBe("Goals and rate – RateCraft");
});

test("opening RateCraft does not move focus, also with a restored session", () => {
  const { unmount } = renderApp();
  expect(document.body).toHaveFocus();
  unmount();

  storeSession({ screen: "step-1" });
  renderApp();

  expect(
    screen.getByRole("heading", { level: 1, name: /Goals and rate/ }),
  ).not.toHaveFocus();
  expect(document.body).toHaveFocus();
});
