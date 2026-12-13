import { Message } from "@/components/ui/message";
import { MissingInputs } from "@/components/wizard/MissingInputs";
import { ProjectSummary } from "@/components/wizard/ProjectSummary";
import {
  type StepField,
  StepForm,
  type StepProps,
} from "@/components/wizard/StepForm";
import { formatMoney } from "@/helpers/formatting";
import type { LowRate, PricingInputs, PricingResults } from "@/types/financial";

const FIELDS: StepField[] = [
  {
    name: "existingRate",
    label: "Existing hourly rate (optional)",
    prefix: "$",
    help: "The rate that customers already pay you, before platform commission. Leave it blank to use your minimum gross hourly rate.",
  },
  {
    name: "projectHours",
    label: "Project hours",
    suffix: "hours",
    help: "The hours that you expect to work on this project.",
  },
  {
    name: "contingencyPercent",
    label: "Contingency",
    suffix: "%",
    help: "A share of labor that you add for unexpected work. Enter 0 for none.",
  },
  {
    name: "projectExpenses",
    label: "Project expenses",
    prefix: "$",
    help: "Costs that you have only because of this project. Enter 0 if there are none. Leave out the monthly expenses from step 1.",
  },
];

const RATE_WARNING = "Your existing rate is below your minimum";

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
          <Message variant="warning" title={RATE_WARNING} isAnnounced={false}>
            <p>
              Customers pay you {formatMoney(lowRate.existingRate)} per hour.
              You need at least {formatMoney(lowRate.minimumHourlyRate)} to meet
              your target. You can still continue.
            </p>
          </Message>
        ),
      }}
      {...stepProps}
    >
      <ProjectSummary
        pricingInputs={pricingInputs}
        pricing={pricing}
        rateWarning={lowRate && RATE_WARNING}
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
