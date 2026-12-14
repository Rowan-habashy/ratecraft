import { Download, LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/helpers/class-names";

interface ExportButtonProps {
  isExporting: boolean;
  /** Must have no effect while an export is running, because the button can still be selected. */
  onExport: () => void;
}

/** Both labels take up the same space, so that the button keeps its size. It also keeps the focus. */
export function ExportButton({ isExporting, onExport }: ExportButtonProps) {
  return (
    <Button
      aria-disabled={isExporting}
      onClick={onExport}
      className={cn("grid", isExporting && "cursor-default")}
    >
      <span
        aria-hidden={isExporting}
        className={cn(
          "col-start-1 row-start-1 flex items-center justify-center gap-2",
          isExporting && "invisible",
        )}
      >
        <Download aria-hidden="true" className="size-icon" />
        Export PDF
      </span>
      <span
        aria-hidden={!isExporting}
        className={cn(
          "col-start-1 row-start-1 flex items-center justify-center gap-2",
          !isExporting && "invisible",
        )}
      >
        <LoaderCircle
          aria-hidden="true"
          className={cn(
            "size-icon",
            isExporting && "animate-spin motion-reduce:animate-none",
          )}
        />
        Creating PDF…
      </span>
    </Button>
  );
}
