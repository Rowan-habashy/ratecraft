import type { Decimal } from "decimal.js";

import { RECOMMENDATION_TITLES } from "@/constants/recommendation-titles";
import { roundToNearestCent } from "@/helpers/decimal";
import type { OfferEvaluation } from "@/types/financial";

const MINUS_SIGN = "−";
const CENT_PLACES = 2;
const LONGEST_NORMAL_AMOUNT = 13;
const ACHIEVEMENT_DECIMAL_PLACES = 1;

/**
 * Works on text, so that very large amounts keep every digit and never use scientific notation.
 * Without a number of decimal places, the value is shown as it is.
 */
function formatAbsolute(value: Decimal, decimalPlaces?: number): string {
  const [whole = "", decimals] = (
    decimalPlaces === undefined
      ? value.abs().toFixed()
      : value.abs().toFixed(decimalPlaces)
  ).split(".");
  const groupedWhole = whole.replace(/\B(?=(\d{3})+$)/g, ",");

  return decimals ? `${groupedWhole}.${decimals}` : groupedWhole;
}

// Zero can carry a sign after rounding, for example −$0.00005.
function getSign(value: Decimal): string {
  return value.isNegative() && !value.isZero() ? MINUS_SIGN : "";
}

export function formatMoney(amount: Decimal): string {
  const rounded = roundToNearestCent(amount);

  return `${getSign(rounded)}$${formatAbsolute(rounded, CENT_PLACES)}`;
}

const AXIS_FORMAT = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  minimumFractionDigits: 0,
  maximumSignificantDigits: 3,
});

/** Only for the scale of a chart, such as $40B. Every other amount is shown in full. */
export function formatAxisAmount(amount: number): string {
  return AXIS_FORMAT.format(amount).replace("-", MINUS_SIGN);
}

/** Longer than $1,000,000.00. Such an amount needs a smaller size in a narrow place. */
export function isLongAmount(formattedAmount: string): boolean {
  return formattedAmount.length > LONGEST_NORMAL_AMOUNT;
}

/** The target is never zero, so it is never shown as $0.00 (DD-03). Other amounts can be. */
export function formatTargetHourlyEarnings(target: Decimal): string {
  return roundToNearestCent(target).isZero()
    ? "less than $0.01"
    : formatMoney(target);
}

/** Expects a percentage that the calculation already rounded to one decimal (BR-14). */
export function formatTargetAchievement(percent: Decimal): string {
  return `${getSign(percent)}${formatAbsolute(percent, ACHIEVEMENT_DECIMAL_PLACES)}%`;
}

/** For a number that the user can enter, which is never negative. It is shown without rounding. */
export function formatNumber(value: Decimal): string {
  return formatAbsolute(value);
}

/** For a percentage that the user entered. */
export function formatPercent(percent: Decimal): string {
  return `${formatNumber(percent)}%`;
}

const DATE_FORMAT = new Intl.DateTimeFormat("en-US", { dateStyle: "long" });

/** The day on this device, such as December 14, 2026. */
export function formatDate(date: Date): string {
  return DATE_FORMAT.format(date);
}

export function formatHours(hours: Decimal): string {
  return `${formatNumber(hours)} ${hours.equals("1") ? "hour" : "hours"}`;
}

/** The outcome of an offer in short, for screen readers. */
export function describeOutcome({
  results,
  recommendation,
}: OfferEvaluation): string {
  return `Net project earnings: ${formatMoney(results.netEarnings)}. Effective hourly earnings: ${formatMoney(results.effectiveHourlyEarnings)}. Recommendation: ${RECOMMENDATION_TITLES[recommendation.decision]}.`;
}
