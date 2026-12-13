import { expect, test } from "vitest";

import {
  calculateMissingAmount,
  calculateOfferResults,
  calculatePricingResults,
  calculateRateResults,
} from "@/helpers/calculations";
import { createDecimal } from "@/helpers/decimal";
import { createInputs } from "@/tests/setup/financial-inputs";

// Every expected amount comes from the user stories or the financial rules.

type Changes = Parameters<typeof createInputs>[0];

function getPricingAmounts(changes?: Changes) {
  const results = calculatePricingResults(createInputs(changes));

  return {
    target: results.targetHourlyEarnings.toFixed(2),
    rate: results.minimumHourlyRate.toFixed(),
    applied: results.appliedHourlyRate.toFixed(),
    labor: results.laborCharge.toFixed(),
    contingency: results.contingencyCharge.toFixed(),
    expenseRecovery: results.expenseRecovery.toFixed(),
    price: results.estimatedProjectPrice.toFixed(),
    minimumOffer: results.minimumAcceptableOffer.toFixed(),
  };
}

function getOfferAmounts(offer: string, changes?: Changes) {
  const results = calculateOfferResults(
    createInputs(changes),
    createDecimal(offer),
  );

  return {
    commission: results.commission.toFixed(2),
    net: results.netEarnings.toFixed(2),
    hourly: results.effectiveHourlyEarnings.toFixed(2),
    achievement: results.targetAchievementPercent.toFixed(1),
  };
}

const LARGEST_RATE_INPUTS = {
  monthlyIncome: "1000000",
  monthlyExpenses: "1000000",
  billableHours: "1",
  commissionPercent: "50",
};

test.each<[string, Changes, string, string]>([
  ["AC-01.1 both results", {}, "45.83", "50.93"],
  ["AC-01.3 no commission", { commissionPercent: "0" }, "45.83", "45.84"],
  ["AC-01.4 fractional hours", { billableHours: "120.50" }, "45.64", "50.72"],
  ["AC-01.5 highest commission", { commissionPercent: "50" }, "45.83", "91.67"],
  [
    "AC-01.6 smallest values",
    {
      monthlyIncome: "1",
      monthlyExpenses: "0",
      billableHours: "744",
      commissionPercent: "0",
    },
    "0.00",
    "0.01",
  ],
  ["AC-01.7 largest values", LARGEST_RATE_INPUTS, "2000000.00", "4000000.00"],
])("%s", (_name, changes, target, rate) => {
  const results = calculateRateResults(createInputs(changes));

  expect(results.targetHourlyEarnings.toFixed(2)).toBe(target);
  expect(results.minimumHourlyRate.toFixed(2)).toBe(rate);
});

test.each<[string, Changes, Partial<ReturnType<typeof getPricingAmounts>>]>([
  [
    "AC-02.2 income change",
    { monthlyIncome: "6000" },
    {
      target: "54.17",
      rate: "60.19",
      price: "2870.59",
      minimumOffer: "2629.63",
    },
  ],
  [
    "AC-02.3 billable hours change",
    { billableHours: "100" },
    {
      target: "55.00",
      rate: "61.12",
      price: "2911.51",
      minimumOffer: "2666.67",
    },
  ],
  [
    "AC-03.1 and AC-03.3 breakdown, and the minimum offer of AC-07.1",
    {},
    {
      applied: "50.93",
      labor: "2037.2",
      contingency: "203.72",
      expenseRecovery: "222.23",
      price: "2463.15",
      minimumOffer: "2259.26",
    },
  ],
  [
    "AC-03.2 contingency on labor only",
    { projectExpenses: "0" },
    { contingency: "203.72", expenseRecovery: "0", price: "2240.92" },
  ],
  [
    "AC-03.4 no commission",
    { commissionPercent: "0" },
    {
      labor: "1833.6",
      contingency: "183.36",
      expenseRecovery: "200",
      price: "2216.96",
    },
  ],
  [
    "AC-03.5 no contingency and fractional hours",
    {
      billableHours: "120.50",
      projectHours: "12.25",
      contingencyPercent: "0",
      projectExpenses: "0",
    },
    { price: "621.32" },
  ],
  [
    "AC-03.7 largest values",
    {
      ...LARGEST_RATE_INPUTS,
      projectHours: "10000",
      contingencyPercent: "100",
      projectExpenses: "1000000",
    },
    { price: "80002000000" },
  ],
  [
    "AC-04.2 higher existing rate",
    { existingRate: "60" },
    { labor: "2400", contingency: "240", price: "2862.23" },
  ],
  [
    "AC-04.3 and AC-04.4 lower existing rate, with the target kept",
    { existingRate: "45" },
    { target: "45.83", price: "2202.23", minimumOffer: "2259.26" },
  ],
  [
    "AC-07.6 no false extra cent",
    {
      monthlyIncome: "100",
      monthlyExpenses: "0",
      billableHours: "60",
      commissionPercent: "0",
      projectHours: "3",
      projectExpenses: "0",
    },
    { minimumOffer: "5" },
  ],
])("%s", (_name, changes, expected) => {
  expect(getPricingAmounts(changes)).toMatchObject(expected);
});

