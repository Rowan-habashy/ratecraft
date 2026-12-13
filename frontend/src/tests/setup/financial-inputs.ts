import { createDecimal } from "@/helpers/decimal";
import type { PricingInputs } from "@/types/financial";

type InputTexts = Record<
  Exclude<keyof PricingInputs, "existingRate">,
  string
> & { existingRate?: string };

/** The reference inputs of the documentation. */
const REFERENCE_INPUTS: InputTexts = {
  monthlyIncome: "5000",
  monthlyExpenses: "500",
  billableHours: "120",
  commissionPercent: "10",
  projectHours: "40",
  contingencyPercent: "10",
  projectExpenses: "200",
};

/** Creates valid inputs from text: the reference inputs with the given changes. */
export function createInputs(changes: Partial<InputTexts> = {}): PricingInputs {
  const texts = { ...REFERENCE_INPUTS, ...changes };

  return {
    monthlyIncome: createDecimal(texts.monthlyIncome),
    monthlyExpenses: createDecimal(texts.monthlyExpenses),
    billableHours: createDecimal(texts.billableHours),
    commissionPercent: createDecimal(texts.commissionPercent),
    existingRate:
      texts.existingRate === undefined
        ? undefined
        : createDecimal(texts.existingRate),
    projectHours: createDecimal(texts.projectHours),
    contingencyPercent: createDecimal(texts.contingencyPercent),
    projectExpenses: createDecimal(texts.projectExpenses),
  };
}
