import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { SESSION_STORAGE_KEY } from "@/constants/storage-keys";
import { createDrafts } from "@/tests/setup/input-drafts";
import { openStep } from "@/tests/setup/open-step";
import { renderApp } from "@/tests/setup/render-app";
import { stubWideScreen } from "@/tests/setup/screen-width";
import { storeSession } from "@/tests/setup/stored-session";
import type { InputDrafts } from "@/types/inputs";

beforeEach(() => {
  vi.useFakeTimers({
    toFake: ["Date"],
    now: new Date(2026, 11, 14, 23, 30),
  });
});

afterEach(() => {
  vi.useRealTimers();
});

function openReport(changes: Partial<InputDrafts> = {}) {
  storeSession({ inputs: createDrafts(changes) });
  renderApp();
  return userEvent.setup();
}

function getSection(name: string) {
  return within(screen.getByRole("region", { name }));
}

/** Each label of a section with its value, in the order shown. */
function getRows(name: string) {
  const section = getSection(name);
  return section
    .getAllByRole("term")
    .map((term) => [term.textContent, term.nextElementSibling?.textContent]);
}

function expectReport() {
  expect(
    screen.getByRole("heading", { level: 1, name: "Your report" }),
  ).toHaveFocus();
}

function getButton(name: string) {
  return screen.getByRole("button", { name });
}

test("AC-09.3: a valid step 3 opens the report with all its sections", async () => {
  const user = openStep("step-3");

  await user.click(getButton("Continue"));

  expectReport();
  expect(
    screen
      .getAllByRole("heading", { level: 2 })
      .map((heading) => heading.textContent),
  ).toEqual([
    "Your inputs",
    "Summary",
    "Hourly rate",
    "Project price",
    "Price, offer, and minimum",
    "Earnings from this offer",
    "Recommendation",
  ]);
  expect(
    getSection("Summary")
      .getAllByRole("group")
      .map((card) => card.textContent),
  ).toEqual([
    expect.stringMatching(/^Minimum gross hourly rate\$50\.93/),
    expect.stringMatching(/^Estimated project price\$2,463\.15/),
    expect.stringMatching(/^Minimum acceptable offer\$2,259\.26/),
    expect.stringMatching(/^Effective hourly earnings\$51\.25/),
  ]);
});

test("the report shows all inputs, the rate, and the price breakdown", () => {
  openReport();

  expect(getRows("Your inputs")).toEqual([
    ["Desired monthly income", "$5,000.00"],
    ["Monthly business expenses", "$500.00"],
    ["Monthly billable hours", "120 hours"],
    ["Platform commission", "10%"],
    ["Existing hourly rate", "None"],
    ["Project hours", "40 hours"],
    ["Contingency", "10%"],
    ["Project expenses", "$200.00"],
    ["Customer offer", "$2,500.00"],
  ]);
  expect(getRows("Hourly rate")).toEqual([
    ["Target hourly earnings", "$45.83"],
    ["Minimum gross hourly rate", "$50.93"],
    ["Applied hourly rate", "$50.93"],
  ]);
  expect(getRows("Project price")).toEqual([
    ["Labor", "$2,037.20"],
    ["Contingency", "$203.72"],
    ["Expense recovery", "$222.23"],
    ["Estimated project price", "$2,463.15"],
  ]);
});

test.each([
  ["AC-05.1", "2500", "$2,500.00", "$250.00", "$2,050.00", "$51.25"],
  ["AC-05.2", "200", "$200.00", "$20.00", "−$20.00", "−$0.50"],
  ["AC-05.3", "2259.25", "$2,259.25", "$225.93", "$1,833.32", "$45.83"],
])(
  "%s, AC-05.4: the earnings from an offer of %s add up",
  (_criterion, offer, shownOffer, commission, net, hourly) => {
    openReport({ offer });

    expect(getRows("Earnings from this offer")).toEqual([
      ["Customer offer", shownOffer],
      ["Less platform commission", commission],
      ["Less project expenses", "$200.00"],
      ["Net project earnings", net],
      ["Effective hourly earnings", hourly],
    ]);
  },
);

test("AC-07.3: price, offer, and minimum have their own labels and definitions", () => {
  openReport({ offer: "2000" });

  const title = "Price, offer, and minimum";
  expect(getRows(title)).toEqual([
    ["Estimated project price", "$2,463.15"],
    ["Customer offer", "$2,000.00"],
    ["Minimum acceptable offer", "$2,259.26"],
  ]);
  const section = getSection(title);
  expect(section.getByText(/includes contingency/)).toBeVisible();
  expect(section.getByText(/customer would pay/)).toBeVisible();
  expect(section.getByText(/does not include contingency/)).toBeVisible();
});

