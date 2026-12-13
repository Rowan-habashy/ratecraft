import type { ReactNode } from "react";

import { KeyAmount } from "@/components/ui/key-amount";
import { StepResults } from "@/components/wizard/StepResults";
import { formatMoney, formatTargetHourlyEarnings } from "@/helpers/formatting";
import type { RateResults } from "@/types/financial";

interface RateSummaryProps {
  /** Undefined while an input is missing or invalid. */
  rates: RateResults | undefined;
  hint: ReactNode;
}

export function RateSummary({ rates, hint }: RateSummaryProps) {
  const target =
    rates && formatTargetHourlyEarnings(rates.targetHourlyEarnings);
  const minimumRate = rates && formatMoney(rates.minimumHourlyRate);
  const hasResults = target !== undefined && minimumRate !== undefined;

  return (
    <StepResults
      title="Your rate"
      hint={hint}
      announcement={
        hasResults
          ? `Target hourly earnings: ${target}. Minimum gross hourly rate: ${minimumRate}.`
          : ""
      }
    >
      {hasResults ? (
        <div className="grid grid-cols-1 gap-card sm:grid-cols-2">
          <KeyAmount
            label="Target hourly earnings"
            amount={target}
            explanation="What you need to keep for each billable hour, after commission and before taxes. It covers your monthly business expenses as well as your income."
          />
          <KeyAmount
            label="Minimum gross hourly rate"
            amount={minimumRate}
            explanation="The lowest rate to charge customers, before commission, that meets your target."
          />
        </div>
      ) : undefined}
    </StepResults>
  );
}
