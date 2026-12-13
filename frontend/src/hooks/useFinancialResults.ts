import type { Decimal } from "decimal.js";
import { useMemo } from "react";

import {
  calculateOfferResults,
  calculatePricingResults,
  calculateRateResults,
} from "@/helpers/calculations";
import { getRecommendation } from "@/helpers/recommendation";
import { useSession } from "@/hooks/useSession";
import {
  pricingInputsSchema,
  rateInputsSchema,
  validateField,
  validateInputs,
} from "@/schemas/input-schemas";
import type {
  FinancialResults,
  OfferEvaluation,
  PricingInputs,
  PricingResults,
} from "@/types/financial";
import type { InputDrafts } from "@/types/inputs";

type OriginalResults = Omit<FinancialResults, "simulatedOffer">;

function evaluateOffer(
  inputs: PricingInputs,
  pricing: PricingResults,
  offer: Decimal,
): OfferEvaluation {
  const results = calculateOfferResults(inputs, offer);

  return { results, recommendation: getRecommendation(pricing, results) };
}

function deriveOriginalResults(drafts: InputDrafts): OriginalResults {
  const rateInputs = validateInputs(rateInputsSchema, drafts);
  const rates = rateInputs.isValid
    ? calculateRateResults(rateInputs.values)
    : undefined;
  const inputs = validateInputs(pricingInputsSchema, drafts);

  if (!inputs.isValid) {
    return {
      rates,
      pricingInputs: undefined,
      pricing: undefined,
      originalOffer: undefined,
    };
  }

  const pricingInputs = inputs.values;
  const pricing = calculatePricingResults(pricingInputs);
  const offer = validateField("offer", drafts.offer);

  return {
    rates,
    pricingInputs,
    pricing,
    originalOffer:
      offer.isValid && offer.value
        ? evaluateOffer(pricingInputs, pricing, offer.value)
        : undefined,
  };
}

/** BR-17. Amounts are compared as numbers, so 2000 and 2000.00 are the same offer. */
function deriveSimulation(
  { pricingInputs, pricing, originalOffer }: OriginalResults,
  simulatedText: string | undefined,
): OfferEvaluation | undefined {
  if (!pricingInputs || !pricing || simulatedText === undefined) {
    return undefined;
  }

  const offer = validateField("offer", simulatedText);

  if (
    !offer.isValid ||
    !offer.value ||
    originalOffer?.results.offer.equals(offer.value)
  ) {
    return undefined;
  }

  return evaluateOffer(pricingInputs, pricing, offer.value);
}

/** Use it once for each page, and pass the results down. */
export function useFinancialResults(): FinancialResults {
  const { inputs, simulatedOffer } = useSession().session;
  // Separate, so that a simulation never recreates the original results (INV-12).
  const original = useMemo(() => deriveOriginalResults(inputs), [inputs]);
  const simulation = useMemo(
    () => deriveSimulation(original, simulatedOffer),
    [original, simulatedOffer],
  );

  return { ...original, simulatedOffer: simulation };
}
