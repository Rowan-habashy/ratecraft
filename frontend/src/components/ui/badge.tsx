import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/helpers/class-names";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2 py-1 text-label",
  {
    variants: {
      variant: {
        neutral: "bg-hover text-foreground",
        success: "bg-success-tint text-success",
        warning: "bg-warning-tint text-warning",
        error: "bg-destructive-tint text-destructive",
        information: "bg-information-tint text-information",
      },
    },
    defaultVariants: { variant: "neutral" },
  },
);

type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
