import { Card } from "@/components/ui/card";
import { getMeterFill } from "@/helpers/chart-data";
import {
  formatMoney,
  formatTargetAchievement,
  formatTargetHourlyEarnings,
} from "@/helpers/formatting";
import type { OfferResults, PricingResults } from "@/types/financial";

interface TargetAchievementProps {
  pricing: PricingResults;
  results: OfferResults;
}

/** The bar stops at 0% and 100%. The text always has the true percentage (BR-14). */
export function TargetAchievement({
  pricing,
  results,
}: TargetAchievementProps) {
  const achievement = formatTargetAchievement(results.targetAchievementPercent);
  const fill = getMeterFill(results.targetAchievementPercent);

  return (
    <Card className="flex flex-col gap-3">
      <p className="text-key-amount wrap-anywhere tabular-nums">
        {achievement}
      </p>
      <div
        role="meter"
        aria-label="Target achievement"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={fill}
        aria-valuetext={achievement}
        className="h-3 overflow-hidden rounded-full bg-primary-tint"
      >
        <div
          className="h-full rounded-full bg-primary"
          style={{ width: `${fill}%` }}
        />
      </div>
      <p className="text-small text-muted-foreground">
        Your effective hourly earnings of{" "}
        {formatMoney(results.effectiveHourlyEarnings)}, compared with your
        target of {formatTargetHourlyEarnings(pricing.targetHourlyEarnings)}.
      </p>
    </Card>
  );
}
