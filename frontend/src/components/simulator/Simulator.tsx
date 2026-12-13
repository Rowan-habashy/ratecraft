import { type SubmitEvent, useState } from "react";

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

  /** Results appear while typing, so Enter only shows what is wrong. */
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitted(true);
  }

  return (
    <>
      <Card>
        <form
          noValidate
          onSubmit={handleSubmit}
          className="flex max-w-form flex-col items-start gap-4"
        >
          <div className="w-full">
            <TextField
              name="simulatedOffer"
              label="Simulated offer"
              prefix="$"
              help="Try another amount before you reply to the customer. Your report does not change."
              value={text}
              error={error}
              isSubmitted={isSubmitted}
              onChange={(newText) =>
                dispatch({ type: "simulated-offer-changed", text: newText })
              }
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
        </form>
      </Card>
      {simulation ? (
        <SimulationResults
          inputs={inputs}
          pricing={pricing}
          original={original}
          simulation={simulation}
        />
      ) : (
        <p>
          {original
            ? `Enter an amount other than ${formatMoney(original.results.offer)} to compare it with the original offer.`
            : "Enter an amount to see what you would earn and whether it meets your target."}
        </p>
      )}
      <Announcement
        text={simulation ? `Simulated. ${describeOutcome(simulation)}` : ""}
      />
    </>
  );
}
