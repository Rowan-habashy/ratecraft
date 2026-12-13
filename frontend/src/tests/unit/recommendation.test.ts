import { expect, test } from "vitest";

import {
  calculateOfferResults,
  calculatePricingResults,
} from "@/helpers/calculations";
import { createDecimal } from "@/helpers/decimal";
import { getRecommendation } from "@/helpers/recommendation";
import { createInputs } from "@/tests/setup/financial-inputs";

function recommend(
  offer: string,
  changes?: Parameters<typeof createInputs>[0],
) {
  const inputs = createInputs(changes);
  const { decision, threshold, gap } = getRecommendation(
    calculatePricingResults(inputs),
    calculateOfferResults(inputs, createDecimal(offer)),
  );

  return [decision, threshold, gap.toFixed(2)];
}

// Gaps are the difference between the offer and $222.23 or $2,259.26.
test.each([
  ["AC-06.1", "200.00", "consider-rejecting", "break-even-offer", "22.23"],
  [
    "AC-06.2 and AC-06.9",
    "222.22",
    "consider-rejecting",
    "break-even-offer",
    "0.01",
  ],
  ["AC-06.3", "222.23", "negotiate", "minimum-acceptable-offer", "2037.03"],
  [
    "AC-06.4 and AC-07.5",
    "2000.00",
    "negotiate",
    "minimum-acceptable-offer",
    "259.26",
  ],
  [
    "AC-06.5 and AC-06.9",
    "2259.25",
    "negotiate",
    "minimum-acceptable-offer",
    "0.01",
  ],
  [
    "AC-06.6",
    "2259.26",
    "consider-accepting",
    "minimum-acceptable-offer",
    "0.00",
  ],
  [
    "AC-06.7",
    "2500.00",
    "consider-accepting",
    "minimum-acceptable-offer",
    "240.74",
  ],
  [
    "AC-14.1",
    "2400.00",
    "consider-accepting",
    "minimum-acceptable-offer",
    "140.74",
  ],
])("%s an offer of $%s gives %s", (_name, offer, ...expected) => {
  expect(recommend(offer)).toEqual(expected);
});

test("AC-06.12 a very small offer without expenses gives negotiate", () => {
  expect(recommend("0.01", { projectExpenses: "0" })[0]).toBe("negotiate");
});

test("BR-13 an offer that leaves exactly nothing is not rejected", () => {
  expect(
    recommend("200.00", { commissionPercent: "0", projectExpenses: "200" })[0],
  ).toBe("negotiate");
});

test("AC-02.2 and AC-02.3 a higher target changes the recommendation", () => {
  expect(recommend("2500", { monthlyIncome: "6000" })[0]).toBe("negotiate");
  expect(recommend("2500", { billableHours: "100" })[0]).toBe("negotiate");
});
