import { FlaskConical } from "lucide-react";
import { useId } from "react";

import { OfferOutcome } from "@/components/simulator/OfferOutcome";
import { Badge } from "@/components/ui/badge";
import type {
  OfferEvaluation,
  PricingInputs,
  PricingResults,
} from "@/types/financial";

interface SimulationResultsProps {
  inputs: PricingInputs;
  pricing: PricingResults;
  /** Undefined in a pricing-only report, which has nothing to compare with. */
  original: OfferEvaluation | undefined;
  simulation: OfferEvaluation;
}

/** The simulated outcome, beside the original one. It comes first, so that it is near the field on a small screen. It has no controls, so that the PDF can show it too. */
export function SimulationResults({
  inputs,
  pricing,
  original,
  simulation,
}: SimulationResultsProps) {
  const id = useId();

  return (
    <div className="@container grid grid-cols-1 items-start gap-card lg:grid-cols-2">
      {/* With very large text on a small screen, the cards need the whole width. */}
      <div
        role="group"
        aria-labelledby={`${id}-simulated`}
        className="flex flex-col gap-4 rounded-card border border-dashed border-information bg-information-tint p-2 sm:p-card @max-[12rem]:px-0"
      >
        <Badge
          id={`${id}-simulated`}
          variant="information"
          className="self-start"
        >
          <FlaskConical aria-hidden="true" className="size-icon-small" />
          Simulated
        </Badge>
        <OfferOutcome
          inputs={inputs}
          pricing={pricing}
          evaluation={simulation}
          offerLabel="Simulated offer"
        />
      </div>
      {original && (
        // The space above lines its cards up with the simulated ones, which have an edge around them.
        <div
          role="group"
          aria-labelledby={`${id}-original`}
          className="flex flex-col gap-4 border-y border-transparent lg:pt-card"
        >
          <Badge id={`${id}-original`} className="self-start">
            Original
          </Badge>
          <OfferOutcome
            inputs={inputs}
            pricing={pricing}
            evaluation={original}
          />
        </div>
      )}
    </div>
  );
}
