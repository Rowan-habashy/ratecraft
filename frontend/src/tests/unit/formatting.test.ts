import { expect, test } from "vitest";

import { createDecimal, divide } from "@/helpers/decimal";
import {
  formatAxisAmount,
  formatDate,
  formatHours,
  formatMoney,
  formatNumber,
  formatPercent,
  formatTargetAchievement,
  formatTargetHourlyEarnings,
} from "@/helpers/formatting";

test.each([
  ["2463.15", "$2,463.15"],
  ["-20", "−$20.00"],
  ["80002000000", "$80,002,000,000.00"],
  ["0", "$0.00"],
  ["999.995", "$1,000.00"],
  ["-1234567.895", "−$1,234,567.90"],
  // Effective hourly earnings of AC-06.2: just below zero, without a minus sign.
  ["-0.00005", "$0.00"],
  ["1e30", `$1${",000".repeat(10)}.00`],
])("AC-17.6 formats an amount of %s as %s", (amount, expected) => {
  expect(formatMoney(createDecimal(amount))).toBe(expected);
});

test("AC-01.6 shows a target below half a cent as less than $0.01", () => {
  const smallestTarget = divide(createDecimal("1"), createDecimal("744"));

  expect(formatTargetHourlyEarnings(smallestTarget)).toBe("less than $0.01");
  expect(formatTargetHourlyEarnings(createDecimal("0.005"))).toBe("$0.01");
  expect(formatTargetHourlyEarnings(createDecimal("45.8333"))).toBe("$45.83");
});

test.each([
  ["100", "100.0%"],
  ["-1.1", "−1.1%"],
  ["0", "0.0%"],
  ["123456.7", "123,456.7%"],
])("AC-13.6 formats an achievement of %s as %s", (percent, expected) => {
  expect(formatTargetAchievement(createDecimal(percent))).toBe(expected);
});

test.each([
  ["10", "10%"],
  ["12.25", "12.25%"],
  ["0", "0%"],
])("formats an entered percentage of %s as %s", (percent, expected) => {
  expect(formatPercent(createDecimal(percent))).toBe(expected);
});

test.each([
  ["12.25", "12.25 hours"],
  ["120.50", "120.5 hours"],
  ["10000", "10,000 hours"],
  ["1.00", "1 hour"],
])("formats %s hours as %s", (hours, expected) => {
  expect(formatHours(createDecimal(hours))).toBe(expected);
});

test("formats a number without a unit and without rounding", () => {
  expect(formatNumber(createDecimal("10000"))).toBe("10,000");
  expect(formatNumber(createDecimal("0.01"))).toBe("0.01");
});

test.each([
  [new Date(2026, 11, 14, 0, 0), "December 14, 2026"],
  [new Date(2027, 0, 5, 23, 59), "January 5, 2027"],
])("formats the local day of %s as %s", (date, expected) => {
  expect(formatDate(date)).toBe(expected);
});

test.each([
  [0, "$0"],
  [0.005, "$0.005"],
  [100, "$100"],
  [2500, "$2.5K"],
  [40_000_000_000, "$40B"],
  [-1_000_000, "−$1M"],
])("the scale of a chart shortens %s to %s", (amount, expected) => {
  expect(formatAxisAmount(amount)).toBe(expected);
});
