import { screen } from "@testing-library/react";
import { expect, test } from "vitest";

import { openStep } from "@/tests/setup/open-step";
import { stubWideScreen } from "@/tests/setup/screen-width";
import type { InputName } from "@/types/inputs";
import type { WizardStep } from "@/types/session";

interface FieldCase {
  step: WizardStep;
  name: InputName;
  label: string;
  tooHigh: string;
  valid: string;
  range: string;
}

const REQUIRED_FIELDS: FieldCase[] = [
  {
    step: "step-1",
    name: "monthlyIncome",
    label: "Desired monthly income",
    tooHigh: "1000000.01",
    valid: "5000",
    range: "between $1.00 and $1,000,000.00",
  },
  {
    step: "step-1",
    name: "monthlyExpenses",
    label: "Monthly business expenses",
    tooHigh: "1000000.01",
    valid: "0",
    range: "between $0.00 and $1,000,000.00",
  },
  {
    step: "step-1",
    name: "billableHours",
    label: "Monthly billable hours",
    tooHigh: "744.01",
    valid: "120",
    range: "between 1 and 744",
  },
  {
    step: "step-1",
    name: "commissionPercent",
    label: "Platform commission",
    tooHigh: "50.01",
    valid: "0",
    range: "between 0% and 50%",
  },
  {
    step: "step-2",
    name: "projectHours",
    label: "Project hours",
    tooHigh: "10000.01",
    valid: "40",
    range: "between 0.01 and 10,000",
  },
  {
    step: "step-2",
    name: "contingencyPercent",
    label: "Contingency",
    tooHigh: "100.01",
    valid: "0",
    range: "between 0% and 100%",
  },
  {
    step: "step-2",
    name: "projectExpenses",
    label: "Project expenses",
    tooHigh: "1000000.01",
    valid: "0",
    range: "between $0.00 and $1,000,000.00",
  },
];

const OPTIONAL_FIELDS: FieldCase[] = [
  {
    step: "step-2",
    name: "existingRate",
    label: "Existing hourly rate (optional)",
    tooHigh: "10000.01",
    valid: "60",
    range: "between $1.00 and $10,000.00",
  },
  {
    step: "step-3",
    name: "offer",
    label: "Customer offer (optional)",
    tooHigh: "100000000.01",
    valid: "2500",
    range: "between $0.01 and $100,000,000.00",
  },
];

const NEXT_TITLES = {
  "step-1": /Step 2 of 3/,
  "step-2": /Step 3 of 3/,
  "step-3": /Your report/,
};

test.each([...REQUIRED_FIELDS, ...OPTIONAL_FIELDS])(
  "AC-10.13 to AC-10.15: $label out of range blocks the step until it is corrected",
  async ({ step, name, label, tooHigh, valid, range }) => {
    const user = openStep(step, { [name]: tooHigh });
    const field = screen.getByRole("textbox", { name: label });
    const title = screen.getByRole("heading", { level: 1 }).textContent;

    await user.click(screen.getByRole("button", { name: "Continue" }));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(title);
    expect(field).toHaveFocus();
    expect(field).toBeInvalid();
    expect(field).toHaveValue(tooHigh);
    expect(screen.getByText(range, { exact: false })).toBeVisible();
    expect(field).toHaveAccessibleDescription(/ between /);

    await user.clear(field);
    await user.type(field, valid);
    expect(field).toBeValid();
    await user.click(screen.getByRole("button", { name: "Continue" }));
    expect(
      screen.getByRole("heading", { level: 1, name: NEXT_TITLES[step] }),
    ).toHaveFocus();
  },
);

test.each(REQUIRED_FIELDS)(
  "AC-10.12: $label is required",
  async ({ step, name, label }) => {
    const user = openStep(step, { [name]: "" });
    const field = screen.getByRole("textbox", { name: label });
    expect(field).toBeValid();

    await user.click(screen.getByRole("button", { name: "Continue" }));

    expect(field).toHaveFocus();
    expect(field).toHaveAccessibleDescription(/This field is required/);
  },
);

test("AC-09.4: going back keeps every value, also an unfinished one", async () => {
  const user = openStep("step-3", { offer: "12x" });

  await user.click(screen.getByRole("button", { name: "Back" }));
  expect(
    screen.getByRole("heading", { level: 1, name: /Step 2 of 3/ }),
  ).toHaveFocus();
  expect(screen.getByRole("textbox", { name: "Project hours" })).toHaveValue(
    "40",
  );
  await user.clear(screen.getByRole("textbox", { name: "Project hours" }));
  await user.type(screen.getByRole("textbox", { name: "Project hours" }), "4x");

  await user.click(screen.getByRole("button", { name: "Back" }));
  expect(
    screen.getByRole("heading", { level: 1, name: /Step 1 of 3/ }),
  ).toHaveFocus();
  expect(screen.queryByRole("button", { name: "Back" })).toBeNull();

  await user.click(screen.getByRole("button", { name: "Continue" }));
  expect(screen.getByRole("textbox", { name: "Project hours" })).toHaveValue(
    "4x",
  );
  expect(screen.getByRole("textbox", { name: "Project hours" })).toBeInvalid();
});

test("AC-09.2: the last step shows two completed steps", () => {
  openStep("step-3");

  expect(
    screen.getAllByRole("listitem").map((item) => item.textContent),
  ).toEqual([
    "1. Goals and rateCompleted",
    "2. Project and priceCompleted",
    "3. Customer offerCurrent step",
  ]);
});

test.each([
  ["narrow", false, ["Continue", "Back"]],
  ["wide", true, ["Back", "Continue"]],
])(
  "CR-002: on a %s screen, the actions come in the visible order",
  async (_name, isWide, order) => {
    stubWideScreen(isWide);
    const user = openStep("step-3");
    screen.getByRole("textbox").focus();

    for (const name of order) {
      await user.tab();
      expect(screen.getByRole("button", { name })).toHaveFocus();
    }
  },
);
