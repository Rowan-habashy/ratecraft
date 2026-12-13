import type { Decimal } from "decimal.js";

import { formatMoney } from "@/helpers/formatting";
import type {
  OfferEvaluation,
  OfferResults,
  PricingInputs,
  PricingResults,
} from "@/types/financial";

const FULL_METER_PERCENT = 100;

/** One bar, or one part of a stacked bar. */
export interface ChartBar {
  name: string;
  /** Exact and already formatted. Always shown instead of the length. */
  amount: string;
  /** Sets only the length of the bar, because charts need a native number. */
  length: number;
  /** A color token, so that the bar follows the theme. */
  fill: string;
}

function createBar(name: string, amount: Decimal, fill: string): ChartBar {
  return {
    name,
    amount: formatMoney(amount),
    length: amount.toNumber(),
    fill,
  };
}

/** The parts of the estimated project price, in the order of the price breakdown. */
export function createCompositionBars(pricing: PricingResults): ChartBar[] {
  return [
    createBar("Labor", pricing.laborCharge, "var(--chart-labor)"),
    createBar(
      "Contingency",
      pricing.contingencyCharge,
      "var(--chart-contingency)",
    ),
    createBar(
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

/** Costs are positive amounts, as in the earnings breakdown. Only the net amount can be negative. */
export function createEarningsBars(
  inputs: PricingInputs,
  results: OfferResults,
): ChartBar[] {
  return [
    createBar(
      "Platform commission",
      results.commission,
      "var(--chart-commission)",
    ),
    createBar(
      "Project expenses",
      inputs.projectExpenses,
      "var(--chart-expenses)",
    ),
    createBar("Net project earnings", results.netEarnings, "var(--chart-net)"),
  ];
}

/** The data of all charts in the report. */
export interface ReportCharts {
  composition: ChartBar[];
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
    composition: createCompositionBars(pricing),
    comparison: createComparisonBars(pricing, evaluation),
    earnings: evaluation && createEarningsBars(inputs, evaluation.results),
  };
}

/** The sides on which a part of a stacked bar makes room for the gap to its neighbor. */
export interface PartGaps {
  before: boolean;
  after: boolean;
}

/** The longer of two neighbors makes room, so that the gap does not hide a small part. Parts of zero are not drawn. */
export function findPartGaps(
  parts: readonly ChartBar[],
  part: ChartBar,
): PartGaps {
  const drawn = parts.filter(({ length }) => length > 0);
  const index = drawn.indexOf(part);
  const previous = drawn[index - 1];
  const next = drawn[index + 1];

  return {
    before: previous !== undefined && part.length >= previous.length,
    after: next !== undefined && part.length > next.length,
  };
}

/** The filled part of the meter. It stops at both ends, while the text shows the true percentage. */
export function getMeterFill(percent: Decimal): number {
  return Math.min(Math.max(percent.toNumber(), 0), FULL_METER_PERCENT);
}
