import { type RefObject, useEffect, useRef, useState } from "react";

import { createPdf, createPdfFileName } from "@/helpers/pdf";

interface PdfExport<Report> {
  /** The report as it was when the export started. Present only while the PDF is created. */
  content: { report: Report; creationDate: Date } | undefined;
  /** For the export version, whose children are the blocks of the PDF. */
  contentRef: RefObject<HTMLDivElement | null>;
  /** How the last export ended. */
  outcome: "downloaded" | "failed" | undefined;
  /** Has no effect while an export is running. */
  startExport: (report: Report) => void;
}

/** Downloads a report as a PDF. The page shows the export version off screen while `content` is present. */
export function usePdfExport<Report>(): PdfExport<Report> {
  const contentRef = useRef<HTMLDivElement>(null);
  const [content, setContent] = useState<PdfExport<Report>["content"]>();
  const [outcome, setOutcome] = useState<PdfExport<Report>["outcome"]>();

  useEffect(() => {
    if (!content) {
      return;
    }

    let isLeft = false;

    async function download(creationDate: Date) {
      let result: PdfExport<Report>["outcome"] = "downloaded";

      try {
        const blocks = [...(contentRef.current?.children ?? [])];
        const pdf = await createPdf(
          blocks.filter((block) => block instanceof HTMLElement),
        );

        if (!isLeft) {
          pdf.save(createPdfFileName(creationDate));
        }
      } catch {
        result = "failed";
      }

      if (!isLeft) {
        setContent(undefined);
        setOutcome(result);
      }
    }

    void download(content.creationDate);

    // Without this, a file would still download after the user left the report.
    return () => {
      isLeft = true;
    };
  }, [content]);

  return {
    content,
    contentRef,
    outcome,
    startExport(report) {
      if (!content) {
        setOutcome(undefined);
        setContent({ report, creationDate: new Date() });
      }
    },
  };
}