test.each<[string, string | undefined, boolean, boolean]>([
  ["AC-04.2 higher rate", "60", false, false],
  ["AC-04.3 lower rate", "45", true, true],
  ["AC-04.5 rate at the minimum", "50.93", false, false],
  ["AC-04.5 rate one cent below the minimum", "50.92", true, false],
  ["BR-15 no existing rate", undefined, false, false],
])("%s gives the right warnings", (_name, existingRate, rate, price) => {
  const results = calculatePricingResults(
    createInputs(existingRate === undefined ? {} : { existingRate }),
  );

  expect(results.isRateBelowMinimum).toBe(rate);
  expect(results.isPriceBelowMinimumOffer).toBe(price);
  expect(results.appliedRateSource).toBe(
    existingRate === undefined ? "minimum" : "existing",
  );
});

test.each<[string, string, Partial<ReturnType<typeof getOfferAmounts>>]>([
  [
    "AC-05.1 and AC-06.7",
    "2500",
    { commission: "250.00", net: "2050.00", hourly: "51.25" },
  ],
  ["AC-05.2 and AC-06.1", "200", { net: "-20.00", hourly: "-0.50" }],
  [
    "AC-05.3 and AC-06.5",
    "2259.25",
    { commission: "225.93", net: "1833.32", hourly: "45.83" },
  ],
  ["AC-06.2", "222.22", { net: "0.00", hourly: "-0.00" }],
  ["AC-06.3", "222.23", { net: "0.01", hourly: "0.00" }],
  ["AC-06.4", "2000", { net: "1600.00", hourly: "40.00" }],
  ["AC-06.6", "2259.26", { net: "1833.33", hourly: "45.83" }],
  [
    "AC-14.1",
    "2400",
    { net: "1960.00", hourly: "49.00", achievement: "106.9" },
  ],
])("%s evaluates an offer of %s", (_name, offer, expected) => {
  expect(getOfferAmounts(offer)).toMatchObject(expected);
});

test.each([
  ["200", "-1.1"],
  ["2000", "87.2"],
  ["2259.25", "99.9"],
  ["2259.26", "100.0"],
  ["2500", "111.8"],
])("AC-13.6 an offer of %s achieves %s%%", (offer, expected) => {
  expect(getOfferAmounts(offer).achievement).toBe(expected);
});

test("BR-14 an exact achievement does not lose a tenth to a staged division", () => {
  // Exact: net earnings of $12.018 are half of the $24.036 that 14 hours need.
  const { achievement } = getOfferAmounts("62.80", {
    monthlyIncome: "98.20",
    monthlyExpenses: "142.16",
    billableHours: "140",
    commissionPercent: "39",
    projectHours: "14",
    projectExpenses: "26.29",
  });

  expect(achievement).toBe("50.0");
});

test("BR-09 displayed net earnings follow the displayed commission", () => {
  // Commission of $12.335 shows as $12.34, so net earnings are $11.23, although the exact value is $11.235.
  const results = calculateOfferResults(
    createInputs({ commissionPercent: "50", projectExpenses: "1.10" }),
    createDecimal("24.67"),
  );

  expect(results.netEarnings.toFixed()).toBe("11.23");
  expect(results.exactNetEarnings.toFixed()).toBe("11.235");
});

test("TDR-03 stops when billable or project hours are zero", () => {
  expect(() =>
    calculateRateResults(createInputs({ billableHours: "0" })),
  ).toThrow("divided by zero");
  expect(() => getOfferAmounts("2500", { projectHours: "0" })).toThrow(
    "divided by zero",
  );
});

test.each([
  ["2000", "259.26"],
  ["200", "2059.26"],
  ["2259.25", "0.01"],
  ["2259.26", undefined],
  ["2500", undefined],
])("AC-07.5 an offer of %s misses %s", (offer, missing) => {
  const amount = calculateMissingAmount(
    createDecimal(offer),
    createDecimal("2259.26"),
  );

  expect(amount?.toFixed(2)).toBe(missing);
});
