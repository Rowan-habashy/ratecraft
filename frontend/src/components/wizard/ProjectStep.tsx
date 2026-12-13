import { LowRateWarning } from "@/components/report/LowRateWarning";
import { MissingInputs } from "@/components/wizard/MissingInputs";
import { ProjectSummary } from "@/components/wizard/ProjectSummary";
import {
  type StepField,
  StepForm,
  type StepProps,
} from "@/components/wizard/StepForm";
import { INPUT_LABELS } from "@/constants/input-labels";
import { LOW_RATE_TITLE } from "@/constants/warning-titles";
import type { LowRate, PricingInputs, PricingResults } from "@/types/financial";

const FIELDS: StepField[] = [
  {
    name: "existingRate",
    label: `${INPUT_LABELS.existingRate} (optional)`,
    prefix: "$",
    help: "The rate that customers already pay you, before platform commission. Leave it blank to use your minimum gross hourly rate.",
  },
  {
    name: "projectHours",
    label: INPUT_LABELS.projectHours,
    suffix: "hours",
    help: "The hours that you expect to work on this project.",
  },
  {
    name: "contingencyPercent",
    label: INPUT_LABELS.contingencyPercent,
    suffix: "%",
    help: "A share of labor that you add for unexpected work. Enter 0 for none.",
  },
  {
    name: "projectExpenses",
    label: INPUT_LABELS.projectExpenses,
    prefix: "$",
    help: "Costs that you have only because of this project. Enter 0 if there are none. Leave out the monthly expenses from step 1.",
  },
];

interface ProjectStepProps extends StepProps {
  pricingInputs: PricingInputs | undefined;
  pricing: PricingResults | undefined;
  lowRate: LowRate | undefined;
}

export function ProjectStep({
  pricingInputs,
  pricing,
  lowRate,
  ...stepProps
}: ProjectStepProps) {
  return (
    <StepForm
      fields={FIELDS}
      notes={{
        existingRate: lowRate && (
          <LowRateWarning lowRate={lowRate}>
            You can still continue.
          </LowRateWarning>
        ),
      }}
      {...stepProps}
    >
      <ProjectSummary
        pricingInputs={pricingInputs}
        pricing={pricing}
        rateWarning={lowRate && LOW_RATE_TITLE}
        hint={
          <MissingInputs
            result="your project price"
            fields={FIELDS}
            errors={stepProps.errors}
          />
        }
      />
    </StepForm>
  );
}
