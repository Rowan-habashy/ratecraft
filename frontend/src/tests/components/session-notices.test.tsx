import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";

import { SESSION_STORAGE_KEY } from "@/constants/storage-keys";
import { renderApp } from "@/tests/setup/render-app";
import { blockStorage } from "@/tests/setup/storage-failures";

const NOT_RESTORED = "Your session could not be restored";
const NOT_SAVED = "Your progress will not survive a refresh";

test("AC-11.3: after damaged data, home shows a notice until it is dismissed", async () => {
  const user = userEvent.setup();
  sessionStorage.setItem(SESSION_STORAGE_KEY, "{");
  renderApp();

  expect(
    screen.getByRole("button", { name: "Start calculating" }),
  ).toBeVisible();
  expect(screen.getByText(NOT_RESTORED)).toBeVisible();

  await user.click(
    screen.getByRole("button", { name: `Dismiss: ${NOT_RESTORED}` }),
  );

  expect(screen.queryByText(NOT_RESTORED)).toBeNull();
  expect(screen.getByRole("heading", { level: 1 })).toHaveFocus();
});

test("AC-11.4: with blocked storage, step 1 works and the notice stays", async () => {
  const user = userEvent.setup();
  blockStorage();
  renderApp();
  expect(screen.getByText(NOT_SAVED)).toBeVisible();

  await user.click(screen.getByRole("button", { name: "Start calculating" }));
  await user.type(
    screen.getByRole("textbox", { name: "Desired monthly income" }),
    "5000",
  );
  await user.type(
    screen.getByRole("textbox", { name: "Monthly business expenses" }),
    "500",
  );
  await user.type(
    screen.getByRole("textbox", { name: "Monthly billable hours" }),
    "120",
  );
  await user.type(
    screen.getByRole("textbox", { name: "Platform commission" }),
    "10",
  );

  expect(screen.getByText("$50.93")).toBeVisible();
  expect(screen.getByText(NOT_SAVED)).toBeVisible();
});
