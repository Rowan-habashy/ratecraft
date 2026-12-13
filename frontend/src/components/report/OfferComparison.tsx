import { Breakdown, BreakdownRow } from "@/components/report/Breakdown";
import { formatMoney } from "@/helpers/formatting";
import type { OfferEvaluation, PricingResults } from "@/types/financial";

interface OfferComparisonProps {
  pricing: PricingResults;
  /** Undefined in a pricing-only report. */
  evaluation: OfferEvaluation | undefined;
}

/** Amounts that are easy to confuse, always with these names and in this order. */
export function OfferComparison({ pricing, evaluation }: OfferComparisonProps) {
  return (
    <>
      <Breakdown>
        <BreakdownRow
          label="Estimated project price"
          value={formatMoney(pricing.estimatedProjectPrice)}
        >
          What to quote. It includes contingency for unexpected work.
        </BreakdownRow>
        {evaluation && (
          <BreakdownRow
            label="Customer offer"
            value={formatMoney(evaluation.results.offer)}
          >
            What the customer would pay, before commission.
          </BreakdownRow>
        )}
        <BreakdownRow
          label="Minimum acceptable offer"
          value={formatMoney(pricing.minimumAcceptableOffer)}
        >
          The lowest offer that meets your target. It does not include
          contingency, so it leaves no margin for extra work.
        </BreakdownRow>
      </Breakdown>
      {evaluation?.missingAmount && (
        <p>
          This offer needs{" "}
          <span className="font-semibold whitespace-nowrap tabular-nums">
            {formatMoney(evaluation.missingAmount)}
          </span>{" "}
          more to reach your minimum acceptable offer.
        </p>
      )}
    </>
  );
}
