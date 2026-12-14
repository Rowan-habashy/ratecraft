import { Message } from "@/components/ui/message";

interface ExportStatusProps {
  isExporting: boolean;
  outcome: "downloaded" | "failed" | undefined;
}

/** Says how the PDF export is going. An error interrupts a screen reader, the rest is read politely. */
export function ExportStatus({ isExporting, outcome }: ExportStatusProps) {
  return (
    <>
      {/* Stays on the page, because a screen reader only announces changes in an area that it knows. */}
      <p role="status" className="sr-only">
        {isExporting && "Creating PDF…"}
        {outcome === "downloaded" && "PDF downloaded"}
      </p>
      {outcome === "downloaded" && (
        <Message variant="success" title="PDF downloaded" isAnnounced={false} />
      )}
      {outcome === "failed" && (
        <Message variant="error" title="The PDF could not be created">
          <p>Your report is unchanged. Try again.</p>
        </Message>
      )}
    </>
  );
}
