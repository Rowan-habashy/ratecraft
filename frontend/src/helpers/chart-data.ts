import type { Decimal } from "decimal.js";

import { INPUT_LIMITS } from "@/constants/input-limits";
import { calculateOfferResults } from "@/helpers/calculations";
import { createDecimal } from "@/helpers/decimal";
import { formatMoney, formatTargetAchievement } from "@/helpers/formatting";
import { getOfferStep } from "@/helpers/slider-range";
import type {
  OfferEvaluation,
  OfferResults,
  PricingInputs,
  PricingResults,
} from "@/types/financial";

const FULL_GAUGE_PERCENT = 100;

/** What a tooltip shows. */
export interface ChartLabel {
  name: string;
  /** Exact and already formatted. Always shown instead of the drawn size. */
  amount: string;
}

/** What every part of a chart shows, also in its tooltip. */
export interface ChartPart extends ChartLabel {
  /** A color token, so that the part follows the theme. */
  fill: string;
}

/** A part of a round chart. */
export interface ChartShare extends ChartPart {
  /** Sets only the size of the part, because charts need a native number. */
  size: number;
}

export interface ChartBar extends ChartPart {
  /** Sets only where the bar starts and ends, because charts need native numbers. */
  range: [start: number, end: number];
  /** The edge of a simulated bar, which makes it different without its color. */
  stroke?: string;
  strokeDasharray?: string;
}

function createShare(name: string, amount: Decimal, fill: string): ChartShare {
  return { name, amount: formatMoney(amount), size: amount.toNumber(), fill };
}

/** A bar that starts at zero. */
function createBar(name: string, amount: Decimal, fill: string): ChartBar {
  return {
    name,
    amount: formatMoney(amount),
    range: [0, amount.toNumber()],
    fill,
  };
}

/** A cost, with a minus sign. It goes back from where the last step ended. */
function createCostStep(
  name: string,
  cost: Decimal,
  fill: string,
  before: Decimal,
): ChartBar {
  return {
    name,
    amount: formatMoney(cost.negated()),
    range: [before.toNumber(), before.minus(cost).toNumber()],
    fill,
  };
}

/** The parts of the estimated project price, in the order of the price breakdown. */
export function createCompositionShares(pricing: PricingResults): ChartShare[] {
  return [
    createShare("Labor", pricing.laborCharge, "var(--chart-labor)"),
    createShare(
      "Contingency",
      pricing.contingencyCharge,
      "var(--chart-contingency)",
    ),
    createShare(
      "Expense recovery",
      pricing.expenseRecovery,
      "var(--chart-expenses)",
    ),
  ];
}

/** Without an offer, there is no bar for it. It is never shown as zero (BR-16). */
export function createComparisonBars(
  pricing: PricingResults,
  evaluation: OfferEvaluation | undefined,
): ChartBar[] {
  return [
    createBar(
      "Estimated project price",
      pricing.estimatedProjectPrice,
      "var(--muted-foreground)",
    ),
    ...(evaluation
      ? [
          createBar(
            "Customer offer",
            evaluation.results.offer,
            "var(--primary)",
          ),
        ]
      : []),
    createBar(
      "Minimum acceptable offer",
      pricing.minimumAcceptableOffer,
      "var(--muted-foreground)",
    ),
  ];
}

/** From the offer to the net earnings. The steps add up, because every amount is the displayed one (INV-02). */
export function createEarningsSteps(
  inputs: PricingInputs,
  results: OfferResults,
): ChartBar[] {
  const afterCommission = results.offer.minus(results.commission);

  return [
    createBar("Customer offer", results.offer, "var(--primary)"),
    createCostStep(
      "Platform commission",
      results.commission,
      "var(--chart-commission)",
      results.offer,
    ),
    createCostStep(
      "Project expenses",
      inputs.projectExpenses,
      "var(--chart-expenses)",
      afterCommission,
    ),
    createBar("Net project earnings", results.netEarnings, "var(--chart-net)"),
  ];
}

/** The data of all charts in the report. */
export interface ReportCharts {
  composition: ChartShare[];
  comparison: ChartBar[];
  /** Undefined in a pricing-only report. */
  earnings: ChartBar[] | undefined;
}

export function createReportCharts(
  inputs: PricingInputs,
  pricing: PricingResults,
  evaluation: OfferEvaluation | undefined,
): ReportCharts {
  return {
    composition: createCompositionShares(pricing),
    comparison: createComparisonBars(pricing, evaluation),
    earnings: evaluation && createEarningsSteps(inputs, evaluation.results),
  };
}

/** The sides on which a part of the donut makes room for the gap to its neighbor. */
export interface PartGaps {
  before: boolean;
  after: boolean;
}

/**
 * The larger of two neighbors makes room, so that the gap does not hide a small part. Parts of zero are
 * not drawn. The last part is also the neighbor of the first one, and a single part has no gap.
 */
