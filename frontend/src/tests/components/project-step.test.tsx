import { act, fireEvent, screen, within } from "@testing-library/react";
import { expect, test, vi } from "vitest";

import { openStep } from "@/tests/setup/open-step";

const RATE_WARNING = "Your existing rate is below your minimum";
const PRICE_WARNING = "This price is below your minimum acceptable offer";

function getField(name: string) {
  return screen.getByRole("textbox", { name });
}

/** The amount of a line in the price breakdown. */
function getAmount(label: string) {
  return screen.getByText(label, { selector: "dt" }).nextElementSibling;
}

function getMinimumOffer() {
  return within(
    screen.getByRole("group", { name: "Minimum acceptable offer" }),
  );
}

function expectPrice(
  labor: string,
  contingency: string,
  recovery: string,
  price: string,
) {
  expect(getAmount("Labor")).toHaveTextContent(labor);
  expect(getAmount("Contingency")).toHaveTextContent(contingency);
  expect(getAmount("Expense recovery")).toHaveTextContent(recovery);
  expect(getAmount("Estimated project price")).toHaveTextContent(price);
}

test("AC-03.1 and AC-07.1: typing the project shows the breakdown, price, and minimum offer", async () => {
  const user = openStep("step-2", {
    projectHours: "",
    contingencyPercent: "",
    projectExpenses: "",
  });
  expect(screen.queryByText("Estimated project price")).toBeNull();

  await user.type(getField("Project hours"), "40");
  await user.type(getField("Contingency"), "10");
  expect(
    screen.getByText(/To see your project price, enter a valid value for/),
  ).toHaveTextContent(/for: Project expenses$/);
  await user.type(getField("Project expenses"), "200");

  expectPrice("$2,037.20", "$203.72", "$222.23", "$2,463.15");
  expect(getMinimumOffer().getByText("$2,259.26")).toBeVisible();
});

test.each([
  [
    "AC-03.2",
    { projectExpenses: "0" },
    ["$2,037.20", "$203.72", "$0.00", "$2,240.92"],
  ],
  [
    "AC-03.4",
    { commissionPercent: "0" },
    ["$1,833.60", "$183.36", "$200.00", "$2,216.96"],
  ],
  [
    "AC-03.5",
    {
      billableHours: "120.50",
      projectHours: "12.25",
      contingencyPercent: "0",
      projectExpenses: "0",
    },
    ["$621.32", "$0.00", "$0.00", "$621.32"],
  ],
  [
    "AC-03.7",
    {
      monthlyIncome: "1000000",
      monthlyExpenses: "1000000",
      billableHours: "1",
      commissionPercent: "50",
      projectHours: "10000",
      contingencyPercent: "100",
      projectExpenses: "1000000",
    },
    [
      "$40,000,000,000.00",
      "$40,000,000,000.00",
      "$2,000,000.00",
      "$80,002,000,000.00",
    ],
  ],
  [
    "AC-04.2",
    { existingRate: "60" },
    ["$2,400.00", "$240.00", "$222.23", "$2,862.23"],
  ],
] as const)("%s: shows the documented price", (_id, changes, amounts) => {
  openStep("step-2", changes);

  const [labor, contingency, recovery, price] = amounts;
  expectPrice(labor, contingency, recovery, price);
  expect(screen.queryByText(RATE_WARNING)).toBeNull();
  expect(screen.queryByText(PRICE_WARNING)).toBeNull();
});

test("AC-03.3 and AC-03.6: recovery is explained, and no other cost is a line", () => {
  openStep("step-2");

  expect(
    screen.getByText(
      "Your project expenses of $200.00, plus extra that covers the 10% commission charged on this amount.",
    ),
  ).toBeVisible();
  expect(screen.getAllByRole("term").map((term) => term.textContent)).toEqual([
    "Labor",
    "Contingency",
    "Expense recovery",
    "Estimated project price",
  ]);
});

test("the explanation of recovery mentions neither commission nor expenses that do not exist", async () => {
  const user = openStep("step-2", { commissionPercent: "0" });
  expect(screen.getByText("Your project expenses of $200.00.")).toBeVisible();

  await user.clear(getField("Project expenses"));
  await user.type(getField("Project expenses"), "0");

  expect(
    screen.getByText("This project has no expenses of its own."),
  ).toBeVisible();
});

test("AC-04.1: the existing rate is what customers pay before commission", () => {
  openStep("step-2");

  expect(
    getField("Existing hourly rate (optional)"),
  ).toHaveAccessibleDescription(
    /customers already pay you, before platform commission/,
  );
});

