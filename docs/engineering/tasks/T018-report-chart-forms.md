# T018 — Give each report chart its own form

**Status:** Completed

## What

Every chart of the report is made of horizontal bars, so they look alike and do not show how an offer turns into earnings.

**Expected outcome:** a donut, a waterfall, and a gauge show price, earnings, and target, and every chart has tooltips.

**In scope**

- Donut for the price, waterfall for the earnings, gauge for target achievement
- Better presentation of the comparison of price, offer, and minimum
- Tooltips on these charts
- The same charts in the PDF

**Out of scope**

- Charts of the simulator: [T019](T019-visual-simulator.md)
- New calculations: every value exists already

## Why

A form that suits its question is understood faster (US-19). A waterfall shows what commission and expenses take from an offer, which separate bars do not.

## How

1. Extend `helpers/chart-data.ts`: each waterfall step gets a start and an end as native numbers, taken from the exact running amounts. Names and amounts stay exact and formatted. Charts receive this data as props and calculate nothing.
2. Replace `CompositionChart` with a donut. Keep the legend with all amounts. Show the total in the center, or directly beside it if it does not fit. Do not draw parts of zero.
3. Replace `EarningsChart` with a waterfall with horizontal steps. Reuse the line above each bar from `HorizontalBars` (OQ-36), and show costs with a minus sign. The breakdown beside it keeps its wording.
4. Replace the meter in `TargetAchievement` with a gauge. Keep its role, name, and text for screen readers. The arc stops at both ends, as `getMeterFill` already does.
5. Keep the comparison as horizontal bars, with the emphasis of the Design System.
6. Build one small tooltip component for all charts, with the name and formatted amount from the chart data. It works with a pointer and a finger. The drawing stays hidden from screen readers and is no stop for the Tab key.
7. Keep one component for each chart, each tested alone. Do not build one configurable chart. Remove components and helpers that are no longer used.
8. Keep animation off (as in [T011](T011-report-charts.md)), so that the PDF captures finished charts.
9. Update the blocks of `ReportDocument`, and check the drawings, text, and fonts in a real PDF in Chrome, Firefox, and the engine of Safari. Round shapes have not been captured before.
10. Check the neighbors of the donut and waterfall with simulated color blindness. Record the size of the build before and after.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [User Stories](../../user-stories.md) | Update Required | US-19 is new |
| [Decisions](../../PRDs/decisions.md#open-questions) | Update Required | OQ-39 and OQ-40. OQ-37 is replaced |
| [TDR-07](../../TDRs/TDR-07-charts-with-recharts.md) | Update Required | Chart forms |
| [Charts](../design-system/charts.md) | Update Required | Forms, marks, and tooltips |
| [Components](../design-system/components.md) | Update Required | Gauge and tooltip |
| [Report and simulator](../system-design/report-and-simulator.md) | Update Required | Forms of the charts |
| [Colors](../design-system/colors.md) | No Change Required | Existing tokens are enough |
| [Financial rules](../../PRDs/financial-rules.md), Engineering Standards | No Change Required | No value or rule changes |

**Approved changes made:** On 2026-12-14, from the owner's redesign brief and answers: OQ-39 and OQ-40, in the documents marked above.

**Source revision:** `6ea4f0b`, and the changes above.

## References

- **Roles and jobs:** ROLE-02, JTBD-04
- **Stories and criteria:** AC-19.5 to AC-19.9; AC-08.4, AC-13.2 to AC-13.7, AC-13.9, AC-15.2 to AC-15.12, AC-18.7
- **Requirements and rules:** FR-07, FR-09, NFR-05, NFR-06, BR-07, BR-09, BR-14, BR-16, INV-01, INV-02
- **Decisions:** OQ-15, OQ-35, OQ-36, OQ-39, OQ-40, [TDR-07](../../TDRs/TDR-07-charts-with-recharts.md), [TDR-08](../../TDRs/TDR-08-client-side-pdf-from-the-rendered-report.md)
- **System design:** [Report and simulator](../system-design/report-and-simulator.md), [PDF export](../system-design/pdf-export.md)
- **Design System:** [Charts](../design-system/charts.md), [Components](../design-system/components.md)
- **Engineering Standards:** [React](../engineering-standards/react.md), [Financial logic](../engineering-standards/code-quality.md#financial-logic)

## Dependencies

- [T017](T017-report-layout.md): gives the charts their final place and size

## Acceptance Criteria

- [x] **1.** With the reference inputs, the donut has the three documented parts and the total. A part of $0.00 is only in the legend (AC-19.5).
- [x] **2.** For $2,500.00, the waterfall ends at $2,050.00. For $200.00, it ends at −$20.00 on the negative side of the zero line. Each step starts where the last one ended (AC-19.6).
- [x] **3.** The gauge shows 87.2%, 111.8%, and −1.1% as text, and its arc stays within its ends (AC-19.7).
- [x] **4.** The comparison shows price, offer, and minimum on one scale from zero, and only price and minimum without an offer (AC-13.3, AC-08.4).
- [x] **5.** A tooltip shows the name and exact amount with a pointer and a finger, and nothing is available only there (AC-19.8).
- [x] **6.** Every chart has a title, a text summary, and all its values as text. No meaning depends on color, and shapes have at least 3:1 contrast in both themes (AC-13.7, AC-18.7).
- [x] **7.** At the input limits, charts are readable without overlap at 360 px and with 200% text (AC-13.9).
- [x] **8.** The PDF contains the new charts with the same values, always Light, within 10 seconds, and without a split or clipped block (AC-19.9).
- [x] **9.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | Chart data, including zero parts; inspect the drawing | Unit, Component, Manual |
| 2 | Start and end of each step for $2,500.00, $200.00, and $222.22; inspect | Unit, Component, Manual |
| 3 | Text and arc for the documented offers | Component, Manual |
| 4 | Names and amounts in both forms of the report | Component, Manual |
| 5 | Pointer and touch on each chart; compare with the visible text | Component, Manual |
| 6 | Text test; screen reader; contrast and color blindness | Component, Manual |
| 7 | Smallest and largest inputs, both themes | Manual |
| 8 | Real exports in three browser engines, with typical and largest values | Manual |
| 9 | The review checklist and all final checks are confirmed at finalization | Manual |

The test environment has no layout, so tests check data and text, and a browser shows whether the drawings are right. Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

There are no open questions.

## Implementation Record

### 2026-12-14 — READY_FOR_REVIEW

**Started from:** Planned, branch `feat/T018-report-chart-forms` from the branch of T017, which was approved and in an open pull request but not merged. The owner asked to start directly, so there was no separate grooming, and the rule that a predecessor must be Completed was not met. The plan matched the code, and no question was open. Baseline: 557 tests passed.

**Summary:** The price is a donut, the earnings are a waterfall, and target achievement is a gauge. Every chart of the report has tooltips. The comparison keeps its bars. No value, formula, or text of a breakdown changed.

**Details decided during the work**

- A total longer than $1,000,000.00 does not fit in the donut, so it is a "Total" line below the parts.
- The gauge and donut are 192 px wide and grow with the text size. Recorded in [Typography and layout](../design-system/typography-and-layout.md), with the gap of the donut in [Charts](../design-system/charts.md).
- The text above the bars no longer receives the pointer, so that tooltips work there too. It can therefore not be selected; the breakdown has the same amounts.

**Found and corrected while building:** the library left a negative end out of the scale, so that a loss was invisible; joining lines appeared only after a second drawing; round charts were a stop for the Tab key. Tests cover all three.

| Criterion | Result | Status |
| --- | --- | --- |
| 1 (AC-19.5) | Data and drawn parts tested; viewed in both themes, with a total inside and below | Passed |
| 2 (AC-19.6) | $2,500.00, $200.00, and $222.22 tested from start to end of each step; the loss viewed in both themes and in the PDF | Passed |
| 3 (AC-19.7) | Text and arc tested for the three offers | Passed |
| 4 (AC-13.3, AC-08.4) | Existing tests pass; viewed with and without an offer | Passed |
| 5 (AC-19.8) | In Chrome, real pointer at 1280 px and emulated touch at 360 px on all four charts: right name and amount, inside the window, also with the largest amounts and 200% text. They disappear afterwards | Passed |
| 6 (AC-13.7, AC-18.7) | Summaries tested. Contrast of all part colors at least 3:1. Simulated color blindness: neighbors of the donut are distinct. In the waterfall, offer and commission in Light, and commission and expenses in Dark, are close for some people; every bar has its name above it. Screen reader not used | Passed |
| 7 (AC-13.9) | Smallest and largest inputs at 360, 640, 1024, and 1280 px, normal and 200% text, and at 1600 px with normal text: no sideways scrolling or overlap | Passed |
| 8 (AC-19.9) | 7 reports in Chrome, 8 in Firefox 150, and 4 in the engine of Safari: at most 2.1 s. 600 extreme reports measured, at normal and 200% text: tallest block 1,045 of 1,066 px, which is the simulator; the new ones at most 935 px. Phone in Dark and desktop in Light give identical images | Passed |
| 9 | Belongs to finalization | Not Executed |

**Checks:** `npm --prefix frontend run check` exit 0 with 569 tests. `npm --prefix frontend audit`: 0 vulnerabilities. Breakdowns, key figures, and recommendations of 8 reports are identical to production. Of seven deliberate mistakes, six were found by a test; the seventh showed that a filter was not needed, and it was removed.

**Size of the main file:** 257 KB before and 273 KB after, compressed. No dependency was added.

**Not executed:** Safari itself and a screen reader, which belong to [T015](T015-release-verification.md). The engine of Safari ran without a visible window, with replaced frame timing. Tooltips were not tried on a real phone.

**Known limitation:** The empty part of the gauge is Primary Tint, as decided, and has little contrast with the card. With a loss, only this part is visible, and the text gives the percentage.

## Code Review Record

### 2026-12-14 — APPROVED

**Scope:** first review of the uncommitted changes on `feat/T018-report-chart-forms`, compared with `17e9f61`. The same session implemented and reviewed the task, so the review is not fully independent.

**Files reviewed:** 11 source files, 3 test files, and 4 documents.

**Findings**

#### CR-001 — A part of the tooltip is exported without a second use
- **Severity:** Low · **Blocking:** No · **Type:** Maintainability · **Status:** Open
- **Evidence:** `TooltipCard` in `ChartTooltip.tsx` is used only in its own file.
- **Recommended fix:** Remove the `export`, unless [T019](T019-visual-simulator.md) uses it.

**Acceptance criteria**

| Criterion | Method and actual result | Status |
| --- | --- | --- |
| 1 (AC-19.5) | Viewed with one, two, and three parts, and with parts of 0.1% and less: complete ring, zero parts only in the legend | Passed |
| 2 (AC-19.6) | Followed in the code, and viewed with costs of $0.00 and $0.50: every step starts where the last one ended. The loss: pictures and test of the implementation | Passed |
| 3 (AC-19.7) | Viewed at 9.8%, 109.0%, and 176.7%: the arc stays within its ends. −1.1%: picture of the implementation | Passed |
| 4 (AC-13.3, AC-08.4) | Viewed; tests read | Passed |
| 5 (AC-19.8) | Results of the implementation, with a real pointer and emulated touch. In addition, a finger that moves on a chart still scrolls the page | Passed |
| 6 (AC-13.7, AC-18.7) | Summaries and the names beside all values read in the code; contrast and color blindness from the implementation | Passed |
| 7 (AC-13.9) | Pictures and measurements of the implementation | Passed |
| 8 (AC-19.9) | Files of three browser engines from the implementation viewed | Passed |
| 9 | Belongs to finalization | Not Executed |

One change was made after the pictures and files of the implementation: a filter for parts of zero was removed. Two Chrome exports and the views above include it.

**Independent verification**

| Check | Result | Status |
| --- | --- | --- |
| `npm --prefix frontend run check` | Exit 0, 569 tests | Passed |
| Amounts calculated by hand for two other projects | Price $1,833.60 with a minimum of $1,833.34; net earnings of $8,099.50 and 176.7%: as shown | Passed |
| Typing in the simulator, processor slowed 4 times | Median 22 ms, at most 64 ms for each key | Passed |
| Safari itself, a screen reader, and a real phone | Covered by [T015](T015-release-verification.md) | Not Executed |

**Approval checklist:** A1 to A16 passed, with the limits above.

**Approved deviations:** start before T017 was Completed, as the owner asked. T017 is now merged and live.

**Remaining risks:** With a loss, the gauge shows only its pale empty arc. The percentage beside it is the reference.

**Next action:** `finalize-task`.

## Finalization Record

### 2026-12-14 — FINALIZED

**Pull request:** [Rowan-habashy/ratecraft#32](https://github.com/Rowan-habashy/ratecraft/pull/32), merged by the owner as `d6c7dad`
**Production:** <https://ratecraft-one.vercel.app>, deployment of `d6c7dad` succeeded and serves the reviewed build. A report with a loss was exported there in 3.5 s on a slow connection, including the download of the PDF library, with no requests to other hosts and no console errors. The drawing of the charts was checked on the preview, which has the same files
**Definition of Done:** all checks passed
**Story status:** US-19 is Implemented. AC-19.1 to AC-19.4 belong to [T017](T017-report-layout.md), and AC-19.5 to AC-19.9 to this task; all are in production

### 2026-12-14 — READY_TO_MERGE

**Pull request:** [Rowan-habashy/ratecraft#32](https://github.com/Rowan-habashy/ratecraft/pull/32)
**Preview:** <https://ratecraft-git-feat-t018-report-d282b8-rowans-projects-7a8d847a.vercel.app>, commit `368a7bc`: serves the reviewed build. In a report with a loss, the three new charts are drawn with the right amounts and −1.1%, with no console errors. Later commits change only this record
**Definition of Done:** all checks before the merge passed
**Still to verify:** merge and production

### 2026-12-14 — READY_FOR_PR

**Review approval:** 2026-12-14. No file in `frontend/` changed after the review. CR-001 stays open; it does not block.

**Acceptance criteria:** 1 to 8 passed, with the evidence in the records above. Criterion 9 is confirmed after production is verified.

**Final verification:** `npm --prefix frontend run check`: 569 tests passed, with formatting, lint, types, coverage, and build. `npm --prefix frontend audit`: 0 vulnerabilities. Search of the changes for credentials and personal data: none.

**Documentation updated:** Charts, Typography and layout, and the task index

**Related stories:** US-19. All its criteria are met once this task is in production

**Branch:** `feat/T018-report-chart-forms`
