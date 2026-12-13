# T004 — Verify PDF capture in all supported browsers

**Status:** Completed

## What

TDR-08 is accepted only subject to early browser verification. If capture fails in one browser, the PDF approach must change, and that also affects how the report is built.

**Expected outcome:** there is recorded evidence, from the supported browsers, that the approach works, with chosen capture settings, or a clear open question if it does not.

**In scope**

- PDF helper that captures given page elements block by block and places them on US Letter pages
- A development-only sample with cards, a table, a chart, and representative tokens
- Test from both themes in four browsers, and selection of scale and compression
- Keeping the sample and its styles out of the production build

**Out of scope**

- The real report content and export button: [T014](T014-pdf-export.md)
- A different PDF library: needs a new approval

## Why

This is the largest unproven technical risk. Finding a problem now costs one task; finding it after the report is finished could mean building every section twice.

## How

1. Install `html2canvas-pro`, `jspdf`, and `recharts` in `frontend/`, as approved in [TDR-02](../../TDRs/TDR-02-technology-stack-and-dependencies.md). npm also installs optional packages of `jspdf`, including the original `html2canvas`. They are not used, and the build keeps them in separate files.
2. Build the helper in `frontend/src/helpers/pdf.ts`, the only file where the lint rules allow these libraries. Follow [PDF export](../system-design/pdf-export.md): receive rendered elements, wait for fonts, capture each block one at a time, move a block that does not fit to a new page, and number the pages. Both libraries load only when it is called.
   - **Capture as if the window were at least 1024 px wide,** with the capture library's window width setting. Token sizes grow at 640 px and 1024 px of *window* width, so without it a phone gives a different PDF.
   - Keep the placement of blocks on pages in a separate pure function, so it can be tested without a browser.
   - A block that is taller than a page, or a failed capture, causes an error. Showing it to the user belongs to [T014](T014-pdf-export.md).
   - Download the file directly with `jspdf`. Do not use its preview window, which loads a script from another address.
