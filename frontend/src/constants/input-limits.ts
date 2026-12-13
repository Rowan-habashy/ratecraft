/**
 * The only definition of the input limits (OQ-03). They are text, because financial values are created
 * from text. Percentages are written as the user enters them: 50 means 50%.
 */
export const INPUT_LIMITS = {
  monthlyIncome: { min: "1.00", max: "1000000.00" },
  monthlyExpenses: { min: "0.00", max: "1000000.00" },
  billableHours: { min: "1.00", max: "744.00" },
  commissionPercent: { min: "0", max: "50" },
  existingRate: { min: "1.00", max: "10000.00" },
  projectHours: { min: "0.01", max: "10000.00" },
  contingencyPercent: { min: "0", max: "100" },
  projectExpenses: { min: "0.00", max: "1000000.00" },
  /** Also applies to a simulated offer. */
  offer: { min: "0.01", max: "100000000.00" },
} as const;

/** Every input accepts at most this many decimal places. */
export const MAX_INPUT_DECIMAL_PLACES = 2;
