import { useId } from "react";

import { Card } from "@/components/ui/card";
import { cn } from "@/helpers/class-names";
import { isLongAmount } from "@/helpers/formatting";

/** $99,999.99 still fits at full size when four cards share a row. */
const LONGEST_AMOUNT_IN_ROW_OF_FOUR = 10;

interface KeyAmountProps {
  label: string;
  /** Already formatted. */
  amount: string;
  /** One line about what the amount includes. */
  explanation: string;
  /** For the one amount that matters most in a view. */
  isEmphasized?: boolean;
}

export function KeyAmount({
  label,
  amount,
  explanation,
  isEmphasized = false,
}: KeyAmountProps) {
  const labelId = useId();

  return (
    <Card
      role="group"
      aria-labelledby={labelId}
      className={cn(
        "@container",
        isEmphasized && "border-2 border-primary bg-primary-tint",
      )}
    >
      <p id={labelId} className="text-card-title">
        {label}
      </p>
      {/* A smaller size keeps the amount on one line when the card is narrow or the text is very large. */}
      <p
        className={cn(
          "my-1 text-key-amount whitespace-nowrap tabular-nums @max-[10rem]:text-label @max-[10rem]:font-semibold",
          amount.length > LONGEST_AMOUNT_IN_ROW_OF_FOUR &&
            "@max-[14rem]:text-section-title",
          isLongAmount(amount) &&
            "@max-[20rem]:text-section-title @max-[14rem]:text-card-title @max-[10rem]:text-caption",
        )}
      >
        {amount}
      </p>
      <p className="text-small text-muted-foreground">{explanation}</p>
    </Card>
  );
}
