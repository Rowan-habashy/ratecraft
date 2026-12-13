import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { ErrorBoundary } from "@/components/layout/ErrorBoundary";

function FailingComponent(): never {
  throw new Error("secret technical detail");
}

test("T003 criterion 9: an unexpected error shows an explanation and a working reload", async () => {
  // React reports the error itself, which would only clutter the test output.
  vi.spyOn(console, "error").mockImplementation(() => undefined);
  const reload = vi.fn();
  vi.stubGlobal("location", { reload });

  render(
    <ErrorBoundary onStartOver={vi.fn()}>
      <FailingComponent />
    </ErrorBoundary>,
  );

  expect(
    screen.getByRole("heading", { level: 1, name: "Something went wrong" }),
  ).toBeVisible();
  expect(screen.getByRole("alert")).toHaveTextContent(/reload the page/i);
  expect(document.body).not.toHaveTextContent("secret technical detail");

  await userEvent.click(screen.getByRole("button", { name: "Reload page" }));
  expect(reload).toHaveBeenCalledOnce();
});

test("shows its content when nothing fails", () => {
  render(
    <ErrorBoundary onStartOver={vi.fn()}>
      <p>Content</p>
    </ErrorBoundary>,
  );

  expect(screen.getByText("Content")).toBeVisible();
});
