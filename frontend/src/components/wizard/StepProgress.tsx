import { Circle, CircleCheck, CircleDot } from "lucide-react";

import { WIZARD_STEP_NAMES, WIZARD_STEPS } from "@/constants/wizard-steps";
import { cn } from "@/helpers/class-names";
import type { WizardStep } from "@/types/session";

const STATES = {
  completed: { Icon: CircleCheck, text: "Completed" },
  current: { Icon: CircleDot, text: "Current step" },
  upcoming: { Icon: Circle, text: "Not started" },
};

function getState(position: number, currentPosition: number) {
  if (position === currentPosition) {
    return STATES.current;
  }

  return position < currentPosition ? STATES.completed : STATES.upcoming;
}

export function StepProgress({ currentStep }: { currentStep: WizardStep }) {
  const currentPosition = WIZARD_STEPS.indexOf(currentStep);

  return (
    // Safari ignores a list without bullets unless it has the role.
    <ol role="list" aria-label="Progress" className="flex flex-wrap gap-3">
      {WIZARD_STEPS.map((step, position) => {
        const isCurrent = step === currentStep;
        const { Icon, text } = getState(position, currentPosition);

        return (
          <li
            key={step}
            aria-current={isCurrent ? "step" : undefined}
            className={cn(
              "min-w-24 flex-1 border-t-2 border-border pt-2 text-small text-muted-foreground",
              position <= currentPosition && "border-primary",
              isCurrent && "text-primary",
            )}
          >
            <p className="text-label">
              {position + 1}. {WIZARD_STEP_NAMES[step]}
            </p>
            <p className="mt-1 flex items-start gap-1">
              <Icon
                aria-hidden="true"
                className="mt-0.5 size-icon-small shrink-0"
              />
              {text}
            </p>
          </li>
        );
      })}
    </ol>
  );
}
