# T014 — Export the report as a PDF

**Status:** Completed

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

- [x] **1.** "Export PDF" downloads `ratecraft-report-YYYY-MM-DD.pdf` directly, without a print dialog (AC-15.1).
- [x] **2.** An offer report contains everything in AC-13.1 with the same values and labels (AC-15.2), and a pricing-only report follows AC-08.2 and AC-08.3 (AC-15.5).
- [x] **3.** An active simulation of $2,400.00 appears with the "Simulated" label beside the $2,000.00 results (AC-15.3). An empty, invalid, reset, or equal one does not appear (AC-15.4).
- [x] **4.** Inputs appear as values, without buttons, tooltips, or focus marks (AC-15.6).
- [x] **5.** At the input limits, US Letter pages have no clipped, overlapping, missing, or split content (AC-15.7).
- [x] **6.** Exports from 360 px and desktop have the same layout (AC-15.8). Exports from Light and Dark look the same, and the screen does not change (AC-15.12).
- [x] **7.** During export, progress is shown and a second export cannot start (AC-15.9). After a failure, report and simulation are unchanged and a new try works (AC-15.10).
- [x] **8.** A full report with a simulation is ready within 10 seconds on a typical laptop (AC-15.11).
- [x] **9.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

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

## Implementation Record

### 2026-12-14 — READY_FOR_REVIEW (CR-002 fixed)

**Summary:** Added `frontend/vercel.json`, approved by the owner on 2026-12-14. Browsers now keep the files in `assets/`. No application code changed. TDR-11, PDF export, and source structure describe it.

**Checks:** `npm --prefix frontend run check` exit 0 with 554 tests.

### 2026-12-14 — READY_FOR_REVIEW

**Started from:** the entry below. No code changed.

**Summary:** The owner exported a report in Safari, looked through its pages, and did the VoiceOver check. They reported that both passed. They gave no Safari version and no time. Edge is accepted from Chrome's result. Criteria 5 and 8 are therefore Passed, and H8 and H9 of the handoff checklist as well.

### 2026-12-14 — PENDING_VERIFICATION (CR-001 fixed)

**Summary:** In `pages/ReportPage.tsx`, the actions of the report are full width on a phone, and "Export PDF" comes before "Start over" at every width, also for the keyboard. One test added to `pdf-export.test.tsx`. Nothing else changed.

**Checks:** `npm --prefix frontend run check` exit 0 with 554 tests. Viewed at 360 px Light, 640 px Dark, and 1280 px Light; no sideways scrolling, also at 1280 px with text at 200%.

**Decision by the owner, 2026-12-14:** Edge is accepted from Chrome's result, as in T004.

**Not executed:** Safari itself and VoiceOver. Both need the owner.

### 2026-12-14 — PENDING_VERIFICATION

**Started from:** Planned, branch `feat/T014-pdf-export` from `64805aa`. The owner asked to implement it directly, so there was no separate grooming. T004 and T013 were Completed, every decision was approved, and the plan matched the code. Baseline: 534 tests passed.

**Summary:** The report has an "Export PDF" button that downloads the complete report. Everything is built. Safari itself, Edge, and VoiceOver still have to be checked.

**Files** (in `frontend/src/`)

| File | Change | Responsibility |
| --- | --- | --- |
| `components/report/ReportDocument.tsx` | Created | Export version, made of the existing report sections. Each child is one block |
| `hooks/usePdfExport.ts` | Created | Fixed report data, progress, errors, download, and clean-up |
| `components/report/ExportButton.tsx`, `ExportStatus.tsx` | Created | Button with progress; messages and announcements |
| `helpers/pdf.ts`, `constants/pdf-layout.ts` | Modified | File name, waiting for charts, and the three corrections below |
| `components/report/SummaryCards.tsx`, `styles/tokens.css` | Modified | Two cards in a row in the PDF; sizes of a wide screen and no shadows there |
| `pages/ReportPage.tsx` | Modified | Places the button, messages, and export version |
| `tests/components/pdf-export.test.tsx` | Created | 17 tests |
| `tests/unit/pdf.test.ts` | Modified | 2 more tests |
| `tests/pdf-sample/` | Deleted | Development sample of T004, now replaced |

`system-design/pdf-export.md` describes the corrected handling of digits and text size. No decision changed.

