import { memo } from "react";
import { ChartCard } from "@/components/report/ChartCard";
import { HorizontalBars } from "@/components/report/HorizontalBars";
import type { ChartBar } from "@/helpers/chart-data";
import { formatMoney } from "@/helpers/formatting";
import type { OfferEvaluation, PricingResults } from "@/types/financial";

interface ComparedAmounts {
  pricing: PricingResults;
  /** Undefined in a pricing-only report. */
  evaluation: OfferEvaluation | undefined;
}

interface ComparisonChartProps extends ComparedAmounts {
  bars: ChartBar[];
}

function describeComparison({ pricing, evaluation }: ComparedAmounts): string {
  const price = formatMoney(pricing.estimatedProjectPrice);
  const minimum = formatMoney(pricing.minimumAcceptableOffer);

  if (!evaluation) {
    return `Bar chart: the estimated project price of ${price} beside the minimum acceptable offer of ${minimum}.`;
  }

  const offer = formatMoney(evaluation.results.offer);
  const relation = evaluation.missingAmount ? "is below" : "reaches";

  return `Bar chart: the customer offer of ${offer} ${relation} the minimum acceptable offer of ${minimum}. The estimated project price is ${price}.`;
}

// It skips rendering while the simulator changes, because drawing a chart is slow (AC-20.8).
export const ComparisonChart = memo(function ComparisonChart({
  bars,
  pricing,
  evaluation,
}: ComparisonChartProps) {
  return (
    <ChartCard
      title="How the amounts compare"
      summary={describeComparison({ pricing, evaluation })}
    >
      <HorizontalBars bars={bars} />
    </ChartCard>
  );
});
