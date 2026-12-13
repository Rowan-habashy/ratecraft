import { CircleCheck, CircleX, Handshake } from "lucide-react";

import { Card } from "@/components/ui/card";
import { RECOMMENDATION_TITLES } from "@/constants/recommendation-titles";
import { cn } from "@/helpers/class-names";
import {
  formatMoney,
  formatTargetHourlyEarnings,
  isLongAmount,
} from "@/helpers/formatting";
import type { OfferEvaluation, PricingResults } from "@/types/financial";

const DECISION_STYLES = {
  "consider-accepting": { Icon: CircleCheck, color: "text-success" },
  negotiate: { Icon: Handshake, color: "text-warning" },
  "consider-rejecting": { Icon: CircleX, color: "text-destructive" },
};

interface RecommendationProps {
  evaluation: OfferEvaluation;
  pricing: PricingResults;
}

/** Stays on one line, with a smaller size for a long amount when the text is very large. */
function Amount({ children }: { children: string }) {
  return (
    <span
      className={cn(
        "whitespace-nowrap tabular-nums",
        isLongAmount(children) && "@max-[12rem]:text-caption",
      )}
    >
      {children}
    </span>
  );
}

/** Puts the facts of the recommendation into words. It contains no rule of its own. */
function Gap({ evaluation, pricing }: RecommendationProps) {
  const { decision, threshold, gap } = evaluation.recommendation;

  if (threshold === "break-even-offer") {
    return (
      <p>
        The offer is <Amount>{formatMoney(gap)}</Amount> below break-even, which
        is <Amount>{formatMoney(pricing.expenseRecovery)}</Amount>. It does not
        cover the costs of this project.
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
          <Amount>{formatMoney(gap)}</Amount>{" "}
          {decision === "negotiate" ? "below" : "above"}
        </>
      )}{" "}
      the minimum acceptable offer of{" "}
      <Amount>{formatMoney(pricing.minimumAcceptableOffer)}</Amount>.
    </p>
  );
}

export function Recommendation({ evaluation, pricing }: RecommendationProps) {
  const { decision } = evaluation.recommendation;
  const { Icon, color } = DECISION_STYLES[decision];

  return (
    <Card className="@container">
      {/* With very large text the icon goes above, so that the text has the whole width. */}
      <div className="flex items-start gap-2 @max-[12rem]:flex-col">
        <Icon
          aria-hidden="true"
          className={cn("size-icon-status shrink-0", color)}
        />
        <div className="flex min-w-0 max-w-text flex-col gap-2">
          <h3 className={cn("text-card-title", color)}>
            {RECOMMENDATION_TITLES[decision]}
          </h3>
          <p>
            Your effective hourly earnings would be{" "}
            <Amount>
              {formatMoney(evaluation.results.effectiveHourlyEarnings)}
            </Amount>
            . Your target is{" "}
            <Amount>
              {formatTargetHourlyEarnings(pricing.targetHourlyEarnings)}
            </Amount>
            .
          </p>
          <Gap evaluation={evaluation} pricing={pricing} />
          <p className="text-small text-muted-foreground">
            This is guidance based on your figures. The final decision is yours.
          </p>
        </div>
      </div>
    </Card>
  );
}
