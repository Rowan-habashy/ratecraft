import { useSession } from "@/hooks/useSession";
import { STEP_SCHEMAS, validateInputs } from "@/schemas/input-schemas";
import type { FieldError } from "@/types/inputs";
import type { WizardStep } from "@/types/session";

/** The invalid fields of a step in the order in which they are shown. The reducer uses the same check. */
export function useStepErrors(step: WizardStep): FieldError[] {
  const { inputs } = useSession().session;
  const validation = validateInputs(STEP_SCHEMAS[step], inputs);

  return validation.isValid ? [] : validation.errors;
}
