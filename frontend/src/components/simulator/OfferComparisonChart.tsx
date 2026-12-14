import { useMemo } from "react";

import { ChartCard } from "@/components/report/ChartCard";
import { HorizontalBars } from "@/components/report/HorizontalBars";
import { createSimulationBars } from "@/helpers/chart-data";
import { formatMoney } from "@/helpers/formatting";
import type { OfferResults } from "@/types/financial";

interface OfferComparisonChartProps {
  original: OfferResults;
  simulated: OfferResults;
}

/** Only for two offers. Without an original one, there is nothing to compare (BR-16). */
export function OfferComparisonChart({
  original,
  simulated,
}: OfferComparisonChartProps) {
  const bars = useMemo(
    () => createSimulationBars(original, simulated),
    [original, simulated],
  );

  return (
    <ChartCard
      title="Original and simulated"
      summary={`Bar chart: the original offer of ${formatMoney(original.offer)} leaves net project earnings of ${formatMoney(original.netEarnings)}. The simulated offer of ${formatMoney(simulated.offer)} leaves ${formatMoney(simulated.netEarnings)}.`}
    >
      <HorizontalBars bars={bars} />
    </ChartCard>
  );
}
