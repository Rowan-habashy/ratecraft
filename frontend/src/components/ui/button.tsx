import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/helpers/class-names";

// The color changes smoothly only while the pointer is over the button, because a theme change is instant.
const buttonVariants = cva(
  "inline-flex min-h-control cursor-pointer items-center justify-center gap-2 rounded-control border px-4 py-2 text-center text-label hover:transition-colors disabled:pointer-events-none disabled:border-hover disabled:bg-hover disabled:text-disabled-text",
  {
    variants: {
      variant: {
        primary:
          "border-primary bg-primary text-primary-foreground hover:border-primary-hover hover:bg-primary-hover active:border-primary-active active:bg-primary-active",
        secondary:
          "border-input-border bg-surface text-foreground hover:bg-hover",
        destructive:
          "border-destructive bg-destructive-tint text-destructive hover:bg-destructive hover:text-destructive-foreground",
        quiet: "border-transparent text-foreground hover:bg-hover",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants>;

export function Button({
  className,
  variant,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant }), className)}
      {...props}
    />
  );
}
