import { describe, expect, test } from "vitest";

import {
  calculateOfferResults,
  calculatePricingResults,
} from "@/helpers/calculations";
import {
  type ChartBar,
  createComparisonBars,
  createCompositionBars,
  createEarningsBars,
  createReportCharts,
  findPartGaps,
  getMeterFill,
} from "@/helpers/chart-data";
import { createDecimal } from "@/helpers/decimal";
import { getRecommendation } from "@/helpers/recommendation";
import { createInputs } from "@/tests/setup/financial-inputs";

type InputChanges = Parameters<typeof createInputs>[0];

function evaluate(offer: string, changes?: InputChanges) {
  const inputs = createInputs(changes);
  const pricing = calculatePricingResults(inputs);
  const results = calculateOfferResults(inputs, createDecimal(offer));

  return {
    inputs,
    pricing,
    results,
    evaluation: {
      results,
      recommendation: getRecommendation(pricing, results),
      missingAmount: undefined,
    },
  };
}

function summarize(bars: ChartBar[]) {
  return bars.map(({ name, amount, length }) => [name, amount, length]);
}

function getEarnings(offer: string) {
  const { inputs, results } = evaluate(offer);
  return summarize(createEarningsBars(inputs, results));
}

test("AC-13.2: the composition has the parts of the price", () => {
  const { pricing } = evaluate("2500");

  expect(summarize(createCompositionBars(pricing))).toEqual([
    ["Labor", "$2,037.20", 2037.2],
    ["Contingency", "$203.72", 203.72],
    ["Expense recovery", "$222.23", 222.23],
  ]);
});

test("a part of zero stays in the composition", () => {
  const { pricing } = evaluate("2500", {
    contingencyPercent: "0",
    projectExpenses: "0",
  });

  expect(summarize(createCompositionBars(pricing)).slice(1)).toEqual([
    ["Contingency", "$0.00", 0],
    ["Expense recovery", "$0.00", 0],
  ]);
});

test("AC-13.3: the comparison has the price, offer, and minimum", () => {
  const { pricing, evaluation } = evaluate("2500");

  expect(summarize(createComparisonBars(pricing, evaluation))).toEqual([
    ["Estimated project price", "$2,463.15", 2463.15],
    ["Customer offer", "$2,500.00", 2500],
    ["Minimum acceptable offer", "$2,259.26", 2259.26],
  ]);
});

test("AC-08.4: without an offer, the comparison has only the price and minimum", () => {
  const { pricing } = evaluate("2500");

  expect(summarize(createComparisonBars(pricing, undefined))).toEqual([
    ["Estimated project price", "$2,463.15", 2463.15],
    ["Minimum acceptable offer", "$2,259.26", 2259.26],
  ]);
});

describe("earnings", () => {
  test.each([
    ["AC-13.4", "2500", "$250.00", 250, "$2,050.00", 2050],
    ["AC-13.5", "200", "$20.00", 20, "−$20.00", -20],
    // The commission of $22.222 is shown as $22.22, so nothing is left.
    ["the lowest offer without a loss", "222.22", "$22.22", 22.22, "$0.00", 0],
  ])(
    "%s: an offer of %s",
    (_criterion, offer, commission, commissionLength, net, netLength) => {
      expect(getEarnings(offer)).toEqual([
        ["Platform commission", commission, commissionLength],
        ["Project expenses", "$200.00", 200],
        ["Net project earnings", net, netLength],
      ]);
    },
  );
});

test.each([
  ["-1.1", 0],
  ["0", 0],
  ["87.2", 87.2],
  ["99.9", 99.9],
  ["100", 100],
  ["111.8", 100],
])("AC-13.6: a meter of %s%% is filled to %s%%", (percent, fill) => {
  expect(getMeterFill(createDecimal(percent))).toBe(fill);
});

test("AC-08.3: without an offer, there is no data for an earnings chart", () => {
  const { inputs, pricing, evaluation } = evaluate("2500");

  expect(
    createReportCharts(inputs, pricing, undefined).earnings,
  ).toBeUndefined();
  expect(createReportCharts(inputs, pricing, evaluation).earnings).toHaveLength(
    3,
  );
});

describe("CR-002: the longer neighbor makes room for the gap", () => {
  function getGaps(changes?: InputChanges) {
    const parts = createCompositionBars(evaluate("2500", changes).pricing);
    return parts.map((part) => {
      const { before, after } = findPartGaps(parts, part);
      return [before, after];
    });
  }

  test("a small contingency keeps its whole length", () => {
    expect(getGaps({ existingRate: "45", contingencyPercent: "1" })).toEqual([
      [false, true],
      [false, false],
      [true, false],
    ]);
  });

  test("neighbors of a part of zero have one gap between them", () => {
    const [labor, , expenses] = getGaps({ contingencyPercent: "0" });

    expect([labor, expenses]).toEqual([
      [false, true],
      [false, false],
    ]);
  });

  test("two equal parts have one gap", () => {
    expect(
      getGaps({ contingencyPercent: "100", projectExpenses: "0" }).slice(0, 2),
    ).toEqual([
      [false, false],
      [true, false],
    ]);
  });
});
