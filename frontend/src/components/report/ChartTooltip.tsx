import { Tooltip, type TooltipContentProps } from "recharts";

import type { ChartLabel } from "@/helpers/chart-data";

/** The name and exact amount of one part. Everything in it is also visible without it (OQ-40). */
function TooltipCard({ name, amount }: ChartLabel) {
  return (
    <div className="rounded-control border border-border bg-surface px-3 py-2 text-small shadow-raised">
      <p>{name}</p>
      <p className="font-semibold tabular-nums">{amount}</p>
    </div>
  );
}

function renderContent({ active, payload }: TooltipContentProps) {
  const part = payload[0]?.payload as ChartLabel | undefined;

  return active && part ? <TooltipCard {...part} /> : null;
}

/** For every chart whose data have a name and an amount. It follows the pointer, and appears where a finger touches. */
export function ChartTooltip() {
  return (
    <Tooltip
      content={renderContent}
      cursor={false}
      isAnimationActive={false}
      // Above the names and amounts of the bars.
      wrapperStyle={{ zIndex: 1 }}
    />
  );
}
