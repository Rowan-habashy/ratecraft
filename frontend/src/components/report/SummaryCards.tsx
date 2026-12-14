import { KeyAmount } from "@/components/ui/key-amount";
import { cn } from "@/helpers/class-names";
import { formatMoney } from "@/helpers/formatting";
import type { OfferEvaluation, PricingResults } from "@/types/financial";

interface SummaryCardsProps {
  pricing: PricingResults;
  /** Undefined in a pricing-only report. */
  evaluation: OfferEvaluation | undefined;
}

/** The key figures of the report (OQ-26). */
export function SummaryCards({ pricing, evaluation }: SummaryCardsProps) {
  return (
    <div className="@container">
      <div
        className={cn(
          "grid grid-cols-1 gap-card sm:grid-cols-2",
          // The PDF is too narrow for four cards in a row.
          evaluation ? "lg:@min-[52rem]:grid-cols-4" : "lg:grid-cols-3",
        )}
      >
        <KeyAmount
          label="Minimum gross hourly rate"
          amount={formatMoney(pricing.minimumHourlyRate)}
          explanation="The lowest rate to charge, before commission."
        />
        <KeyAmount
          label="Estimated project price"
          amount={formatMoney(pricing.estimatedProjectPrice)}
          explanation="The price to quote, with contingency."
        />
        <KeyAmount
          label="Minimum acceptable offer"
          amount={formatMoney(pricing.minimumAcceptableOffer)}
          explanation="The lowest offer that meets your target."
          isEmphasized
        />
        {evaluation && (
          <KeyAmount
            label="Effective hourly earnings"
            amount={formatMoney(evaluation.results.effectiveHourlyEarnings)}
            explanation="What you would keep for each hour of this offer."
          />
        )}
      </div>
    </div>
  );
}
