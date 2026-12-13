import { X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DiscardDialog } from "@/components/ui/discard-dialog";
import { useSession } from "@/hooks/useSession";
import { useSessionDispatch } from "@/hooks/useSessionDispatch";

/** Cancels the calculation after a confirmation. */
export function CloseWizard() {
  const { isOpenedFromReport } = useSession().session;
  const { dispatch } = useSessionDispatch();

  return (
    <DiscardDialog
      trigger={
        <Button
          variant="quiet"
          aria-label="Cancel and close"
          className="size-control p-0"
        >
          <X aria-hidden="true" className="size-icon" />
        </Button>
      }
      title="Cancel this calculation?"
      loss={
        isOpenedFromReport
          ? "All inputs and your report will be discarded."
          : "All inputs will be discarded."
      }
      onDiscard={() => dispatch({ type: "discarded" })}
    />
  );
}
