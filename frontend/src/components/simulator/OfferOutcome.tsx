import { EarningsBreakdown } from "@/components/report/EarningsBreakdown";
import { Recommendation } from "@/components/report/Recommendation";
import { KeyAmount } from "@/components/ui/key-amount";
import {
  formatTargetAchievement,
  formatTargetHourlyEarnings,
} from "@/helpers/formatting";
import type {
  OfferEvaluation,
  PricingInputs,
  PricingResults,
} from "@/types/financial";

interface OfferOutcomeProps {
  inputs: PricingInputs;
  pricing: PricingResults;
  evaluation: OfferEvaluation;
  offerLabel?: string;
}

/** Everything that follows from one offer, the decision first, in the same order for the original and the simulated one. */
export function OfferOutcome({
  inputs,
  pricing,
  evaluation,
  offerLabel,
}: OfferOutcomeProps) {
  const { results } = evaluation;

  return (
    <>
      <Recommendation evaluation={evaluation} pricing={pricing} />
      <KeyAmount
        label="Target achievement"
        amount={formatTargetAchievement(results.targetAchievementPercent)}
        explanation={`Effective hourly earnings, compared with your target of ${formatTargetHourlyEarnings(pricing.targetHourlyEarnings)}.`}
      />
      <EarningsBreakdown
        inputs={inputs}
        results={results}
        offerLabel={offerLabel}
      />
    </>
  );
}
