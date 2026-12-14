import { CircleCheck, CircleX, Handshake } from "lucide-react";

import { InlineAmount } from "@/components/report/InlineAmount";
import { Card } from "@/components/ui/card";
import { RECOMMENDATION_TITLES } from "@/constants/recommendation-titles";
import { cn } from "@/helpers/class-names";
import { formatMoney, formatTargetHourlyEarnings } from "@/helpers/formatting";
import type { OfferEvaluation, PricingResults } from "@/types/financial";

const DECISION_STYLES = {
  "consider-accepting": {
    Icon: CircleCheck,
    color: "text-success",
    card: "border-success bg-success-tint",
  },
  negotiate: {
    Icon: Handshake,
    color: "text-warning",
    card: "border-warning bg-warning-tint",
  },
  "consider-rejecting": {
    Icon: CircleX,
    color: "text-destructive",
    card: "border-destructive bg-destructive-tint",
  },
};

interface RecommendationProps {
  evaluation: OfferEvaluation;
  pricing: PricingResults;
}

/** Puts the facts of the recommendation into words. It contains no rule of its own. */
function Gap({ evaluation, pricing }: RecommendationProps) {
  const { decision, threshold, gap } = evaluation.recommendation;

  if (threshold === "break-even-offer") {
    return (
      <p>
        The offer is <InlineAmount>{formatMoney(gap)}</InlineAmount> below
        break-even, which is{" "}
        <InlineAmount>{formatMoney(pricing.expenseRecovery)}</InlineAmount>. It
        does not cover the costs of this project.
      </p>
    );
  }

  return (
    <p>
      The offer is{" "}
      {gap.isZero() ? (
        "exactly"
      ) : (
        <>
          <InlineAmount>{formatMoney(gap)}</InlineAmount>{" "}
          {decision === "negotiate" ? "below" : "above"}
        </>
      )}{" "}
      the minimum acceptable offer of{" "}
      <InlineAmount>{formatMoney(pricing.minimumAcceptableOffer)}</InlineAmount>
      .
    </p>
  );
}

export function Recommendation({ evaluation, pricing }: RecommendationProps) {
  const { decision } = evaluation.recommendation;
  const { Icon, color, card } = DECISION_STYLES[decision];

  return (
    <Card className={cn("@container", card)}>
      {/* With very large text the icon goes above, so that the text has the whole width. */}
      <div className="flex items-start gap-2 @max-[12rem]:flex-col">
        <Icon
          aria-hidden="true"
          className={cn("size-icon-status shrink-0", color)}
        />
        <div className="flex min-w-0 max-w-text flex-col gap-2">
          <h3
            className={cn(
              "text-card-title @min-[40rem]:text-section-title",
              color,
            )}
          >
            {RECOMMENDATION_TITLES[decision]}
          </h3>
          <p>
            Your effective hourly earnings would be{" "}
            <InlineAmount>
              {formatMoney(evaluation.results.effectiveHourlyEarnings)}
            </InlineAmount>
            . Your target is{" "}
            <InlineAmount>
              {formatTargetHourlyEarnings(pricing.targetHourlyEarnings)}
            </InlineAmount>
            .
          </p>
          <Gap evaluation={evaluation} pricing={pricing} />
          <p className="text-small">
            This is guidance based on your figures. The final decision is yours.
          </p>
        </div>
      </div>
    </Card>
  );
}
