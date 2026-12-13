/** In the order in which the user goes through them. */
export const WIZARD_STEPS = ["step-1", "step-2", "step-3"] as const;

export const WIZARD_STEP_NAMES = {
  "step-1": "Goals and rate",
  "step-2": "Project and price",
  "step-3": "Customer offer",
} as const;
