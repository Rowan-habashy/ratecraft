import { act, fireEvent, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";

import { createDrafts } from "@/tests/setup/input-drafts";
import { renderApp } from "@/tests/setup/render-app";
import { storeSession } from "@/tests/setup/stored-session";
import type { InputDrafts } from "@/types/inputs";

const LABELS = {
  monthlyIncome: "Desired monthly income",
  monthlyExpenses: "Monthly business expenses",
  billableHours: "Monthly billable hours",
  commissionPercent: "Platform commission",
};

type GoalName = keyof typeof LABELS;

function getField(name: GoalName) {
  return screen.getByRole("textbox", { name: LABELS[name] });
}

function getFigure(label: string) {
  return within(screen.getByRole("group", { name: label }));
}

function expectNoFigures() {
  expect(
    screen.queryByRole("group", { name: "Target hourly earnings" }),
  ).toBeNull();
  expect(
    screen.queryByRole("group", { name: "Minimum gross hourly rate" }),
  ).toBeNull();
}

/** Opens step 1 as an earlier visit left it, with the reference inputs and the given changes. */
function openGoals(changes: Partial<InputDrafts> = {}) {
  storeSession({ screen: "step-1", inputs: createDrafts(changes) });
  renderApp();
  return userEvent.setup();
}

function continueButton() {
  return screen.getByRole("button", { name: "Continue" });
}

function wait(milliseconds: number) {
  act(() => {
    vi.advanceTimersByTime(milliseconds);
  });
}

async function type(
  user: ReturnType<typeof userEvent.setup>,
  name: GoalName,
  text: string,
) {
  await user.clear(getField(name));
  await user.type(getField(name), text);
}

describe("rate", () => {
  test.each([
    ["AC-01.1", {}, "$45.83", "$50.93"],
    ["AC-01.3", { commissionPercent: "0" }, "$45.83", "$45.84"],
    ["AC-01.4", { billableHours: "120.50" }, "$45.64", "$50.72"],
    ["AC-01.5", { commissionPercent: "50" }, "$45.83", "$91.67"],
    [
      "AC-01.6",
      {
        monthlyIncome: "1.00",
        monthlyExpenses: "0",
        billableHours: "744",
        commissionPercent: "0",
      },
      "less than $0.01",
      "$0.01",
    ],
    [
      "AC-01.7",
      {
        monthlyIncome: "1000000",
        monthlyExpenses: "1000000",
        billableHours: "1",
        commissionPercent: "50",
      },
      "$2,000,000.00",
      "$4,000,000.00",
    ],
  ])(
    "%s: typing the values shows both figures",
    async (_id, changes, target, rate) => {
      const user = userEvent.setup();
      const inputs = createDrafts(changes);
      renderApp();
      await user.click(
        screen.getByRole("button", { name: "Start calculating" }),
      );
      expectNoFigures();

      for (const name of Object.keys(LABELS) as GoalName[]) {
        await user.type(getField(name), inputs[name]);
      }

      expect(
        getFigure("Target hourly earnings").getByText(target),
      ).toBeVisible();
      expect(
        getFigure("Minimum gross hourly rate").getByText(rate),
      ).toBeVisible();
    },
  );

  test("AC-01.2: the target says what it includes", () => {
    openGoals();

    const target = getFigure("Target hourly earnings");
    expect(target.getByText(/after commission and before taxes/)).toBeVisible();
    expect(
      target.getByText(/monthly business expenses as well as your income/),
    ).toBeVisible();
  });

  test("AC-09.5 and AC-09.6: figures follow the inputs, and are absent while one is invalid", async () => {
    const user = openGoals();

    await type(user, "billableHours", "120.50");
    expect(
      getFigure("Minimum gross hourly rate").getByText("$50.72"),
    ).toBeVisible();

    await user.clear(getField("billableHours"));
    expectNoFigures();
    expect(
      screen.getByText(/To see your rate, enter a valid value for/),
    ).toHaveTextContent(/for: Monthly billable hours$/);
  });

  test("changed figures are announced once, after a pause in typing", () => {
    vi.useFakeTimers();
    try {
      openGoals();
      const announcement = screen.getByRole("status");
      wait(5000);
      expect(announcement).toBeEmptyDOMElement();

      fireEvent.change(getField("billableHours"), { target: { value: "12" } });
      wait(900);
      fireEvent.change(getField("billableHours"), {
        target: { value: "120.5" },
      });
      wait(900);
      expect(announcement).toBeEmptyDOMElement();

      wait(100);
      expect(announcement).toHaveTextContent(
        "Target hourly earnings: $45.64. Minimum gross hourly rate: $50.72.",
      );
    } finally {
      vi.useRealTimers();
    }
  });

  test("T008 CR-001: figures that return to their first values are announced", () => {
    vi.useFakeTimers();
    try {
      openGoals();
      fireEvent.change(getField("billableHours"), { target: { value: "" } });
      wait(1000);
      expect(screen.getByRole("status")).toBeEmptyDOMElement();

      fireEvent.change(getField("billableHours"), { target: { value: "120" } });
      wait(1000);
      expect(screen.getByRole("status")).toHaveTextContent(
        "Target hourly earnings: $45.83. Minimum gross hourly rate: $50.93.",
      );
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("errors", () => {
  test("an error appears after leaving the field, not while typing", async () => {
    const user = openGoals({ billableHours: "" });

    await user.type(getField("billableHours"), "745");
    expect(getField("billableHours")).toBeValid();

    await user.tab();
    expect(getField("billableHours")).toBeInvalid();
    expect(getField("billableHours")).toHaveAccessibleDescription(
      /Enter billable hours between 1 and 744/,
    );
  });

  test.each([
    ["blank", "", /This field is required.*between 1 and 744/],
    ["malformed", "1,20", /Enter a plain number such as 1000.50/],
    ["out of range", "745", /Enter billable hours between 1 and 744/],
  ])(
    "AC-10.12 to AC-10.15: a %s value stops Continue until it is corrected",
    async (_kind, text, message) => {
      const user = openGoals({ billableHours: text, commissionPercent: "51" });
      const field = getField("billableHours");

      await user.click(continueButton());

      expect(field).toHaveFocus();
      expect(field).toBeInvalid();
      expect(field).toHaveValue(text);
      expect(field).toHaveAccessibleDescription(message);
      expect(getField("commissionPercent")).toBeInvalid();
      expectNoFigures();

      await type(user, "commissionPercent", "10");
      await type(user, "billableHours", "120");
      expect(field).toBeValid();
      expect(
        getFigure("Minimum gross hourly rate").getByText("$50.93"),
      ).toBeVisible();

      await user.click(continueButton());
      expect(
        screen.getByRole("heading", { level: 1, name: /Step 2 of 3/ }),
      ).toHaveFocus();
    },
  );

  test("AC-10.14: Enter also checks the step", async () => {
    const user = openGoals({ monthlyExpenses: "" });

    await user.type(getField("commissionPercent"), "{Enter}");

    expect(getField("monthlyExpenses")).toHaveFocus();
    expect(getField("monthlyExpenses")).toBeInvalid();
  });

  test("AC-11.1: after a refresh, invalid text shows its error and a blank field does not", () => {
    openGoals({ billableHours: "12x", monthlyIncome: "" });

    expect(getField("billableHours")).toHaveValue("12x");
    expect(getField("billableHours")).toBeInvalid();
    expect(getField("monthlyIncome")).toBeValid();
  });

  test("pressing Continue does not take focus from the field, which could move the button", () => {
    openGoals();

    // False means that the browser's own reaction, moving focus, was prevented.
    expect(fireEvent.mouseDown(continueButton())).toBe(false);
  });

  test("the browser is told not to remember the figures", () => {
    openGoals();

    for (const field of screen.getAllByRole("textbox")) {
      expect(field).toHaveAttribute("autocomplete", "off");
    }
  });
});

describe("progress", () => {
  test("AC-09.2: shows the number, name, and state of each step as text", async () => {
    const user = openGoals();
    const getSteps = () =>
      within(screen.getByRole("list", { name: "Progress" })).getAllByRole(
        "listitem",
      );

    expect(getSteps().map((step) => step.textContent)).toEqual([
      "1. Goals and rateCurrent step",
      "2. Project and priceNot started",
      "3. Customer offerNot started",
    ]);

    await user.click(continueButton());
    expect(getSteps().map((step) => step.textContent)).toEqual([
      "1. Goals and rateCompleted",
      "2. Project and priceCurrent step",
      "3. Customer offerNot started",
    ]);
    expect(getSteps()[1]).toHaveAttribute("aria-current", "step");
    expect(getSteps()[0]).not.toHaveAttribute("aria-current");
  });

  test("AC-09.4: Back from step 2 keeps the figures and moves focus to the title", async () => {
    const user = openGoals();
    await user.click(continueButton());

    await user.click(screen.getByRole("button", { name: "Back" }));

    expect(
      screen.getByRole("heading", { level: 1, name: /Goals and rate/ }),
    ).toHaveFocus();
    expect(getField("monthlyIncome")).toHaveValue("5000");
  });
});
