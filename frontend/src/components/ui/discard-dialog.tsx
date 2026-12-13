import { AlertDialog } from "radix-ui";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";

interface DiscardDialogProps {
  /** The button that opens the dialog. It gets the focus back when the user declines. */
  trigger: ReactNode;
  title: string;
  /** One sentence that says what will be lost. */
  loss: string;
  declineLabel?: string;
  onDiscard: () => void;
}

/** Asks before anything the user entered is lost (UX-01). */
export function DiscardDialog({
  trigger,
  title,
  loss,
  declineLabel = "Keep working",
  onDiscard,
}: DiscardDialogProps) {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger asChild>{trigger}</AlertDialog.Trigger>
      <AlertDialog.Portal>
        {/* The dialog is inside the overlay, so that it can scroll when the text is very large. */}
        <AlertDialog.Overlay className="fixed inset-0 grid place-items-center overflow-y-auto bg-overlay p-page-edge transition-opacity duration-(--motion-standard) starting:opacity-0">
          <AlertDialog.Content className="flex w-full max-w-form flex-col gap-6 rounded-card border border-border bg-surface p-card shadow-raised sm:w-fit">
            <div>
              <AlertDialog.Title className="text-card-title">
                {title}
              </AlertDialog.Title>
              <AlertDialog.Description className="mt-2">
                {loss} This cannot be undone.
              </AlertDialog.Description>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <AlertDialog.Cancel asChild>
                <Button variant="secondary">{declineLabel}</Button>
              </AlertDialog.Cancel>
              <AlertDialog.Action asChild>
                <Button variant="destructive" onClick={onDiscard}>
                  Discard
                </Button>
              </AlertDialog.Action>
            </div>
          </AlertDialog.Content>
        </AlertDialog.Overlay>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
