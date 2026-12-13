import type { Ref } from "react";

import { Button } from "@/components/ui/button";
import { useSessionDispatch } from "@/hooks/useSessionDispatch";

/** T010 replaces this with the report. */
export function ReportPage({
  titleRef,
}: {
  titleRef: Ref<HTMLHeadingElement>;
}) {
  const { dispatch } = useSessionDispatch();

  return (
    <div className="flex flex-col items-start gap-6">
      <div>
        <h1 ref={titleRef} tabIndex={-1} className="text-page-title">
          Your report
        </h1>
        <p className="mt-2 max-w-text">
          The report is not available yet. Your figures are kept in this tab.
        </p>
      </div>
      <Button
        variant="secondary"
        onClick={() => dispatch({ type: "edit-opened", step: "step-3" })}
        className="w-full sm:w-auto"
      >
        Back to the steps
      </Button>
    </div>
  );
}