**Decisions applied:** UX-05, UX-06, OQ-06, OQ-08, OQ-14, OQ-29, OQ-32, DD-04, TDR-08

**Approved deviations:** Grooming was skipped, as the owner asked.

**Found and fixed in real files**

- Amounts with a 1 had a gap, such as "$2,463.1 5". The method came from T004, whose sample had no such amounts.
- The scale of the charts was too large, because browsers give no complete font for text with tabular numbers.
- With browser text at 200%, every export failed, because blocks became taller than a page.

**Choices within the plan**

- The three charts are separate blocks after the breakdowns, under the title "Charts". The design only sets their order.
- No table is longer than a page, so none had to be divided.
- The button stays focusable during an export, so that keyboard users do not lose their place.
- Leaving the report cancels the download.
- The scale parameter of the helper was removed (T004/CR-002).

**Acceptance criteria**

| Criterion | Method | Actual result | Status |
| --- | --- | --- | --- |
| 1 | Test AC-15.1; downloads in Chrome and Firefox | `ratecraft-report-2026-12-14.pdf`, no print dialog | Passed |
| 2 | Tests AC-15.2 and AC-15.5; files viewed | All sections in order, same amounts; pricing-only without results of an offer | Passed |
| 3 | Tests AC-15.3 and AC-15.4; files viewed | Simulated beside original; absent in all four cases | Passed |
| 4 | Test AC-15.6; files viewed | Only text | Passed |
| 5 | Three reports at the limits in each engine | US Letter, nothing clipped or split in Chrome, Firefox, and WebKit. **Safari itself and Edge not tried** | Not Executed |
| 6 | Four reports each from 1280 px Light, 1280 px Dark, and 360 px Dark in Chrome, compared as images | Identical; theme, background, and page width did not change during export | Passed |
| 7 | Tests AC-15.9 and AC-15.10; PDF libraries blocked in Chrome, then allowed | Error, stored session unchanged, second try worked | Passed |
| 8 | Full report with simulation, Apple M3 Pro | Chrome 1.9 s, Firefox 2.3 s. WebKit 2.0 s, but with replaced frame timing. **Safari itself and Edge not measured** | Not Executed |
| 9 | Belongs to finalization | — | Not Executed |

**Commands run**

| Command | Result |
| --- | --- |
| `npm --prefix frontend run check` | Exit 0: format, lint, types, 553 tests passed, coverage thresholds, build |
| `npm --prefix frontend audit` | 0 vulnerabilities |

**Manual checks:** With the production build, eight reports: offer, simulation, pricing-only with and without simulation, negative earnings, and three at the limits. All eight were exported in Chrome, in Firefox 150 from Dark, and in the WebKit engine of macOS from Dark. A selection of the pages from each engine was viewed. In Chrome also with text at 125%, 150%, and 200%. Files are 0.5 to 1.2 MB. Button and messages viewed at 360 px in Dark and 1280 px in Light. During exports, only the application's own files were requested, and the libraries loaded only then.

Sixteen deliberate mistakes: 15 were caught at once. The other showed that a second export was prevented twice. One of the two checks was removed, and the mistake is now caught.

**Not executed**

- Safari itself: needs the owner. The WebKit check ran without a visible window, so its frame timing was replaced and the file was taken before the download step.
- Edge: not installed on this computer.
- VoiceOver: needs the owner.

**Self-review:** removed the duplicate check named above.

**Limitations**

- The corrections for digits and chart labels have no automated test, because the test environment cannot draw. An update of the capture library needs a new look at real files.
- A tab that was open before a new version was deployed may not find the PDF libraries any more. It then shows the error until the page is reloaded.

**Handoff checklist:** H1, H3 to H7, and H10 to H12 passed. H2 not applicable: no calculation changed. H8 and H9 not executed, because of Safari, Edge, and VoiceOver.

**For the reviewer:** Start with `usePdfExport.ts`, `ReportDocument.tsx`, and the corrections in `pdf.ts`.

## Code Review Record

### 2026-12-14 — APPROVED (CR-002)

**Scope:** commit `6073d77`: the hosting setting and three documents. The same session wrote it, so the review is not fully independent.

| Finding | Status | Evidence |
| --- | --- | --- |
| CR-002 | Resolved | On the preview of `6073d77`, with 0.6 s for each round trip, a full report with a simulation was exported in 2.0 s, and again in 2.2 s. All 11 captures loaded the stylesheet and font from the browser, with 0 bytes from the network. `index.html` is still checked on every visit |

