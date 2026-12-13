import { type ReactNode, type SubmitEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { useIsWideScreen } from "@/hooks/useIsWideScreen";
import type { FieldError, InputDrafts, InputName } from "@/types/inputs";

export interface StepField {
  name: InputName;
  label: string;
  prefix?: string;
  suffix?: string;
  help: string;
}

/** What every step receives from its page. */
export interface StepProps {
  inputs: InputDrafts;
  errors: FieldError[];
  onInputChange: (name: InputName, text: string) => void;
  onContinue: () => void;
  /** Absent in the first step. */
  onBack?: () => void;
}

interface StepFormProps extends StepProps {
  fields: StepField[];
  /** Shown below a field, such as a warning about its value. */
  notes?: Partial<Record<InputName, ReactNode>>;
  /** The live results, between the fields and the actions. */
  children: ReactNode;
}

/** The fields and actions of a step. It continues only without errors, and otherwise shows all of them. */
export function StepForm({
  fields,
  notes,
  inputs,
  errors,
  onInputChange,
  onContinue,
  onBack,
  children,
}: StepFormProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const isWideScreen = useIsWideScreen();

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

  const backButton = onBack && (
    <Button
      key="back"
      variant="secondary"
      onMouseDown={(event) => event.preventDefault()}
      onClick={onBack}
    >
      Back
    </Button>
  );
  const continueButton = (
    <Button
      key="continue"
      type="submit"
      // Leaving a field can show an error, which moves this button away before the click is complete.
      onMouseDown={(event) => event.preventDefault()}
      className="sm:ml-auto"
    >
      Continue
    </Button>
  );

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
      {fields.map((field) => (
        <div key={field.name} className="flex flex-col gap-3">
          <TextField
            {...field}
            value={inputs[field.name]}
            error={errors.find(({ name }) => name === field.name)?.message}
            isSubmitted={isSubmitted}
            onChange={(text) => onInputChange(field.name, text)}
          />
          {notes?.[field.name]}
        </div>
      ))}
      {children}
      {/* Small screens show the main action first. The Tab key follows the order of the elements. */}
      <div className="flex flex-col gap-3 sm:flex-row">
        {isWideScreen
          ? [backButton, continueButton]
          : [continueButton, backButton]}
      </div>
    </form>
  );
}
