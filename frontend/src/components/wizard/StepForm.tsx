import {
  type MouseEvent,
  type ReactNode,
  type SubmitEvent,
  useState,
} from "react";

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
  /** Absent when "Update report" replaces it. */
  onContinue?: () => void;
  /** Only for a step that was opened from the report. It is then the main action (OQ-34). */
  onUpdateReport?: () => void;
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

/** Leaving a field can show an error, which moves the button away before the click is complete. */
function keepFocus(event: MouseEvent) {
  event.preventDefault();
}

/** The fields and actions of a step. It continues only without errors, and otherwise shows all of them. */
export function StepForm({
  fields,
  notes,
  inputs,
  errors,
  onInputChange,
  onContinue,
  onUpdateReport,
  onBack,
  children,
}: StepFormProps) {
  // The report had only valid values, so an error that is already here comes from an edit that the user left (AC-02.6).
  const [isSubmitted, setIsSubmitted] = useState(
    onUpdateReport !== undefined && errors.length > 0,
  );
  const isWideScreen = useIsWideScreen();

  /** Leaves the step, or shows all errors and moves to the first one. */
  function leave(form: HTMLFormElement | null, action?: () => void) {
    const [firstError] = errors;

    if (!firstError) {
      action?.();
      return;
    }

    setIsSubmitted(true);
    const field = form?.elements.namedItem(firstError.name);

    if (field instanceof HTMLElement) {
      field.focus();
    }
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    leave(event.currentTarget, onUpdateReport ?? onContinue);
  }

  const actions = [
    onBack && (
      <Button
        key="back"
        variant="secondary"
        onMouseDown={keepFocus}
        onClick={onBack}
        className="sm:mr-auto"
      >
        Back
      </Button>
    ),
    onUpdateReport && onContinue && (
      <Button
        key="continue"
        variant="secondary"
        onMouseDown={keepFocus}
        onClick={(event) => leave(event.currentTarget.form, onContinue)}
      >
        Continue
      </Button>
    ),
    <Button key="main" type="submit" onMouseDown={keepFocus}>
      {onUpdateReport ? "Update report" : "Continue"}
    </Button>,
  ];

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
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        {isWideScreen ? actions : actions.reverse()}
      </div>
    </form>
  );
}
