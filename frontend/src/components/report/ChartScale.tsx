import {
  CartesianGrid,
  ReferenceLine,
  XAxis,
  type XAxisTickContentProps,
  YAxis,
} from "recharts";

import { CHART_SCALE_HEIGHT } from "@/constants/chart-layout";
import { cn } from "@/helpers/class-names";
import { formatAxisAmount } from "@/helpers/formatting";

const SCALE_AMOUNTS = 4;

/** The first and last amount stay inside the chart, which has no margin. */
function getTickAnchor(index: number, tickCount: number) {
  if (index === 0) {
    return "start";
  }
  return index === tickCount - 1 ? "end" : "middle";
}

/** An amount below a chart. */
export function ScaleTick({
  x,
  y,
  index,
  visibleTicksCount,
  payload,
}: XAxisTickContentProps) {
  const amount = Number(payload.value);
  const isAlwaysShown = amount === 0 || index === visibleTicksCount - 1;

  return (
    <text
      x={x}
      y={y}
      dy="0.75em"
      textAnchor={getTickAnchor(index, visibleTicksCount)}
      className={cn(
        "fill-muted-foreground text-caption tabular-nums",
        // With very large text on a small screen, only zero and the last amount have enough space.
        !isAlwaysShown && "@max-[12rem]:hidden",
      )}
    >
      {formatAxisAmount(amount)}
    </text>
  );
}

interface ChartScaleProps {
  /** Zero, or the lowest negative amount. The library misses it in bars that go to the left. */
  lowestAmount: number;
}

/** One scale for amounts that always includes zero, with grid lines and a visible zero line. */
export function ChartScale({ lowestAmount }: ChartScaleProps) {
  return (
    <>
      <CartesianGrid horizontal={false} stroke="var(--border)" />
      <XAxis
        type="number"
        domain={[lowestAmount, "auto"]}
        tickCount={SCALE_AMOUNTS}
        niceTicks="snap125"
        interval={0}
        height={CHART_SCALE_HEIGHT}
        axisLine={false}
        tickLine={false}
        tick={ScaleTick}
      />
      <YAxis type="category" dataKey="name" hide />
      <ReferenceLine x={0} stroke="var(--muted-foreground)" />
    </>
  );
}
