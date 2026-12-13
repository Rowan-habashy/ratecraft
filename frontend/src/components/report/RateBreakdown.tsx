import { Breakdown, BreakdownRow } from "@/components/report/Breakdown";
import { formatMoney, formatTargetHourlyEarnings } from "@/helpers/formatting";
import type { PricingResults } from "@/types/financial";

export function RateBreakdown({ pricing }: { pricing: PricingResults }) {
  return (
    <Breakdown>
      <BreakdownRow
        label="Target hourly earnings"
        value={formatTargetHourlyEarnings(pricing.targetHourlyEarnings)}
      >
        What you need to keep for each billable hour, after commission.
      </BreakdownRow>
      <BreakdownRow
        label="Minimum gross hourly rate"
        value={formatMoney(pricing.minimumHourlyRate)}
      >
        The lowest rate to charge customers, before commission, that meets your
        target.
      </BreakdownRow>
      <BreakdownRow
        label="Applied hourly rate"
        value={formatMoney(pricing.appliedHourlyRate)}
      >
        {pricing.appliedRateSource === "existing"
          ? "Your existing rate, used for this project."
          : "Your minimum gross hourly rate, used for this project."}
      </BreakdownRow>
    </Breakdown>
  );
}
