import type { Decimal } from "decimal.js";

import { INPUT_LIMITS } from "@/constants/input-limits";
import {
  createDecimal,
  roundUpToCent,
  roundUpToTwoDigits,
} from "@/helpers/decimal";
import type { PricingResults } from "@/types/financial";

const SMALLEST_OFFER = createDecimal(INPUT_LIMITS.offer.min);
const LARGEST_OFFER = createDecimal(INPUT_LIMITS.offer.max);
const SPACE_ABOVE_LARGEST = createDecimal("1.5");
const CENT = createDecimal("0.01");

/** The offers that the slider can reach (OQ-42). Its positions are whole numbers, so every amount is exact. */
export interface SliderRange {
  /** A multiple of the step. */
  end: Decimal;
  step: Decimal;
  firstPosition: number;
  lastPosition: number;
}

function getLarger(first: Decimal, second: Decimal): Decimal {
  return first.greaterThan(second) ? first : second;
}

function getSmaller(first: Decimal, second: Decimal): Decimal {
  return first.lessThan(second) ? first : second;
}

/** A tenth of the unit of the second digit: $10 for an end of $3,700. */
export function getOfferStep(end: Decimal): Decimal {
  return getLarger(createDecimal(`1e${end.e - 2}`), CENT);
}

/** It does not depend on the simulated offer, so it stays the same while the slider moves. */
export function createSliderRange(
  { estimatedProjectPrice, minimumAcceptableOffer }: PricingResults,
  originalOffer: Decimal | undefined,
): SliderRange {
  const largestAmount = [minimumAcceptableOffer, originalOffer].reduce<Decimal>(
    (largest, amount) => (amount ? getLarger(largest, amount) : largest),
    estimatedProjectPrice,
  );
  const end = getSmaller(
    roundUpToCent(roundUpToTwoDigits(largestAmount.times(SPACE_ABOVE_LARGEST))),
    LARGEST_OFFER,
  );
  const step = getOfferStep(end);

  return {
    end,
    step,
    // The first position is the smallest offer instead of zero. With steps of a cent, it is the first step.
    firstPosition: SMALLEST_OFFER.dividedToIntegerBy(step).toNumber(),
    lastPosition: end.dividedToIntegerBy(step).toNumber(),
  };
}

export function getOfferAt({ step }: SliderRange, position: number): Decimal {
  return getLarger(step.times(createDecimal(String(position))), SMALLEST_OFFER);
}

/** The nearest position. An offer beyond the range is at the end (AC-20.3). */
export function findPosition(
  { step, lastPosition }: SliderRange,
  offer: Decimal,
): number {
  return Math.min(offer.dividedBy(step).round().toNumber(), lastPosition);
}
