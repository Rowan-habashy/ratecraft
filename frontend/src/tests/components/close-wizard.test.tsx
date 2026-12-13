import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";

import { SESSION_STORAGE_KEY } from "@/constants/storage-keys";
import { renderApp } from "@/tests/setup/render-app";
import { storeSession } from "@/tests/setup/stored-session";

const STEPS = ["step-1", "step-2", "step-3"] as const;

function getCloseButton() {
  return screen.getByRole("button", { name: "Cancel and close" });
}

function getField(name: string) {
  return screen.getByRole("textbox", { name });
}

test("OQ-33: home has the header and no close button", () => {
  renderApp();

  expect(screen.getByText("RateCraft", { selector: "p" })).toBeVisible();
  expect(screen.getByRole("group", { name: "Theme" })).toBeVisible();
  expect(screen.queryByRole("button", { name: "Cancel and close" })).toBeNull();
});

test.each(STEPS)(
  "OQ-33, AC-12.1: %s has no application header, and closing it asks first",
  async (step) => {
    const user = userEvent.setup();
    storeSession({ screen: step });
    renderApp();
    expect(screen.queryByText("RateCraft", { selector: "p" })).toBeNull();
    expect(screen.queryByRole("group", { name: "Theme" })).toBeNull();

    await user.click(
      within(screen.getByRole("banner")).getByRole("button", {
        name: "Cancel and close",
      }),
    );

    expect(screen.getByRole("alertdialog")).toHaveAccessibleDescription(
      "All inputs will be discarded. This cannot be undone.",
    );
    expect(screen.getByRole("button", { name: "Keep working" })).toHaveFocus();
  },
);

test("AC-12.4: a step opened from the report names the report too", async () => {
  const user = userEvent.setup();
  storeSession({ screen: "step-1", isOpenedFromReport: true });
  renderApp();

  await user.click(getCloseButton());

  expect(screen.getByRole("alertdialog")).toHaveAccessibleDescription(
    "All inputs and your report will be discarded. This cannot be undone.",
  );
});

test.each(["{Enter}", "{Escape}"])(
  "AC-12.2: %s keeps the step, the typed text, and the focus",
  async (key) => {
    const user = userEvent.setup();
    storeSession({ screen: "step-1" });
    renderApp();
    await user.type(getField("Desired monthly income"), "0");

    await user.click(getCloseButton());
    await user.keyboard(key);

    expect(screen.queryByRole("alertdialog")).toBeNull();
    expect(getField("Desired monthly income")).toHaveValue("50000");
    expect(getCloseButton()).toHaveFocus();
  },
);

test("AC-12.3, AC-12.6, AC-18.9: Discard opens home, removes the session, and keeps the theme", async () => {
  const user = userEvent.setup();
  storeSession({ screen: "step-1" });
  localStorage.setItem("ratecraft-theme", "dark");
  renderApp();

  await user.click(getCloseButton());
  await user.click(screen.getByRole("button", { name: "Discard" }));

  expect(
    screen.getByRole("heading", { level: 1, name: /Know what your work/ }),
  ).toHaveFocus();
  expect(screen.getByRole("radio", { name: "Dark" })).toBeChecked();
  expect(sessionStorage.getItem(SESSION_STORAGE_KEY) ?? "").not.toContain(
    "5000",
  );

  await user.click(screen.getByRole("button", { name: "Start calculating" }));
  expect(getField("Desired monthly income")).toHaveValue("");
});
