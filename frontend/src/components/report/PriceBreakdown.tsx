import type { ReactNode } from "react";

import { Card } from "@/components/ui/card";
import { cn } from "@/helpers/class-names";
import {
  formatHours,
  formatMoney,
  formatPercent,
  isLongAmount,
} from "@/helpers/formatting";
import type { PricingInputs, PricingResults } from "@/types/financial";

function Line({
  label,
  amount,
  children,
}: {
  label: string;
  amount: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-wrap justify-between gap-x-4">
      <dt>{label}</dt>
      <dd
        className={cn(
          "ml-auto whitespace-nowrap tabular-nums @max-[12rem]:text-small",
          isLongAmount(amount) && "@max-[12rem]:text-caption",
        )}
      >
        {amount}
      </dd>
      <dd className="w-full text-small text-muted-foreground">{children}</dd>
    </div>
  );
}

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

  const price = formatMoney(pricing.estimatedProjectPrice);

  return (
    <Card className="@container">
      <dl className="flex flex-col gap-4">
        <Line label="Labor" amount={formatMoney(pricing.laborCharge)}>
          {formatHours(inputs.projectHours)} at {rateName} of{" "}
          {formatMoney(pricing.appliedHourlyRate)}.
        </Line>
        <Line
          label="Contingency"
          amount={formatMoney(pricing.contingencyCharge)}
        >
          {formatPercent(inputs.contingencyPercent)} of labor, for unexpected
          work.
        </Line>
        <Line
          label="Expense recovery"
          amount={formatMoney(pricing.expenseRecovery)}
        >
          {describeExpenseRecovery(inputs)}
        </Line>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 border-t border-border pt-4">
          <dt className="text-card-title">Estimated project price</dt>
          <dd
            className={cn(
              "ml-auto text-section-title whitespace-nowrap tabular-nums @max-[12rem]:text-label @max-[12rem]:font-semibold",
              isLongAmount(price) && "@max-[12rem]:text-caption",
            )}
          >
            {price}
          </dd>
          <dd className="w-full text-small text-muted-foreground">
            The price to quote, with contingency and before taxes.
          </dd>
        </div>
      </dl>
    </Card>
  );
}
