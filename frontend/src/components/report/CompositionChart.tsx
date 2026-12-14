import { memo } from "react";
import { Pie, PieChart, type PieSectorShapeProps, Sector } from "recharts";

import { ChartAmount } from "@/components/report/ChartAmount";
import { ChartCard } from "@/components/report/ChartCard";
import { ChartTooltip } from "@/components/report/ChartTooltip";
import { PART_GAP } from "@/constants/chart-layout";
import {
  type ChartShare,
  findPartGaps,
  type PartGaps,
} from "@/helpers/chart-data";
import { formatMoney, isLongAmount } from "@/helpers/formatting";
import type { PricingResults } from "@/types/financial";

const DEGREES_PER_RADIAN = 180 / Math.PI;

/** A part without the space of its gaps. At least half of it stays visible. The parts go clockwise. */
function drawPart(shape: PieSectorShapeProps, { before, after }: PartGaps) {
  const { startAngle, endAngle, innerRadius, outerRadius } = shape;
  const gaps = Number(before) + Number(after);
  const middleRadius = (innerRadius + outerRadius) / 2;
  const gap =
    gaps === 0
      ? 0
      : Math.min(
          (PART_GAP / middleRadius) * DEGREES_PER_RADIAN,
          (startAngle - endAngle) / 2 / gaps,
        );

  return (
    <Sector
      {...shape}
      startAngle={before ? startAngle - gap : startAngle}
      endAngle={after ? endAngle + gap : endAngle}
    />
  );
}

interface CompositionChartProps {
  parts: ChartShare[];
  pricing: PricingResults;
}

/** The parts of the estimated project price, which are never negative and add up to it. */
// It skips rendering while the simulator changes, because drawing a chart is slow (AC-20.8).
export const CompositionChart = memo(function CompositionChart({
  parts,
  pricing,
}: CompositionChartProps) {
  const price = formatMoney(pricing.estimatedProjectPrice);
  const isPriceInCenter = !isLongAmount(price);

  return (
    <ChartCard
      title="What the price is made of"
      summary={`Donut chart: labor, contingency, and expense recovery add up to the estimated project price of ${price}.`}
    >
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
        <div className="@container relative aspect-square w-round-chart max-w-full">
          <PieChart
            responsive
            accessibilityLayer={false}
            margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
            style={{ width: "100%", height: "100%" }}
          >
            <Pie
              data={parts}
              dataKey="size"
              innerRadius="72%"
              outerRadius="100%"
              startAngle={90}
              endAngle={-270}
              stroke="none"
              rootTabIndex={-1}
              shape={(shape: PieSectorShapeProps) =>
                drawPart(
                  shape,
                  findPartGaps(parts, shape.payload as ChartShare),
                )
              }
              isAnimationActive={false}
            />
            <ChartTooltip />
          </PieChart>
          {isPriceInCenter && (
            <p className="pointer-events-none absolute inset-0 flex items-center justify-center text-card-title tabular-nums @max-[10rem]:text-caption @max-[10rem]:font-semibold">
              {price}
            </p>
          )}
        </div>
        <ul className="flex flex-1 basis-legend flex-col gap-2 text-small">
          {parts.map(({ name, amount, fill }) => (
            <li key={name} className="flex flex-wrap items-center gap-x-2">
              <span
                className="size-3 rounded-full"
                style={{ backgroundColor: fill }}
              />
              {name}
              <ChartAmount>{amount}</ChartAmount>
            </li>
          ))}
          {!isPriceInCenter && (
            <li className="flex flex-wrap items-center gap-x-2 border-t border-border pt-2 font-semibold">
              Total
              <ChartAmount>{price}</ChartAmount>
            </li>
          )}
        </ul>
      </div>
    </ChartCard>
  );
});
