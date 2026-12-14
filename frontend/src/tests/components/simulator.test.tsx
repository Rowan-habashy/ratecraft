import { act, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";

import { stubChartSize } from "@/tests/setup/chart-size";
import { stubDeviceTheme } from "@/tests/setup/device-theme";
import { createDrafts } from "@/tests/setup/input-drafts";
import { renderApp } from "@/tests/setup/render-app";
import { storeSession } from "@/tests/setup/stored-session";
import type { InputDrafts } from "@/types/inputs";

function openReport(
  inputs: Partial<InputDrafts> = {},
  simulatedOffer?: string,
) {
  storeSession({ inputs: createDrafts(inputs), simulatedOffer });
  return { ...renderApp(), user: userEvent.setup() };
}

function getField() {
  return screen.getByRole("textbox", { name: "Simulated offer" });
}

function getSlider() {
  return screen.getByRole("slider", { name: "Or slide to try amounts" });
}

function getChartSummary(title: string) {
  return getSimulator().queryByRole("heading", { name: title })
    ?.nextElementSibling?.textContent;
}

function getButton(name: string) {
  return screen.getByRole("button", { name });
}

function getSimulator() {
  return within(screen.getByRole("region", { name: "Negotiation simulator" }));
}

function queryOutcome(name: "Original" | "Simulated") {
  return getSimulator().queryByRole("group", { name });
}

/** The figures and the recommendation of one side of the comparison. */
function getOutcome(name: "Original" | "Simulated") {
  const outcome = within(getSimulator().getByRole("group", { name }));
  const rows = outcome
    .getAllByRole("term")
    .map((term) => [term.textContent, term.nextElementSibling?.textContent]);

  return {
    ...Object.fromEntries(rows),
    achievement: outcome
      .getByRole("group", { name: "Target achievement" })
      .textContent.match(/−?[\d.]+%/)?.[0],
    decision: outcome.getByRole("heading").textContent,
  } as Record<string, string | undefined>;
}

/** The exact content of every other section, which includes the charts. */
function getRestOfReport() {
  return (
    screen
      .getAllByRole("region")
      .filter(
        (section) =>
          section !==
          screen.getByRole("region", { name: "Negotiation simulator" }),
      )
      // React creates new ids whenever the application starts.
      .map((section) =>
        section.innerHTML.replace(/_r_\w+?_|recharts\d+/g, "id"),
      )
  );
}

async function simulate(
  user: ReturnType<typeof userEvent.setup>,
  text: string,
) {
  await user.clear(getField());
  await user.type(getField(), text);
}

const AT_2400 = {
  "Simulated offer": "$2,400.00",
  "Less platform commission": "$240.00",
  "Less project expenses": "$200.00",
  "Net project earnings": "$1,960.00",
  "Effective hourly earnings": "$49.00",
  achievement: "106.9%",
  decision: "Consider accepting",
};

describe("with an original offer", () => {
  test("AC-14.1, AC-14.3: shows the simulated outcome beside the original one", async () => {
    const { user } = openReport({ offer: "2000" });
    expect(getField()).toHaveValue("2000");
    expect(queryOutcome("Simulated")).toBeNull();
    expect(queryOutcome("Original")).toBeNull();
    expect(
      getSimulator().getByText(/Enter an amount other than \$2,000\.00/),
    ).toBeVisible();

    await simulate(user, "2400");

    expect(getOutcome("Simulated")).toEqual(AT_2400);
    expect(getOutcome("Original")).toEqual({
      "Customer offer": "$2,000.00",
      "Less platform commission": "$200.00",
      "Less project expenses": "$200.00",
      "Net project earnings": "$1,600.00",
      "Effective hourly earnings": "$40.00",
      achievement: "87.2%",
      decision: "Negotiate",
    });
  });

  test("AC-14.2: every other section stays exactly the same, including the drawn charts", async () => {
    stubChartSize(300, 248);
    const { user } = openReport({ offer: "2000" });
    const before = getRestOfReport();
    expect(before).toHaveLength(8);
    expect(before.join("")).toContain("var(--chart-net)");

    await simulate(user, "2400");

    expect(getOutcome("Simulated").decision).toBe("Consider accepting");
    expect(getRestOfReport()).toEqual(before);
  });

  test("AC-14.4: Reset returns to the original offer and removes the results", async () => {
    const { user } = openReport({ offer: "2000" }, "2400");
    expect(getOutcome("Simulated")).toEqual(AT_2400);

    await user.click(getButton("Reset"));

    expect(getField()).toHaveValue("2000");
    expect(queryOutcome("Simulated")).toBeNull();
  });

  test("AC-14.5: only the offer can be changed", () => {
    openReport({}, "2400");

    expect(screen.getAllByRole("textbox")).toEqual([getField()]);
  });

  test("an emptied field stays empty and shows no outcome and no error", async () => {
    const { user } = openReport({}, "2400");

    await user.clear(getField());
    await user.tab();

    expect(getField()).toHaveValue("");
    expect(getField()).toBeValid();
    expect(queryOutcome("Simulated")).toBeNull();
  });

  test.each(["2000", "2000.00"])(
    "AC-14.9: %s is the original offer, so no simulation is active",
    async (text) => {
      const { user } = openReport({ offer: "2000" }, "2400");

      await simulate(user, text);

      expect(queryOutcome("Simulated")).toBeNull();
    },
  );
});

describe("in a pricing-only report", () => {
  test("AC-14.6, AC-14.4: starts empty, shows results without a comparison, and resets to empty", async () => {
    const { user } = openReport({ offer: "" });
    expect(getField()).toHaveValue("");
    const before = getRestOfReport();

    await user.type(getField(), "2400");

    expect(getOutcome("Simulated")).toEqual(AT_2400);
    expect(queryOutcome("Original")).toBeNull();
    expect(getRestOfReport()).toEqual(before);
    expect(screen.queryByRole("region", { name: "Recommendation" })).toBeNull();

    await user.click(getButton("Reset"));
    expect(getField()).toHaveValue("");
    expect(queryOutcome("Simulated")).toBeNull();
  });
});

test.each(["200", "222.22", "2259.25", "2259.26"])(
  "AC-14.7: %s has the same outcome as customer offer and as simulated offer",
  (offer) => {
    const asCustomerOffer = openReport({ offer }, "2400");
    const { "Customer offer": amount, ...original } = getOutcome("Original");
    asCustomerOffer.unmount();

    openReport({ offer: "2000" }, offer);

    expect(getOutcome("Simulated")).toEqual({
      "Simulated offer": amount,
      ...original,
    });
  },
);

describe("AC-14.8: an invalid amount", () => {
  test.each([
    ["0", /between \$0\.01 and \$100,000,000\.00/],
    ["abc", /Enter a plain number/],
  ])(
    "%s shows an error and no outcome, and the report stays",
    async (text, message) => {
      const { user } = openReport({ offer: "2000" }, "2400");
      const before = getRestOfReport();

      await simulate(user, text);
      await user.tab();

      expect(getField()).toBeInvalid();
      expect(getField()).toHaveAccessibleDescription(message);
      expect(queryOutcome("Simulated")).toBeNull();
      expect(getRestOfReport()).toEqual(before);
    },
  );

  test("Enter shows the error too, and Reset removes it", async () => {
    const { user } = openReport({ offer: "2000" });

    await simulate(user, "0{Enter}");
    expect(getField()).toBeInvalid();
    expect(getField()).toHaveFocus();

    await user.click(getButton("Reset"));
    expect(getField()).toBeValid();
    expect(getField()).toHaveValue("2000");
  });
});

describe("AC-02.5: after opening a step from the report", () => {
  test("an unchanged step keeps the simulation", async () => {
    const { user } = openReport({ offer: "2000" }, "2400");

    await user.click(getButton("Edit goals"));
    await user.click(getButton("Update report"));

    expect(getField()).toHaveValue("2400");
    expect(getOutcome("Simulated")).toEqual(AT_2400);
  });

  test("a changed value resets it", async () => {
    const { user } = openReport({ offer: "2000" }, "2400");

    await user.click(getButton("Edit goals"));
    await user.type(
      screen.getByRole("textbox", { name: "Desired monthly income" }),
      "0",
    );
    await user.click(getButton("Update report"));

    expect(getField()).toHaveValue("2000");
    expect(queryOutcome("Simulated")).toBeNull();
  });
});

test("AC-11.2: a refresh returns the same report and simulation", async () => {
  const { user, unmount } = openReport({ offer: "2000" });
  await simulate(user, "2400");
  const before = [...getRestOfReport(), getOutcome("Simulated")];

  unmount();
  renderApp();

  expect(getField()).toHaveValue("2400");
  expect([...getRestOfReport(), getOutcome("Simulated")]).toEqual(before);
});

describe("AC-18.6: changing the theme", () => {
  test("keeps the report and an active simulation", async () => {
    const { user } = openReport({ offer: "2000" }, "2400");
    const before = [...getRestOfReport(), getOutcome("Simulated")];

    await user.click(screen.getByRole("radio", { name: "Dark" }));

    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(getField()).toHaveValue("2400");
    expect([...getRestOfReport(), getOutcome("Simulated")]).toEqual(before);
  });

  test("keeps an unfinished step when the device changes it", () => {
    const deviceTheme = stubDeviceTheme("light");
    storeSession({
      screen: "step-2",
      inputs: createDrafts({ projectHours: "4x", contingencyPercent: "" }),
    });
    renderApp();
    const readFields = () =>
      screen
        .getAllByRole("textbox")
        .map((field) => [
          field.getAttribute("name"),
          (field as HTMLInputElement).value,
        ]);
    const before = readFields();
    expect(before).toContainEqual(["projectHours", "4x"]);

    act(() => deviceTheme.change("dark"));

    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(readFields()).toEqual(before);
  });
});

test("the outcome is announced once, after a pause in typing", async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  try {
    storeSession({ inputs: createDrafts({ offer: "2000" }) });
    renderApp();
    await simulate(
      userEvent.setup({ advanceTimers: vi.advanceTimersByTime }),
      "2400",
    );
    const status = getSimulator().getByRole("status");
    expect(status).toBeEmptyDOMElement();

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(status).toHaveTextContent(
      "Simulated. Net project earnings: $1,960.00. Effective hourly earnings: $49.00. Recommendation: Consider accepting.",
    );
  } finally {
    vi.useRealTimers();
  }
});