**Acceptance criteria:** 8 is Passed again. The others are not affected.

**Not executed on the preview:** an export after the connection is lost. It worked with the same setting on a local server, and the preview uses no network during captures.

**Remaining risks:** Without a connection, the first export after opening the application still fails with the normal message, because the PDF library is loaded then. A missing file in `assets/` is also remembered as missing. This has no effect while names depend on content.

**Approval checklist:** A1 to A16 passed.

**Next action:** `finalize-task`.

### 2026-12-14 — APPROVED

**Scope:** re-review of the changes since the entry below: the actions in `ReportPage.tsx` and one test. The same session implemented and reviewed the task, so the review is not fully independent.

| Finding | Status | Evidence |
| --- | --- | --- |
| CR-001 | Resolved | Viewed at 360 px: full width, "Export PDF" first. At 640 and 1280 px, both are beside each other on one line. A test checks the order for the keyboard |

**New findings:** none.

**Acceptance criteria that were open**

| Criterion | Evidence | Status |
| --- | --- | --- |
| 5 | Extreme reports viewed in Chrome, Firefox, and WebKit; 1,300 measured. Safari reported correct by the owner, without a file to inspect. Edge accepted by the owner without a test | Passed |
| 8 | Chrome 1.9 s, Firefox 2.3 s. The owner reported Safari as passed, without a time | Passed |

**Independent verification:** `npm --prefix frontend run check` exit 0 with 554 tests.

**Approval checklist:** A1 to A16 passed.

**Approved deviations:** Grooming was skipped, and Edge was not tested, both by decision of the owner.

**Remaining risks:** the simulator section nearly fills a page of the PDF, as described below. A problem that only Edge has would be found late.

**Next action:** `finalize-task`.

### 2026-12-14 — CHANGES_REQUESTED

**Scope:** all uncommitted changes on `feat/T014-pdf-export`, based on `64805aa`. Every file belongs to the task. No dependency changed. The same session implemented the task, so the review is not fully independent.

**Requirements:** current. The owner accepted Chrome's result for Edge on 2026-12-14, as in T004. Safari itself and VoiceOver have not been reported, so the task could not have been approved yet in any case.

**Findings**

