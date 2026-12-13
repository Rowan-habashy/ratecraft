import type { StepField } from "@/components/wizard/StepForm";
import type { FieldError } from "@/types/inputs";

interface MissingInputsProps {
  /** What the user will see, such as "your rate". */
  result: string;
  fields: StepField[];
  errors: FieldError[];
}

/** Names the fields that still need a valid value. */
export function MissingInputs({ result, fields, errors }: MissingInputsProps) {
  const labels = fields
    .filter((field) => errors.some(({ name }) => name === field.name))
    .map(({ label }) => label);

  return (
    <>
      To see {result}, enter a valid value for:{" "}
      <span className="font-semibold">{labels.join(", ")}</span>
    </>
  );
}