test.each([
  ["2000", "$259.26"],
  // It is also stated when the recommendation explains break-even instead.
  ["200", "$2,059.26"],
  ["2259.25", "$0.01"],
])("AC-07.5: an offer of %s needs %s more", (offer, amount) => {
  openReport({ offer });

  expect(
    screen.getByText(/more to reach your minimum acceptable offer/),
  ).toHaveTextContent(`This offer needs ${amount} more`);
});

test.each(["2259.26", "2500"])(
  "AC-07.5: nothing is missing from an offer of %s",
  (offer) => {
    openReport({ offer });

    expect(screen.queryByText(/This offer needs/)).toBeNull();
  },
);

test("AC-04.3, AC-04.4: the report repeats both warnings", () => {
  openReport({ existingRate: "45" });

  expect(
    getSection("Hourly rate").getByText(
      "Your existing rate is below your minimum",
    ),
  ).toBeVisible();
  expect(
    getSection("Project price").getByText(
      "This price is below your minimum acceptable offer",
    ),
  ).toBeVisible();
  expect(screen.queryByText(/You can still continue/)).toBeNull();
});

test("an adequate rate and price give no warning", () => {
  openReport({ existingRate: "60" });

  expect(screen.queryByText(/below your minimum/)).toBeNull();
  expect(
    screen.getByText("Your existing rate, used for this project."),
  ).toBeVisible();
});

test("AC-08.1, AC-08.3, AC-08.5: a pricing-only report can be completed with an offer", async () => {
  const user = openStep("step-3", { offer: "" });
  await user.click(getButton("Continue"));

  expectReport();
  expect(screen.getByText(/No offer was provided/)).toBeVisible();
  expect(getSection("Summary").getAllByRole("group")).toHaveLength(3);
  expect(getRows("Price and minimum offer")).toEqual([
    ["Estimated project price", "$2,463.15"],
    ["Minimum acceptable offer", "$2,259.26"],
  ]);
  expect(screen.queryByText(/\$0\.00|NaN|undefined/)).toBeNull();
  for (const name of ["Earnings from this offer", "Recommendation"]) {
    expect(screen.queryByRole("region", { name })).toBeNull();
  }
  expect(
    screen.queryByText(/Effective hourly|Net project|This offer/),
  ).toBeNull();

  await user.click(getButton("Add an offer"));
  await user.type(
    screen.getByRole("textbox", { name: /Customer offer/ }),
    "2500{Enter}",
  );

  expectReport();
  expect(getRows("Earnings from this offer")).toContainEqual([
    "Net project earnings",
    "$2,050.00",
  ]);
  expect(getRows("Your inputs")).toContainEqual(["Project hours", "40 hours"]);
  expect(
    getSection("Recommendation").getByRole("heading", { level: 3 }),
  ).toHaveTextContent("Consider accepting");
});

test.each([
  [
    "AC-02.2",
    "Desired monthly income",
    "6000",
    ["$54.17", "$60.19", "$2,870.59", "$2,629.63"],
  ],
  [
    "AC-02.3",
    "Monthly billable hours",
    "100",
    ["$55.00", "$61.12", "$2,911.51", "$2,666.67"],
  ],
])(
  "%s, AC-02.1, AC-02.4: a changed %s updates the whole report",
  async (_criterion, label, value, [target, rate, price, minimum]) => {
    const user = openReport();

    await user.click(getButton("Edit goals"));
    expect(
      screen.getByRole("heading", { level: 1, name: /Step 1 of 3/ }),
    ).toHaveFocus();
    const field = screen.getByRole("textbox", { name: label });
    expect(field).toHaveValue(
      label === "Monthly billable hours" ? "120" : "5000",
    );
    await user.clear(field);
    await user.type(field, value);
    await user.click(getButton("Update report"));

    expectReport();
    expect(getRows("Hourly rate").slice(0, 2)).toEqual([
      ["Target hourly earnings", target],
      ["Minimum gross hourly rate", rate],
    ]);
    expect(getRows("Price, offer, and minimum")).toEqual([
      ["Estimated project price", price],
      ["Customer offer", "$2,500.00"],
      ["Minimum acceptable offer", minimum],
    ]);
    expect(
      getSection("Recommendation").getByRole("heading", { level: 3 }),
    ).toHaveTextContent("Negotiate");
  },
);

