import type { ReactNode } from "react";

import { Card } from "@/components/ui/card";

interface ChartCardProps {
  title: string;
  /** For screen readers, instead of the drawing. The breakdown in the same section has every value. */
  summary: string;
  children: ReactNode;
}

export function ChartCard({ title, summary, children }: ChartCardProps) {
  return (
    <Card className="flex flex-col gap-4">
      <h3 className="text-card-title">{title}</h3>
      <p className="sr-only">{summary}</p>
      <div aria-hidden="true" className="@container">
        {children}
      </div>
    </Card>
  );
}
