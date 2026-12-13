import type {
  OfferResults,
  PricingResults,
  Recommendation,
} from "@/types/financial";

/** BR-13. Decides on exact values, because displayed values can look equal on both sides of a boundary. */
export function getRecommendation(
  pricing: PricingResults,
  offerResults: OfferResults,
): Recommendation {
  const { offer, exactNetEarnings, effectiveHourlyEarnings } = offerResults;

  if (exactNetEarnings.lessThan("0")) {
    return {
      decision: "consider-rejecting",
      threshold: "break-even-offer",
      gap: pricing.expenseRecovery.minus(offer),
    };
  }

  const isTargetMet = effectiveHourlyEarnings.greaterThanOrEqualTo(
    pricing.targetHourlyEarnings,
  );

  return {
    decision: isTargetMet ? "consider-accepting" : "negotiate",
    threshold: "minimum-acceptable-offer",
    gap: pricing.minimumAcceptableOffer.minus(offer).abs(),
  };
}
