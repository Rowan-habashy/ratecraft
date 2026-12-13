# T004 — Verify PDF capture in all supported browsers

**Status:** Planned

## What

TDR-08 is accepted only subject to early browser verification. If capture fails in one browser, the PDF approach must change, and that also affects how the report is built.

**Expected outcome:** there is recorded evidence, from all four browsers, that the approach works, with chosen capture settings, or a clear open question if it does not.

**In scope**

- PDF helper that captures given page elements block by block and places them on US Letter pages
- A development-only sample with cards, a table, a chart, and representative tokens
- Test from both themes in four browsers, and selection of scale and compression

**Out of scope**

- The real report content and export button: [T014](T014-pdf-export.md)
- A different PDF library: needs a new approval

## Why

This is the largest unproven technical risk. Finding a problem now costs one task; finding it after the report is finished could mean building every section twice.

## How

1. Install `html2canvas-pro`, `jsPDF`, and Recharts, as approved in [TDR-02](../../TDRs/TDR-02-technology-stack-and-dependencies.md).
2. Build the PDF helper following [PDF export](../system-design/pdf-export.md): receive rendered elements, wait for fonts, capture each block, move a block that does not fit to a new page, and number the pages. It loads both libraries only when called, and imports nothing from components.
3. Make the sample a separate development page under `frontend/src/tests/`, which the production build does not include. It contains fictional data only: summary cards, a breakdown table, one horizontal bar chart without animation, a dashed simulated card, and a very large amount.
4. Render the sample at the fixed export width, marked as Light on its own, off screen.
5. Export from Light and Dark in each browser. Compare text sharpness, colors, chart, page breaks, file size, and time. Choose the scale and compression from these results.
6. Record the results and settings in [PDF export](../system-design/pdf-export.md) and change the status of [TDR-08](../../TDRs/TDR-08-client-side-pdf-from-the-rendered-report.md) to verified. If a browser fails, record the evidence and raise an open question. Do not switch libraries.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [TDR-08](../../TDRs/TDR-08-client-side-pdf-from-the-rendered-report.md) | Update Required | Its status depends on this result. Updated by this task after the test |
| [PDF export](../system-design/pdf-export.md) | Update Required | Receives the chosen scale and compression. Updated by this task after the test |

**Approved changes made:** None yet. Both updates record a test result that does not exist today.

**Source revision:** Git history not available; reviewed on 2026-12-13.

## References

- **Stories and criteria:** Prepares US-15: AC-15.7, 15.8, 15.11, 15.12
- **Requirements:** FR-09, NFR-04, NFR-05, NFR-07
- **Decisions:** OQ-08, OQ-14, [TDR-07](../../TDRs/TDR-07-charts-with-recharts.md), [TDR-08](../../TDRs/TDR-08-client-side-pdf-from-the-rendered-report.md)
- **System design:** [PDF export](../system-design/pdf-export.md)
- **Design System:** [Themes and PDF](../design-system/themes-and-pdf.md), [Charts](../design-system/charts.md)
- **Related tasks:** [T014](T014-pdf-export.md) uses the helper

## Dependencies

- [T002](T002-publish-repository-and-hosting.md): provides the repository, branches, and previews that this task is delivered through
- [T003](T003-design-foundation-and-themes.md): provides the tokens, font, and cards that must be captured
- Access to current Chrome, Edge, Firefox, and Safari.

## Acceptance Criteria

- [ ] **1.** In the latest Chrome, Edge, Firefox, and Safari, the sample downloads as a US Letter PDF with correct font, colors, chart, and dashed edge, and nothing clipped.
- [ ] **2.** Exports started from Light and Dark look the same, and the screen does not change.
- [ ] **3.** No block is split between pages, and a block that does not fit starts a new page.
- [ ] **4.** The chosen scale and compression are recorded with file size and time, and the time leaves room for the 10-second target.
- [ ] **5.** The initial page load contains neither PDF library, and export makes no request to another address.
- [ ] **6.** The production build does not contain the sample page.
- [ ] **7.** TDR-08 and the PDF design state the actual result.
- [ ] **8.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | Open and inspect every page; record browser, version, and date | Manual |
| 2 | Compare files; watch the page | Manual |
| 3 | Sample with several pages; unit test of placement with fixed block sizes | Unit, Manual |
| 4 | Measurements on a typical laptop | Manual |
| 5 | Inspect build output and network traffic | Manual |
| 6 | Inspect build output | Manual |
| 7 | Read both | Manual |
| 8 | The review checklist and all final checks are confirmed at finalization | Manual |

Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

There are no open questions.
