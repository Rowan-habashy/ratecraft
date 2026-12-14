import { memo, useMemo } from "react";
import { Pie, PieChart } from "recharts";

import { ChartTooltip } from "@/components/report/ChartTooltip";
import { Card } from "@/components/ui/card";
import { createGaugeShares, getGaugeFill } from "@/helpers/chart-data";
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

/** The arc stops at 0% and 100%. The text always has the true percentage (BR-14). */
// It skips rendering while the simulator changes, because drawing a chart is slow (AC-20.8).
export const TargetAchievement = memo(function TargetAchievement({
  pricing,
  results,
}: TargetAchievementProps) {
  const achievement = formatTargetAchievement(results.targetAchievementPercent);
  const parts = useMemo(
    () => createGaugeShares(results.targetAchievementPercent),
    [results.targetAchievementPercent],
  );

  return (
    <Card className="flex flex-wrap items-center gap-x-6 gap-y-4">
      <div
        role="meter"
        aria-label="Target achievement"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={getGaugeFill(results.targetAchievementPercent)}
        aria-valuetext={achievement}
        className="mx-auto aspect-2/1 w-round-chart max-w-full"
      >
        <PieChart
          responsive
          accessibilityLayer={false}
          margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
          style={{ width: "100%", height: "100%" }}
        >
          <Pie
            data={parts}
            dataKey="size"
            cy="100%"
            innerRadius="144%"
            outerRadius="200%"
            startAngle={180}
            endAngle={0}
            stroke="none"
            rootTabIndex={-1}
            isAnimationActive={false}
          />
          <ChartTooltip />
        </PieChart>
      </div>
      <div className="flex flex-1 basis-legend flex-col gap-2">
        <p className="text-key-amount wrap-anywhere tabular-nums">
          {achievement}
        </p>
        <p className="text-small text-muted-foreground">
          Your effective hourly earnings of{" "}
          {formatMoney(results.effectiveHourlyEarnings)}, compared with your
          target of {formatTargetHourlyEarnings(pricing.targetHourlyEarnings)}.
        </p>
      </div>
    </Card>
  );
});
