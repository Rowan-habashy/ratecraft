import { type SubmitEvent, useState } from "react";

import { OfferSlider } from "@/components/simulator/OfferSlider";
import { SimulationCharts } from "@/components/simulator/SimulationCharts";
import { SimulationResults } from "@/components/simulator/SimulationResults";
import { Announcement } from "@/components/ui/announcement";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TextField } from "@/components/ui/text-field";
import { describeOutcome, formatMoney } from "@/helpers/formatting";
import { useSessionDispatch } from "@/hooks/useSessionDispatch";
import { useSimulatedOffer } from "@/hooks/useSimulatedOffer";
import type {
  OfferEvaluation,
  PricingInputs,
  PricingResults,
} from "@/types/financial";

const CENT_PLACES = 2;

interface SimulatorProps {
  inputs: PricingInputs;
  pricing: PricingResults;
  /** Undefined in a pricing-only report. */
  original: OfferEvaluation | undefined;
  /** Undefined while no simulation is active (BR-17). */
  simulation: OfferEvaluation | undefined;
}

/** Tries another offer. Nothing here can change the original inputs or results (INV-12). */
export function Simulator({
  inputs,
  pricing,
  original,
  simulation,
}: SimulatorProps) {
  const { dispatch } = useSessionDispatch();
  const { text, error } = useSimulatedOffer();
  const [isSubmitted, setIsSubmitted] = useState(false);

  function changeOffer(newText: string) {
    dispatch({ type: "simulated-offer-changed", text: newText });
  }

  /** Results appear while typing, so Enter only shows what is wrong. */
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitted(true);
  }

  const hint = !simulation && (
    <p>
      {original
        ? `Enter an amount other than ${formatMoney(original.results.offer)} to compare it with the original offer.`
        : "Enter an amount to see what you would earn and whether it meets your target."}
    </p>
  );

  return (
    <>
      <Card className="flex flex-col items-start gap-4">
        <div className="grid w-full grid-cols-1 gap-x-12 gap-y-4 lg:grid-cols-2">
          <form noValidate onSubmit={handleSubmit}>
            <TextField
              name="simulatedOffer"
              label="Simulated offer"
              prefix="$"
              help="Try another amount before you reply to the customer. Your report does not change."
              value={text}
              error={error}
              isSubmitted={isSubmitted}
              onChange={changeOffer}
            />
          </form>
          {/* Outside the form, where its hidden field would stop Enter from working. */}
          <OfferSlider
            pricing={pricing}
            originalOffer={original?.results.offer}
            simulatedOffer={simulation?.results.offer}
            onChange={(offer) => changeOffer(offer.toFixed(CENT_PLACES))}
          />
        </div>
        <Button
          variant="secondary"
          // Leaving the field can show an error, which moves the button away before the click is complete.
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => dispatch({ type: "simulation-reset" })}
        >
          Reset
        </Button>
      </Card>
      {(original ?? simulation) ? (
        <SimulationCharts
          inputs={inputs}
          pricing={pricing}
          original={original}
          simulation={simulation}
        >
          {hint}
        </SimulationCharts>
      ) : (
        hint
      )}
      {simulation && (
        <SimulationResults
          inputs={inputs}
          pricing={pricing}
          original={original}
          simulation={simulation}
        />
      )}
      <Announcement
        text={simulation ? `Simulated. ${describeOutcome(simulation)}` : ""}
      />
    </>
  );
}
