import { Decimal as LibraryDecimal } from "decimal.js";

const CENT_PLACES = 2;
const TENTH_PLACES = 1;

/** A separate copy, so that the settings of the library itself do not change (TDR-03). */
const FinancialDecimal = LibraryDecimal.clone({ precision: 40 });

/** Creates a financial value. It accepts only text, because native numbers are not exact (TDR-03). */
export function createDecimal(text: string): LibraryDecimal {
  return new FinancialDecimal(text);
}

/** The single, final division of a result. Dividing in stages can add a false cent (TDR-03, AC-07.6). */
export function divide(
  dividend: LibraryDecimal,
  divisor: LibraryDecimal,
): LibraryDecimal {
  if (divisor.isZero()) {
    throw new Error("A financial value cannot be divided by zero.");
  }

  return dividend.dividedBy(divisor);
}

/** `up()` in the financial rules: up to the next cent. */
export function roundUpToCent(value: LibraryDecimal): LibraryDecimal {
  return value.toDecimalPlaces(CENT_PLACES, LibraryDecimal.ROUND_CEIL);
}

/** `near()` in the financial rules: to the nearest cent, with halves away from zero. */
export function roundToNearestCent(value: LibraryDecimal): LibraryDecimal {
  return value.toDecimalPlaces(CENT_PLACES, LibraryDecimal.ROUND_HALF_UP);
}

/** Up to two significant digits: 3,694.73 becomes 3,700. Only for the ends of a range, never for a result (OQ-42). */
export function roundUpToTwoDigits(value: LibraryDecimal): LibraryDecimal {
  return value.toSignificantDigits(2, LibraryDecimal.ROUND_UP);
}

/** Toward the lower number, also below zero: −1.09 becomes −1.1 (BR-14, AC-13.6). For percentages, not money. */
export function roundDownToTenth(value: LibraryDecimal): LibraryDecimal {
  return value.toDecimalPlaces(TENTH_PLACES, LibraryDecimal.ROUND_FLOOR);
}
