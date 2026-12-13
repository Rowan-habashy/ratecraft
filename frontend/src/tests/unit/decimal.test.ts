import { Decimal as LibraryDecimal } from "decimal.js";
import { expect, test } from "vitest";

import {
  createDecimal,
  divide,
  roundDownToTenth,
  roundToNearestCent,
  roundUpToCent,
} from "@/helpers/decimal";

test("NFR-01 adds decimal values exactly", () => {
  const sum = createDecimal("0.1").plus(createDecimal("0.2"));

  expect(sum.toFixed()).toBe("0.3");
  expect(roundUpToCent(sum).toFixed(2)).toBe("0.30");
});

test("TDR-03 keeps 40 digits without changing the settings of the library", () => {
  const third = divide(createDecimal("1"), createDecimal("3"));

  expect(third.toFixed()).toBe(`0.${"3".repeat(40)}`);
  expect(LibraryDecimal.precision).toBe(20);
});

test("TDR-03 refuses to divide by zero", () => {
  expect(() => divide(createDecimal("1"), createDecimal("0"))).toThrow(
    "divided by zero",
  );
});

test.each([
  ["50.92", "50.92"],
  ["50.920000000001", "50.93"],
  ["50.93", "50.93"],
])("BD-10 rounds a price of %s up to %s", (value, expected) => {
  expect(roundUpToCent(createDecimal(value)).toFixed(2)).toBe(expected);
});

test.each([
  ["225.924999", "225.92"],
  ["225.925", "225.93"],
  ["-0.504999", "-0.50"],
  ["-0.505", "-0.51"],
])("BD-10 rounds %s to the nearest cent, %s", (value, expected) => {
  expect(roundToNearestCent(createDecimal(value)).toFixed(2)).toBe(expected);
});

test.each([
  ["99.99", "99.9"],
  ["100", "100.0"],
  ["-1.09", "-1.1"],
])("OQ-02 rounds an achievement of %s down to %s", (value, expected) => {
  expect(roundDownToTenth(createDecimal(value)).toFixed(1)).toBe(expected);
});
