import { describe, expect, test } from "vitest";

import { calculatePricingResults } from "@/helpers/calculations";
import { createDecimal } from "@/helpers/decimal";
import {
  createSliderRange,
  findPosition,
  getOfferAt,
} from "@/helpers/slider-range";
import { createInputs } from "@/tests/setup/financial-inputs";
import type { PricingResults } from "@/types/financial";

const REFERENCE = calculatePricingResults(createInputs());

/** Only the two amounts that the range depends on. */
function createPricing(price: string, minimum: string): PricingResults {
  return {
    ...REFERENCE,
    estimatedProjectPrice: createDecimal(price),
    minimumAcceptableOffer: createDecimal(minimum),
  };
}

function createRange(price: string, minimum: string, offer?: string) {
  return createSliderRange(
    createPricing(price, minimum),
    offer === undefined ? undefined : createDecimal(offer),
  );
}

function describeRange(range: ReturnType<typeof createSliderRange>) {
  return [
    getOfferAt(range, range.firstPosition).toFixed(2),
    getOfferAt(range, range.firstPosition + 1).toFixed(2),
    getOfferAt(range, range.lastPosition).toFixed(2),
    range.step.toFixed(2),
  ];
}

describe("AC-20.1: the range", () => {
  test("goes from $0.01 to $3,700.00 in steps of $10.00 for the reference inputs", () => {
    const range = createSliderRange(REFERENCE, createDecimal("2000"));

    expect(describeRange(range)).toEqual(["0.01", "10.00", "3700.00", "10.00"]);
    expect(range.end.toFixed(2)).toBe("3700.00");
  });

  test.each([
    // The largest of price, minimum, and offer sets the end.
    ["2463.15", "2000", undefined, "3700.00", "10.00"],
    ["2000", "2463.15", undefined, "3700.00", "10.00"],
    ["2000", "2000", "2463.15", "3700.00", "10.00"],
    // 1.5 times the amount is exactly 3,700, and one cent more.
    ["2466.66", "1", undefined, "3700.00", "10.00"],
    ["2466.67", "1", undefined, "3800.00", "10.00"],
    // Rounding up to the next power of ten makes the steps larger.
    ["6600", "1", undefined, "9900.00", "10.00"],
    ["6600.01", "1", undefined, "10000.00", "100.00"],
    // Steps and ends are never smaller than a cent.
    ["6.60", "1", undefined, "9.90", "0.01"],
    ["66.60", "1", undefined, "100.00", "1.00"],
    ["0.02", "0.01", undefined, "0.03", "0.01"],
    ["0.01", "0.01", undefined, "0.02", "0.01"],
    // It ends at the largest valid offer.
    ["66666666.67", "1", undefined, "100000000.00", "1000000.00"],
    ["1", "40002000000", "0.01", "100000000.00", "1000000.00"],
  ])(
    "with a price of %s, a minimum of %s, and an offer of %s, it ends at %s",
    (price, minimum, offer, end, step) => {
      const range = createRange(price, minimum, offer);

      expect(range.end.toFixed(2)).toBe(end);
      expect(range.step.toFixed(2)).toBe(step);
      expect(getOfferAt(range, range.lastPosition).toFixed(2)).toBe(end);
    },
  );

  test("starts with $0.01, and continues with $0.02 when a step is a cent", () => {
    expect(describeRange(createRange("6.60", "1"))).toEqual([
      "0.01",
      "0.02",
      "9.90",
      "0.01",
    ]);
  });
});

describe("the position of an offer", () => {
  const range = createSliderRange(REFERENCE, createDecimal("2000"));

  test.each([
    ["0.01", "0.01"],
    ["4.99", "0.01"],
    ["5", "10.00"],
    ["2000", "2000.00"],
    ["2254.99", "2250.00"],
    ["2259.26", "2260.00"],
    ["3700", "3700.00"],
    ["3700.01", "3700.00"],
    ["5000", "3700.00"],
  ])("AC-20.2, AC-20.3: %s is at %s", (offer, nearest) => {
    const position = findPosition(range, createDecimal(offer));

    expect(getOfferAt(range, position).toFixed(2)).toBe(nearest);
  });

  test("every position gives an offer that returns to the same position", () => {
    for (
      let position = range.firstPosition;
      position <= range.lastPosition;
      position += 1
    ) {
      expect(findPosition(range, getOfferAt(range, position))).toBe(position);
    }
  });
});
