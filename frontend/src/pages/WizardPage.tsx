import type { Ref } from "react";

import { Button } from "@/components/ui/button";
import { GoalsStep } from "@/components/wizard/GoalsStep";
import { WizardFrame } from "@/components/wizard/WizardFrame";
import { useFinancialResults } from "@/hooks/useFinancialResults";
import { useSession } from "@/hooks/useSession";
import { useSessionDispatch } from "@/hooks/useSessionDispatch";
import { useStepErrors } from "@/hooks/useStepErrors";
import type { WizardStep } from "@/types/session";

interface WizardPageProps {
  step: WizardStep;
  titleRef: Ref<HTMLHeadingElement>;
}

export function WizardPage({ step, titleRef }: WizardPageProps) {
  const { inputs } = useSession().session;
  const { dispatch } = useSessionDispatch();
  const errors = useStepErrors(step);
  const { rates } = useFinancialResults();

  if (step === "step-1") {
    return (
      <WizardFrame
        step={step}
        titleRef={titleRef}
        purpose="Enter what you want to earn, what your business costs, and how much you work. Your rate appears as you type."
      >
        <GoalsStep
          inputs={inputs}
          errors={errors}
          rates={rates}
          onInputChange={(name, text) =>
            dispatch({ type: "input-changed", name, text })
          }
          onContinue={() => dispatch({ type: "continued" })}
        />
      </WizardFrame>
    );
  }

  // T009 replaces this with steps 2 and 3.
  return (
    <WizardFrame
      step={step}
      titleRef={titleRef}
      purpose="This step is not available yet. Your figures from step 1 are kept in this tab."
    >
      <Button
        variant="secondary"
        onClick={() => dispatch({ type: "went-back" })}
        className="sm:self-start"
      >
        Back
      </Button>
    </WizardFrame>
  );
}
