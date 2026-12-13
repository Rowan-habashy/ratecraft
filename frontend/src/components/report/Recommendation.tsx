import { CircleCheck, CircleX, Handshake } from "lucide-react";

import { Card } from "@/components/ui/card";
import { RECOMMENDATION_TITLES } from "@/constants/recommendation-titles";
import { cn } from "@/helpers/class-names";
import { formatMoney, formatTargetHourlyEarnings } from "@/helpers/formatting";
import type { OfferEvaluation, PricingResults } from "@/types/financial";

const DECISION_STYLES = {
  "consider-accepting": { Icon: CircleCheck, color: "text-success" },
  negotiate: { Icon: Handshake, color: "text-warning" },
  "consider-rejecting": { Icon: CircleX, color: "text-destructive" },
};

/** Puts the facts of the recommendation into words. It contains no rule of its own. */
function describeGap(
  { recommendation }: OfferEvaluation,
  pricing: PricingResults,
): string {
  const { decision, threshold, gap } = recommendation;

  if (threshold === "break-even-offer") {
    return `The offer is ${formatMoney(gap)} below break-even, which is ${formatMoney(pricing.expenseRecovery)}. It does not cover the costs of this project.`;
  }

  const minimum = `the minimum acceptable offer of ${formatMoney(pricing.minimumAcceptableOffer)}`;

  if (gap.isZero()) {
    return `The offer is exactly ${minimum}.`;
  }

  return `The offer is ${formatMoney(gap)} ${decision === "negotiate" ? "below" : "above"} ${minimum}.`;
}

interface RecommendationProps {
  evaluation: OfferEvaluation;
  pricing: PricingResults;
}

export function Recommendation({ evaluation, pricing }: RecommendationProps) {
  const { decision } = evaluation.recommendation;
  const { Icon, color } = DECISION_STYLES[decision];

  return (
    <Card className="flex items-start gap-2">
      <Icon
        aria-hidden="true"
        className={cn("size-icon-status shrink-0", color)}
      />
      <div className="flex min-w-0 flex-col gap-2">
        <h3 className={cn("text-card-title", color)}>
          {RECOMMENDATION_TITLES[decision]}
        </h3>
        <p>
          Your effective hourly earnings would be{" "}
          {formatMoney(evaluation.results.effectiveHourlyEarnings)}. Your target
          is {formatTargetHourlyEarnings(pricing.targetHourlyEarnings)}.
        </p>
        <p>{describeGap(evaluation, pricing)}</p>
        <p className="text-small text-muted-foreground">
          This is guidance based on your figures. The final decision is yours.
        </p>
      </div>
    </Card>
  );
}
