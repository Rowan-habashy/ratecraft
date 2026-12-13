# T014 — Export the report as a PDF

**Status:** Planned

## What

RateCraft keeps no history, so freelancers need a private record of their reasoning that they control.

**Expected outcome:** "Export PDF" downloads the complete report, with any active simulation, in the same Light design on every device.

**In scope**

- Export version of the report
- Export button with progress, success, and failure
- Report data fixed at the start of the export
- Verification in four browsers

**Out of scope**

- Selectable text, passwords, and loading a PDF back: limits of the approved approach
- Share or print functions: not required

## Why

The PDF is the only lasting record (JTBD-07). It must be complete and correctly labeled, because it is read later without the application.

## How

1. Build the export version in `components/report/` from the existing sections, following [PDF export](../system-design/pdf-export.md) and [PDF appearance](../design-system/themes-and-pdf.md#pdf-appearance): fixed width, Light, no animation, and no controls.
2. Divide it into blocks in the documented order. Divide long tables between rows. Include the simulation only when it is active.
3. Build the PDF hook: keep the report data from the start, render off screen, call the helper from [T004](T004-verify-pdf-capture.md), and always remove the export version afterwards, also if the page is left.
4. Show progress in the button and ignore further clicks. Announce start, success, and failure. Catch errors only here, keep the report, and offer another try.
5. Use the approved file name with the local date. The date inside follows the report header from [T010](T010-financial-report.md).
6. Remove the development sample from [T004](T004-verify-pdf-capture.md) once the real report replaces it.
7. Complete the manual PDF checks in [Testing and traceability](../system-design/testing-and-traceability.md) in all four browsers.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [PDF export](../system-design/pdf-export.md) | No Change Required | The workflow is defined; its settings are recorded by T004 |
| [Report and PDF content](../../PRDs/workflows-and-report.md#report-and-pdf-content) | No Change Required | PDF content is defined. The date is the day of export (OQ-29) |
| [Themes and PDF](../design-system/themes-and-pdf.md) | No Change Required | Appearance is defined |

**Approved changes made:** None. The existing approved documentation supports this task.

**Source revision:** Git history not available; reviewed on 2026-12-13.

## References

- **Roles and jobs:** ROLE-02, JTBD-07
- **Stories and criteria:** US-15. Prepares AC-16.1 and AC-16.2
- **Requirements and rules:** FR-09, NFR-04, NFR-05, NFR-07, BR-16 to BR-18
- **Decisions:** UX-05, UX-06, OQ-06, OQ-08, OQ-14, DD-04, [TDR-08](../../TDRs/TDR-08-client-side-pdf-from-the-rendered-report.md)
- **System design:** [PDF export](../system-design/pdf-export.md)
- **Design System:** [Themes and PDF](../design-system/themes-and-pdf.md)
- **Engineering Standards:** [Reliability and security](../engineering-standards/reliability-and-security.md), [React](../engineering-standards/react.md)

## Dependencies

- [T004](T004-verify-pdf-capture.md): provides the verified PDF helper and settings
- [T013](T013-negotiation-simulator.md): completes the content, including an active simulation

## Acceptance Criteria

- [ ] **1.** "Export PDF" downloads `ratecraft-report-YYYY-MM-DD.pdf` directly, without a print dialog (AC-15.1).
- [ ] **2.** An offer report contains everything in AC-13.1 with the same values and labels (AC-15.2), and a pricing-only report follows AC-08.2 and AC-08.3 (AC-15.5).
- [ ] **3.** An active simulation of $2,400.00 appears with the "Simulated" label beside the $2,000.00 results (AC-15.3). An empty, invalid, reset, or equal one does not appear (AC-15.4).
- [ ] **4.** Inputs appear as values, without buttons, tooltips, or focus marks (AC-15.6).
- [ ] **5.** At the input limits, US Letter pages have no clipped, overlapping, missing, or split content (AC-15.7).
- [ ] **6.** Exports from 360 px and desktop have the same layout (AC-15.8). Exports from Light and Dark look the same, and the screen does not change (AC-15.12).
- [ ] **7.** During export, progress is shown and a second export cannot start (AC-15.9). After a failure, report and simulation are unchanged and a new try works (AC-15.10).
- [ ] **8.** A full report with a simulation is ready within 10 seconds on a typical laptop (AC-15.11).
- [ ] **9.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | Test with a replaced download; manual check | Component, Manual |
| 2 | Test the content of the export version; compare real files with the screen | Component, Manual |
| 3 | Test of the export version for each case | Component |
| 4 | Test of the export version; inspect a file | Component, Manual |
| 5 | Inspect every page in four browsers | Manual |
| 6 | Compare files | Manual |
| 7 | Tests with delayed and failing capture | Component |
| 8 | Measure in each browser, and record the computer | Manual |
| 9 | The review checklist and all final checks are confirmed at finalization | Manual |

Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

There are no open questions.
