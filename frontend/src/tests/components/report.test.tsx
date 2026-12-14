import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { SESSION_STORAGE_KEY } from "@/constants/storage-keys";
import { stubChartSize } from "@/tests/setup/chart-size";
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

/** The names and amounts beside the bars. They are hidden from screen readers, which get the summary. */
function getChartRows(section: string) {
  return getSection(section)
    .getAllByRole("listitem", { hidden: true })
    .map((row) => row.textContent);
}

/** The start and end of each drawn bar, found by its color token. Bars of zero are not drawn. */
function getDrawnBars(section: string) {
  const region = screen.getByRole("region", { name: section });
  return [...region.querySelectorAll("path[fill^='var(--']")].map((bar) => ({
    fill: bar.getAttribute("fill"),
    start: Number(bar.getAttribute("x")),
    width: Number(bar.getAttribute("width")),
  }));
}

function expectReport() {
  expect(
    screen.getByRole("heading", { level: 1, name: "Your report" }),
  ).toHaveFocus();
}

function getButton(name: string) {
  return screen.getByRole("button", { name });
}

test("AC-09.3, AC-13.1, AC-19.1: a valid step 3 opens the report with all its sections", async () => {
  const user = openStep("step-3");

  await user.click(getButton("Continue"));

  expectReport();
  expect(
    screen
      .getAllByRole("heading", { level: 2 })
      .map((heading) => heading.textContent),
  ).toEqual([
    "Summary",
    "Recommendation",
    "Project price",
    "Price, offer, and minimum",
    "Earnings from this offer",
    "Target achievement",
    "Hourly rate",
    "Negotiation simulator",
    "Your inputs",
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

test.each(["2500", ""])(
  "AC-19.2: only the minimum acceptable offer is emphasized, with an offer of '%s'",
  (offer) => {
    openReport({ offer });

    const emphasized = getSection("Summary")
      .getAllByRole("group")
      .filter((card) => card.classList.contains("border-2"));
    expect(emphasized).toHaveLength(1);
    expect(emphasized[0]).toHaveAccessibleName("Minimum acceptable offer");
  },
);

test("AC-19.4: the actions start with the main one, and Edit inputs opens step 1 with everything kept", async () => {
  const user = openReport({ offer: "2000" });
  expect(
    screen
      .getAllByRole("button")
      .slice(0, 3)
      .map((button) => button.textContent),
  ).toEqual([
    expect.stringContaining("Export PDF"),
    "Edit inputs",
    "Start over",
  ]);

  await user.click(getButton("Edit inputs"));

  expect(
    screen.getByRole("heading", { level: 1, name: /Step 1 of 3/ }),
  ).toHaveFocus();
  expect(
    screen.getByRole("textbox", { name: "Desired monthly income" }),
  ).toHaveValue("5000");
  await user.click(getButton("Update report"));
  expectReport();
  expect(getRows("Your inputs")).toContainEqual([
    "Customer offer",
    "$2,000.00",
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
  for (const name of [
    "Earnings from this offer",
    "Target achievement",
    "Recommendation",
  ]) {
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

describe("charts", () => {
  test("AC-13.1, AC-13.2, AC-19.5: the price has a donut with all its parts", () => {
    openReport();

    const section = getSection("Project price");
    expect(
      section.getByRole("heading", {
        level: 3,
        name: "What the price is made of",
      }),
    ).toBeVisible();
    expect(getChartRows("Project price")).toEqual([
      "Labor$2,037.20",
      "Contingency$203.72",
      "Expense recovery$222.23",
    ]);
    // In the price breakdown, and in the center of the donut.
    expect(section.getAllByText("$2,463.15")).toHaveLength(2);
    expect(section.getByText(/^Donut chart/)).toHaveTextContent(
      "add up to the estimated project price of $2,463.15.",
    );
  });

  test.each([
    ["2500", "$2,500.00", "reaches"],
    ["2259.26", "$2,259.26", "reaches"],
    ["2259.25", "$2,259.25", "is below"],
  ])(
    "AC-13.3: an offer of %s is compared with the price and minimum",
    (offer, amount, relation) => {
      openReport({ offer });

      const title = "Price, offer, and minimum";
      expect(getChartRows(title)).toEqual([
        "Estimated project price$2,463.15",
        `Customer offer${amount}`,
        "Minimum acceptable offer$2,259.26",
      ]);
      expect(getSection(title).getByText(/^Bar chart/)).toHaveTextContent(
        `the customer offer of ${amount} ${relation} the minimum acceptable offer of $2,259.26.`,
      );
    },
  );

  test("AC-08.2, AC-08.4: a pricing-only report has no offer in its charts", () => {
    openReport({ offer: "" });

    expect(getChartRows("Project price")).toHaveLength(3);
    const title = "Price and minimum offer";
    expect(getChartRows(title)).toEqual([
      "Estimated project price$2,463.15",
      "Minimum acceptable offer$2,259.26",
    ]);
    expect(getSection(title).getByText(/^Bar chart/)).not.toHaveTextContent(
      /customer/,
    );
    expect(screen.queryByText("Where the offer goes")).toBeNull();
    expect(screen.queryByRole("meter")).toBeNull();
  });

  test.each([
    ["AC-13.4, AC-19.6", "2500", "$2,500.00", "$250.00", "$2,050.00"],
    ["AC-13.5, AC-19.6", "200", "$200.00", "$20.00", "−$20.00"],
    ["nothing left", "222.22", "$222.22", "$22.22", "$0.00"],
  ])(
    "%s: the earnings chart of an offer of %s",
    (_criterion, offer, amount, commission, net) => {
      openReport({ offer });

      expect(getChartRows("Earnings from this offer")).toEqual([
        `Customer offer${amount}`,
        `Platform commission−${commission}`,
        "Project expenses−$200.00",
        `Net project earnings${net}`,
      ]);
      expect(
        getSection("Earnings from this offer").getByText(/^Waterfall chart/),
      ).toHaveTextContent(
        `Waterfall chart: from the offer of ${amount}, after platform commission of ${commission} and project expenses of $200.00, net project earnings are ${net}.`,
      );
    },
  );

  test("AC-19.5: a total that is too long for the donut is below its parts", () => {
    openReport({ existingRate: "10000", projectHours: "10000" });

    expect(getChartRows("Project price").at(-1)).toBe("Total$110,000,222.23");
  });
});

test.each([
  ["2000", "87.2%", "87.2"],
  ["2259.25", "99.9%", "99.9"],
  ["2259.26", "100.0%", "100"],
  ["2500", "111.8%", "100"],
  ["200", "−1.1%", "0"],
])(
  "AC-13.6, AC-19.7: an offer of %s achieves %s, with an arc of %s percent",
  (offer, achievement, fill) => {
    openReport({ offer });

    const section = getSection("Target achievement");
    expect(section.getByText(achievement)).toBeVisible();
    const meter = section.getByRole("meter", { name: "Target achievement" });
    expect(meter).toHaveAttribute("aria-valuetext", achievement);
    expect(meter).toHaveAttribute("aria-valuenow", fill);
  },
);

describe("drawn charts", () => {
  const CHART_WIDTH = 300;

  beforeEach(() => {
    stubChartSize(CHART_WIDTH, 248);
  });

  /** The color tokens of the parts of a round chart. */
  function getDrawnParts(section: string) {
    const region = screen.getByRole("region", { name: section });
    return [...region.querySelectorAll("path.recharts-sector")].map((part) =>
      part.getAttribute("fill"),
    );
  }

  test("AC-19.5: the donut has a part for every amount above zero", () => {
    openReport({ contingencyPercent: "0" });

    expect(getDrawnParts("Project price")).toEqual([
      "var(--chart-labor)",
      "var(--chart-expenses)",
    ]);
    expect(getChartRows("Project price")).toContain("Contingency$0.00");
  });

  test.each([
    ["2000", ["var(--primary)", "var(--primary-tint)"]],
    ["2500", ["var(--primary)"]],
    ["200", ["var(--primary-tint)"]],
  ])("AC-19.7: the arc of an offer of %s", (offer, parts) => {
    openReport({ offer });

    expect(getDrawnParts("Target achievement")).toEqual(parts);
  });

  test("AC-13.3: the comparison has one scale that starts at zero", () => {
    openReport();

    const bars = getDrawnBars("Price, offer, and minimum");
    expect(bars.map(({ start }) => start)).toEqual([0, 0, 0]);
    [246.315, 250, 225.926].forEach((width, index) => {
      expect(bars[index]?.width).toBeCloseTo(width);
    });
  });

  test("AC-13.5, AC-19.6: the steps of a loss end on the other side of the zero line", () => {
    openReport({ offer: "200" });

    // The scale goes from −$100 to $200, so zero is at 100 px.
    expect(getDrawnBars("Earnings from this offer")).toEqual([
      { fill: "var(--primary)", start: 100, width: 200 },
      { fill: "var(--chart-commission)", start: 300, width: -20 },
      { fill: "var(--chart-expenses)", start: 280, width: -200 },
      { fill: "var(--chart-net)", start: 100, width: -20 },
    ]);
  });

  test("earnings of zero have no bar", () => {
    openReport({ offer: "222.22" });

    expect(getDrawnBars("Earnings from this offer")).toHaveLength(3);
  });

  test("AC-19.8: pointing at a part shows its name and amount, and leaving hides them", async () => {
    const user = openReport({ offer: "2500" });
    const region = screen.getByRole("region", { name: "Project price" });
    const part = region.querySelector(
      "path.recharts-sector[fill='var(--chart-contingency)']",
    )!;
    const getTooltip = () =>
      region.querySelector(".recharts-tooltip-wrapper")?.textContent;
    expect(getTooltip()).toBe("");

    await user.hover(part);
    expect(getTooltip()).toBe("Contingency$203.72");

    await user.unhover(part);
    expect(getTooltip()).toBe("");
  });

  test("AC-19.8: pointing at a row of bars shows its name and amount", async () => {
    openReport({ offer: "2500" });
    const region = screen.getByRole("region", {
      name: "Earnings from this offer",
    });

    // The second of four rows.
    fireEvent.mouseMove(region.querySelector(".recharts-wrapper")!, {
      clientX: 50,
      clientY: 80,
    });
    await waitFor(() =>
      expect(
        region.querySelector(".recharts-tooltip-wrapper"),
      ).toHaveTextContent("Platform commission−$250.00"),
    );
  });

  test("AC-19.8: no chart is a stop for the Tab key", () => {
    openReport();

    expect(
      document.querySelectorAll("svg[tabindex='0'], svg [tabindex='0']"),
    ).toHaveLength(0);
  });
});
