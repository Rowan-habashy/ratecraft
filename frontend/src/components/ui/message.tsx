import { CircleAlert, CircleCheck, Info, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/helpers/class-names";

const MESSAGE_STYLES = {
  information: {
    Icon: Info,
    iconColor: "text-information",
    background: "bg-information-tint",
  },
  success: {
    Icon: CircleCheck,
    iconColor: "text-success",
    background: "bg-success-tint",
  },
  warning: {
    Icon: TriangleAlert,
    iconColor: "text-warning",
    background: "bg-warning-tint",
  },
  error: {
    Icon: CircleAlert,
    iconColor: "text-destructive",
    background: "bg-destructive-tint",
  },
};

interface MessageProps {
  variant: keyof typeof MESSAGE_STYLES;
  title: string;
  children?: ReactNode;
}

/** An error interrupts a screen reader. Other messages wait until it has finished speaking. */
export function Message({ variant, title, children }: MessageProps) {
  const { Icon, iconColor, background } = MESSAGE_STYLES[variant];

  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={cn(
        "flex items-start gap-2 rounded-control p-4 text-foreground",
        background,
      )}
    >
      <Icon
        aria-hidden="true"
        className={cn("size-icon-status shrink-0", iconColor)}
      />
      <div className="max-w-text">
        <p className="text-card-title">{title}</p>
        {children}
      </div>
    </div>
  );
}
