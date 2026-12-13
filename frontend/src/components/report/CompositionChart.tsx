import { useMemo } from "react";
import { Bar, BarChart, type BarShapeProps, Rectangle } from "recharts";

import { ChartAmount } from "@/components/report/ChartAmount";
import { ChartCard } from "@/components/report/ChartCard";
import { ChartScale } from "@/components/report/ChartScale";
import {
  BAR_CORNER,
  BAR_THICKNESS,
  CHART_SCALE_HEIGHT,
  PART_GAP,
} from "@/constants/chart-layout";
import {
  type ChartBar,
  findPartGaps,
  type PartGaps,
} from "@/helpers/chart-data";
import { formatMoney } from "@/helpers/formatting";
import type { PricingResults } from "@/types/financial";

const CHART_HEIGHT = BAR_THICKNESS + BAR_CORNER * 2 + CHART_SCALE_HEIGHT;

/** A part without the space of its gaps. At least half of it stays visible. */
function drawPart(shape: BarShapeProps, { before, after }: PartGaps) {
  const x = Number(shape.x);
  const width = Number(shape.width);
  const gaps = Number(before) + Number(after);
  const gap = gaps === 0 ? 0 : Math.min(PART_GAP, width / 2 / gaps);

  return (
    <Rectangle {...shape} x={before ? x + gap : x} width={width - gap * gaps} />
  );
}

interface CompositionChartProps {
  parts: ChartBar[];
  pricing: PricingResults;
}

/** The parts of the estimated project price in one bar. Its legend has the amounts. */
export function CompositionChart({ parts, pricing }: CompositionChartProps) {
  // The library needs one named row with all parts. It stays the same while the parts do.
  const rows = useMemo(
    () => [
      {
        name: "Estimated project price",
        ...Object.fromEntries(parts.map(({ name, length }) => [name, length])),
      },
    ],
    [parts],
  );
  const lastPart = parts.findLast(({ length }) => length > 0);

  return (
    <ChartCard
      title="What the price is made of"
      summary={`Bar chart: labor, contingency, and expense recovery add up to the estimated project price of ${formatMoney(pricing.estimatedProjectPrice)}.`}
    >
      <ul className="mb-4 flex flex-col gap-2 text-small">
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
      </ul>
      <BarChart
        layout="vertical"
        data={rows}
        margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
        responsive
        accessibilityLayer={false}
        style={{ width: "100%", height: CHART_HEIGHT }}
      >
        <ChartScale />
        {parts.map((part) => (
          <Bar
            key={part.name}
            dataKey={part.name}
            stackId="price"
            barSize={BAR_THICKNESS}
            fill={part.fill}
            shape={(shape: BarShapeProps) =>
              drawPart(shape, findPartGaps(parts, part))
            }
            radius={part === lastPart ? [0, BAR_CORNER, BAR_CORNER, 0] : 0}
            isAnimationActive={false}
          />
        ))}
      </BarChart>
    </ChartCard>
  );
}
