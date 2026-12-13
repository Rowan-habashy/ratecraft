import type { ComponentProps } from "react";

import { cn } from "@/helpers/class-names";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "rounded-card border border-border bg-surface p-card shadow-card",
        className,
      )}
      {...props}
    />
  );
}
