import type { Decimal } from "decimal.js";
import { describe, expect, test } from "vitest";

import { INPUT_LIMITS } from "@/constants/input-limits";
import {
  calculateOfferResults,
  calculatePricingResults,
} from "@/helpers/calculations";
import { createDecimal } from "@/helpers/decimal";
import { formatMoney } from "@/helpers/formatting";
import { getRecommendation } from "@/helpers/recommendation";
import { createInputs } from "@/tests/setup/financial-inputs";
import type { PricingInputs } from "@/types/financial";

const SEED = 20261213;
const CASE_COUNT = 2000;
const CENT = createDecimal("0.01");

type InputName = keyof typeof INPUT_LIMITS;

/** Repeatable numbers from 0 up to 1 (Park-Miller generator). */
function createRandom(seed: number): () => number {
  let state = seed;

  return () => {
    state = (state * 48271) % 2147483647;
    return state / 2147483647;
  };
}

const random = createRandom(SEED);

function toHundredths(text: string): number {
  return Math.round(Number(text) * 100);
}

/** Often a limit, often a small value, and otherwise any value with two decimals. */
function generateText(name: InputName): string {
  const min = toHundredths(INPUT_LIMITS[name].min);
  const max = toHundredths(INPUT_LIMITS[name].max);
  const choice = random();

  if (choice < 0.1) return (min / 100).toFixed(2);
  if (choice < 0.2) return (max / 100).toFixed(2);

  const highest = choice < 0.5 ? Math.min(max, min + 20000) : max;
  return ((min + Math.floor(random() * (highest - min + 1))) / 100).toFixed(2);
}

function isValidOffer(offer: Decimal): boolean {
  return (
    offer.greaterThanOrEqualTo(INPUT_LIMITS.offer.min) &&
    offer.lessThanOrEqualTo(INPUT_LIMITS.offer.max)
  );
}

function generateCase() {
  const inputs = createInputs({
    monthlyIncome: generateText("monthlyIncome"),
    monthlyExpenses: generateText("monthlyExpenses"),
    billableHours: generateText("billableHours"),
    commissionPercent: generateText("commissionPercent"),
    projectHours: generateText("projectHours"),
    contingencyPercent: generateText("contingencyPercent"),
    projectExpenses: generateText("projectExpenses"),
    ...(random() < 0.5 && { existingRate: generateText("existingRate") }),
  });
  const { expenseRecovery, minimumAcceptableOffer } =
    calculatePricingResults(inputs);
  // Decisions change at these two amounts, so most errors would appear there.
  const offers = [
    expenseRecovery.minus(CENT),
    expenseRecovery,
    minimumAcceptableOffer.minus(CENT),
    minimumAcceptableOffer,
    createDecimal(generateText("offer")),
    createDecimal(INPUT_LIMITS.offer.min),
    createDecimal(INPUT_LIMITS.offer.max),
  ].filter(isValidOffer);

  return { inputs, offers };
}

const cases = Array.from({ length: CASE_COUNT }, generateCase);

function evaluate(inputs: PricingInputs, offer: Decimal) {
  const pricing = calculatePricingResults(inputs);
  const offerResults = calculateOfferResults(inputs, offer);

  return {
    pricing,
    offerResults,
    recommendation: getRecommendation(pricing, offerResults),
  };
}

/** Reads the displayed text back as whole cents, because the invariants are about what the user sees. */
function readCents(amount: Decimal): bigint {
  return BigInt(formatMoney(amount).replace("−", "-").replace(/[$,.]/g, ""));
}

const evaluatedCases = cases.flatMap(({ inputs, offers }) =>
  offers.map((offer) => ({ inputs, result: evaluate(inputs, offer) })),
);

/** Stops at the first case that fails, and shows its inputs. */
function expectForEveryOffer(
  holds: (
    result: ReturnType<typeof evaluate>,
    inputs: PricingInputs,
  ) => boolean,
) {
  for (const { inputs, result } of evaluatedCases) {
    if (!holds(result, inputs)) {
      const { offer } = result.offerResults;
      expect.fail(JSON.stringify({ ...inputs, offer }));
    }
  }
}

function expectForEveryInput(holds: (inputs: PricingInputs) => boolean) {
  for (const { inputs } of cases) {
    if (!holds(inputs)) {
      expect.fail(JSON.stringify(inputs));
    }
  }
}

describe("generated cases", () => {
  test.each([
    "monthlyIncome",
    "monthlyExpenses",
    "billableHours",
    "commissionPercent",
    "existingRate",
    "projectHours",
    "contingencyPercent",
    "projectExpenses",
  ] as const)("include both limits of %s", (name) => {
    const { min, max } = INPUT_LIMITS[name];

    expect(cases.some(({ inputs }) => inputs[name]?.equals(min))).toBe(true);
    expect(cases.some(({ inputs }) => inputs[name]?.equals(max))).toBe(true);
  });

  test("lead to all three recommendations", () => {
    const decisions = new Set(
      evaluatedCases.map(({ result }) => result.recommendation.decision),
    );

    expect(decisions.size).toBe(3);
  });
});

