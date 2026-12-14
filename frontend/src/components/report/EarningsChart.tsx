import { memo } from "react";
import { ChartCard } from "@/components/report/ChartCard";
import { HorizontalBars } from "@/components/report/HorizontalBars";
import type { ChartBar } from "@/helpers/chart-data";
import { formatMoney } from "@/helpers/formatting";
import type { OfferResults, PricingInputs } from "@/types/financial";

interface EarningsChartProps {
  steps: ChartBar[];
  inputs: PricingInputs;
  results: OfferResults;
}

/** A waterfall from the offer to the net earnings. A net loss is on the other side of the zero line (OQ-35). */
// It skips rendering while the simulator changes, because drawing a chart is slow (AC-20.8).
export const EarningsChart = memo(function EarningsChart({
  steps,
  inputs,
  results,
}: EarningsChartProps) {
  return (
    <ChartCard
      title="Where the offer goes"
      summary={`Waterfall chart: from the offer of ${formatMoney(results.offer)}, after platform commission of ${formatMoney(results.commission)} and project expenses of ${formatMoney(inputs.projectExpenses)}, net project earnings are ${formatMoney(results.netEarnings)}.`}
    >
      <HorizontalBars bars={steps} areSteps />
    </ChartCard>
  );
});