test("AC-04.3, AC-04.4, and AC-04.6: a low rate warns without blocking, and clearing it restores the price", async () => {
  const user = openStep("step-2", { existingRate: "45" });
  expect(getAmount("Estimated project price")).toHaveTextContent("$2,202.23");
  expect(screen.getByText(RATE_WARNING)).toBeVisible();
  expect(screen.getByText(/You need at least \$50\.93/)).toBeVisible();
  expect(screen.getByText(PRICE_WARNING)).toBeVisible();
  expect(screen.getByText(/^The estimated price is/)).toHaveTextContent(
    "The estimated price is $2,202.23, but you need at least $2,259.26 to meet your target.",
  );
  expect(getMinimumOffer().getByText("$2,259.26")).toBeVisible();

  await user.clear(getField("Existing hourly rate (optional)"));
  expect(getAmount("Estimated project price")).toHaveTextContent("$2,463.15");
  expect(
    screen.getByText(/at your minimum gross hourly rate of \$50\.93/),
  ).toBeVisible();
  expect(screen.queryByText(RATE_WARNING)).toBeNull();

  await user.type(getField("Existing hourly rate (optional)"), "45");
  await user.click(screen.getByRole("button", { name: "Continue" }));
  expect(
    screen.getByRole("heading", { level: 1, name: /Step 3 of 3/ }),
  ).toHaveFocus();
});

test("AC-04.5: the rate warning starts one cent below the minimum", async () => {
  const user = openStep("step-2", { existingRate: "50.93" });
  expect(screen.queryByText(RATE_WARNING)).toBeNull();

  await user.type(getField("Existing hourly rate (optional)"), "{Backspace}2");

  expect(screen.getByText(RATE_WARNING)).toBeVisible();
});

test("AC-07.4: contingency does not change the minimum offer, which says so", async () => {
  const user = openStep("step-2");

  await user.clear(getField("Contingency"));
  await user.type(getField("Contingency"), "0");

  expect(getAmount("Estimated project price")).toHaveTextContent("$2,259.43");
  expect(getMinimumOffer().getByText("$2,259.26")).toBeVisible();
  expect(
    getMinimumOffer().getByText(/does not include contingency/),
  ).toBeVisible();
});

test("a changed price and its warnings are announced once, after a pause", () => {
  vi.useFakeTimers();
  try {
    openStep("step-2");
    fireEvent.change(getField("Existing hourly rate (optional)"), {
      target: { value: "45" },
    });
    expect(screen.getByText(RATE_WARNING)).toBeVisible();
    // The only area that a screen reader announces is still silent, also for the warnings.
    expect(screen.getByRole("status")).toBeEmptyDOMElement();

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(screen.getByRole("status")).toHaveTextContent(
      `Warning: ${RATE_WARNING}. Estimated project price: $2,202.23. Minimum acceptable offer: $2,259.26. Warning: ${PRICE_WARNING}.`,
    );
  } finally {
    vi.useRealTimers();
  }
});

test("AC-11.1: a partly completed step returns after a refresh with the same error", () => {
  openStep("step-2", {
    existingRate: "45",
    projectHours: "10000.01",
    contingencyPercent: "",
  });

  expect(
    screen.getByRole("heading", { level: 1, name: /Step 2 of 3/ }),
  ).toBeVisible();
  expect(getField("Existing hourly rate (optional)")).toHaveValue("45");
  expect(getField("Project hours")).toHaveValue("10000.01");
  expect(getField("Project hours")).toBeInvalid();
  expect(getField("Contingency")).toBeValid();
  expect(screen.queryByText("Estimated project price")).toBeNull();
});

test("CR-001: a low rate warns beside its field before the project is described", async () => {
  const user = openStep("step-2", {
    existingRate: "",
    projectHours: "",
    contingencyPercent: "",
    projectExpenses: "",
  });

  await user.type(getField("Existing hourly rate (optional)"), "45");

  const warning = screen.getByText(RATE_WARNING);
  expect(
    screen.getByText(/pay you \$45\.00 per hour\. You need at least \$50\.93/),
  ).toBeVisible();
  expect(
    getField("Project hours").compareDocumentPosition(warning) &
      Node.DOCUMENT_POSITION_PRECEDING,
  ).toBeTruthy();
  expect(screen.queryByText("Estimated project price")).toBeNull();
});
