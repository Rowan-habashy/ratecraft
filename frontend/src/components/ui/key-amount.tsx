import { useId } from "react";

import { Card } from "@/components/ui/card";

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
      {/* With very large text on a small screen, a smaller size keeps a long amount on one line. */}
      <p className="my-1 text-key-amount whitespace-nowrap tabular-nums @max-[12rem]:text-label @max-[12rem]:font-semibold">
        {amount}
      </p>
      <p className="text-small text-muted-foreground">{explanation}</p>
    </Card>
  );
}
