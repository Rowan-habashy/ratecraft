import type { Ref } from "react";

import { formatDate } from "@/helpers/formatting";

interface ReportHeaderProps {
  titleRef?: Ref<HTMLHeadingElement>;
  creationDate: Date;
}

export function ReportHeader({ titleRef, creationDate }: ReportHeaderProps) {
  return (
    <div>
      <h1 ref={titleRef} tabIndex={-1} className="text-page-title">
        Your report
      </h1>
      <p className="mt-2">Created on {formatDate(creationDate)}</p>
      <p className="text-muted-foreground">
        All amounts are in US dollars (USD) and before taxes.
      </p>
    </div>
  );
}
