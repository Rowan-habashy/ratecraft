import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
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
  /** False when the message follows from typing. Its text is then announced together with the results, after a pause. */
  isAnnounced?: boolean;
  /** Adds a button that closes the message. */
  onDismiss?: () => void;
}

/** An error interrupts a screen reader. Other messages wait until it has finished speaking. */
export function Message({
  variant,
  title,
  children,
  isAnnounced = true,
  onDismiss,
}: MessageProps) {
  const { Icon, iconColor, background } = MESSAGE_STYLES[variant];

  return (
    <div
      role={
        isAnnounced ? (variant === "error" ? "alert" : "status") : undefined
      }
      className={cn(
        "@container rounded-control p-4 text-foreground",
        background,
      )}
    >
      {/* With very large text the icon goes above, so that the text has the whole width. */}
      <div className="flex items-start gap-2 @max-[12rem]:flex-col">
        <Icon
          aria-hidden="true"
          className={cn("size-icon-status shrink-0", iconColor)}
        />
        {/* With very large text, the button moves below the text, so that words stay whole. */}
        <div className="flex flex-1 flex-wrap items-start justify-between gap-x-2">
          <div className="max-w-text flex-1 basis-40">
            <p className="text-card-title">{title}</p>
            {children}
          </div>
          {onDismiss && (
            <Button
              variant="quiet"
              aria-label={`Dismiss: ${title}`}
              onClick={onDismiss}
              className="-my-2 -mr-2 size-control shrink-0 p-0"
            >
              <X aria-hidden="true" className="size-icon" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