test("INV-01 displayed price lines add up to the displayed price", () => {
  expectForEveryInput((inputs) => {
    const results = calculatePricingResults(inputs);

    return (
      readCents(results.laborCharge) +
        readCents(results.contingencyCharge) +
        readCents(results.expenseRecovery) ===
      readCents(results.estimatedProjectPrice)
    );
  });
});

test("INV-02 and AC-05.4 displayed offer lines give the displayed net earnings", () => {
  expectForEveryOffer(
    ({ offerResults }, inputs) =>
      readCents(offerResults.offer) -
        readCents(offerResults.commission) -
        readCents(inputs.projectExpenses) ===
      readCents(offerResults.netEarnings),
  );
});

test("INV-03 and AC-07.2 the minimum is accepted, and one cent less is not", () => {
  let minimumCount = 0;
  let belowCount = 0;

  expectForEveryOffer(({ pricing, offerResults, recommendation }) => {
    const isAccepted = recommendation.decision === "consider-accepting";
    const { offer } = offerResults;

    if (offer.equals(pricing.minimumAcceptableOffer)) {
      minimumCount += 1;
      return isAccepted;
    }
    if (offer.equals(pricing.minimumAcceptableOffer.minus(CENT))) {
      belowCount += 1;
      return !isAccepted;
    }
    return true;
  });

  expect(minimumCount).toBeGreaterThan(CASE_COUNT / 2);
  expect(belowCount).toBeGreaterThan(CASE_COUNT / 2);
});

test("INV-04 exact values and whole cents give the same recommendation", () => {
  expectForEveryOffer(({ pricing, offerResults, recommendation }) => {
    const offer = readCents(offerResults.offer);

    if (offer < readCents(pricing.expenseRecovery)) {
      return recommendation.decision === "consider-rejecting";
    }
    if (offer < readCents(pricing.minimumAcceptableOffer)) {
      return recommendation.decision === "negotiate";
    }
    return recommendation.decision === "consider-accepting";
  });
});

test("INV-05 break-even is never above the minimum acceptable offer", () => {
  expectForEveryInput((inputs) => {
    const { expenseRecovery, minimumAcceptableOffer } =
      calculatePricingResults(inputs);

    return expenseRecovery.lessThanOrEqualTo(minimumAcceptableOffer);
  });
});

test("INV-06 a sufficient rate gives a price of at least the minimum offer", () => {
  expectForEveryInput((inputs) => {
    const results = calculatePricingResults(inputs);

    return results.isRateBelowMinimum || !results.isPriceBelowMinimumOffer;
  });
});

test("INV-07 an accepted offer never shows earnings below the target", () => {
  expectForEveryOffer(
    ({ pricing, offerResults, recommendation }) =>
      recommendation.decision !== "consider-accepting" ||
      readCents(offerResults.effectiveHourlyEarnings) >=
        readCents(pricing.targetHourlyEarnings),
  );
});

test("INV-08 an achievement of 100.0% or more appears only when accepted", () => {
  expectForEveryOffer(
    ({ offerResults, recommendation }) =>
      offerResults.targetAchievementPercent.lessThan("100") ||
      recommendation.decision === "consider-accepting",
  );
});

test("INV-09 a higher offer never lowers earnings or the recommendation", () => {
  const order = ["consider-rejecting", "negotiate", "consider-accepting"];

  for (const { inputs, offers } of cases) {
    const results = offers
      .flatMap((offer) => [offer, offer.plus(CENT)])
      .sort((first, second) => first.comparedTo(second))
      .map((offer) => evaluate(inputs, offer));

    results.slice(1).forEach((higher, index) => {
      const lower = results[index];

      if (
        !lower ||
        higher.offerResults.netEarnings.lessThan(
          lower.offerResults.netEarnings,
        ) ||
        order.indexOf(higher.recommendation.decision) <
          order.indexOf(lower.recommendation.decision)
      ) {
        expect.fail(JSON.stringify({ ...inputs, offer: higher.offerResults }));
      }
    });
  }
});

test("INV-10 contingency and an existing rate change only what they should", () => {
  expectForEveryInput((inputs) => {
    const before = calculatePricingResults(inputs);
    const otherContingency = calculatePricingResults({
      ...inputs,
      contingencyPercent: createDecimal(generateText("contingencyPercent")),
    });
    const otherRate = calculatePricingResults({
      ...inputs,
      existingRate: createDecimal(generateText("existingRate")),
    });

    return (
      [otherContingency, otherRate].every(
        (after) =>
          after.targetHourlyEarnings.equals(before.targetHourlyEarnings) &&
          after.minimumHourlyRate.equals(before.minimumHourlyRate) &&
          after.minimumAcceptableOffer.equals(before.minimumAcceptableOffer),
      ) && otherContingency.expenseRecovery.equals(before.expenseRecovery)
    );
  });
});

test("INV-11 and AC-06.11 identical inputs give identical results", () => {
  expectForEveryOffer(
    (result, inputs) =>
      JSON.stringify(evaluate(inputs, result.offerResults.offer)) ===
      JSON.stringify(result),
  );
});