3. Make the sample a separate development page in `frontend/src/tests/pdf-sample/`, with its own HTML file, opened through the development server. It contains fictional data only: summary cards with a badge, a table with amounts, one horizontal bar chart from [Charts](../design-system/charts.md) without animation, a dashed simulated card, a very large amount, and enough blocks for several pages. It has buttons for the themes and for the export, and shows the time and file size.
4. Keep the sample's classes out of the production styles. Tailwind scans all of `frontend/src/`, including tests. Exclude `src/tests/` in `src/styles/index.css`, and let the sample load its own style file that also scans its folder.
5. Render the sample off screen at 800 px (OQ-32), marked as Light on its own, on Surface, without shadows.
6. Export from Light and Dark in each browser. Compare text sharpness, colors, chart, page breaks, file size, and time, at two or three scales. Choose the scale and compression from these results.
7. Record the results and settings in [PDF export](../system-design/pdf-export.md) and change the status of [TDR-08](../../TDRs/TDR-08-client-side-pdf-from-the-rendered-report.md) to verified. If a browser fails, record the evidence and raise an open question. Do not switch libraries.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [TDR-08](../../TDRs/TDR-08-client-side-pdf-from-the-rendered-report.md) | Update Required | Its status depends on this result. Updated by this task after the test |
| [PDF export](../system-design/pdf-export.md) | Update Required | Width and margins were added during grooming. This task adds the chosen scale and compression after the test |
| [Decisions](../../PRDs/decisions.md) | Update Required | Records OQ-32. Done during grooming |
| [TDR index](../../TDRs/README.md), [Architecture](../system-design/architecture.md) | Update Required | Repeat the status of TDR-08 |
| [PDF appearance](../design-system/themes-and-pdf.md#pdf-appearance) | Update Required | Font of the page numbers, accepted after CR-001 |

**Approved changes made:** OQ-32 (width and margins), approved by the owner on 2026-12-13, in Decisions and PDF export. The two updates after the test record a result that does not exist today.

**Source revision:** `3b57184`, reviewed on 2026-12-13.

## References

- **Stories and criteria:** Prepares US-15: AC-15.7, 15.8, 15.11, 15.12
- **Requirements:** FR-09, NFR-04, NFR-05, NFR-07
- **Decisions:** OQ-08, OQ-14, OQ-32, [TDR-02](../../TDRs/TDR-02-technology-stack-and-dependencies.md), [TDR-07](../../TDRs/TDR-07-charts-with-recharts.md), [TDR-08](../../TDRs/TDR-08-client-side-pdf-from-the-rendered-report.md)
- **System design:** [PDF export](../system-design/pdf-export.md)
- **Design System:** [Themes and PDF](../design-system/themes-and-pdf.md), [Charts](../design-system/charts.md), [Components](../design-system/components.md)
- **Related tasks:** [T014](T014-pdf-export.md) uses the helper

## Dependencies

- [T002](T002-publish-repository-and-hosting.md): provides the repository, branches, and previews that this task is delivered through
- [T003](T003-design-foundation-and-themes.md): provides the tokens, font, and cards that must be captured
- Access to current Chrome, Firefox, and Safari. Safari is checked by the owner. Edge is no longer needed, because the owner accepted Chrome's result.

## Acceptance Criteria

- [x] **1.** In the latest Chrome, Firefox, and Safari, the sample downloads as a US Letter PDF with correct font, colors, chart, and dashed edge, and nothing clipped. Edge is accepted from Chrome's result (owner, 2026-12-13).
- [x] **2.** Exports started from Light and Dark look the same, and the screen does not change.
- [x] **3.** No block is split between pages, and a block that does not fit starts a new page.
- [x] **4.** The chosen scale and compression are recorded with file size and time, and the time leaves room for the 10-second target.
- [x] **5.** The initial page load contains neither PDF library, and export makes no request to another address.
- [x] **6.** The production build does not contain the sample page.
- [x] **7.** TDR-08 and the PDF design state the actual result.
- [x] **8.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | Open and inspect every page; record browser, version, and date | Manual |
| 2 | Compare files, also from a window narrower than 640 px; watch the page | Manual |
| 3 | Sample with several pages; unit test of placement with fixed block sizes, including an exact fit and a block that is too tall | Unit, Manual |
| 4 | Measurements on a typical laptop | Manual |
| 5 | Inspect the files of the initial page in a temporary build that uses the helper, because no page uses it yet; watch network traffic during an export | Manual |
| 6 | Search the build output for the sample's text and for a class that only the sample uses | Manual |
| 7 | Read both | Manual |
| 8 | The review checklist and all final checks are confirmed at finalization | Manual |

Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

There are no open questions.

## Grooming Record

### 2026-12-13 — READY

- **Compared with:** documentation and code at `3b57184`. The approach was tried in a temporary copy with `html2canvas-pro` 2.6.6, `jspdf` 4.2.1, and `recharts` 3.11.3.
- **Main findings:**
  - T002 and T003 are completed. The tokens, Inter, Card, Badge, and the separate Light marking that this task needs exist.
  - Chrome 158 and Firefox 150, without a visible window, captured a Light sample from a Dark page with correct font, colors, chart, and dashed edge. Four small blocks at double scale took less than 1 second and about 85 KB. This is not a result for the criteria: Safari, Edge, downloading, and several pages were not tried.
  - In a 500 px window, the same sample had smaller text and spacing. With a fixed window width for the capture, the images were identical to those from a 1280 px window.
  - Styles used only by the sample appeared in the production style file. Excluding `src/tests/` removed them, and all 40 tests still passed.
  - The libraries stayed out of the initial page files in a build that loads them on demand.
  - No approved document gave the export width or the margins.
- **Changes made:** scope, all steps, documentation impact, references, dependencies, and verification. The acceptance criteria are unchanged.
- **Decisions:** by the owner on 2026-12-13: OQ-32 (800 px and 0.5 inch margins), and installing Microsoft Edge for the test instead of accepting Chrome's result.
- **Definition of Ready:** all checks passed, except P3, which is not applicable because the sample has no financial logic.
- **Remaining:** Edge must be installed before criterion 1 can be confirmed. This does not prevent implementation.

## Implementation Record

### 2026-12-13 — READY_FOR_REVIEW

**Summary:** browser verification is complete. Only documentation changed since the entry below; the code is the same.

**Results and decisions by the owner, 2026-12-13**

- **Safari:** the owner reported that the PDF looks correct. Version 26.3.1 was read from the installed application. The owner gave no time or size, and the file was not available for a separate check.
- **Edge:** not tested. It is not installed on this computer, so an earlier report that it looked correct could not be confirmed. The owner then decided to accept Chrome's result, because both use the same engine. This replaces the grooming decision to install Edge.

**Approved deviations:** Edge is accepted without a test. Criterion 1 and the dependencies were changed to say so.

**Acceptance criteria**

| Criterion | Actual result | Status |
| --- | --- | --- |
| 1 | Chrome, Firefox, and Safari correct. Edge accepted from Chrome | Passed |
| 4 | Scale 2 and PNG, with size and time for Chrome, Firefox, and the engine of Safari: at most 1.3 s at normal speed, against 10 s. The criterion does not ask for a time in each browser | Passed |
| 7 | TDR-08, its index, Architecture, and PDF export state what was tested and what was not | Passed |
| 8 | Confirmed at finalization | Not Executed |

The other criteria are unchanged.

**Handoff checklist:** H1 and H3 to H12 passed. H2 is not applicable.

**Limitations:** Edge is first used with the complete report in [T014](T014-pdf-export.md), and again in [T015](T015-release-verification.md), so it is needed then. A problem that only Edge has would be found late.

### 2026-12-13 — PENDING_VERIFICATION

**Started from:** Ready, branch `feat/T004-pdf-capture` from `3b57184`. `npm run check` passed before the first change.

**Summary:** the helper and the sample are built. Capture works in Chrome, Firefox, and the macOS engine that Safari uses. Safari itself and Edge still need the owner.

**Files** (in `frontend/`)

| File | Change | Responsibility |
| --- | --- | --- |
| `src/helpers/pdf.ts` | Created | Captures blocks, places them on pages, and numbers the pages |
| `src/constants/pdf-layout.ts` | Created | Width and page size (OQ-32) |
| `src/styles/index.css`, `src/styles/base.css` | Modified, Created | `index.css` chooses the files that are scanned, without tests. The font and page defaults moved unchanged to `base.css`, so the sample can share them |
| `src/tests/pdf-sample/` | Created | Development page with a fictional report |
| `src/tests/unit/pdf.test.ts` | Created | Placement of blocks |
| `package.json`, `package-lock.json` | Modified | `html2canvas-pro`, `jspdf`, `recharts` |
| `docs/engineering/system-design/` | Modified | Settings and measurements in PDF export; one word in the source structure |

**Decisions applied:** OQ-08, OQ-14, OQ-32, TDR-02, TDR-07, TDR-08

**Found and fixed while testing real files**

- The capture library drew digits with their natural widths, so amounts did not line up.
- Chart labels appeared in a font of the device instead of Inter. They are now captured as page text.
- In WebKit, the same text has another width in a chart than on the page, so right-aligned labels touched the axis. Labels now keep their alignment.
- The exclusion of tests in `index.css` also applied to the sample when it imported that file, so its report was not off screen. This is why `base.css` exists.

**Approved deviations:** None.

**Acceptance criteria**

| Criterion | Method | Actual result | Status |
| --- | --- | --- | --- |
| 1 | Downloaded from Chrome 158 and Firefox 150 without a visible window; in WebKit, the file was taken before the download step. Every page was viewed | US Letter; font, colors, chart, and dashed edge correct; nothing clipped. Safari and Edge not tried | Not Executed |
| 2 | Files from Light, Dark, and a narrow window compared in each engine; theme and background of the page read repeatedly during export | Identical within each engine, apart from date and identifier; the page did not change | Passed |
| 3 | 6 unit tests; three-page sample | No block split; blocks that do not fit start a new page | Passed |
| 4 | Scales 1.5, 2, and 3; PNG and JPEG; processor slowed down 4 times in Chrome | Scale 2 and PNG chosen: 1.2 to 1.3 s and 360 to 403 KB; 3.3 s when slowed down. Times in Safari and Edge are missing | Not Executed |
| 5 | Temporary production build that includes the sample; network traffic recorded | Neither library in the first load; all requests went to the page's own address; the original `html2canvas` was never requested | Passed |
| 6 | Searched the production build for text and classes of the sample | None found | Passed |
| 7 | — | PDF export states the results so far. TDR-08 changes after Safari and Edge | Not Executed |
| 8 | Confirmed at finalization | — | Not Executed |

**Tests added or updated:** 6 added. Capture cannot run in the test environment, so the corrections for digits and chart labels are covered only by the manual comparison.

**Commands run**

| Command | Result |
| --- | --- |
| `npm ci` | 0 vulnerabilities |
| `npm run check` | Passed; 46 tests, 0 failed |

**Not executed:** Safari, where the owner performs the check, and Edge, which is not installed yet.

**Self-review:** removed a font-loading step that turned out not to be needed.

**Handoff checklist:** H8 and H9 are Not Executed, for Safari and Edge. H1 and H3 to H7, H11, and H12 passed. Not applicable: H2 (no financial logic) and H10 (no deviations).

**Limitations**

- An export in a background tab can take much longer, because browsers slow it down.
- The sample has three pages. [T014](T014-pdf-export.md) measures the complete report.
- Page numbers use a standard PDF font, not Inter.
- A "Simulated" badge has the same tint as the simulated card, so its shape is not visible. This follows the Design System as written and concerns T013.

**For the reviewer:** start with `pdf.ts`, and open the sample at `/src/tests/pdf-sample/index.html` on the development server.

## Code Review Record

### 2026-12-13 — APPROVED

**Scope:** re-review after the browser verification. No file in `frontend/` changed since the first review; only documents did. The same session implemented and reviewed the task, so the review is not fully independent.

**Reviewed:** TDR-08 and its index, Architecture, PDF export, PDF appearance, and the changes to this task.

| Finding | Status | Evidence |
| --- | --- | --- |
| CR-001 | Resolved | PDF appearance names the exception, and the code matches it |
| CR-002 | Open, Suggestion | Left for [T014](T014-pdf-export.md). It does not prevent approval |

**New findings:** None. The documents say what was tested and what was not, and do not present Edge as tested.

**Acceptance criteria that were open**

| Criterion | Evidence | Status |
| --- | --- | --- |
| 1 | Chrome and Firefox files inspected in the first review. Safari reported correct by the owner, without a file to inspect. Edge accepted by the owner without a test | Passed |
| 4 | Scale and compression recorded with size and time; at most 1.3 s at normal speed | Passed |
| 7 | Both documents read | Passed |

Criteria 2, 3, 5, and 6 passed in the first review, and nothing they cover has changed.

**Independent verification:** `npm --prefix frontend run check` passed with 46 tests; `npm audit` found 0 vulnerabilities; the production build does not contain the sample or the PDF libraries.

**Approval checklist:** A1, A2, A4 to A6, and A8 to A16 passed. Not applicable: A3 (no financial logic) and A7 (only the sample has state).

**Approved deviations:** Edge is accepted from Chrome's result, by the owner on 2026-12-13.

**Remaining risks:** as in the first review, and a problem that only Edge has would be found in T014 at the earliest.

**Next action:** `finalize-task`.

### 2026-12-13 — PENDING_VERIFICATION (CR-001 decided)

**Scope:** documentation only. The code has not changed since the review below.

| Finding | Status | Evidence |
| --- | --- | --- |
| CR-001 | Resolved | The owner accepted Helvetica for page numbers on 2026-12-13. [PDF appearance](../design-system/themes-and-pdf.md#pdf-appearance) now says so, and the code matches it |
| CR-002 | Open | Suggestion for [T014](T014-pdf-export.md) |

**Next action:** unchanged: the owner exports the sample in Safari and Edge.

### 2026-12-13 — PENDING_VERIFICATION

**Scope:** first review of the uncommitted work on `feat/T004-pdf-capture`, based on `3b57184`. The same session implemented it, so this review is not fully independent. Implementation is PENDING_VERIFICATION, so it could be reviewed for defects but not approved.

**Files reviewed:** `pdf.ts`, `pdf-layout.ts`, `index.css`, `base.css`, `pdf.test.ts`, and all of `pdf-sample/`; `package.json` and the packages added to the lockfile; changes to Decisions, PDF export, source structure, and the task index. Since grooming, the only changed requirement is OQ-32, which the owner approved.

**Findings**

#### CR-001 — Page numbers are not in Inter
- **Severity:** Low · **Blocking:** No · **Type:** Confirmed defect · **Category:** Design consistency · **Status:** Open
- **Location:** `frontend/src/helpers/pdf.ts`, page numbers at the end of `createPdf`
- **Problem and evidence:** "Page 1 of 3" uses the standard Helvetica font of the PDF library. The rest of the file is in Inter.
- **Expected / actual:** PDF appearance says the export version uses Inter. It does not mention page numbers, which are added outside that version / Helvetica
- **Impact:** Slight visual difference in 8-point text. No information is lost.
- **Source:** [PDF appearance](../design-system/themes-and-pdf.md#pdf-appearance)
- **Recommended fix:** The owner accepts it, and one sentence in PDF appearance says so. Embedding Inter only for page numbers would add a second font file and is not worth it.
- **Verify by:** Reading the document.

#### CR-002 — The scale parameter is needed only by the sample
- **Severity:** Suggestion · **Blocking:** No · **Type:** Suggestion · **Category:** Simplicity · **Status:** Open
- **Location:** `frontend/src/helpers/pdf.ts`, second parameter of `createPdf`
- **Problem and evidence:** Only the sample passes a scale. [T014](T014-pdf-export.md) removes the sample, and the parameter then has no use.
- **Recommended fix:** Remove it together with the sample. Nothing to change now.

**Acceptance criteria**

| Criterion | Expected | Method | Actual result | Status |
| --- | --- | --- | --- | --- |
| 1 | Correct file in Chrome, Edge, Firefox, and Safari | Chrome: new export. Firefox and WebKit: files from the implementation, made with the current code. Page size, number of blocks drawn, and token colors read from each file | Correct in these three engines: 612 × 792 points, all 10 blocks, exact token colors. Edge is not installed, and Safari itself was not used | Not Executed |
| 2 | Same file from both themes; screen unchanged | New exports in Chrome from Light and from Dark, at 1280 px and 360 px; pages compared as images | Identical; the page stayed Dark throughout | Passed |
| 3 | No split block | Tests; new exports; a block just below and just above the height of a page | Correct; the block that is too tall gives an error | Passed |
| 4 | Settings recorded with size and time | New measurement; recorded figures recalculated | Figures agree: 1.2 s and 403 KB in Chrome. Safari and Edge are missing | Not Executed |
| 5 | Libraries absent at first; no other address | Network traffic during new exports. The separate production build was not repeated | Libraries loaded only on export, only from the page's own address | Passed |
| 6 | Sample absent from production | New build searched for its text and classes | None found | Passed |
| 7 | TDR-08 and PDF design state the result | Read both | PDF design is accurate. TDR-08 correctly waits for Safari and Edge | Not Executed |
| 8 | Definition of Done | Finalization | — | Not Executed |

**Independent verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm --prefix frontend run check` | 46 tests passed, build without warnings | Passed |
| `npm audit` | 0 vulnerabilities | Passed |
| Five deliberate mistakes in the placement code, in a temporary copy | Each made at least one test fail | Passed |
| Scrolled page, screen densities 1, 1.25, and 3, and a 360 px phone, in Chrome | Pages identical to the normal export; scroll position kept | Passed |
| Block without height, detached block, and block that is too tall | Each gives an error, leaves nothing on the page, and the next export works | Passed |
| 30 blocks on 9 pages | 2.6 s. The blocks repeat, so file size says nothing about a real report | Passed |
| Icon, hidden screen reader text, and special characters | Icon and characters correct; hidden text is not visible in the PDF | Passed |
| Safari and Edge | — | Not Executed |

**Approval checklist:** passed: A1, A4 to A6, A8, A10 to A14, and A16. Not Executed: A2 and A9, for Safari and Edge. Not applicable: A3 (no financial logic), A7 (only the sample has state), and A15 (no deviations).

**Approved deviations:** None.

**Remaining risks and limitations**

- The corrections for digits and chart labels have no automated test, because the test environment cannot capture. A later update of the capture library needs a new manual comparison.
- An empty list of blocks gives one empty page. T014 always supplies blocks.
- Phones were only simulated in Chrome.

**Next action:** the owner exports the sample in Safari and Edge. `implement-task` records the results and updates TDR-08, followed by a short re-review.

## Finalization Record

### 2026-12-13 — FINALIZED

**Pull request:** [Rowan-habashy/ratecraft#5](https://github.com/Rowan-habashy/ratecraft/pull/5), merged with the owner's approval on 2026-12-13 as `990ff5c`
**Preview:** <https://ratecraft-git-feat-t004-pdf-capture-rowans-projects-7a8d847a.vercel.app>, commit `a54dd5d`: Light and Dark, Inter, and 360 px correct; sample page absent
**Production:** <https://ratecraft-one.vercel.app>, deployment of `990ff5c` succeeded. It serves the same files as the reviewed build. All three theme settings, Inter, and 360 px correct; no console errors; sample page absent
**Definition of Done:** all checks passed, except DOD-02 (no financial logic) and DOD-03 (no user journey changes), which are not applicable
**Story status:** none changed. US-15 needs the report and the export button (T010, T014)
**Follow-ups:** Edge is needed for T014 and T015. CR-002 is left for T014

### 2026-12-13 — READY_FOR_PR

**Review approval:** 2026-12-13. No file in `frontend/` changed after the first review.

**Acceptance criteria:** 1 to 7 passed, with the evidence in the Code Review Record, reused because what it covers has not changed. Criterion 8 is confirmed after production was verified.

**Final verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm --prefix frontend run check` | 46 tests passed; formatting, lint, types, and build clean | Passed |
| `npm ci --dry-run`, `npm audit` | Lockfile consistent; 0 vulnerabilities | Passed |
| Search of the production build | No sample and no PDF library | Passed |
| Search of the changes for credentials and personal data | None | Passed |

**Definition of Done:** DOD-01 and DOD-04 to DOD-09 passed. Not applicable: DOD-02 (no financial logic) and DOD-03 (no user journey changes).

**Documentation updated:** Decisions, TDR-08 and its index, Architecture, PDF export, source structure, PDF appearance, and the task index.

**Related stories:** prepares US-15. None of its criteria is complete, because the application has no export yet.

**Branch:** `feat/T004-pdf-capture`

**Approved limitations:** Edge was not tested.

**Still to verify:** pull request checks, preview, merge, and production
