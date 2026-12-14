import { Bar, BarChart, DefaultZIndexes, ReferenceLine } from "recharts";

import { ChartAmount } from "@/components/report/ChartAmount";
import { ChartScale } from "@/components/report/ChartScale";
import { ChartTooltip } from "@/components/report/ChartTooltip";
import {
  BAR_CORNER,
  BAR_THICKNESS,
  CHART_SCALE_HEIGHT,
} from "@/constants/chart-layout";
import type { ChartBar } from "@/helpers/chart-data";

interface HorizontalBarsProps {
  bars: ChartBar[];
  /** Each bar continues where the one above ended. A thin line joins them. */
  areSteps?: boolean;
}

/**
 * Bars from a zero line, each below its name and amount (OQ-36). Negative amounts go to the other side.
 *
 * The list sets the height: all its rows are equally high, and the space for a bar is in the middle of
 * its row. The chart divides the same height equally, so bars and text stay together at every text size.
 */
export function HorizontalBars({
  bars,
  areSteps = false,
}: HorizontalBarsProps) {
  return (
    <div className="relative" style={{ paddingBottom: CHART_SCALE_HEIGHT }}>
      <BarChart
        layout="vertical"
        data={bars}
        margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
        responsive
        accessibilityLayer={false}
        style={{ position: "absolute", inset: 0 }}
      >
        <ChartScale
          lowestAmount={Math.min(0, ...bars.flatMap(({ range }) => range))}
        />
        {areSteps &&
          bars.slice(1).map(({ name }, index) => {
            const previous = bars[index];
            return (
              previous && (
                <ReferenceLine
                  key={name}
                  segment={[
                    { x: previous.range[1], y: previous.name },
                    { x: previous.range[1], y: name },
                  ]}
                  stroke="var(--input-border)"
                  // Below the bars, so that only the part between two bars is visible.
                  zIndex={DefaultZIndexes.cursorRectangle}
                />
              )
            );
          })}
        <Bar
          dataKey="range"
          barSize={BAR_THICKNESS}
          radius={[0, BAR_CORNER, BAR_CORNER, 0]}
          isAnimationActive={false}
        />
        <ChartTooltip />
      </BarChart>
      {/* The pointer reaches the chart below the text. */}
      <ul className="pointer-events-none relative grid auto-rows-fr">
        {bars.map(({ name, amount }) => (
          <li
            key={name}
            className="grid"
            style={{ gridTemplateRows: `1fr ${BAR_THICKNESS}px 1fr` }}
          >
            {/* The background keeps the grid lines away from the text. */}
            <div className="flex flex-wrap content-end items-end justify-between gap-x-4 pb-1 text-small">
              <span className="bg-surface pr-2">{name}</span>
              <ChartAmount>{amount}</ChartAmount>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
