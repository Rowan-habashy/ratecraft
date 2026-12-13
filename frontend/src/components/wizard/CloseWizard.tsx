import { X } from "lucide-react";
import { AlertDialog } from "radix-ui";

import { Button } from "@/components/ui/button";
import { useSession } from "@/hooks/useSession";
import { useSessionDispatch } from "@/hooks/useSessionDispatch";

/** Cancels the calculation after a confirmation, because everything the user entered is lost (UX-01). */
export function CloseWizard() {
  const { isOpenedFromReport } = useSession().session;
  const { dispatch } = useSessionDispatch();

  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger asChild>
        <Button
          variant="quiet"
          aria-label="Cancel and close"
          className="size-control p-0"
        >
          <X aria-hidden="true" className="size-icon" />
        </Button>
      </AlertDialog.Trigger>
      <AlertDialog.Portal>
        {/* The dialog is inside the overlay, so that it can scroll when the text is very large. */}
        <AlertDialog.Overlay className="fixed inset-0 grid place-items-center overflow-y-auto bg-overlay p-page-edge transition-opacity duration-(--motion-standard) starting:opacity-0">
          <AlertDialog.Content className="flex w-full max-w-form flex-col gap-6 rounded-card border border-border bg-surface p-card shadow-raised sm:w-fit">
            <div>
              <AlertDialog.Title className="text-card-title">
                Cancel this calculation?
              </AlertDialog.Title>
              <AlertDialog.Description className="mt-2">
                {isOpenedFromReport
                  ? "All inputs and your report will be discarded."
                  : "All inputs will be discarded."}{" "}
                This cannot be undone.
              </AlertDialog.Description>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <AlertDialog.Cancel asChild>
                <Button variant="secondary">Keep working</Button>
              </AlertDialog.Cancel>
              <AlertDialog.Action asChild>
                <Button
                  variant="destructive"
                  onClick={() => dispatch({ type: "discarded" })}
                >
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
