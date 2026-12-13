import { Button } from "@/components/ui/button";
import { DiscardDialog } from "@/components/ui/discard-dialog";
import { useSessionDispatch } from "@/hooks/useSessionDispatch";

/** Discards the report and everything behind it after a confirmation. */
export function StartOver() {
  const { dispatch } = useSessionDispatch();

  return (
    <DiscardDialog
      trigger={<Button variant="secondary">Start over</Button>}
      title="Start over?"
      loss="All inputs and your report will be discarded."
      onDiscard={() => dispatch({ type: "discarded" })}
    />
  );
}
