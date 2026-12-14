import type { ReactNode } from "react";

import { OfferComparisonChart } from "@/components/simulator/OfferComparisonChart";
import { OfferLineChart } from "@/components/simulator/OfferLineChart";
import { cn } from "@/helpers/class-names";
import type {
  OfferEvaluation,
  PricingInputs,
  PricingResults,
} from "@/types/financial";

interface SimulationChartsProps {
  inputs: PricingInputs;
  pricing: PricingResults;
  original: OfferEvaluation | undefined;
  simulation: OfferEvaluation | undefined;
  /** In the place of the comparison while there is none, so that the line keeps its size. */
  children?: ReactNode;
}

/** The only charts with simulated values (OQ-41). They have no controls, so that the PDF can show them too. */
export function SimulationCharts({
  inputs,
  pricing,
  original,
  simulation,
  children,
}: SimulationChartsProps) {
  const comparison =
    original && simulation ? (
      <OfferComparisonChart
        original={original.results}
        simulated={simulation.results}
      />
    ) : (
      children
    );

  return (
    <div
      className={cn(
        "grid grid-cols-1 items-start gap-card",
        comparison && "lg:grid-cols-2",
      )}
    >
      <OfferLineChart
        inputs={inputs}
        pricing={pricing}
        original={original}
        simulation={simulation}
      />
      {comparison}
    </div>
  );
}
