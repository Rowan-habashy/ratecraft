import { useId } from "react";

import { Card } from "@/components/ui/card";
import { cn } from "@/helpers/class-names";
import { isLongAmount } from "@/helpers/formatting";

interface KeyAmountProps {
  label: string;
  /** Already formatted. */
  amount: string;
  /** One line about what the amount includes. */
  explanation: string;
}

export function KeyAmount({ label, amount, explanation }: KeyAmountProps) {
  const labelId = useId();

  return (
    <Card role="group" aria-labelledby={labelId} className="@container">
      <p id={labelId} className="text-card-title">
        {label}
      </p>
      {/* A smaller size keeps the amount on one line when the card is narrow or the text is very large. */}
      <p
        className={cn(
          "my-1 text-key-amount whitespace-nowrap tabular-nums @max-[12rem]:text-label @max-[12rem]:font-semibold",
          isLongAmount(amount) &&
            "@max-[20rem]:text-section-title @max-[12rem]:text-caption",
        )}
      >
        {amount}
      </p>
      <p className="text-small text-muted-foreground">{explanation}</p>
    </Card>
  );
}
