import { MissingInputs } from "@/components/wizard/MissingInputs";
import { RateSummary } from "@/components/wizard/RateSummary";
import {
  type StepField,
  StepForm,
  type StepProps,
} from "@/components/wizard/StepForm";
import type { RateResults } from "@/types/financial";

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

interface GoalsStepProps extends StepProps {
  rates: RateResults | undefined;
}

export function GoalsStep({ rates, ...stepProps }: GoalsStepProps) {
  return (
    <StepForm fields={FIELDS} {...stepProps}>
      <RateSummary
        rates={rates}
        hint={
          <MissingInputs
            result="your rate"
            fields={FIELDS}
            errors={stepProps.errors}
          />
        }
      />
    </StepForm>
  );
}
