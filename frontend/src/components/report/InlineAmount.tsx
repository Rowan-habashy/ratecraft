import { cn } from "@/helpers/class-names";
import { isLongAmount } from "@/helpers/formatting";

/** An amount within a sentence. Stays on one line, with a smaller size for a long amount when the text is very large. */
export function InlineAmount({ children }: { children: string }) {
  return (
    <span
      className={cn(
        "whitespace-nowrap tabular-nums",
        isLongAmount(children) && "@max-[12rem]:text-caption",
      )}
    >
      {children}
    </span>
  );
}
