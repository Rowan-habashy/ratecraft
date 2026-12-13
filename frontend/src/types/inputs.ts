import type { Decimal } from "decimal.js";

/** The nine inputs exactly as typed, which includes unfinished and invalid text. */
export interface InputDrafts {
  monthlyIncome: string;
  monthlyExpenses: string;
  billableHours: string;
  commissionPercent: string;
  existingRate: string;
  projectHours: string;
  contingencyPercent: string;
  projectExpenses: string;
  offer: string;
}

export type InputName = keyof InputDrafts;

/** `value` is undefined when an optional field is blank. */
export type FieldValidation =
  | { isValid: true; value: Decimal | undefined }
  | { isValid: false; message: string };

export interface FieldError {
  name: InputName;
  message: string;
}

export type InputsValidation<Values> =
  | { isValid: true; values: Values }
  /** In the order in which the fields are shown, with one error for each invalid field. */
  | { isValid: false; errors: FieldError[] };
