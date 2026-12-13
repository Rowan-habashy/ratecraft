import type { ReactNode } from "react";

import { Card } from "@/components/ui/card";
import { cn } from "@/helpers/class-names";
import { isLongAmount } from "@/helpers/formatting";

/** Labeled rows with their values on the right, at every width. */
export function Breakdown({ children }: { children: ReactNode }) {
  return (
    <Card className="@container">
      <dl className="flex flex-col gap-4">{children}</dl>
    </Card>
  );
}

interface BreakdownRowProps {
  label: string;
  /** Already formatted. */
  value: string;
  /** The result of the rows above it. */
  isTotal?: boolean;
  /** An explanation below the row. */
  children?: ReactNode;
}

export function BreakdownRow({
  label,
  value,
  isTotal = false,
  children,
}: BreakdownRowProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-baseline justify-between gap-x-4",
        isTotal && "border-t border-border pt-4",
      )}
    >
      <dt className={cn(isTotal && "text-card-title")}>{label}</dt>
      <dd
        className={cn(
          "ml-auto whitespace-nowrap tabular-nums",
          isTotal
            ? "text-section-title @max-[12rem]:text-label @max-[12rem]:font-semibold"
            : "@max-[12rem]:text-small",
          isLongAmount(value) && "@max-[12rem]:text-caption",
        )}
      >
        {value}
      </dd>
      {children && (
        <dd className="w-full text-small text-muted-foreground">{children}</dd>
      )}
    </div>
  );
}