describe("the slider", () => {
  test("AC-20.2: moving it fills the field and gives the same results as typing", async () => {
    const { user } = openReport({ offer: "2000" }, "2390");
    act(() => getSlider().focus());

    await user.keyboard("{ArrowRight}");

    expect(getField()).toHaveValue("2400.00");
    expect(getSlider()).toHaveAttribute("aria-valuetext", "$2,400.00");
    expect(getOutcome("Simulated")).toEqual(AT_2400);
  });

  test("AC-20.2: a typed amount between two steps is kept exactly", async () => {
    const { user } = openReport({ offer: "2000" });

    await simulate(user, "2259.26");

    expect(getField()).toHaveValue("2259.26");
    expect(getSlider()).toHaveAttribute("aria-valuenow", "226");
    expect(getSlider()).toHaveAttribute("aria-valuetext", "$2,259.26");
    expect(getOutcome("Simulated")).toMatchObject({
      "Simulated offer": "$2,259.26",
      decision: "Consider accepting",
    });
  });

  test("AC-20.3: an amount beyond the range is evaluated, with the handle at the end", () => {
    openReport({ offer: "2000" }, "5000");

    expect(getSlider()).toHaveAttribute("aria-valuenow", "370");
    expect(getSlider()).toHaveAttribute("aria-valuetext", "$5,000.00");
    expect(getOutcome("Simulated")["Effective hourly earnings"]).toBe(
      "$107.50",
    );
    expect(getChartSummary("Hourly earnings by offer")).toContain(
      "for offers up to $5,000.00.",
    );
  });

  test.each([
    ["{ArrowRight}", "2010.00"],
    ["{ArrowUp}", "2010.00"],
    ["{ArrowLeft}", "1990.00"],
    ["{ArrowDown}", "1990.00"],
    ["{Home}", "0.01"],
    ["{End}", "3700.00"],
  ])("AC-20.1, AC-20.4: %s goes from 2000 to %s", async (key, offer) => {
    const { user } = openReport({ offer: "2000" });
    act(() => getSlider().focus());

    await user.keyboard(key);

    expect(getField()).toHaveValue(offer);
    expect(getSlider()).toHaveFocus();
  });

  test("AC-14.9: returning to the original offer ends the simulation", async () => {
    const { user } = openReport({ offer: "2000" });
    act(() => getSlider().focus());

    await user.keyboard("{ArrowRight}");
    expect(queryOutcome("Simulated")).toBeVisible();
    await user.keyboard("{ArrowLeft}");

    expect(getField()).toHaveValue("2000.00");
    expect(queryOutcome("Simulated")).toBeNull();
  });

  test.each(["", "abc", "0"])(
    "AC-20.5: with '%s' in the field, it is at the original offer and nothing is simulated",
    (text) => {
      openReport({ offer: "2000" }, text);

      expect(getSlider()).toHaveAttribute("aria-valuetext", "$2,000.00");
      expect(queryOutcome("Simulated")).toBeNull();
      expect(getChartSummary("Original and simulated")).toBeUndefined();
      expect(getChartSummary("Hourly earnings by offer")).not.toContain(
        "simulated",
      );
    },
  );

  test("AC-20.5, AC-20.9: without any offer, it is at the start and has no amount", async () => {
    const { user } = openReport({ offer: "" });
    expect(getSlider()).toHaveAttribute("aria-valuenow", "0");
    expect(getSlider()).toHaveAttribute("aria-valuetext", "No amount yet");

    act(() => getSlider().focus());
    await user.keyboard("{ArrowRight}");

    expect(getField()).toHaveValue("10.00");
  });

  test("AC-20.5, AC-14.4: Reset returns it to the original offer", async () => {
    const { user } = openReport({ offer: "2000" }, "2400");

    await user.click(getButton("Reset"));

    expect(getSlider()).toHaveAttribute("aria-valuetext", "$2,000.00");
  });

  test("AC-20.8: no other section changes while it moves, including the drawn charts", async () => {
    stubChartSize(300, 248);
    const { user } = openReport({ offer: "2000" });
    const before = getRestOfReport();
    // Drawing the same chart again gives equal content, but it is slow.
    let redrawCount = 0;
    const redrawn = new MutationObserver((records) => {
      redrawCount += records.length;
    });
    for (const name of [
      "Project price",
      "Price, offer, and minimum",
      "Earnings from this offer",
      "Target achievement",
    ]) {
      redrawn.observe(screen.getByRole("region", { name }), {
        attributes: true,
        childList: true,
        subtree: true,
      });
    }
    act(() => getSlider().focus());

    await user.keyboard("{ArrowRight>5/}");

    expect(getField()).toHaveValue("2050.00");
    expect(getRestOfReport()).toEqual(before);
    expect(redrawCount + redrawn.takeRecords().length).toBe(0);
  });
});

