import type { ReactNode } from "react";

import { PriceBreakdown } from "@/components/report/PriceBreakdown";
import { KeyAmount } from "@/components/ui/key-amount";
import { Message } from "@/components/ui/message";
import { StepResults } from "@/components/wizard/StepResults";
import { formatMoney } from "@/helpers/formatting";
import type { PricingInputs, PricingResults } from "@/types/financial";

const PRICE_WARNING = "This price is below your minimum acceptable offer";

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
    pricing.isPriceBelowMinimumOffer && `Warning: ${PRICE_WARNING}.`,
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
            <Message
              variant="warning"
              title={PRICE_WARNING}
              isAnnounced={false}
            >
              <p>
                The estimated price is{" "}
                {formatMoney(pricing.estimatedProjectPrice)}, but you need at
                least {formatMoney(pricing.minimumAcceptableOffer)} to meet your
                target.
              </p>
            </Message>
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
