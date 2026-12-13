import { Breakdown, BreakdownRow } from "@/components/report/Breakdown";
import { formatHours, formatMoney, formatPercent } from "@/helpers/formatting";
import type { OfferResults, PricingInputs } from "@/types/financial";

interface EarningsBreakdownProps {
  inputs: PricingInputs;
  results: OfferResults;
  offerLabel?: string;
}

/** The lines add up exactly to the net project earnings (INV-02). */
export function EarningsBreakdown({
  inputs,
  results,
  offerLabel = "Customer offer",
}: EarningsBreakdownProps) {
  return (
    <Breakdown>
      <BreakdownRow label={offerLabel} value={formatMoney(results.offer)} />
      <BreakdownRow
        label="Less platform commission"
        value={formatMoney(results.commission)}
      >
        {formatPercent(inputs.commissionPercent)} of the whole offer.
      </BreakdownRow>
      <BreakdownRow
        label="Less project expenses"
        value={formatMoney(inputs.projectExpenses)}
      />
      <BreakdownRow
        label="Net project earnings"
        value={formatMoney(results.netEarnings)}
        isTotal
      >
        What you would keep, before taxes.
      </BreakdownRow>
      <BreakdownRow
        label="Effective hourly earnings"
        value={formatMoney(results.effectiveHourlyEarnings)}
      >
        Net project earnings for each of {formatHours(inputs.projectHours)}.
      </BreakdownRow>
    </Breakdown>
  );
}
