# T017 — Arrange the report as a dashboard

**Status:** Completed

## What

The report is complete, but it opens with the inputs, is narrow, and gives every section the same weight. The answer to "should I take this offer?" is far down the page.

**Expected outcome:** the key figures and the recommendation are the first thing a freelancer sees, at every screen size.

**In scope**

- Page width, order of sections, and two columns
- Emphasis on the minimum acceptable offer and the recommendation
- "Edit inputs" beside the title
- The same order in the PDF

**Out of scope**

- New chart forms, gauge, and tooltips: [T018](T018-report-chart-forms.md)
- Changes inside the simulator: [T019](T019-visual-simulator.md)
- Figures, formulas, and texts of the results

## Why

A freelancer should understand an offer at a glance (US-19). The layout comes first, because the charts are then built for their final size.

## How

1. Add a content width of 1280 px as a token, and use it for the report and for the header above it. Other pages keep 1120 px.
2. Arrange `ReportPage` as decided in OQ-38: title and actions, summary cards, recommendation, price and comparison, earnings beside target achievement and hourly rate, simulator, inputs. Keep each breakdown with its chart. Change the order in the document itself, never only with CSS.
3. Add the emphasized variant to `components/ui/key-amount.tsx`, as defined in [Components](../design-system/components.md), and use it only for the minimum acceptable offer. The four figures stay the same (OQ-26).
4. Give the recommendation the full width below the cards, with its status icon and title more prominent. Its texts and rules stay the same.
5. Add "Edit inputs" as a secondary button. It uses the existing action that opens step 1 from the report. "Export PDF" stays the main action and comes first. The edit buttons of each group stay in the inputs section.
6. In a pricing-only report, leave out the recommendation, earnings, and target achievement as today. Check that no empty column remains.
7. Put the blocks of `ReportDocument` in the same order. Measure that each still fits on a page with the largest values.
8. Check the known problem with $100,000,000.00 in "Your inputs" at 1024 px with 200% text, because the inputs get a new place.
9. Use existing spacing, type, and icon tokens. Add no state, effect, or hook: the page only arranges components.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [User Stories](../../user-stories.md) | Update Required | US-19 is new |
| [Decisions](../../PRDs/decisions.md#open-questions) | Update Required | OQ-38 and OQ-43 |
| [Typography and layout](../design-system/typography-and-layout.md) | Update Required | Width of the report |
| [Components](../design-system/components.md) | Update Required | Emphasized key amount |
| [PDF export](../system-design/pdf-export.md) | Update Required | Order of the blocks |
| [Financial rules](../../PRDs/financial-rules.md), Engineering Standards | No Change Required | No value or rule changes |

**Approved changes made:** On 2026-12-14, from the owner's redesign brief and answers: OQ-38 and OQ-43, in the documents marked above.

**Source revision:** `6ea4f0b`, and the changes above.

## References

- **Roles and jobs:** ROLE-02, JTBD-04
- **Stories and criteria:** AC-19.1 to AC-19.4; AC-08.2, AC-08.3, AC-13.1, AC-13.9, AC-15.7, AC-15.8
- **Requirements and rules:** FR-07, FR-09, NFR-06, BR-16
- **Decisions:** OQ-26, OQ-32, OQ-34, OQ-38, OQ-43
- **System design:** [PDF export](../system-design/pdf-export.md)
- **Design System:** [Typography and layout](../design-system/typography-and-layout.md), [Components](../design-system/components.md)
- **Engineering Standards:** [React](../engineering-standards/react.md)

## Dependencies

- [T014](T014-pdf-export.md): provides the PDF, which must keep the same order. Completed

## Acceptance Criteria

- [x] **1.** The summary cards come first and the recommendation second, for the eye, the keyboard, and a screen reader (AC-19.1).
- [x] **2.** Only the minimum acceptable offer is emphasized, also recognizable without color (AC-19.2).
- [x] **3.** At 1280 px, charts are in two columns. At 360 px, there is one column without sideways scrolling, with 100% and 200% text (AC-19.3).
- [x] **4.** "Export PDF", "Edit inputs", and "Start over" are beside the title, and full width on a phone. "Edit inputs" opens step 1 with all inputs kept (AC-19.4).
- [x] **5.** A pricing-only report has no empty place and no figure that needs an offer (AC-08.3).
- [x] **6.** The PDF has the same order. At the input limits, nothing is clipped, split, or missing (AC-15.7), and a phone gives the same layout as a desktop (AC-15.8).
- [x] **7.** Every figure, text, and recommendation is the same as before.
- [x] **8.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | Order of headings and controls | Component, Manual |
| 2 | One emphasized card; view in gray | Component, Manual |
| 3 | 360, 640, 1024, 1280, and 1600 px, both themes, 200% text | Manual |
| 4 | Open step 1, return, and compare inputs | Component, Manual |
| 5 | Check sections by name | Component |
| 6 | Export with typical and largest values, from 360 and 1280 px; measure the blocks | Manual |
| 7 | Existing tests pass without changed amounts | Component |
| 8 | The review checklist and all final checks are confirmed at finalization | Manual |

Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

There are no open questions.

## Implementation Record

### 2026-12-14 — READY_FOR_REVIEW

**Started from:** Planned, branch `feat/T017-report-layout` from `60d15c7`, the plan of the redesign. The owner asked to start directly, so there was no separate grooming. T014 was Completed, and the plan matched the code. Baseline: 554 tests passed.

**Summary:** The report opens with the key figures and the recommendation, is up to 1280 px wide, and has "Edit inputs" at the top. The PDF has the same order. No figure, formula, or text of a result changed.

**Decision during the work:** In the first version, there was a large empty area below target achievement, and amounts wrapped in the last row. On 2026-12-14, the owner decided to place the hourly rate below target achievement. OQ-38 and PDF export are updated.

**Further changes**

- The recommendation has the tint and edge of its status, recorded in [Components](../design-system/components.md). Its small note uses Foreground, because muted text on a tint is not verified.
- In the PDF, each chart is now in the same block as its breakdown, as on the page.
- Corrected: with the largest amounts, 360 px, and 200% text, the low price warning made the page scroll sideways. This was already so before. In narrow messages, the icon is now above the text.

| Criterion | Result | Status |
| --- | --- | --- |
| 1, 2, 4, 5 | Component tests, and viewed in both themes. A deliberate mistake in each of four places was found by a test | Passed |
| 3 | Viewed at 1280 px and measured at 360, 640, 1024, 1280, and 1600 px, with 200% text at the first four: no sideways scrolling | Passed |
| 6 | 7 reports exported in Chrome, and 6 or more in Firefox 150. 400 extreme reports measured at normal and 200 at 200% text: no block taller than a page, and the new ones at most 853 of 1,066 px. Phone in Dark and desktop in Light give identical images | Passed |
| 7 | Existing tests pass. Only the expected order changed, and one test now reads the same sentence across two elements | Passed |
| 8 | Belongs to finalization | Not Executed |

**Checks:** `npm --prefix frontend run check` exit 0 with 557 tests. `npm --prefix frontend audit`: 0 vulnerabilities.

**Not executed:** a screen reader and Safari. The order for both is the order in the document, which is tested. [T015](T015-release-verification.md) covers both.

**Known limitation:** The inputs are alone on the last page of the PDF when a simulation is active, because the simulator fills the page before. [T019](T019-visual-simulator.md) divides the simulator.

## Code Review Record

### 2026-12-14 — APPROVED

**Scope:** first review of the uncommitted changes on `feat/T017-report-layout`, compared with `60d15c7`. The same session implemented and reviewed the task, so the review is not fully independent.

**Files reviewed:** all 11 changed source files, 3 test files, and 5 documents.

**Findings:** None that block.

**Acceptance criteria**

| Criterion | Method and actual result | Status |
| --- | --- | --- |
| 1 (AC-19.1) | Read the code; a test checks the order of all sections. With Tab: Export PDF, Edit inputs, Start over, simulator, inputs | Passed |
| 2 (AC-19.2) | One card has a double-width edge, with and without an offer | Passed |
| 3 (AC-19.3) | Viewed at 360, 768, and 1280 px; no sideways scrolling at 768 and 1023 px. Other widths and 200% text: results of the implementation, same build | Passed |
| 4 (AC-19.4) | In Chrome, "Edit inputs" opens step 1 with focus on its title. "Update report" returns with the simulated offer kept. Beside the title from 1024 px, in one row below it on a tablet, full width on a phone | Passed |
| 5 (AC-08.3) | Viewed without an offer: no gap, and no figure that needs an offer | Passed |
| 6 (AC-15.7, AC-15.8) | Code and tests read. Exports and measurements: results of the implementation, same build | Passed |
| 7 | All texts of 8 reports, including the input limits and a loss, compared with production: identical in every section | Passed |
| 8 | Belongs to finalization | Not Executed |

**Independent verification**

| Check | Result | Status |
| --- | --- | --- |
| `npm --prefix frontend run check` | Exit 0, 557 tests | Passed |
| Contrast calculated from the tokens, both themes | Status titles on their tints: lowest 4.57. Muted text on the emphasized card: 4.72 and 4.82. Required: 4.5 | Passed |
| Shared components elsewhere | Step 3 of the wizard viewed; the home page keeps 1120 px | Passed |
| High-contrast mode | The emulation had no effect. All emphasis uses real borders, which this mode keeps | Not Executed |
| Safari and a screen reader | Covered by [T015](T015-release-verification.md) | Not Executed |

**Approval checklist:** A1 to A16 passed, with the limits above.

**Approved deviations:** hourly rate below target achievement, decided by the owner on 2026-12-14.

**Remaining risks:** The tinted recommendation is also shown in step 3 and the simulator. The owner has not commented on it yet.

**Next action:** `finalize-task`.

## Finalization Record

### 2026-12-14 — FINALIZED

**Pull request:** [Rowan-habashy/ratecraft#30](https://github.com/Rowan-habashy/ratecraft/pull/30), merged with the owner's approval as `6b1ef27`
**Production:** <https://ratecraft-one.vercel.app>, deployment of `6b1ef27` succeeded and serves the reviewed build. Section order, summary amounts, and the order for the keyboard are correct. "Edit inputs" opens step 1, and "Update report" returns with the simulated offer kept. A report with a simulation was exported in 3.6 s on a slow connection, including the download of the PDF library, and one without an offer in 0.8 s. No requests to other hosts, and no console errors
**Definition of Done:** all checks passed
**Story status:** US-19 stays Not implemented, because AC-19.5 to AC-19.9 belong to [T018](T018-report-chart-forms.md)

### 2026-12-14 — READY_TO_MERGE

**Pull request:** [Rowan-habashy/ratecraft#30](https://github.com/Rowan-habashy/ratecraft/pull/30)
**Preview:** <https://ratecraft-git-feat-t017-report-layout-rowans-projects-7a8d847a.vercel.app>, commit `5e7a4cc`: serves the reviewed build. Section order, actions, and summary amounts of a report with a simulation are correct, with no console errors. Later commits change only this record
**Definition of Done:** all checks before the merge passed
**Still to verify:** merge and production

### 2026-12-14 — READY_FOR_PR

**Review approval:** 2026-12-14. No file in `frontend/` changed after the review.

**Acceptance criteria:** 1 to 7 passed, with the evidence in the records above. Criterion 8 is confirmed after production is verified.

**Final verification:** `npm --prefix frontend run check`: 557 tests passed, with formatting, lint, types, coverage, and build. `npm --prefix frontend audit`: 0 vulnerabilities. Search of the changes for credentials and personal data: none.

**Documentation updated:** decisions (OQ-38), Components, PDF export, and the task index

**Related stories:** US-19, continued in [T018](T018-report-chart-forms.md)

**Branch:** `feat/T017-report-layout`
