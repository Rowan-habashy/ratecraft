import type { Decimal } from "decimal.js";
import { z } from "zod";

import {
  INPUT_LIMITS,
  MAX_INPUT_DECIMAL_PLACES,
} from "@/constants/input-limits";
import { createDecimal } from "@/helpers/decimal";
import { formatMoney, formatNumber, formatPercent } from "@/helpers/formatting";
import type {
  FieldValidation,
  InputDrafts,
  InputName,
  InputsValidation,
} from "@/types/inputs";
import type { WizardStep } from "@/types/session";

/** Digits with at most one decimal point. Signs, commas, symbols, and exponents are not accepted (DD-02). */
const PLAIN_NUMBER = /^(\d+(\.\d*)?|\.\d+)$/;

const FORMAT_MESSAGE =
  "Enter a plain number such as 1000.50, without commas or symbols";
const DECIMALS_MESSAGE = `Enter a number with at most ${MAX_INPUT_DECIMAL_PLACES} decimal places`;

/** Counts decimals as typed, so 120.500 has three. */
function hasAllowedDecimals(text: string): boolean {
  const [, decimals = ""] = text.split(".");

  return decimals.length <= MAX_INPUT_DECIMAL_PLACES;
}

function describeRange(
  name: InputName,
  label: string,
  formatLimit: (limit: Decimal) => string,
): string {
  const { min, max } = INPUT_LIMITS[name];

  return `Enter ${label} between ${formatLimit(createDecimal(min))} and ${formatLimit(createDecimal(max))}`;
}

/** Each check stops the next one, so that a value gives exactly one error. */
function createNumberSchema(name: InputName, rangeMessage: string) {
  const { min, max } = INPUT_LIMITS[name];

  return z
    .string()
    .regex(PLAIN_NUMBER, { error: FORMAT_MESSAGE, abort: true })
    .refine(hasAllowedDecimals, { error: DECIMALS_MESSAGE, abort: true })
    .transform(createDecimal)
    .refine(
      (value) =>
        value.greaterThanOrEqualTo(min) && value.lessThanOrEqualTo(max),
      { error: rangeMessage },
    );
}

function createRequiredSchema(
  name: InputName,
  label: string,
  formatLimit: (limit: Decimal) => string,
) {
  const rangeMessage = describeRange(name, label, formatLimit);

  return z
    .string()
    .trim()
    .min(1, { error: `This field is required. ${rangeMessage}`, abort: true })
    .pipe(createNumberSchema(name, rangeMessage));
}

function createOptionalSchema(
  name: InputName,
  label: string,
  formatLimit: (limit: Decimal) => string,
) {
  const rangeMessage = `${describeRange(name, label, formatLimit)}, or leave it blank`;

  return (
    z
      .string()
      .trim()
      .transform((text) => (text === "" ? undefined : text))
      .pipe(createNumberSchema(name, rangeMessage).optional())
      // Keeps a blank field in the result as undefined. Its type would otherwise allow it to be missing.
      .transform((value): Decimal | undefined => value)
  );
}

// The inputs of each step are defined only here, in the order in which they are shown.

export const rateInputsSchema = z.object({
  monthlyIncome: createRequiredSchema(
    "monthlyIncome",
    "a monthly income",
    formatMoney,
  ),
  monthlyExpenses: createRequiredSchema(
    "monthlyExpenses",
    "monthly expenses",
    formatMoney,
  ),
  billableHours: createRequiredSchema(
    "billableHours",
    "billable hours",
    formatNumber,
  ),
  commissionPercent: createRequiredSchema(
    "commissionPercent",
    "a commission",
    formatPercent,
  ),
});

export const projectInputsSchema = z.object({
  existingRate: createOptionalSchema(
    "existingRate",
    "an hourly rate",
    formatMoney,
  ),
  projectHours: createRequiredSchema(
    "projectHours",
    "project hours",
    formatNumber,
  ),
  contingencyPercent: createRequiredSchema(
    "contingencyPercent",
    "a contingency",
    formatPercent,
  ),
  projectExpenses: createRequiredSchema(
    "projectExpenses",
    "project expenses",
    formatMoney,
  ),
});

export const offerInputSchema = z.object({
  offer: createOptionalSchema("offer", "an offer", formatMoney),
});

/** Steps 1 and 2: everything that a price needs. */
export const pricingInputsSchema = rateInputsSchema.extend(
  projectInputsSchema.shape,
);

export const allInputsSchema = pricingInputsSchema.extend(
  offerInputSchema.shape,
);

export const STEP_SCHEMAS: Record<WizardStep, z.ZodType> = {
  "step-1": rateInputsSchema,
  "step-2": projectInputsSchema,
  "step-3": offerInputSchema,
};

const INPUT_NAMES = allInputsSchema.keyof().options;

/** There is always exactly one issue, because each check stops the next one. */
function describeIssues(issues: { message: string }[]): string {
  return issues.map(({ message }) => message).join();
}

/** Also validates a simulated offer, which follows the rules of `offer`. */
export function validateField(name: InputName, text: string): FieldValidation {
  const result = allInputsSchema.shape[name].safeParse(text);

  return result.success
    ? { isValid: true, value: result.data }
    : {
        isValid: false,
        message: describeIssues(result.error.issues),
      };
}

/** Validates the inputs of the given schema and ignores the others. */
export function validateInputs<Values>(
  schema: z.ZodType<Values>,
  drafts: InputDrafts,
): InputsValidation<Values> {
  const result = schema.safeParse(drafts);

  if (result.success) {
    return { isValid: true, values: result.data };
  }

  const { issues } = result.error;

  return {
    isValid: false,
    errors: INPUT_NAMES.flatMap((name) =>
      issues
        .filter(({ path }) => path[0] === name)
        .map(({ message }) => ({ name, message })),
    ),
  };
}
