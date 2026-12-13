import type { Decimal } from "decimal.js";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { INPUT_LABELS } from "@/constants/input-labels";
import { WIZARD_STEP_NAMES } from "@/constants/wizard-steps";
import { formatHours, formatMoney, formatPercent } from "@/helpers/formatting";
import type { PricingInputs } from "@/types/financial";
import type { WizardStep } from "@/types/session";

interface InputGroupProps {
  title: string;
  /** Each label with its formatted value. */
  values: [label: string, value: string][];
  editLabel: string;
  onEdit: (() => void) | undefined;
  children?: ReactNode;
}

function InputGroup({
  title,
  values,
  editLabel,
  onEdit,
  children,
}: InputGroupProps) {
  return (
    <Card className="flex flex-col gap-4">
      <h3 className="text-card-title">{title}</h3>
      {values.length > 0 && (
        <dl className="flex flex-col gap-2 text-small">
          {values.map(([label, value]) => (
            <div key={label} className="flex flex-wrap justify-between gap-x-2">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="ml-auto whitespace-nowrap tabular-nums">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      )}
      {children}
      {onEdit && (
        <Button
          variant="secondary"
          onClick={onEdit}
          className="mt-auto sm:self-start"
        >
          {editLabel}
        </Button>
      )}
    </Card>
  );
}

interface ReportInputsProps {
  inputs: PricingInputs;
  /** Undefined in a pricing-only report. */
  offer: Decimal | undefined;
  /** Without it, the inputs are shown without buttons, as in the PDF. */
  onEdit?: (step: WizardStep) => void;
}

/** The inputs of each step. Says so when there is no offer (BR-16). */
export function ReportInputs({ inputs, offer, onEdit }: ReportInputsProps) {
  return (
    <div className="grid grid-cols-1 gap-card lg:grid-cols-3">
      <InputGroup
        title={WIZARD_STEP_NAMES["step-1"]}
        values={[
          [INPUT_LABELS.monthlyIncome, formatMoney(inputs.monthlyIncome)],
          [INPUT_LABELS.monthlyExpenses, formatMoney(inputs.monthlyExpenses)],
          [INPUT_LABELS.billableHours, formatHours(inputs.billableHours)],
          [
            INPUT_LABELS.commissionPercent,
            formatPercent(inputs.commissionPercent),
          ],
        ]}
        editLabel="Edit goals"
        onEdit={onEdit && (() => onEdit("step-1"))}
      />
      <InputGroup
        title={WIZARD_STEP_NAMES["step-2"]}
        values={[
          [
            INPUT_LABELS.existingRate,
            inputs.existingRate ? formatMoney(inputs.existingRate) : "None",
          ],
          [INPUT_LABELS.projectHours, formatHours(inputs.projectHours)],
          [
            INPUT_LABELS.contingencyPercent,
            formatPercent(inputs.contingencyPercent),
          ],
          [INPUT_LABELS.projectExpenses, formatMoney(inputs.projectExpenses)],
        ]}
        editLabel="Edit project"
        onEdit={onEdit && (() => onEdit("step-2"))}
      />
      <InputGroup
        title={WIZARD_STEP_NAMES["step-3"]}
        values={offer ? [[INPUT_LABELS.offer, formatMoney(offer)]] : []}
        editLabel={offer ? "Edit offer" : "Add an offer"}
        onEdit={onEdit && (() => onEdit("step-3"))}
      >
        {!offer && (
          <p>No offer was provided, so this report covers your pricing only.</p>
        )}
      </InputGroup>
    </div>
  );
}
