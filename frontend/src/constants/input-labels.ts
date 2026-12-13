import type { InputName } from "@/types/inputs";

/** The same names in the wizard and the report. */
export const INPUT_LABELS = {
  monthlyIncome: "Desired monthly income",
  monthlyExpenses: "Monthly business expenses",
  billableHours: "Monthly billable hours",
  commissionPercent: "Platform commission",
  existingRate: "Existing hourly rate",
  projectHours: "Project hours",
  contingencyPercent: "Contingency",
  projectExpenses: "Project expenses",
  offer: "Customer offer",
} as const satisfies Record<InputName, string>;
