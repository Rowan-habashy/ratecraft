import { cn } from "@/helpers/class-names";
import { isLongAmount } from "@/helpers/formatting";

/** The exact amount of a part, already formatted. It becomes smaller instead of wider than the chart. */
export function ChartAmount({ children }: { children: string }) {
  return (
    <span
      className={cn(
        "ml-auto bg-surface pl-2 text-right font-semibold tabular-nums",
        isLongAmount(children) && "@max-[12rem]:pl-0 @max-[12rem]:text-caption",
      )}
    >
      {children}
    </span>
  );
}
