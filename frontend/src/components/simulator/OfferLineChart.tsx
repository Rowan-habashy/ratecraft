import { useMemo } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceDot,
  ReferenceLine,
  XAxis,
  YAxis,
} from "recharts";

import { ChartAmount } from "@/components/report/ChartAmount";
import { ChartCard } from "@/components/report/ChartCard";
import { ScaleTick } from "@/components/report/ChartScale";
import { InlineAmount } from "@/components/report/InlineAmount";
import { ChartTooltip } from "@/components/report/ChartTooltip";
import {
  MARK_DASHES,
  type MarkKind,
  MarkSymbol,
  OfferDot,
} from "@/components/simulator/OfferMark";
import { CHART_SCALE_HEIGHT } from "@/constants/chart-layout";
import { INPUT_LIMITS } from "@/constants/input-limits";
import {
  createOfferLine,
  createOfferMarks,
  mergeMarks,
} from "@/helpers/chart-data";
import { createDecimal } from "@/helpers/decimal";
import {
  formatAxisAmount,
  formatMoney,
  formatTargetHourlyEarnings,
} from "@/helpers/formatting";
import { createSliderRange } from "@/helpers/slider-range";
import type {
  OfferEvaluation,
  PricingInputs,
  PricingResults,
} from "@/types/financial";

const OFFER_AMOUNTS = 5;
const EARNINGS_AMOUNTS = 6;

interface OfferLineChartProps {
  inputs: PricingInputs;
  pricing: PricingResults;
  original: OfferEvaluation | undefined;
  simulation: OfferEvaluation | undefined;
}

/** Effective hourly earnings for every offer of the slider, or up to the simulated one if it is higher. */
export function OfferLineChart({
  inputs,
  pricing,
  original,
  simulation,
}: OfferLineChartProps) {
  const originalOffer = original?.results.offer;
  const simulatedOffer = simulation?.results.offer;
  const rangeEnd = useMemo(
    () => createSliderRange(pricing, originalOffer).end,
    [pricing, originalOffer],
  );
  const end = simulatedOffer?.greaterThan(rangeEnd) ? simulatedOffer : rangeEnd;
  // Within its range, the slider moves only a mark. The line stays the same.
  const line = useMemo(() => createOfferLine(inputs, end), [inputs, end]);

  const marks = createOfferMarks(
    inputs,
    pricing,
    original?.results,
    simulation?.results,
  );
  const { minimum, original: originalMark, simulated: simulatedMark } = marks;
  const target = `${formatTargetHourlyEarnings(pricing.targetHourlyEarnings)} an hour`;
  const minimumOffer = formatMoney(pricing.minimumAcceptableOffer);
  const largestOffer = formatMoney(createDecimal(INPUT_LIMITS.offer.max));

  const legend: { kind: MarkKind; name: string; amount: string }[] = [
    { kind: "target", name: "Target hourly earnings", amount: target },
    ...(minimum
      ? [
          {
            kind: "minimum" as const,
            name: "Minimum acceptable offer",
            amount: minimumOffer,
          },
        ]
      : []),
    ...(originalMark ? [{ kind: "original" as const, ...originalMark }] : []),
    ...(simulatedMark
      ? [{ kind: "simulated" as const, ...simulatedMark }]
      : []),
  ];

  return (
    <ChartCard
      title="Hourly earnings by offer"
      summary={[
        `Line chart: effective hourly earnings for offers up to ${formatMoney(end)}. The target is ${target}.`,
        minimum
          ? `It is reached with the minimum acceptable offer of ${minimumOffer}.`
          : `The minimum acceptable offer of ${minimumOffer} is not in this chart, because an offer can be at most ${largestOffer}.`,
        ...[originalMark, simulatedMark].map(
          (mark) =>
            mark && `The ${mark.name.toLowerCase()} gives ${mark.amount}.`,
        ),
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex flex-col gap-4">
        <LineChart
          responsive
          data={mergeMarks(line, marks)}
          accessibilityLayer={false}
          margin={{ top: 8, right: 8, bottom: 0, left: 0 }}
          className="h-line-chart w-full"
        >
          <CartesianGrid vertical={false} stroke="var(--border)" />
          <XAxis
            type="number"
            dataKey="offer"
            domain={[0, "auto"]}
            tickCount={OFFER_AMOUNTS}
            niceTicks="snap125"
            interval={0}
            height={CHART_SCALE_HEIGHT}
            axisLine={false}
            tickLine={false}
            tick={ScaleTick}
          />
          <YAxis
            width="auto"
            tickCount={EARNINGS_AMOUNTS}
            niceTicks="snap125"
            interval={0}
            axisLine={false}
            tickLine={false}
            tickFormatter={formatAxisAmount}
            tick={{
              fill: "var(--muted-foreground)",
              className: "text-caption tabular-nums",
            }}
          />
          <ReferenceLine y={0} stroke="var(--muted-foreground)" />
          <ReferenceLine
            y={pricing.targetHourlyEarnings.toNumber()}
            ifOverflow="extendDomain"
            stroke="var(--foreground)"
            strokeWidth={2}
            strokeDasharray={MARK_DASHES.target}
          />
          {minimum && (
            <ReferenceLine
              x={minimum.offer}
              stroke="var(--foreground)"
              strokeWidth={2}
              strokeDasharray={MARK_DASHES.minimum}
            />
          )}
          <Line
            dataKey="earnings"
            type="linear"
            stroke="var(--muted-foreground)"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: "var(--foreground)", stroke: "none" }}
            isAnimationActive={false}
          />
          {originalMark && (
            <ReferenceDot
              x={originalMark.offer}
              y={originalMark.earnings}
              shape={({ cx = 0, cy = 0 }) => (
                <OfferDot kind="original" x={cx} y={cy} />
              )}
            />
          )}
          {simulatedMark && (
            <ReferenceDot
              x={simulatedMark.offer}
              y={simulatedMark.earnings}
              shape={({ cx = 0, cy = 0 }) => (
                <OfferDot kind="simulated" x={cx} y={cy} />
              )}
            />
          )}
          <ChartTooltip />
        </LineChart>
        <ul className="flex flex-col gap-2 text-small">
          {legend.map(({ kind, name, amount }) => (
            <li key={kind} className="flex flex-wrap items-center gap-x-2">
              <MarkSymbol kind={kind} />
              {name}
              <ChartAmount>{amount}</ChartAmount>
            </li>
          ))}
        </ul>
        {!minimum && (
          <p className="text-small text-muted-foreground">
            The minimum acceptable offer of{" "}
            <InlineAmount>{minimumOffer}</InlineAmount> is not in this chart,
            because an offer can be at most{" "}
            <InlineAmount>{largestOffer}</InlineAmount>.
          </p>
        )}
      </div>
    </ChartCard>
  );
}
