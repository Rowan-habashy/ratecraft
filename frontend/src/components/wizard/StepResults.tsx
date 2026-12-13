import type { ReactNode } from "react";

import { Announcement } from "@/components/ui/announcement";
import { Card } from "@/components/ui/card";

interface StepResultsProps {
  title: string;
  /** Says what is missing. Shown while there are no results. */
  hint: ReactNode;
  /** The results in short for screen readers. Empty while there are none. */
  announcement: string;
  /** Undefined while an input is missing or invalid. */
  children: ReactNode;
}

/** The live results of a step, or what is needed to see them. */
export function StepResults({
  title,
  hint,
  announcement,
  children,
}: StepResultsProps) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-section-title">{title}</h2>
      {children ?? (
        <Card>
          <p>{hint}</p>
        </Card>
      )}
      <Announcement text={announcement} />
    </section>
  );
}
