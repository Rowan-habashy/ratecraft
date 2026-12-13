import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, test, vi } from "vitest";

import { App } from "@/App";
import { ErrorBoundary } from "@/components/layout/ErrorBoundary";
import { SESSION_STORAGE_KEY } from "@/constants/storage-keys";
import { INITIAL_SESSION } from "@/context/session-reducer";
import { removeStoredSession } from "@/context/session-storage";
import { SessionProvider } from "@/context/SessionProvider";
import { ThemeProvider } from "@/context/ThemeProvider";
import * as calculations from "@/helpers/calculations";
import { renderApp } from "@/tests/setup/render-app";
import { storeSession } from "@/tests/setup/stored-session";

vi.mock("@/helpers/calculations", { spy: true });

function getButton(name: string) {
  return screen.getByRole("button", { name });
}

function expectHome() {
  expect(
    screen.getByRole("heading", { level: 1, name: /Know what your work/ }),
  ).toBeVisible();
}

/** Starts a calculation, and checks its first step and everything that it stores for the other steps. */
async function expectEmptyCalculation(
  user: ReturnType<typeof userEvent.setup>,
) {
  await user.click(getButton("Start calculating"));
  const fields = screen.getAllByRole("textbox");
  expect(fields).toHaveLength(4);
  fields.forEach((field) => expect(field).toHaveValue(""));
  expect(JSON.parse(sessionStorage.getItem(SESSION_STORAGE_KEY) ?? "")).toEqual(
    {
      version: 1,
      session: { ...INITIAL_SESSION, screen: "step-1" },
    },
  );
}

describe("in the report", () => {
  test("AC-12.5: Start over asks first, and the safe answer has the focus", async () => {
    const user = userEvent.setup();
    storeSession();
    renderApp();

    await user.click(getButton("Start over"));

    const dialog = screen.getByRole("alertdialog", { name: "Start over?" });
    expect(dialog).toHaveAccessibleDescription(
      "All inputs and your report will be discarded. This cannot be undone.",
    );
    expect(getButton("Keep working")).toHaveFocus();
  });

  test.each(["{Enter}", "{Escape}"])(
    "AC-12.5: %s keeps the report, the stored session, and the focus",
    async (key) => {
      const user = userEvent.setup();
      storeSession({ simulatedOffer: "2400" });
      renderApp();
      const stored = sessionStorage.getItem(SESSION_STORAGE_KEY);

      await user.click(getButton("Start over"));
      await user.keyboard(key);

      expect(screen.queryByRole("alertdialog")).toBeNull();
      expect(
        screen.getByRole("heading", { level: 1, name: "Your report" }),
      ).toBeVisible();
      expect(getButton("Start over")).toHaveFocus();
      expect(sessionStorage.getItem(SESSION_STORAGE_KEY)).toBe(stored);
    },
  );

  test("AC-12.3, AC-12.5, AC-12.6, AC-18.9: Discard opens home and leaves only the theme", async () => {
    const user = userEvent.setup();
    localStorage.setItem("ratecraft-theme", "dark");
    storeSession({ simulatedOffer: "2400" });
    const { unmount } = renderApp();

    await user.click(getButton("Start over"));
    await user.click(getButton("Discard"));

    expectHome();
    expect(screen.getByRole("heading", { level: 1 })).toHaveFocus();
    expect(sessionStorage).toHaveLength(0);
    expect({ ...localStorage }).toEqual({ "ratecraft-theme": "dark" });
    expect(screen.getByRole("radio", { name: "Dark" })).toBeChecked();

    // A refresh creates the application again from what is stored.
    unmount();
    renderApp();
    expectHome();
    expect(screen.queryByText(/could not be restored/)).toBeNull();
    await expectEmptyCalculation(user);
  });
});

test("AC-12.3, AC-12.4, AC-12.6: Cancel while editing discards the report and the edit", async () => {
  const user = userEvent.setup();
  storeSession({ simulatedOffer: "2400" });
  const { unmount } = renderApp();
  await user.click(getButton("Edit goals"));
  await user.type(
    screen.getByRole("textbox", { name: "Desired monthly income" }),
    "0",
  );

  await user.click(getButton("Cancel and close"));
  await user.click(getButton("Discard"));

  expectHome();
  expect(sessionStorage).toHaveLength(0);
  unmount();
  renderApp();
  expectHome();
  await expectEmptyCalculation(user);
});

describe("after an unexpected error", () => {
  afterEach(() => {
    vi.mocked(calculations.calculatePricingResults).mockReset();
  });

  function renderWithBoundary() {
    return render(
      <ErrorBoundary onStartOver={removeStoredSession}>
        <ThemeProvider>
          <SessionProvider>
            <App />
          </SessionProvider>
        </ThemeProvider>
      </ErrorBoundary>,
    );
  }

  test("T012 criterion 6: an error that returns after a reload ends with Start over", async () => {
    // React reports the error itself, which would only clutter the test output.
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    vi.mocked(calculations.calculatePricingResults).mockImplementation(() => {
      throw new Error("Impossible value");
    });
    const reload = vi.fn();
    vi.stubGlobal("location", { reload });
    const user = userEvent.setup();
    storeSession();

    const first = renderWithBoundary();
    await user.click(getButton("Reload page"));
    first.unmount();
    const second = renderWithBoundary();
    expect(screen.getByRole("alert")).toHaveTextContent(/start over/i);

    await user.click(getButton("Start over"));
    expect(screen.getByRole("alertdialog")).toHaveAccessibleDescription(
      "Everything you entered will be discarded. This cannot be undone.",
    );
    await user.click(getButton("Keep my inputs"));
    expect(sessionStorage).toHaveLength(1);
    expect(reload).toHaveBeenCalledTimes(1);

    await user.click(getButton("Start over"));
    await user.click(getButton("Discard"));
    expect(sessionStorage).toHaveLength(0);
    expect(reload).toHaveBeenCalledTimes(2);

    second.unmount();
    renderWithBoundary();
    expectHome();
    await expectEmptyCalculation(user);
  });
});
