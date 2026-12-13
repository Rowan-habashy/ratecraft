import type { InputDrafts } from "@/types/inputs";

/** The reference inputs of the documentation, as typed. */
const REFERENCE_DRAFTS: InputDrafts = {
  monthlyIncome: "5000",
  monthlyExpenses: "500",
  billableHours: "120",
  commissionPercent: "10",
  existingRate: "",
  projectHours: "40",
  contingencyPercent: "10",
  projectExpenses: "200",
  offer: "2500",
};

export function createDrafts(changes: Partial<InputDrafts> = {}): InputDrafts {
  return { ...REFERENCE_DRAFTS, ...changes };
}
