import { Recommendation } from "@/components/report/Recommendation";
import { KeyAmount } from "@/components/ui/key-amount";
import {
  type StepField,
  StepForm,
  type StepProps,
} from "@/components/wizard/StepForm";
import { StepResults } from "@/components/wizard/StepResults";
import { INPUT_LABELS } from "@/constants/input-labels";
import { RECOMMENDATION_TITLES } from "@/constants/recommendation-titles";
import { formatHours, formatMoney } from "@/helpers/formatting";
import type {
  OfferEvaluation,
  PricingInputs,
  PricingResults,
} from "@/types/financial";

const FIELDS: StepField[] = [
  {
    name: "offer",
    label: `${INPUT_LABELS.offer} (optional)`,
    prefix: "$",
    help: "The total that the customer would pay, before commission. Leave it blank if you have no offer yet.",
  },
];

interface OfferStepProps extends StepProps {
  pricingInputs: PricingInputs | undefined;
  pricing: PricingResults | undefined;
  /** Undefined while the offer is blank or invalid. */
  evaluation: OfferEvaluation | undefined;
}

function describeEvaluation({
  results,
  recommendation,
}: OfferEvaluation): string {
  return `Net project earnings: ${formatMoney(results.netEarnings)}. Effective hourly earnings: ${formatMoney(results.effectiveHourlyEarnings)}. Recommendation: ${RECOMMENDATION_TITLES[recommendation.decision]}.`;
}

export function OfferStep({
  pricingInputs,
  pricing,
  evaluation,
  ...stepProps
}: OfferStepProps) {
  return (
    <StepForm fields={FIELDS} {...stepProps}>
      <StepResults
        title="Your earnings"
        hint="Enter an offer to see what you would earn and whether it meets your target. You can also continue without one."
        announcement={evaluation ? describeEvaluation(evaluation) : ""}
      >
        {pricingInputs && pricing && evaluation ? (
          <>
            <div className="grid grid-cols-1 gap-card sm:grid-cols-2">
              <KeyAmount
                label="Net project earnings"
                amount={formatMoney(evaluation.results.netEarnings)}
                explanation="What you would keep from this offer after commission and project expenses, before taxes."
              />
              <KeyAmount
                label="Effective hourly earnings"
                amount={formatMoney(evaluation.results.effectiveHourlyEarnings)}
                explanation={`What you would keep for each hour, based on ${formatHours(pricingInputs.projectHours)} from step 2.`}
              />
            </div>
            <Recommendation evaluation={evaluation} pricing={pricing} />
          </>
        ) : undefined}
      </StepResults>
    </StepForm>
  );
}