describe("the charts", () => {
  test("AC-20.6, AC-20.7: both describe the original and the simulated offer", () => {
    openReport({ offer: "2000" }, "2400");

    expect(getChartSummary("Hourly earnings by offer")).toBe(
      "Line chart: effective hourly earnings for offers up to $3,700.00. The target is $45.83 an hour. It is reached with the minimum acceptable offer of $2,259.26. The original offer of $2,000.00 gives $40.00 an hour. The simulated offer of $2,400.00 gives $49.00 an hour.",
    );
    expect(getChartSummary("Original and simulated")).toBe(
      "Bar chart: the original offer of $2,000.00 leaves net project earnings of $1,600.00. The simulated offer of $2,400.00 leaves $1,960.00.",
    );
  });

  test("AC-20.7: draws the line, the target, the minimum, and a different shape for each offer", () => {
    stubChartSize(400, 240);
    openReport({ offer: "2000" }, "2400");

    const chart = getSimulator()
      .getByRole("heading", { name: "Hourly earnings by offer" })
      .parentElement?.querySelector(".recharts-wrapper");
    expect(chart?.querySelectorAll("path.recharts-line-curve")).toHaveLength(1);
    // Zero, the target, and the minimum.
    expect(
      chart?.querySelectorAll("line.recharts-reference-line-line"),
    ).toHaveLength(3);
    expect(
      chart?.querySelectorAll("circle[fill='var(--primary)']"),
    ).toHaveLength(1);
    expect(
      chart?.querySelectorAll("path[fill='var(--information)']"),
    ).toHaveLength(1);
  });

  test("AC-20.9: a pricing-only report gets only the line, after an amount is entered", async () => {
    const { user } = openReport({ offer: "" });
    expect(getSimulator().queryByRole("heading", { level: 3 })).toBeNull();

    await user.type(getField(), "2400");

    const summary = getChartSummary("Hourly earnings by offer");
    expect(summary).toContain("The simulated offer of $2,400.00 gives $49.00");
    expect(summary).not.toContain("original");
    expect(getChartSummary("Original and simulated")).toBeUndefined();
  });

  test("a minimum that no offer can reach is explained instead of marked", () => {
    openReport({
      monthlyIncome: "1000000",
      billableHours: "1",
      projectHours: "10000",
      offer: "2000",
    });

    const explanation =
      /The minimum acceptable offer of \$[\d,]+\.\d\d is not in this chart, because an offer can be at most \$100,000,000\.00\./;
    expect(getChartSummary("Hourly earnings by offer")).toMatch(explanation);
    // Once more for everyone, below the chart.
    expect(
      getSimulator()
        .getByRole("heading", { name: "Hourly earnings by offer" })
        .parentElement?.querySelector("[aria-hidden]"),
    ).toHaveTextContent(explanation);
  });

  test("the charts are not a stop for the Tab key", async () => {
    stubChartSize(400, 240);
    const { user } = openReport({ offer: "2000" }, "2400");
    act(() => getSlider().focus());

    await user.tab();
    expect(getButton("Reset")).toHaveFocus();
    await user.tab();
    expect(getButton("Edit goals")).toHaveFocus();
  });
});
