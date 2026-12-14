import type { Decimal } from "decimal.js";
import { useMemo } from "react";

import { Slider } from "@/components/ui/slider";
import { formatMoney } from "@/helpers/formatting";
import {
  createSliderRange,
  findPosition,
  getOfferAt,
} from "@/helpers/slider-range";
import type { PricingResults } from "@/types/financial";

interface OfferSliderProps {
  pricing: PricingResults;
  originalOffer: Decimal | undefined;
  simulatedOffer: Decimal | undefined;
  onChange: (offer: Decimal) => void;
}

/** Shows the simulated offer, or the original one while no simulation is active. It has no state of its own. */
export function OfferSlider({
  pricing,
  originalOffer,
  simulatedOffer,
  onChange,
}: OfferSliderProps) {
  const range = useMemo(
    () => createSliderRange(pricing, originalOffer),
    [pricing, originalOffer],
  );
  const offer = simulatedOffer ?? originalOffer;

  return (
    <Slider
      label="Or slide to try amounts"
      position={offer ? findPosition(range, offer) : range.firstPosition}
      firstPosition={range.firstPosition}
      lastPosition={range.lastPosition}
      valueText={offer ? formatMoney(offer) : "No amount yet"}
      startText={formatMoney(getOfferAt(range, range.firstPosition))}
      endText={formatMoney(range.end)}
      onChange={(position) => onChange(getOfferAt(range, position))}
    />
  );
}
