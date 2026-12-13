import { Breakdown, BreakdownRow } from "@/components/report/Breakdown";
import { formatHours, formatMoney, formatPercent } from "@/helpers/formatting";
import type { PricingInputs, PricingResults } from "@/types/financial";

/** Commission is part of the rate and of the expense recovery, so it is not a line of its own. */
function describeExpenseRecovery({
  projectExpenses,
  commissionPercent,
}: PricingInputs): string {
  if (projectExpenses.isZero()) {
    return "This project has no expenses of its own.";
  }

  const expenses = `Your project expenses of ${formatMoney(projectExpenses)}`;

  return commissionPercent.isZero()
    ? `${expenses}.`
    : `${expenses}, plus extra that covers the ${formatPercent(commissionPercent)} commission charged on this amount.`;
}

interface PriceBreakdownProps {
  inputs: PricingInputs;
  pricing: PricingResults;
}

/** The lines of the estimated project price. They add up exactly (INV-01). */
export function PriceBreakdown({ inputs, pricing }: PriceBreakdownProps) {
  const rateName =
    pricing.appliedRateSource === "existing"
      ? "your existing rate"
      : "your minimum gross hourly rate";

  return (
    <Breakdown>
      <BreakdownRow label="Labor" value={formatMoney(pricing.laborCharge)}>
        {formatHours(inputs.projectHours)} at {rateName} of{" "}
        {formatMoney(pricing.appliedHourlyRate)}.
      </BreakdownRow>
      <BreakdownRow
        label="Contingency"
        value={formatMoney(pricing.contingencyCharge)}
      >
        {formatPercent(inputs.contingencyPercent)} of labor, for unexpected
        work.
      </BreakdownRow>
      <BreakdownRow
        label="Expense recovery"
        value={formatMoney(pricing.expenseRecovery)}
      >
        {describeExpenseRecovery(inputs)}
      </BreakdownRow>
      <BreakdownRow
        label="Estimated project price"
        value={formatMoney(pricing.estimatedProjectPrice)}
        isTotal
      >
        The price to quote, with contingency and before taxes.
      </BreakdownRow>
    </Breakdown>
  );
}
