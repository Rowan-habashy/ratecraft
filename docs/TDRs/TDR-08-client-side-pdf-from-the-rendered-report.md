# TDR-08 — Client-side PDF from the rendered report

[← TDR index](README.md)

**Status:** Accepted, verified 2026-12-13; Edge accepted from Chrome's result · **Requirements:** FR-09, NFR-04, NFR-05, NFR-07 · **Decisions:** UX-05, UX-06, OQ-08

**Context and problem.** The PDF must look like the report, include its charts, download directly, and be created on the device. Tailwind CSS v4 uses `oklch` colors by default, which the original `html2canvas` [cannot read](https://github.com/niklasvh/html2canvas/issues/3269).

| Alternative | For | Against |
| --- | --- | --- |
| **`html2canvas-pro` with `jsPDF`** | Reuses the real report; [supports `oklch`](https://www.npmjs.com/package/html2canvas-pro) | Text becomes an image |
| `html2canvas` with `jsPDF` | Best known | Fails on the default colors |
| `html-to-image` with `jsPDF` | Uses the browser's own rendering | Safari has a [reported timing bug](https://bugs.webkit.org/show_bug.cgi?id=219770) with fonts in SVG images |
| `@react-pdf/renderer` | Real text, small files | Every section and chart must be built twice and can drift |
| Browser print dialog | No dependency, real text | Not a direct download (UX-06) |
| Server rendering | Best control | Breaks privacy and the frontend-only constraint |

**Decision and rationale.** Render the report components in a fixed-width export version, capture it **block by block**, and place the images on US Letter pages with `jsPDF`. Capturing blocks instead of one long image means a page break never cuts a card, chart, or row. A fixed width and the Light theme give the same PDF on every screen. RateCraft's own colors are hex values, but shadcn/ui and Tailwind can still introduce `oklch`, so the choice of library stays the same.

**Trade-offs.** Exact visual match and one set of components, in exchange for text that cannot be selected, searched, or read by a screen reader, and larger files.

| Risk | Mitigation |
| --- | --- |
| The capture library does not support a style used in the report | **Test a representative report in all four browsers before building the full report**; keep export styles simple |
| Blurred text or very large files | Choose capture scale and image compression in the same test |
| Browser canvas size or memory limits, especially on phones | Small blocks, captured one at a time |
| Missing fonts or unfinished charts | Use local fonts, wait for them, and turn off animation |
| The test fails in a supported browser | Raise a new open question. `@react-pdf/renderer` is the fallback, but it needs approval because it changes TD-06 |

**Verification.** [T004](../engineering/tasks/T004-verify-pdf-capture.md) exported a sample with cards, tables, a chart, and the design tokens.

| Browser | Result |
| --- | --- |
| Chrome 158 | Correct |
| Firefox 150 | Correct |
| Safari 26.3.1 | Correct, as checked by the owner. The engine of Safari was also tested separately |
| Edge | **Not tested.** The owner accepted Chrome's result, because both browsers use the same engine |

The complete report is still checked in all four browsers before release (T014, T015).

**Consequences and limitations.** The PDF does not meet WCAG; the app itself is the accessible version. The PDF libraries load only when needed, from the application's own files, so no external request is made.
