import type { ReactNode, Ref } from "react";

import { StepProgress } from "@/components/wizard/StepProgress";
import { WIZARD_STEP_NAMES, WIZARD_STEPS } from "@/constants/wizard-steps";
import type { WizardStep } from "@/types/session";

interface WizardFrameProps {
  step: WizardStep;
  purpose: string;
  titleRef: Ref<HTMLHeadingElement>;
  children: ReactNode;
}

/** What every step has in common: progress, title, and purpose. */
export function WizardFrame({
  step,
  purpose,
  titleRef,
  children,
}: WizardFrameProps) {
  return (
    <div className="flex flex-col gap-6">
      <StepProgress currentStep={step} />
      <div>
        <h1 ref={titleRef} tabIndex={-1} className="text-page-title">
          <span className="block text-label text-muted-foreground">
            Step {WIZARD_STEPS.indexOf(step) + 1} of {WIZARD_STEPS.length}
            <span className="sr-only">:</span>
          </span>{" "}
          {WIZARD_STEP_NAMES[step]}
        </h1>
        <p className="mt-2 max-w-text">{purpose}</p>
      </div>
      {children}
    </div>
  );
}