#### CR-001 — On a phone, the main action comes second and is not full width
- **Severity:** Medium · **Blocking:** Yes · **Type:** Confirmed defect · **Category:** Design consistency · **Status:** Open
- **Location:** `frontend/src/pages/ReportPage.tsx`, actions beside the report header
- **Problem and evidence:** At 360 px, "Start over" and "Export PDF" are beside each other, each as wide as its text, with "Start over" first. The keyboard order is the same.
- **Expected / actual:** From 360 to 639 px, actions are full width, with the main action first / the opposite
- **Impact:** The action that discards everything comes before the main one.
- **Source:** [Responsive design](../design-system/typography-and-layout.md#responsive-design); the Design System is mandatory
- **Recommended fix:** Full-width actions on small screens, with "Export PDF" first, also for the keyboard.
- **Verify by:** Viewing 360 px, and using Tab.

**Acceptance criteria**

| Criterion | Evidence seen in this review | Status |
| --- | --- | --- |
| 1 to 4 | Tests and code read; tests run again. The amounts for offers of $2,000.00 and $2,400.00 were calculated independently from the rules and equal those in the files | Passed |
| 5 | Section heights measured in Chrome for random extreme reports at four text sizes. Files of the implementation in Chrome, Firefox, and WebKit viewed. Safari itself not checked | Not Executed |
| 6, 7 | Tests and code read. Files and screenshots of the implementation, made with the same build | Passed |
| 8 | Times of the implementation: 1.9 s in Chrome, 2.3 s in Firefox. Safari itself not measured | Not Executed |
| 9 | Belongs to finalization | Not Executed |

**Independent verification**

| Check | Result | Status |
| --- | --- | --- |
| `npm --prefix frontend run check` | Exit 0, 553 tests | Passed |
| `npm --prefix frontend audit` | 0 vulnerabilities | Passed |
| 1,300 extreme reports: 700 at normal text size, 200 each at 125%, 150%, and 200% | None has a section taller than a page. At normal size, the tallest has 1,045 of 1,066 px | Passed |
| Safari, VoiceOver | Need the owner | Not Executed |

**Potential risk:** The simulator section can fill a page up to about one line of text. Another line in it would make some exports fail. A later change to it should divide it into smaller blocks.

**Approval checklist:** A1, A3 to A8, and A11 to A15 passed. A9 and A16 failed, because of CR-001. A2 and A10 not executed, because of Safari and VoiceOver.

**Next action:** `implement-task` for CR-001.

## Finalization Record

### 2026-12-14 — FINALIZED

**Pull request:** [Rowan-habashy/ratecraft#27](https://github.com/Rowan-habashy/ratecraft/pull/27), merged with the owner's approval as `ac80eb9`
**Preview:** checked, as described below
**Production:** <https://ratecraft-one.vercel.app>, deployment of `ac80eb9` succeeded. It serves the same files as the reviewed build and lets browsers keep them. A report with an offer of $2,000.00 and a simulation of $2,400.00 was exported in 2.4 s, with the expected amounts and "Simulated" in the exported content. A report without an offer was exported in 1.1 s, with no simulated section. No requests to other hosts, and no console errors
**Definition of Done:** all checks passed
**Story status:** US-15 changed to Implemented: this task covers all its criteria, and they are verified and in production
**Follow-ups:** divide the simulator section of the PDF into smaller blocks when it changes, because it nearly fills a page

### 2026-12-14 — READY_TO_MERGE

**Pull request:** [Rowan-habashy/ratecraft#27](https://github.com/Rowan-habashy/ratecraft/pull/27)
**Preview:** <https://ratecraft-git-feat-t014-pdf-export-rowans-projects-7a8d847a.vercel.app>, commit `6073d77`: export correct and fast in Dark, no console errors from the application. Later commits change only this record
**Definition of Done:** all checks before the merge passed
**Still to verify:** merge and production

### 2026-12-14 — CHANGES_REQUIRED

**Pull request:** [Rowan-habashy/ratecraft#27](https://github.com/Rowan-habashy/ratecraft/pull/27), open, commit `d282dd5`. Do not merge it yet.

**Preview:** deployed, and serves the reviewed build. On a very slow connection (about 1.3 s for each round trip), an export took more than 25 s.

#### CR-002 — Exports wait for the network, and fail without it
- **Severity:** High · **Blocking:** Yes · **Type:** Confirmed defect · **Category:** Performance and reliability · **Status:** Open
- **Cause:** Every captured block makes a copy of the page, which loads the stylesheet again. Vercel tells browsers to check files with the server before each use, so each of the 11 captures of a full report waits for the network. Production has the same setting. Earlier checks used a server on the same computer and could not show this.
- **Evidence:** the same build in Chrome, with a simulated delay for each request:

| Delay | Files checked each time, as now | Files kept by the browser |
| --- | --- | --- |
| 60 ms | 2.9 s | 1.9 s |
| 800 ms | 26.5 s | 2.7 s |
| Connection lost after an earlier export | Export fails | Export works |

- **Source:** AC-15.11, NFR-05
- **Recommended fix:** A `vercel.json` in `frontend/` that lets browsers keep the files in `assets/`. Their names change with their content, so a new version is never missed. This is deployment configuration and needs the owner's approval.
- **Verify by:** Exporting from the new preview on a slow connection, and after the connection is lost.

### 2026-12-14 — READY_FOR_PR

**Review approval:** 2026-12-14. No file in `frontend/` changed after the last review.

**Acceptance criteria:** 1 to 8 passed, with the evidence in the Implementation and Code Review Records, reused because what it covers has not changed. Criterion 9 is confirmed after production was verified.

**Final verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm --prefix frontend run check` | 554 tests passed; formatting, lint, types, coverage thresholds, and build clean, except the known notice about file size | Passed |
| `npm --prefix frontend audit` | 0 vulnerabilities, checked during the review. Dependencies have not changed since | Passed |
| Search of the changes for credentials and personal data | None | Passed |

**Definition of Done:** all checks passed for this stage

**Documentation updated:** PDF export and the task index

**Related stories:** US-15

**Branch:** `feat/T014-pdf-export`

**Approved deviations:** Grooming was skipped, and Edge was accepted from Chrome's result.

**Still to verify:** pull request checks, preview, merge, and production