describe.each([
  { width: "wide", isWide: true },
  { width: "small", isWide: false },
])("OQ-34: on a $width screen", ({ isWide }) => {
  test.each([
    [
      "Edit goals",
      /Step 1 of 3/,
      "Desired monthly income",
      ["Continue", "Update report"],
    ],
    [
      "Edit project",
      /Step 2 of 3/,
      "Project hours",
      ["Back", "Continue", "Update report"],
    ],
    [
      "Edit offer",
      /Step 3 of 3/,
      "Customer offer (optional)",
      ["Back", "Update report"],
    ],
  ])(
    "%s opens its step with the main action where it belongs",
    async (editLabel, title, field, actions) => {
      stubWideScreen(isWide);
      const user = openReport();

      await user.click(getButton(editLabel));

      expect(
        screen.getByRole("heading", { level: 1, name: title }),
      ).toHaveFocus();
      expect(screen.getByRole("textbox", { name: field })).toBeVisible();
      const shown = screen
        .getAllByRole("button", { name: /^(Back|Continue|Update report)$/ })
        .map((button) => button.textContent);
      expect(shown).toEqual(isWide ? actions : actions.toReversed());
    },
  );
});

test("OQ-34: Enter updates the report, and Continue goes through the steps", async () => {
  const user = openReport();
  await user.click(getButton("Edit goals"));
  await user.click(getButton("Continue"));
  expect(
    screen.getByRole("heading", { level: 1, name: /Step 2 of 3/ }),
  ).toHaveFocus();

  await user.type(
    screen.getByRole("textbox", { name: "Project hours" }),
    "{Enter}",
  );

  expectReport();
});

test("a step that was not opened from the report has no Update report", () => {
  openStep("step-2");

  expect(screen.queryByRole("button", { name: "Update report" })).toBeNull();
});

test.each(["Update report", "Continue"])(
  "AC-02.6: an invalid edit stays on the step after %s",
  async (action) => {
    const user = openReport();
    await user.click(getButton("Edit project"));
    const hours = screen.getByRole("textbox", { name: "Project hours" });
    await user.clear(hours);
    await user.type(hours, "0");

    await user.click(getButton(action));

    expect(hours).toHaveFocus();
    expect(hours).toBeInvalid();
    expect(
      screen.getByRole("heading", { level: 1, name: /Step 2 of 3/ }),
    ).toBeVisible();
    expect(screen.queryByText(/\$2,463\.15|\$2,259\.26/)).toBeNull();
  },
);

test("CR-002, AC-02.6: Update report marks a required field that was emptied on another step", async () => {
  const user = openReport();
  await user.click(getButton("Edit project"));
  await user.clear(screen.getByRole("textbox", { name: "Project hours" }));
  await user.click(getButton("Back"));

  await user.click(getButton("Update report"));

  expect(
    screen.getByRole("heading", { level: 1, name: /Step 2 of 3/ }),
  ).toHaveFocus();
  const hours = screen.getByRole("textbox", { name: "Project hours" });
  expect(hours).toBeInvalid();
  expect(hours).toHaveAccessibleDescription(/between 0\.01 and 10,000/);
});

test("CR-002: in an edited step, an error still waits until the field is left", async () => {
  const user = openReport();
  await user.click(getButton("Edit project"));
  const hours = screen.getByRole("textbox", { name: "Project hours" });

  await user.clear(hours);
  expect(hours).toBeValid();

  await user.tab();
  expect(hours).toBeInvalid();
});

test("the largest amounts are shown in full", () => {
  openReport({
    monthlyIncome: "1000000",
    monthlyExpenses: "1000000",
    billableHours: "1",
    commissionPercent: "50",
    projectHours: "10000",
    contingencyPercent: "100",
    projectExpenses: "1000000",
    offer: "100000000",
  });

  expect(getRows("Price, offer, and minimum")).toEqual([
    ["Estimated project price", "$80,002,000,000.00"],
    ["Customer offer", "$100,000,000.00"],
    ["Minimum acceptable offer", "$40,002,000,000.00"],
  ]);
});

test("AC-13.8, OQ-29: the report states its date, currency, and taxes, and stores no date", () => {
  openReport();

  expect(screen.getByText("Created on December 14, 2026")).toBeVisible();
  expect(
    screen.getByText("All amounts are in US dollars (USD) and before taxes."),
  ).toBeVisible();
  expect(sessionStorage.getItem(SESSION_STORAGE_KEY)).not.toMatch(/2026|date/i);
});
