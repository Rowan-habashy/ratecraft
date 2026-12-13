import type { Ref } from "react";

import { GoalsStep } from "@/components/wizard/GoalsStep";
import { OfferStep } from "@/components/wizard/OfferStep";
import { ProjectStep } from "@/components/wizard/ProjectStep";
import type { StepProps } from "@/components/wizard/StepForm";
import { WizardFrame } from "@/components/wizard/WizardFrame";
import { useFinancialResults } from "@/hooks/useFinancialResults";
import { useSession } from "@/hooks/useSession";
import { useSessionDispatch } from "@/hooks/useSessionDispatch";
import { useStepErrors } from "@/hooks/useStepErrors";
import type { WizardStep } from "@/types/session";

const PURPOSES = {
  "step-1":
    "Enter what you want to earn, what your business costs, and how much you work. Your rate appears as you type.",
  "step-2":
    "Describe the project. Its price and the lowest offer that you can accept appear as you type.",
  "step-3":
    "If a customer made an offer, see what you would really earn and whether it meets your target.",
};

interface WizardPageProps {
  step: WizardStep;
  titleRef: Ref<HTMLHeadingElement>;
}

export function WizardPage({ step, titleRef }: WizardPageProps) {
  const { inputs, isOpenedFromReport } = useSession().session;
  const { dispatch } = useSessionDispatch();
  const errors = useStepErrors(step);
  const { rates, lowRate, pricingInputs, pricing, originalOffer } =
    useFinancialResults();

  const stepProps: StepProps = {
    inputs,
    errors,
    onInputChange: (name, text) =>
      dispatch({ type: "input-changed", name, text }),
    onContinue:
      isOpenedFromReport && step === "step-3"
        ? undefined
        : () => dispatch({ type: "continued" }),
    onUpdateReport: isOpenedFromReport
      ? () => dispatch({ type: "report-updated" })
      : undefined,
  };
  const onBack = () => dispatch({ type: "went-back" });

  return (
    <WizardFrame step={step} titleRef={titleRef} purpose={PURPOSES[step]}>
      {step === "step-1" && <GoalsStep {...stepProps} rates={rates} />}
      {step === "step-2" && (
        <ProjectStep
          {...stepProps}
          onBack={onBack}
          pricingInputs={pricingInputs}
          pricing={pricing}
          lowRate={lowRate}
        />
      )}
      {step === "step-3" && (
        <OfferStep
          {...stepProps}
          onBack={onBack}
          pricingInputs={pricingInputs}
          pricing={pricing}
          evaluation={originalOffer}
        />
      )}
    </WizardFrame>
  );
}
