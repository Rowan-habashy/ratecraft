import type { Decimal } from "decimal.js";

import {
  createDecimal,
  divide,
  roundDownToTenth,
  roundToNearestCent,
  roundUpToCent,
} from "@/helpers/decimal";
import type {
  OfferResults,
  PricingInputs,
  PricingResults,
  RateInputs,
  RateResults,
} from "@/types/financial";

const ONE = createDecimal("1");
const ONE_HUNDRED = createDecimal("100");

function toFraction(percent: Decimal): Decimal {
  return divide(percent, ONE_HUNDRED);
}

/** The part of a payment that is left after commission: `1 − c`. */
function getShareAfterCommission({ commissionPercent }: RateInputs): Decimal {
  return ONE.minus(toFraction(commissionPercent));
}

/** The income and monthly expenses that billable hours must cover: `I + X`. */
function getMonthlyNeed({
  monthlyIncome,
  monthlyExpenses,
}: RateInputs): Decimal {
  return monthlyIncome.plus(monthlyExpenses);
}

/** Needs only the inputs of step 1, so that they give a result before the project is described. */
export function calculateRateResults(inputs: RateInputs): RateResults {
  const monthlyNeed = getMonthlyNeed(inputs);

  return {
    // BR-01
    targetHourlyEarnings: divide(monthlyNeed, inputs.billableHours),
    // BR-02
    minimumHourlyRate: roundUpToCent(
      divide(
        monthlyNeed,
        inputs.billableHours.times(getShareAfterCommission(inputs)),
      ),
    ),
  };
}

/** BR-15. Needs no project input, so the warning can appear as soon as the rate is entered. */
export function isRateBelowMinimum(
  hourlyRate: Decimal,
  minimumHourlyRate: Decimal,
): boolean {
  return hourlyRate.lessThan(minimumHourlyRate);
}

// BR-11, written with a single division. The shorter form with the target can add a false cent (AC-07.6).
function calculateMinimumAcceptableOffer(inputs: PricingInputs): Decimal {
  const { billableHours, projectHours, projectExpenses } = inputs;

  return roundUpToCent(
    divide(
      getMonthlyNeed(inputs)
        .times(projectHours)
        .plus(projectExpenses.times(billableHours)),
      billableHours.times(getShareAfterCommission(inputs)),
    ),
  );
}

export function calculatePricingResults(inputs: PricingInputs): PricingResults {
  const { existingRate, projectHours, contingencyPercent, projectExpenses } =
    inputs;
  const rateResults = calculateRateResults(inputs);
  const { minimumHourlyRate } = rateResults;

  // BR-03
  const appliedHourlyRate = existingRate ?? minimumHourlyRate;
  // BR-04
  const laborCharge = roundUpToCent(appliedHourlyRate.times(projectHours));
  // BR-05
  const contingencyCharge = roundUpToCent(
    laborCharge.times(toFraction(contingencyPercent)),
  );
  // BR-06, which is also the break-even offer (BR-12)
  const expenseRecovery = roundUpToCent(
    divide(projectExpenses, getShareAfterCommission(inputs)),
  );
  // BR-07
  const estimatedProjectPrice = laborCharge
    .plus(contingencyCharge)
    .plus(expenseRecovery);
  const minimumAcceptableOffer = calculateMinimumAcceptableOffer(inputs);

  return {
    ...rateResults,
    appliedHourlyRate,
    appliedRateSource: existingRate ? "existing" : "minimum",
    laborCharge,
    contingencyCharge,
    expenseRecovery,
    estimatedProjectPrice,
    minimumAcceptableOffer,
    // BR-15
    isRateBelowMinimum: isRateBelowMinimum(
      appliedHourlyRate,
      minimumHourlyRate,
    ),
    isPriceBelowMinimumOffer: estimatedProjectPrice.lessThan(
      minimumAcceptableOffer,
    ),
  };
}

/** What the customer would have to add to reach the minimum (AC-07.5). Undefined when nothing is missing. */
export function calculateMissingAmount(
  offer: Decimal,
  minimumAcceptableOffer: Decimal,
): Decimal | undefined {
  return offer.lessThan(minimumAcceptableOffer)
    ? minimumAcceptableOffer.minus(offer)
    : undefined;
}

/** Used for the original offer and, unchanged, for a simulated one (BR-17). */
export function calculateOfferResults(
  inputs: PricingInputs,
  offer: Decimal,
): OfferResults {
  const { billableHours, commissionPercent, projectHours, projectExpenses } =
    inputs;

  // BR-08
  const commission = roundToNearestCent(
    offer.times(toFraction(commissionPercent)),
  );
  // BR-09
  const netEarnings = offer.minus(commission).minus(projectExpenses);
  const exactNetEarnings = offer
    .times(getShareAfterCommission(inputs))
    .minus(projectExpenses);

  return {
    offer,
    commission,
    netEarnings,
    exactNetEarnings,
    // BR-10
    effectiveHourlyEarnings: divide(exactNetEarnings, projectHours),
    // BR-14: F ÷ T × 100 with a single division. Dividing F by T can show 49.9% instead of 50.0%.
    targetAchievementPercent: roundDownToTenth(
      divide(
        exactNetEarnings.times(billableHours).times(ONE_HUNDRED),
        projectHours.times(getMonthlyNeed(inputs)),
      ),
    ),
  };
}
