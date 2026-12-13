import { useRef, useState } from "react";

import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { createPdf } from "@/helpers/pdf";

import { SampleReport } from "./SampleReport";

const SCALES = [1.5, 2, 3];

async function downloadSample(
  report: HTMLElement,
  scale: number,
): Promise<string> {
  const start = performance.now();

  try {
    const blocks = [
      ...report.querySelectorAll<HTMLElement>("[data-pdf-block]"),
    ];
    const pdf = await createPdf(blocks, scale);
    pdf.save(`ratecraft-sample-${scale}x.pdf`);

    const seconds = ((performance.now() - start) / 1000).toFixed(1);
    const kilobytes = Math.round(pdf.output("blob").size / 1024);
    return `Scale ${scale}: ${seconds} s, ${kilobytes} KB, ${pdf.getNumberOfPages()} pages`;
  } catch (error) {
    return `Scale ${scale} failed: ${String(error)}`;
  }
}

/**
 * Development page for checking PDF capture in real browsers (T004). Open it through the development server
 * at /src/tests/pdf-sample/index.html. T014 removes it when the real report replaces it.
 */
export function PdfSample() {
  const reportRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [results, setResults] = useState<string[]>([]);

  async function exportSample(scale: number) {
    if (!reportRef.current) {
      return;
    }

    setIsExporting(true);
    const result = await downloadSample(reportRef.current, scale);
    setResults((previous) => [...previous, result]);
    setIsExporting(false);
  }

  return (
    <>
      <Header />
      <main className="mx-auto flex max-w-content flex-col gap-6 px-page-edge py-8">
        <h1 className="text-page-title">PDF sample</h1>
        <p>
          Choose a theme above, then export. The PDF is always Light, and this
          page must not change.
        </p>
        <div className="flex flex-wrap gap-4">
          {SCALES.map((scale) => (
            <Button
              key={scale}
              disabled={isExporting}
              onClick={() => void exportSample(scale)}
            >
              Export at scale {scale}
            </Button>
          ))}
        </div>
        <ul aria-live="polite">
          {results.map((result, index) => (
            <li key={index}>{result}</li>
          ))}
        </ul>
      </main>
      <SampleReport ref={reportRef} />
    </>
  );
}