export function findPartGaps(
  parts: readonly ChartShare[],
  part: ChartShare,
): PartGaps {
  const drawn = parts.filter(({ size }) => size > 0);
  const index = drawn.indexOf(part);
  const previous = drawn.at(index - 1);
  const next = drawn[(index + 1) % drawn.length];

  if (!previous || !next || drawn.length === 1) {
    return { before: false, after: false };
  }

  return {
    before: part.size >= previous.size,
    after: part.size > next.size,
  };
}

/** The filled part of the gauge. It stops at both ends, while the text shows the true percentage. */
export function getGaugeFill(percent: Decimal): number {
  return Math.min(Math.max(percent.toNumber(), 0), FULL_GAUGE_PERCENT);
}

/** The filled and the empty part of the gauge, without one of zero. Both stand for the same percentage. */
export function createGaugeShares(percent: Decimal): ChartShare[] {
  const part = {
    name: "Target achievement",
    amount: formatTargetAchievement(percent),
  };
  const fill = getGaugeFill(percent);

  return [
    { ...part, size: fill, fill: "var(--primary)" },
    { ...part, size: FULL_GAUGE_PERCENT - fill, fill: "var(--primary-tint)" },
  ].filter(({ size }) => size > 0);
}

/** Original and simulated amounts in pairs, with the same scale (OQ-39). */
export function createSimulationBars(
  original: OfferResults,
  simulated: OfferResults,
): ChartBar[] {
  function createSimulatedBar(name: string, amount: Decimal): ChartBar {
    return {
      ...createBar(name, amount, "var(--information-tint)"),
      stroke: "var(--information)",
      strokeDasharray: "5 3",
    };
  }

  return [
    createBar("Original offer", original.offer, "var(--primary)"),
    createSimulatedBar("Simulated offer", simulated.offer),
    createBar(
      "Original net project earnings",
      original.netEarnings,
      "var(--primary)",
    ),
    createSimulatedBar("Simulated net project earnings", simulated.netEarnings),
  ];
}

const MOST_LINE_STEPS = 200;

/** An offer and its effective hourly earnings. */
export interface OfferPoint extends ChartLabel {
  /** Set only where the point is, because charts need native numbers. */
  offer: number;
  earnings: number;
}

function createOfferPoint(name: string, results: OfferResults): OfferPoint {
  return {
    name: `${name} of ${formatMoney(results.offer)}`,
    amount: `${formatMoney(results.effectiveHourlyEarnings)} an hour`,
    offer: results.offer.toNumber(),
    earnings: results.effectiveHourlyEarnings.toNumber(),
  };
}

/** Effective hourly earnings from the smallest offer to the given one, at round amounts in between. */
export function createOfferLine(
  inputs: PricingInputs,
  end: Decimal,
): OfferPoint[] {
  const step = getOfferStep(end);
  const stepCount = end.dividedBy(step).ceil().toNumber();
  const stepsPerPoint = Math.ceil(stepCount / MOST_LINE_STEPS);
  const start = createDecimal(INPUT_LIMITS.offer.min);
  const offers = [start];

  for (let index = stepsPerPoint; index < stepCount; index += stepsPerPoint) {
    const offer = step.times(createDecimal(String(index)));

    // With steps of a cent, the first step is the start.
    if (offer.greaterThan(start)) {
      offers.push(offer);
    }
  }

  return [...offers, end].map((offer) =>
    createOfferPoint("Offer", calculateOfferResults(inputs, offer)),
  );
}

/** The offers that stand out on the line. */
export interface OfferMarks {
  /** Undefined when it is higher than any valid offer. */
  minimum: OfferPoint | undefined;
  original: OfferPoint | undefined;
  simulated: OfferPoint | undefined;
}

export function createOfferMarks(
  inputs: PricingInputs,
  { minimumAcceptableOffer }: PricingResults,
  original: OfferResults | undefined,
  simulated: OfferResults | undefined,
): OfferMarks {
  return {
    minimum: minimumAcceptableOffer.greaterThan(INPUT_LIMITS.offer.max)
      ? undefined
      : createOfferPoint(
          "Minimum acceptable offer",
          calculateOfferResults(inputs, minimumAcceptableOffer),
        ),
    original: original && createOfferPoint("Original offer", original),
    simulated: simulated && createOfferPoint("Simulated offer", simulated),
  };
}

/** Adds the marks to the line, so that each has its own tooltip. The simulated one wins where they meet. */
export function mergeMarks(
  line: OfferPoint[],
  { minimum, original, simulated }: OfferMarks,
): OfferPoint[] {
  const points = new Map<number, OfferPoint>();

  for (const point of [...line, minimum, original, simulated]) {
    if (point) {
      points.set(point.offer, point);
    }
  }

  return [...points.values()].sort((a, b) => a.offer - b.offer);
}
