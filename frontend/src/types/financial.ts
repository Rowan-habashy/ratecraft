import type { Decimal } from "decimal.js";

/** Valid inputs of step 1. Percentages are as entered: 10 means 10%. */
export interface RateInputs {
  monthlyIncome: Decimal;
  monthlyExpenses: Decimal;
  billableHours: Decimal;
  commissionPercent: Decimal;
}

/** Valid inputs of steps 1 and 2. */
export interface PricingInputs extends RateInputs {
  /** Absent when the freelancer has no existing rate. */
  existingRate: Decimal | undefined;
  projectHours: Decimal;
  contingencyPercent: Decimal;
  projectExpenses: Decimal;
}

export interface RateResults {
  /** Exact. Rounded only for display. */
  targetHourlyEarnings: Decimal;
  minimumHourlyRate: Decimal;
}

export interface PricingResults extends RateResults {
  appliedHourlyRate: Decimal;
  appliedRateSource: "existing" | "minimum";
  laborCharge: Decimal;
  contingencyCharge: Decimal;
  /** Also the break-even offer (BR-12). */
  expenseRecovery: Decimal;
  estimatedProjectPrice: Decimal;
  minimumAcceptableOffer: Decimal;
  isRateBelowMinimum: boolean;
  isPriceBelowMinimumOffer: boolean;
}

export interface OfferResults {
  offer: Decimal;
  commission: Decimal;
  /** The displayed amount: offer − commission − project expenses. It can differ from the exact value by a cent. */
  netEarnings: Decimal;
  /** Used for decisions and never displayed. */
  exactNetEarnings: Decimal;
  /** Exact. Rounded only for display. */
  effectiveHourlyEarnings: Decimal;
  /** Percentage, already rounded down to one decimal. */
  targetAchievementPercent: Decimal;
}

export interface Recommendation {
  decision: "consider-rejecting" | "negotiate" | "consider-accepting";
  /** The amount that the offer is compared with in the explanation. */
  threshold: "break-even-offer" | "minimum-acceptable-offer";
  /** Distance between the offer and the threshold, never negative. */
  gap: Decimal;
}

/** An original or simulated offer with everything that follows from it. */
export interface OfferEvaluation {
  results: OfferResults;
  recommendation: Recommendation;
  /** Undefined when the offer reaches the minimum acceptable offer. */
  missingAmount: Decimal | undefined;
}

/** An existing rate that is below the minimum (BR-15). */
export interface LowRate {
  existingRate: Decimal;
  minimumHourlyRate: Decimal;
}

/** Each part is undefined when an input that it needs is missing or invalid (INV-13). */
export interface FinancialResults {
  rates: RateResults | undefined;
  /** Present only when the rate is too low. Needs no input about the project. */
  lowRate: LowRate | undefined;
  pricingInputs: PricingInputs | undefined;
  pricing: PricingResults | undefined;
  originalOffer: OfferEvaluation | undefined;
  /** Present only while a simulation is active (BR-17). */
  simulatedOffer: OfferEvaluation | undefined;
}
