import type { ReactNode } from "react";

import { LowPriceWarning } from "@/components/report/LowPriceWarning";
import { PriceBreakdown } from "@/components/report/PriceBreakdown";
import { KeyAmount } from "@/components/ui/key-amount";
import { StepResults } from "@/components/wizard/StepResults";
import { LOW_PRICE_TITLE } from "@/constants/warning-titles";
import { formatMoney } from "@/helpers/formatting";
import type { PricingInputs, PricingResults } from "@/types/financial";

interface ProjectSummaryProps {
  /** Undefined while an input is missing or invalid, like the results. */
  pricingInputs: PricingInputs | undefined;
  pricing: PricingResults | undefined;
  /** The warning that is shown beside the rate, to announce it together with the results. */
  rateWarning: string | undefined;
  hint: ReactNode;
}

function describePricing(pricing: PricingResults): string {
  return [
    `Estimated project price: ${formatMoney(pricing.estimatedProjectPrice)}.`,
    `Minimum acceptable offer: ${formatMoney(pricing.minimumAcceptableOffer)}.`,
    pricing.isPriceBelowMinimumOffer && `Warning: ${LOW_PRICE_TITLE}.`,
  ]
    .filter(Boolean)
    .join(" ");
}

export function ProjectSummary({
  pricingInputs,
  pricing,
  rateWarning,
  hint,
}: ProjectSummaryProps) {
  return (
    <StepResults
      title="Your project price"
      hint={hint}
      announcement={[
        rateWarning && `Warning: ${rateWarning}.`,
        pricing && describePricing(pricing),
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {pricingInputs && pricing ? (
        <>
          <PriceBreakdown inputs={pricingInputs} pricing={pricing} />
          {pricing.isPriceBelowMinimumOffer && (
            <LowPriceWarning pricing={pricing} />
          )}
          <KeyAmount
            label="Minimum acceptable offer"
            amount={formatMoney(pricing.minimumAcceptableOffer)}
            explanation="The lowest customer offer that meets your target. It does not include contingency, so it leaves no margin for extra work."
          />
        </>
      ) : undefined}
    </StepResults>
  );
}
