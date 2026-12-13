import { type SubmitEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { RateSummary } from "@/components/wizard/RateSummary";
import type { RateInputs, RateResults } from "@/types/financial";
import type { FieldError, InputDrafts, InputName } from "@/types/inputs";

interface StepField {
  name: keyof RateInputs;
  label: string;
  prefix?: string;
  suffix?: string;
  help: string;
}

const FIELDS: StepField[] = [
  {
    name: "monthlyIncome",
    label: "Desired monthly income",
    prefix: "$",
    help: "What you want to have each month after business expenses and before taxes.",
  },
  {
    name: "monthlyExpenses",
    label: "Monthly business expenses",
    prefix: "$",
    help: "Regular costs of your business, such as software or insurance. Enter 0 if you have none. Costs of a single project come in step 2. Enter each cost in only one of the two places.",
  },
  {
    name: "billableHours",
    label: "Monthly billable hours",
    suffix: "hours",
    help: "Hours each month that customers pay for. Leave out time for administration or finding work.",
  },
  {
    name: "commissionPercent",
    label: "Platform commission",
    suffix: "%",
    help: "The share that a platform keeps from each payment. Enter 0 if you do not use one.",
  },
];

interface GoalsStepProps {
  inputs: InputDrafts;
  errors: FieldError[];
  rates: RateResults | undefined;
  onInputChange: (name: InputName, text: string) => void;
  onContinue: () => void;
}

export function GoalsStep({
  inputs,
  errors,
  rates,
  onInputChange,
  onContinue,
}: GoalsStepProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);

  function findError(name: InputName) {
    return errors.find((error) => error.name === name)?.message;
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const [firstError] = errors;

    if (!firstError) {
      onContinue();
      return;
    }

    setIsSubmitted(true);
    const field = event.currentTarget.elements.namedItem(firstError.name);

    if (field instanceof HTMLElement) {
      field.focus();
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
      {FIELDS.map((field) => (
        <TextField
          key={field.name}
          {...field}
          value={inputs[field.name]}
          error={findError(field.name)}
          isSubmitted={isSubmitted}
          onChange={(text) => onInputChange(field.name, text)}
        />
      ))}
      <RateSummary
        rates={rates}
        neededFields={FIELDS.filter(({ name }) => findError(name)).map(
          ({ label }) => label,
        )}
      />
      <Button
        type="submit"
        // Leaving a field can show an error, which moves this button away before the click is complete.
        onMouseDown={(event) => event.preventDefault()}
        className="sm:self-end"
      >
        Continue
      </Button>
    </form>
  );
}
