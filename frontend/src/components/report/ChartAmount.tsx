import { cn } from "@/helpers/class-names";
import { isLongAmount } from "@/helpers/formatting";

/** The exact amount of a bar, already formatted. It becomes smaller instead of wider than the chart. */
export function ChartAmount({ children }: { children: string }) {
  return (
    <span
      className={cn(
        "ml-auto bg-surface pl-2 font-semibold whitespace-nowrap tabular-nums",
        isLongAmount(children) && "@max-[12rem]:pl-0 @max-[12rem]:text-caption",
      )}
    >
      {children}
    </span>
  );
}
