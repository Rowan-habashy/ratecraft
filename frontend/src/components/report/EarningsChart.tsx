import { ChartCard } from "@/components/report/ChartCard";
import { HorizontalBars } from "@/components/report/HorizontalBars";
import type { ChartBar } from "@/helpers/chart-data";
import { formatMoney } from "@/helpers/formatting";
import type { OfferResults, PricingInputs } from "@/types/financial";

interface EarningsChartProps {
  bars: ChartBar[];
  inputs: PricingInputs;
  results: OfferResults;
}

/** A net loss is on the other side of the zero line (OQ-35). */
export function EarningsChart({ bars, inputs, results }: EarningsChartProps) {
  return (
    <ChartCard
      title="Where the offer goes"
      summary={`Bar chart: after platform commission of ${formatMoney(results.commission)} and project expenses of ${formatMoney(inputs.projectExpenses)}, net project earnings are ${formatMoney(results.netEarnings)}.`}
    >
      <HorizontalBars bars={bars} />
    </ChartCard>
  );
}
