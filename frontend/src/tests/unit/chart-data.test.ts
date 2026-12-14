import { describe, expect, test } from "vitest";

import {
  calculateOfferResults,
  calculatePricingResults,
} from "@/helpers/calculations";
import {
  type ChartBar,
  type ChartShare,
  createComparisonBars,
  createCompositionShares,
  createEarningsSteps,
  createGaugeShares,
  createOfferLine,
  createOfferMarks,
  createReportCharts,
  createSimulationBars,
  findPartGaps,
  getGaugeFill,
  mergeMarks,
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

function summarizeShares(shares: ChartShare[]) {
  return shares.map(({ name, amount, size }) => [name, amount, size]);
}

function summarizeBars(bars: ChartBar[]) {
  return bars.map(({ name, amount, range }) => [name, amount, range]);
}

test("AC-13.2, AC-19.5: the composition has the parts of the price", () => {
  const { pricing } = evaluate("2500");

  expect(summarizeShares(createCompositionShares(pricing))).toEqual([
    ["Labor", "$2,037.20", 2037.2],
    ["Contingency", "$203.72", 203.72],
    ["Expense recovery", "$222.23", 222.23],
  ]);
});

test("AC-19.5: a part of zero stays in the composition", () => {
  const { pricing } = evaluate("2500", {
    contingencyPercent: "0",
    projectExpenses: "0",
  });

  expect(summarizeShares(createCompositionShares(pricing)).slice(1)).toEqual([
    ["Contingency", "$0.00", 0],
    ["Expense recovery", "$0.00", 0],
  ]);
});

test("AC-13.3: the comparison has the price, offer, and minimum", () => {
  const { pricing, evaluation } = evaluate("2500");

  expect(summarizeBars(createComparisonBars(pricing, evaluation))).toEqual([
    ["Estimated project price", "$2,463.15", [0, 2463.15]],
    ["Customer offer", "$2,500.00", [0, 2500]],
    ["Minimum acceptable offer", "$2,259.26", [0, 2259.26]],
  ]);
});

test("AC-08.4: without an offer, the comparison has only the price and minimum", () => {
  const { pricing } = evaluate("2500");

  expect(summarizeBars(createComparisonBars(pricing, undefined))).toEqual([
    ["Estimated project price", "$2,463.15", [0, 2463.15]],
    ["Minimum acceptable offer", "$2,259.26", [0, 2259.26]],
  ]);
});

describe("AC-19.6: each step of the earnings starts where the last one ended", () => {
  function getSteps(offer: string) {
    const { inputs, results } = evaluate(offer);
    return summarizeBars(createEarningsSteps(inputs, results));
  }

  test("AC-13.4: from an offer to a profit", () => {
    expect(getSteps("2500")).toEqual([
      ["Customer offer", "$2,500.00", [0, 2500]],
      ["Platform commission", "−$250.00", [2500, 2250]],
      ["Project expenses", "−$200.00", [2250, 2050]],
      ["Net project earnings", "$2,050.00", [0, 2050]],
    ]);
  });

  test("AC-13.5: from an offer to a loss", () => {
    expect(getSteps("200")).toEqual([
      ["Customer offer", "$200.00", [0, 200]],
      ["Platform commission", "−$20.00", [200, 180]],
      ["Project expenses", "−$200.00", [180, -20]],
      ["Net project earnings", "−$20.00", [0, -20]],
    ]);
  });

  // The commission of $22.222 is shown as $22.22, so nothing is left.
  test("the lowest offer without a loss", () => {
    expect(getSteps("222.22")).toEqual([
      ["Customer offer", "$222.22", [0, 222.22]],
      ["Platform commission", "−$22.22", [222.22, 200]],
      ["Project expenses", "−$200.00", [200, 0]],
      ["Net project earnings", "$0.00", [0, 0]],
    ]);
  });

  test("costs of zero have no minus sign", () => {
    const { inputs, results } = evaluate("2500", {
      commissionPercent: "0",
      projectExpenses: "0",
    });

    expect(
      summarizeBars(createEarningsSteps(inputs, results)).slice(1, 3),
    ).toEqual([
      ["Platform commission", "$0.00", [2500, 2500]],
      ["Project expenses", "$0.00", [2500, 2500]],
    ]);
  });
});

test.each([
  ["-1.1", 0],
  ["0", 0],
  ["87.2", 87.2],
  ["99.9", 99.9],
  ["100", 100],
  ["111.8", 100],
])("AC-13.6, AC-19.7: a gauge of %s%% is filled to %s%%", (percent, fill) => {
  expect(getGaugeFill(createDecimal(percent))).toBe(fill);
});

test.each([
  ["87.2", "87.2%", [87.2, 12.8]],
  ["111.8", "111.8%", [100]],
  ["-1.1", "−1.1%", [100]],
])(
  "AC-19.7: every part of a gauge of %s has the true percentage",
  (percent, amount, sizes) => {
    const shares = createGaugeShares(createDecimal(percent));

    expect(shares.map((share) => share.amount)).toEqual(
      sizes.map(() => amount),
    );
    sizes.forEach((size, index) => {
      expect(shares[index]?.size).toBeCloseTo(size);
    });
    expect(shares[0]?.fill).toBe(
      percent === "-1.1" ? "var(--primary-tint)" : "var(--primary)",
    );
  },
);

test("AC-08.3: without an offer, there is no data for an earnings chart", () => {
  const { inputs, pricing, evaluation } = evaluate("2500");

  expect(
    createReportCharts(inputs, pricing, undefined).earnings,
  ).toBeUndefined();
  expect(createReportCharts(inputs, pricing, evaluation).earnings).toHaveLength(
    4,
  );
});

describe("CR-002: the larger neighbor makes room for the gap", () => {
  function getGaps(changes?: InputChanges) {
    const parts = createCompositionShares(evaluate("2500", changes).pricing);
    return parts.map((part) => {
      const { before, after } = findPartGaps(parts, part);
      return [before, after];
    });
  }

  test("a small contingency keeps its whole size, and the last part also meets the first", () => {
    expect(getGaps({ existingRate: "45", contingencyPercent: "1" })).toEqual([
      [true, true],
      [false, false],
      [true, false],
    ]);
  });

  test("two parts have a gap at both ends, also when one between them is zero", () => {
    const [labor, , expenses] = getGaps({ contingencyPercent: "0" });

    expect([labor, expenses]).toEqual([
      [true, true],
      [false, false],
    ]);
  });

  test("two equal parts have one gap each", () => {
    expect(
      getGaps({ contingencyPercent: "100", projectExpenses: "0" }).slice(0, 2),
    ).toEqual([
      [true, false],
      [true, false],
    ]);
  });

  test("a single part is a whole ring", () => {
    expect(
      getGaps({ contingencyPercent: "0", projectExpenses: "0" })[0],
    ).toEqual([false, false]);
  });
});

describe("the charts of the simulator", () => {
  test("AC-20.6: compares offer and net earnings in pairs", () => {
    const bars = createSimulationBars(
      evaluate("2000").results,
      evaluate("2400").results,
    );

    expect(summarizeBars(bars)).toEqual([
      ["Original offer", "$2,000.00", [0, 2000]],
      ["Simulated offer", "$2,400.00", [0, 2400]],
      ["Original net project earnings", "$1,600.00", [0, 1600]],
      ["Simulated net project earnings", "$1,960.00", [0, 1960]],
    ]);
    // Only the simulated ones have a dashed edge.
    expect(bars.map((bar) => bar.strokeDasharray !== undefined)).toEqual([
      false,
      true,
      false,
      true,
    ]);
  });

  test("AC-20.6: a simulated loss is below zero", () => {
    const bars = createSimulationBars(
      evaluate("2000").results,
      evaluate("200").results,
    );

    expect(summarizeBars(bars).at(-1)).toEqual([
      "Simulated net project earnings",
      "−$20.00",
      [0, -20],
    ]);
  });

  test("AC-20.7: the line has the hourly earnings of round offers up to its end", () => {
    const line = createOfferLine(createInputs(), createDecimal("3700"));

    // 0.009 of income and 200 of expenses, for 40 hours.
    expect(line[0]).toEqual({
      name: "Offer of $0.01",
      amount: "−$5.00 an hour",
      offer: 0.01,
      earnings: -4.999775,
    });
    expect(line[1]?.offer).toBe(20);
    expect(line.find(({ offer }) => offer === 2000)?.amount).toBe(
      "$40.00 an hour",
    );
    expect(line.at(-1)).toMatchObject({
      name: "Offer of $3,700.00",
      amount: "$78.25 an hour",
    });
    expect(line).toHaveLength(186);
  });

  test.each([
    ["5000.55", 5000.55],
    ["99999999.99", 99999999.99],
    ["0.02", 0.02],
  ])(
    "AC-20.3: the line ends exactly at %s, with at most 201 points",
    (end, last) => {
      const offers = createOfferLine(createInputs(), createDecimal(end)).map(
        ({ offer }) => offer,
      );

      expect(offers[0]).toBe(0.01);
      expect(offers.at(-1)).toBe(last);
      expect(offers.length).toBeLessThanOrEqual(201);
      expect(offers).toEqual([...new Set(offers)].sort((a, b) => a - b));
    },
  );

  test("AC-20.7: marks the minimum, the original, and the simulated offer", () => {
    const { inputs, pricing, results } = evaluate("2000");
    const marks = createOfferMarks(
      inputs,
      pricing,
      results,
      evaluate("2400").results,
    );

    expect(marks.minimum?.offer).toBe(2259.26);
    expect(marks.original).toMatchObject({
      name: "Original offer of $2,000.00",
      amount: "$40.00 an hour",
      offer: 2000,
      earnings: 40,
    });
    expect(marks.simulated).toMatchObject({
      name: "Simulated offer of $2,400.00",
      amount: "$49.00 an hour",
      offer: 2400,
      earnings: 49,
    });
  });

  test("AC-20.9: there is no mark for a missing offer", () => {
    const { inputs, pricing } = evaluate("2000");

    expect(
      createOfferMarks(inputs, pricing, undefined, undefined),
    ).toMatchObject({ original: undefined, simulated: undefined });
  });

  test("a minimum that no valid offer reaches has no mark", () => {
    const { inputs, pricing } = evaluate("2000", {
      monthlyIncome: "1000000",
      billableHours: "1",
      projectHours: "10000",
    });

    expect(
      createOfferMarks(inputs, pricing, undefined, undefined).minimum,
    ).toBeUndefined();
  });

  test("a mark replaces the point of the line at the same offer, and the rest stays in order", () => {
    const { inputs, pricing, results } = evaluate("2259.26");
    const line = createOfferLine(inputs, createDecimal("3700"));
    const points = mergeMarks(
      line,
      createOfferMarks(inputs, pricing, results, evaluate("2400").results),
    );

    // 2,400 was already in the line. The original offer equals the minimum, so both are one point.
    expect(points).toHaveLength(line.length + 1);
    expect(points.find(({ offer }) => offer === 2400)?.name).toBe(
      "Simulated offer of $2,400.00",
    );
    expect(points.find(({ offer }) => offer === 2259.26)?.name).toBe(
      "Original offer of $2,259.26",
    );
    const offers = points.map(({ offer }) => offer);
    expect(offers).toEqual([...offers].sort((a, b) => a - b));
  });
});
