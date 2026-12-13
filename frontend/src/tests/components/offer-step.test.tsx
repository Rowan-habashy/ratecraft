import { screen, within } from "@testing-library/react";
import { expect, test } from "vitest";

import { openStep } from "@/tests/setup/open-step";

function getOffer() {
  return screen.getByRole("textbox", { name: "Customer offer (optional)" });
}

function getFigure(label: string) {
  return within(screen.getByRole("group", { name: label }));
}

function getRecommendation() {
  return screen.getByRole("heading", { level: 3 });
}

function expectNoEvaluation() {
  expect(
    screen.queryByRole("group", { name: "Net project earnings" }),
  ).toBeNull();
  expect(
    screen.queryByRole("group", { name: "Effective hourly earnings" }),
  ).toBeNull();
  expect(screen.queryByRole("heading", { level: 3 })).toBeNull();
  expect(screen.queryByText(/\$0\.00/)).toBeNull();
}

const BREAK_EVEN = "below break-even, which is $222.23.";
const MINIMUM = "the minimum acceptable offer of $2,259.26.";

test.each([
  [
    "AC-06.1",
    "200",
    "−$20.00",
    "−$0.50",
    "Consider rejecting",
    `The offer is $22.23 ${BREAK_EVEN}`,
  ],
  [
    "AC-06.2, AC-06.9",
    "222.22",
    "$0.00",
    "$0.00",
    "Consider rejecting",
    `The offer is $0.01 ${BREAK_EVEN}`,
  ],
  [
    "AC-06.3",
    "222.23",
    "$0.01",
    "$0.00",
    "Negotiate",
    `The offer is $2,037.03 below ${MINIMUM}`,
  ],
  [
    "AC-06.4",
    "2000",
    "$1,600.00",
    "$40.00",
    "Negotiate",
    `The offer is $259.26 below ${MINIMUM}`,
  ],
  [
    "AC-06.5, AC-06.9",
    "2259.25",
    "$1,833.32",
    "$45.83",
    "Negotiate",
    `The offer is $0.01 below ${MINIMUM}`,
  ],
  [
    "AC-06.6",
    "2259.26",
    "$1,833.33",
    "$45.83",
    "Consider accepting",
    `The offer is exactly ${MINIMUM}`,
  ],
  [
    "AC-06.7",
    "2500",
    "$2,050.00",
    "$51.25",
    "Consider accepting",
    `The offer is $240.74 above ${MINIMUM}`,
  ],
])(
  "%s, AC-06.8, AC-06.10: typing %s shows earnings, recommendation, and reasons",
  async (_id, offer, net, hourly, recommendation, gap) => {
    const user = openStep("step-3", { offer: "" });
    expectNoEvaluation();

    await user.type(getOffer(), offer);

    expect(getFigure("Net project earnings").getByText(net)).toBeVisible();
    expect(
      getFigure("Effective hourly earnings").getByText(hourly),
    ).toBeVisible();
    expect(getRecommendation()).toHaveTextContent(recommendation);
    expect(
      screen.getByText(
        `Your effective hourly earnings would be ${hourly}. Your target is $45.83.`,
      ),
    ).toBeVisible();
    expect(screen.getByText(gap, { exact: false })).toBeVisible();
    expect(screen.getByText(/The final decision is yours/)).toBeVisible();
  },
);

test("AC-06.11: the same offer gives the same text again", async () => {
  const user = openStep("step-3", { offer: "2000" });
  const main = screen.getByRole("main");
  const firstText = main.querySelector("section")?.textContent;
  expect(firstText).toContain("$259.26 below");

  await user.clear(getOffer());
  expectNoEvaluation();
  await user.type(getOffer(), "2000");

  expect(main.querySelector("section")?.textContent).toBe(firstText);
});

test("AC-06.12: without project expenses, the smallest offer is negotiable", () => {
  openStep("step-3", { projectExpenses: "0", offer: "0.01" });

  expect(getRecommendation()).toHaveTextContent("Negotiate");
});

test("AC-05.5: the project hours come from step 2 and are not requested", () => {
  openStep("step-3", { projectHours: "20" });

  expect(screen.getAllByRole("textbox")).toEqual([getOffer()]);
  expect(
    getFigure("Effective hourly earnings").getByText("$102.50"),
  ).toBeVisible();
  expect(
    getFigure("Effective hourly earnings").getByText(
      /based on 20 hours from step 2/,
    ),
  ).toBeVisible();
});

test("AC-08.6: an offer of 0 is an error, and a blank one opens the report", async () => {
  const user = openStep("step-3", { offer: "0" });

  await user.click(screen.getByRole("button", { name: "Continue" }));
  expect(getOffer()).toHaveFocus();
  expect(getOffer()).toHaveAccessibleDescription(
    /between \$0\.01 and \$100,000,000\.00, or leave it blank/,
  );
  expectNoEvaluation();

  await user.clear(getOffer());
  expect(getOffer()).toBeValid();
  await user.click(screen.getByRole("button", { name: "Continue" }));
  expect(
    screen.getByRole("heading", { level: 1, name: "Your report" }),
  ).toHaveFocus();
  expect(document.title).toBe("Your report – RateCraft");
  expect(screen.getByRole("group", { name: "Theme" })).toBeVisible();
});

test("the temporary report leads back to the steps with the figures kept", async () => {
  const user = openStep("step-3");
  await user.click(screen.getByRole("button", { name: "Continue" }));

  await user.click(screen.getByRole("button", { name: "Back to the steps" }));

  expect(
    screen.getByRole("heading", { level: 1, name: /Step 3 of 3/ }),
  ).toHaveFocus();
  expect(getOffer()).toHaveValue("2500");
});

test("CR-003: the reason for rejecting does not mention a commission of 0%", () => {
  openStep("step-3", { commissionPercent: "0", offer: "100" });

  expect(getRecommendation()).toHaveTextContent("Consider rejecting");
  expect(
    screen.getByText(/The offer is \$100\.00 below break-even/),
  ).not.toHaveTextContent(/commission/);
});
