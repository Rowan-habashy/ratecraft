import { Announcement } from "@/components/ui/announcement";
import { Card } from "@/components/ui/card";
import { KeyAmount } from "@/components/ui/key-amount";
import { formatMoney, formatTargetHourlyEarnings } from "@/helpers/formatting";
import type { RateResults } from "@/types/financial";

interface RateSummaryProps {
  /** Undefined while an input is missing or invalid. */
  rates: RateResults | undefined;
  /** Labels of the fields that still need a valid value. */
  neededFields: string[];
}

export function RateSummary({ rates, neededFields }: RateSummaryProps) {
  const target =
    rates && formatTargetHourlyEarnings(rates.targetHourlyEarnings);
  const minimumRate = rates && formatMoney(rates.minimumHourlyRate);

  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-section-title">Your rate</h2>
      {target && minimumRate ? (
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
      ) : (
        <Card>
          <p>
            To see your rate, enter a valid value for:{" "}
            <span className="font-semibold">{neededFields.join(", ")}</span>
          </p>
        </Card>
      )}
      <Announcement
        text={
          target && minimumRate
            ? `Target hourly earnings: ${target}. Minimum gross hourly rate: ${minimumRate}.`
            : ""
        }
      />
    </section>
  );
}
